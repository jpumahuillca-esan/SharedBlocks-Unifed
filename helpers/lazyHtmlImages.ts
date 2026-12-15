/**
 * Agrega loading="lazy" y decoding="async" a etiquetas <img> en HTML enriquecido
 * cuando aún no declaran dichos atributos. Determinista entre SSR y cliente.
 */
export const addLazyLoadingToHtmlImages = (html: string): string => {
    if (!html || !/<img\b/i.test(html)) return html;

    return html.replace(/<img\b([^>]*)>/gi, (fullTag, rawAttrs: string) => {
        const hasSelfClosingSlash = /\/\s*$/.test(rawAttrs);
        let attrs = hasSelfClosingSlash ? rawAttrs.replace(/\/\s*$/, '') : rawAttrs;

        if (!/\bloading\s*=/i.test(attrs)) {
            attrs += ' loading="lazy"';
        }
        if (!/\bdecoding\s*=/i.test(attrs)) {
            attrs += ' decoding="async"';
        }

        return hasSelfClosingSlash ? `<img${attrs} />` : `<img${attrs}>`;
    });
};
