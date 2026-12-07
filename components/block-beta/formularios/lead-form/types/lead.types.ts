export type FieldType = 'text' | 'number' | 'tel' | 'email' | 'date' | 'textarea' | 'select';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface DynamicFormField {
  name: string;          // Key enviada en payload (ej: "first_name", "document_number")
  label: string;         // Etiqueta UI visible
  type: FieldType;       // text, email, select, etc.
  placeholder?: string;
  required: boolean;
  validation_rule?: string; // none, dni, doc_dynamic, ce, passport, phone_pe, only_letters, only_numbers, email, alphanumeric
  max_length?: number | null; // Cantidad máxima de caracteres
  min_length?: number | null; // Cantidad mínima de caracteres
  col_span?: number;     // 6 (mitad de fila) o 12 (fila completa)
  options?: FormFieldOption[]; // Opciones si es tipo 'select'
}

export interface EventQrConfirmationExtensionConfig {
  enabled: boolean;
  pdf_password_mode?: 'document' | 'pin' | 'none';
  post_id?: number | null;
  event_title?: string;
  event_date_label?: string;
  event_location?: string;
}

export interface FormExtensionsConfig {
  event_qr_confirmation?: EventQrConfirmationExtensionConfig;
}

export interface FormConfig {
  academic_unit_id?: number | null;
  campaign_id: number | null;
  external_campaign_id?: string | null;
  study_program_id?: number | null;
  mainTitle?: string;
  subTitle?: string;
  button_text?: string;
  condition?: string;
  success_title?: string;
  success_message?: string;
  themeColor?: string;
  showFloatingRedirect?: boolean;
  fields: DynamicFormField[];
  extensions?: FormExtensionsConfig;
  cod_form_old?: number | string;
}

export type ScreenAction = 'alert' | 'redirect' | 'download';

export interface LeadAutoresponderDirective {
  type: ScreenAction;
  title: string;
  message: string;
  redirect_url?: string | null;
  download_url?: string | null;
}

export interface PublicLeadPayload {
  academic_unit_id?: number | null;
  campaign_id: number | null;
  campaign_slug?: string | null;
  external_campaign_id?: string | null;
  study_program_id?: number | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  first_name: string;
  apellido_paterno?: string;
  apellido_materno?: string;
  last_name: string;
  email: string;
  phone?: string;
  slug_carrera?: string;
  recaptcha_token: string;
  document_type?: string;
  document_number?: string;
  payload: Record<string, any>;
  marketing_metadata?: Record<string, any>;
}

export interface EventQrPassSummary {
  uuid: string;
  registration_code?: string | null;
  pdf_download_url?: string | null;
  challenge_mode: 'document' | 'pin' | 'none' | string;
  access_pin?: string | null;
  event_title?: string | null;
  event_date_label?: string | null;
  event_location?: string | null;
}

// Respuesta normalizada que entrega el servicio al formulario
export interface PublicLeadResponse {
  success: boolean;
  lead_id?: number;
  message: string;
  action: LeadAutoresponderDirective;
  qr_pass?: EventQrPassSummary | null;
}