const BLOCKED_CONTAINERS = /<\s*(script|style|iframe|object|svg|math|template)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi;
const QUILL_UI_SPAN = /<\s*span\b[^>]*\bclass\s*=\s*(?:"[^"]*\bql-ui\b[^"]*"|'[^']*\bql-ui\b[^']*')[^>]*>[\s\S]*?<\/\s*span\s*>/gi;
const ALLOWED_TAGS = new Set(['p', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 'span']);
const SAFE_COLOR_RE =
  /^(#[0-9a-fA-F]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*[\d.]+\s*\)|var\(--[a-zA-Z0-9_-]+\)|[a-zA-Z]{3,20})$/;

const extractSafeSpanStyle = (rawAttrs: string): string => {
  const styleMatch = rawAttrs.match(/style\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const rawStyle = styleMatch ? (styleMatch[1] ?? styleMatch[2] ?? '') : '';
  const colorMatch = rawStyle.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
  const color = colorMatch ? colorMatch[1].trim() : '';
  return color && SAFE_COLOR_RE.test(color) ? ` style="color: ${color}"` : '';
};

const extractDataListAttr = (rawAttrs: string): string => {
  const match = rawAttrs.match(
    /\bdata-list\s*=\s*(?:"(bullet|ordered|checked|unchecked)"|'(bullet|ordered|checked|unchecked)'|(bullet|ordered|checked|unchecked)\b)/i,
  );
  const val = (match?.[1] || match?.[2] || match?.[3] || '').toLowerCase();
  return val ? ` data-list="${val}"` : '';
};

/**
 * Quill 2 envuelve tanto listas de viñetas como numeradas en `<ol>`,
 * diferenciando cada `<li>` con `data-list="bullet"` u `ordered"`.
 * Convierte bloques `<ol>` con `data-list` en `<ul>` / `<ol>` semánticos.
 */
const normalizeQuillLists = (html: string): string => {
  if (!html.includes('data-list=')) return html;

  const converted = html.replace(/<ol>([\s\S]*?)<\/ol>/gi, (fullMatch, inner: string) => {
    if (!inner.includes('data-list=')) return fullMatch;

    const itemRe = /<li(?:\s+data-list="([^"]*)")?>([\s\S]*?)<\/li>/gi;
    const segments: Array<{ listTag: 'ul' | 'ol'; itemHtml: string }> = [];

    for (const itemMatch of inner.matchAll(itemRe)) {
      const listType = (itemMatch[1] || 'ordered').toLowerCase();
      const listTag: 'ul' | 'ol' =
        listType === 'bullet' || listType === 'checked' || listType === 'unchecked'
          ? 'ul'
          : 'ol';
      segments.push({ listTag, itemHtml: `<li>${itemMatch[2]}</li>` });
    }

    if (!segments.length) return fullMatch;

    let out = '';
    let currentTag: 'ul' | 'ol' | null = null;
    for (const seg of segments) {
      if (seg.listTag !== currentTag) {
        if (currentTag) out += `</${currentTag}>`;
        currentTag = seg.listTag;
        out += `<${currentTag}>`;
      }
      out += seg.itemHtml;
    }
    if (currentTag) out += `</${currentTag}>`;
    return out;
  });

  return converted.replace(/<li\s+data-list="[^"]*">/gi, '<li>');
};

const escapePlainText = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * Sanitiza HTML enriquecido ligero (párrafos, saltos de línea, negritas y listas)
 * de forma determinista para SSR y cliente.
 * Si el valor es texto plano con `\n`, conserva los saltos como `<br>`.
 */
export const sanitizeRichHtml = (value: unknown): string => {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';

  const hasHtmlTags = /<\/?[a-zA-Z][a-zA-Z0-9]*\b[^>]*>/.test(trimmed);
  if (!hasHtmlTags) {
    return escapePlainText(trimmed).replace(/\r?\n/g, '<br>');
  }

  const withoutDangerous = trimmed
    .replace(BLOCKED_CONTAINERS, '')
    .replace(QUILL_UI_SPAN, '');
  let result = '';
  let lastIndex = 0;
  const tagRe = /<\/?\s*([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g;
  const stack: string[] = [];

  for (const match of withoutDangerous.matchAll(tagRe)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += withoutDangerous.slice(lastIndex, idx);
    }
    lastIndex = idx + match[0].length;

    const fullTag = match[0];
    const isClosing = fullTag.startsWith('</');
    const rawTag = match[1].toLowerCase();
    const attrs = match[2] || '';

    if (rawTag === 'br') {
      if (!isClosing) result += '<br>';
      continue;
    }

    const tag = rawTag === 'div' ? 'p' : rawTag;
    if (!ALLOWED_TAGS.has(tag)) {
      continue;
    }

    if (isClosing) {
      const openIdx = stack.lastIndexOf(tag);
      if (openIdx !== -1) {
        stack.splice(openIdx, 1);
        result += `</${tag}>`;
      }
    } else {
      stack.push(tag);
      const safeAttrs =
        tag === 'span'
          ? extractSafeSpanStyle(attrs)
          : tag === 'li'
            ? extractDataListAttr(attrs)
            : '';
      result += `<${tag}${safeAttrs}>`;
    }
  }

  if (lastIndex < withoutDangerous.length) {
    result += withoutDangerous.slice(lastIndex);
  }

  while (stack.length > 0) {
    const unclosed = stack.pop();
    if (unclosed) result += `</${unclosed}>`;
  }

  const normalized = normalizeQuillLists(result).replace(/<p>\s*<\/p>/gi, '').trim();
  const hasVisibleText = normalized
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, '')
    .trim().length > 0;
  return hasVisibleText ? normalized : '';
};
