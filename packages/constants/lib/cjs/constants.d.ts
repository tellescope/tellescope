import { Operation } from "@tellescope/types-utilities";
import { AccessAction, AccessForResource, AccessPermissions, AccessType, Enduser, EnduserRelationship, FormFieldType, InsuranceRelationship, ModelName, TellescopeGender } from "@tellescope/types-models";
export type EnduserField = keyof Pick<Enduser, 'email' | 'phone' | 'landline' | 'fname' | 'lname' | 'dateOfBirth' | 'height' | 'weight'>;
export declare const ALL_ENDUSER_FIELDS_TO_DISPLAY_NAME: {
    id: string;
    assignedTo: string;
    fname: string;
    lname: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    height: string;
    weight: string;
    gender: string;
    tags: string;
    journeys: string;
    addressLineOne: string;
    addressLineTwo: string;
    city: string;
    state: string;
    zipCode: string;
    landline: string;
    timezone: string;
    mname: string;
    externalId: string;
    source: string;
    relationships: string;
    accessTags: string;
    unsubscribedFromMarketing: string;
    unsubscribedFromPhones: string;
    athenaDepartmentId: string;
    termsVersion: string;
    customTypeId: string;
    healthie_dietitian_id: string;
    healthieIntegrationId: string;
};
export declare const ENDUSER_FIELDS_WITH_NESTED_PATHS_DISPLAY_NAME: {
    readonly id: string;
    readonly assignedTo: string;
    readonly fname: string;
    readonly lname: string;
    readonly email: string;
    readonly phone: string;
    readonly dateOfBirth: string;
    readonly height: string;
    readonly weight: string;
    readonly gender: string;
    readonly tags: string;
    readonly journeys: string;
    readonly addressLineOne: string;
    readonly addressLineTwo: string;
    readonly city: string;
    readonly state: string;
    readonly zipCode: string;
    readonly landline: string;
    readonly timezone: string;
    readonly mname: string;
    readonly externalId: string;
    readonly source: string;
    readonly relationships: string;
    readonly accessTags: string;
    readonly unsubscribedFromMarketing: string;
    readonly unsubscribedFromPhones: string;
    readonly athenaDepartmentId: string;
    readonly termsVersion: string;
    readonly customTypeId: string;
    readonly healthie_dietitian_id: string;
    readonly healthieIntegrationId: string;
    readonly 'insurance.payerName': 'Insurance Primary - Payer Name';
    readonly 'insurance.memberId': 'Insurance Primary - Member ID';
    readonly 'insurance.payerId': 'Insurance Primary - Payer ID';
    readonly 'insurance.groupNumber': 'Insurance Primary - Group Number';
    readonly 'insurance.planName': 'Insurance Primary - Plan Name';
    readonly 'insurance.relationship': 'Insurance Primary - Relationship';
    readonly 'insurance.eligibility': 'Insurance Primary - Eligibility';
    readonly 'insurance.status': 'Insurance Primary - Status';
    readonly 'insurance.payerType': 'Insurance Primary - Payer Type';
    readonly 'insurance.startDate': 'Insurance Primary - Start Date';
    readonly 'insuranceSecondary.payerName': 'Insurance Secondary - Payer Name';
    readonly 'insuranceSecondary.memberId': 'Insurance Secondary - Member ID';
    readonly 'insuranceSecondary.payerId': 'Insurance Secondary - Payer ID';
    readonly 'insuranceSecondary.groupNumber': 'Insurance Secondary - Group Number';
    readonly 'insuranceSecondary.planName': 'Insurance Secondary - Plan Name';
    readonly 'insuranceSecondary.relationship': 'Insurance Secondary - Relationship';
    readonly 'insuranceSecondary.eligibility': 'Insurance Secondary - Eligibility';
    readonly 'insuranceSecondary.status': 'Insurance Secondary - Status';
    readonly 'insuranceSecondary.payerType': 'Insurance Secondary - Payer Type';
    readonly 'insuranceSecondary.startDate': 'Insurance Secondary - Start Date';
};
export declare const READONLY_ENDUSER_FIELDS_TO_DISPLAY_NAME: {
    recentFormSubmittedAt: string;
    recentEventBookedAt: string;
    recentOutboundCallAt: string;
    recentInboundCallAt: string;
    recentOutboundChatAt: string;
    recentInboundChatAt: string;
    recentOutboundSMSAt: string;
    recentInboundSMSAt: string;
    recentOutboundEmailAt: string;
    recentInboundEmailAt: string;
};
export declare const ENDUSER_FIELD_TYPES: { [K in EnduserField | 'Insurance' | 'preferredPharmacy']: FormFieldType[]; };
export declare const PRIMARY_HEX = "#1564bf";
export declare const SECONDARY_HEX = "#1c4378";
export declare const ERROR_HEX = "#bf2c15";
export declare const WARNING_HEX = "#bfab15";
export declare const ADMIN_ROLE = "Admin";
export declare const BUSINESS_TYPE = "Business";
export declare const CREATOR_ONLY_ACCESS = "creatorOnly";
export declare const DEFAULT_OPERATIONS: {
    [K in Operation]: {
        title?: string;
        description?: string;
        sideEffects?: [];
    };
};
export declare const ACCESS_ACTION_FOR_OPERATION: {
    [K in Operation]: AccessAction;
};
export declare const PLACEHOLDER_ID = "60398bb15da8abef87ef41f5";
export declare const USER_SESSION_TYPE = "user";
export declare const ENDUSER_SESSION_TYPE = "enduser";
export declare const SECONDS_IN_ONE_YEAR = 31560000;
export declare const UNSEARCHABLE_FIELDS: string[];
export declare const QUESTION_GROUP_VALUE_PLACEHOLDER = "_question_group";
export declare const MM_DD_YYYY_REGEX: RegExp;
export declare const GOOGLE_INTEGRATIONS_TITLE = "Google";
export declare const PAGER_DUTY_TITLE = "Pager Duty";
export declare const SMART_METER_TITLE = "Smart Meter";
export declare const DR_CHRONO_INTEGRATIONS_TITLE = "Dr. Chrono";
export declare const DR_CHRONO_REDIRECT_URI_ENDING = "/dr-chrono-oauth2-verify";
export declare const SQUARE_INTEGRATIONS_TITLE = "Square";
export declare const SQUARE_REDIRECT_URI_ENDING = "/square-oauth2-verify";
export declare const DIALPAD_INTEGRATIONS_TITLE = "DialPad";
export declare const DIALPAD_REDIRECT_URI_ENDING = "/dialpad-oauth2-verify";
export declare const OUTLOOK_INTEGRATIONS_TITLE = "Outlook";
export declare const MICROSOFT_INTEGRATIONS_TITLE = "Microsoft";
export declare const OUTLOOK_REDIRECT_URI_ENDING = "/outlook-oauth2-verify";
export declare const MICROSOFT_OIDC_URI_ENDING = "/microsoft-oidc-verify";
export declare const OKTA_OIDC_URI_ENDING = "/okta-oidc-verify";
export declare const OKTA_INTEGRATIONS_TITLE = "Okta";
export declare const ZOOM_TITLE = "Zoom";
export declare const ZOOM_URI_ENDING = "/zoom-oauth2-verify";
export declare const OPENAI_TITLE = "OpenAI";
export declare const HEALTHIE_TITLE = "Healthie";
export declare const ITERABLE_TITLE = "Iterable";
export declare const MEDPLUM_TITLE = "Medplum";
export declare const PHOTON_TITLE = "Photon Health";
export declare const VITAL_TITLE = "Vital";
export declare const ELATION_TITLE = "Elation";
export declare const ZUS_TITLE = "Zus";
export declare const OPEN_LOOP_TITLE = "OpenLoop";
export declare const SEASON_TITLE = "Season";
export declare const WELLE_TITLE = "Welle";
export declare const CANVAS_TITLE = "Canvas";
export declare const MFAX_TITLE = "mFax";
export declare const CANDID_TITLE = "Candid";
export declare const STEDI_TITLE = "Stedi";
export declare const STEDI_REDIRECT_URI_ENDING = "/stedi-oauth2-verify";
export declare const ATHENA_TITLE = "athenahealth";
export declare const SUPERDIAL_TITLE = "SuperDial";
export declare const DOSESPOT_TITLE = "DoseSpot";
export declare const SCRIPTSURE_TITLE = "ScriptSure";
export declare const USDA_TITLE = "USDA";
export declare const ACTIVE_CAMPAIGN_TITLE = "ActiveCampaign";
export declare const ZENDESK_INTEGRATIONS_TITLE = "Zendesk";
export declare const INTEGRATION_SENSITIVE_FIELDS: readonly ['authentication', 'webhooksSecret', 'fhirClientId', 'fhirClientSecret', 'fhirAccessToken'];
export declare const ZENDESK_REDIRECT_URI_ENDING = "/zendesk-oauth2-verify";
export declare const FULLSCRIPT_INTEGRATIONS_TITLE = "Fullscript";
export declare const FULLSCRIPT_REDIRECT_URI_ENDING = "/fullscript-oauth2-verify";
export declare const STRIPE_TITLE = "Stripe";
export declare const EMOTII_TITLE = "Emotii";
export declare const DEVELOP_HEALTH_TITLE = "Develop Health";
export declare const KENDRA_TITLE = "Kendra";
export declare const CHARGEBEE_TITLE = "Chargebee";
export declare const CUSTOMER_IO_TITLE = "Customer IO";
export declare const PUPPETEER_TITLE = "Puppeteer";
export declare const BELUGA_TITLE = "Beluga";
export declare const METRIPORT_TITLE = "Metriport";
export declare const PAUBOX_TITLE = "Paubox";
export declare const BRIDGE_TITLE = "Bridge";
export declare const MD_INTEGRATIONS_TITLE = "MD Integrations";
export declare const VITL_TITLE = "VITL";
export declare const MDI_FLAG_ALL_ANSWERS = "*";
export declare const MDI_FILE_TYPES: readonly ['document', 'review', 'other', 'insurance-policy', 'contract', 'driver-license', 'lab-result', 'photo', 'av-video', 'full-body-photo', 'back-photo', 'face-photo', 'avatar-photo', 'ipledge-document', 'auth-form'];
export type MDIFileType = typeof MDI_FILE_TYPES[number];
export declare const GENERIC_INTEGRATIONS: string[];
export declare const ORGANIZATION_WIDE_INTEGRATIONS: string[];
export declare const ORGANIZATION_WIDE_INTEGRATION_TITLES: readonly string[];
export declare const ORGANIZATION_WIDE_INTEGRATION_ADMIN_FIELDS: readonly ['title', 'authentication', 'webhooksSecret', 'environment', 'tenantId'];
export declare const ONE_MINUTE_IN_MS: number;
export declare const ONE_HOUR_IN_MS: number;
export declare const ONE_DAY_IN_MS: number;
export declare const ONE_WEEK_IN_MS: number;
export declare const EMAIL_SYNC_FREQUENCY_IN_MS: number;
export declare const UNIQUENESS_VIOLATION = "Uniqueness Violation";
export declare const ALL_ACCESS: AccessType;
export declare const ASSIGNED_ACCESS: AccessType;
export declare const DEFAULT_ACCESS: AccessType;
export declare const NO_ACCESS: AccessType;
export declare const FULL_ACCESS: AccessForResource;
export declare const ASSIGNED_AND_DEFAULT_ACCESS: AccessForResource;
export declare const ASSIGNED_AND_DEFAULT_ACCESS_ALL_CREATE: AccessForResource;
export declare const DEFAULT_ONLY_ACCESS: AccessForResource;
export declare const INACCESSIBLE: AccessForResource;
export declare const READ_ONLY_ALL: AccessForResource;
export declare const READ_ONLY_ASSIGNED: AccessForResource;
export declare const READ_ONLY_DEFAULT: AccessForResource;
export declare const PROVIDER_PERMISSIONS: AccessPermissions;
export declare const ADMIN_PERMISSIONS: AccessPermissions;
export declare const PORTAL_DEFAULT_LANDING_TITLE = "Your Portal";
export declare const PORTAL_DEFAULT_LOGIN_TITLE = "Welcome back!";
export declare const PORTAL_DEFAULT_LOGIN_DESCRIPTION = "Log in to your account.";
export declare const PORTAL_DEFAULT_REGISTER_TITLE = "Getting Started";
export declare const PORTAL_DEFAULT_REGISTER_DESCRIPTION = "Let's create your account.";
/**
 * The one piece of patient copy for organization.settings.endusers.disablePhoneLogin. Shared rather
 * than written out twice because the ticket pins it verbatim in three places: the 403 body from
 * begin_login_flow and send_otp, the portal's inline login error (which renders that 403 body), and
 * the message an email-less patient sees at the OTP step, which the portal produces on its own.
 */
export declare const PHONE_LOGIN_DISABLED_MESSAGE = "Please sign in with your email address.";
export declare const CPT_CODES: {
    code: string;
    label: string;
}[];
export declare const HELPDESK_TICKET_CLOSE_REASONS: string[];
export declare const AUTOMATED_ACTION_LOCK_TIMEOUT_MS: number;
export declare const AUTOMATED_ACTION_CANCEL_REASONS: readonly ['Removed by User', 'Restarted in Journey', 'Form Submission', 'Incoming Communication', 'Removed by Automation', 'Journey Deleted', 'Restored from Deletion'];
export declare const RELATIONSHIP_TYPES: ("Care Partner" | "Care Recipient" | "Caregiver" | "Child" | "Emergency Contact" | "Emergency Contact For" | "Grandchild" | "Grandparent" | "Parent" | "Partner" | "Power of Attorney" | "Power of Attorney For" | "Referred Patient" | "Referring Provider" | "Relates To" | "Sibling" | "Spouse")[];
export declare const get_inverse_relationship_type: (type: EnduserRelationship['type']) => EnduserRelationship['type'];
export declare const INSURANCE_RELATIONSHIPS_TO_CODE: {
    [K in InsuranceRelationship]: number | string;
};
export declare const INSURANCE_RELATIONSHIPS: InsuranceRelationship[];
export declare const INSURANCE_RELATIONSHIPS_ALPHABETICAL: InsuranceRelationship[];
export declare const INSURANCE_RELATIONSHIPS_CANVAS_MAPPING: {
    [K in InsuranceRelationship]?: string;
};
export declare const INSURANCE_RELATIONSHIPS_CANVAS: InsuranceRelationship[];
export declare const TELLESCOPE_GENDERS: TellescopeGender[];
export declare const VITAL_RANGE_CLASSIFICATIONS: string[];
export declare const VITAL_UNITS_INFO: Record<string, {
    label: string;
}>;
export declare const VITAL_UNITS: string[];
export declare const WEIGHT_UNITS: string[];
export declare const CANDID_MODIFIERS: string[];
export declare const DAYS_OF_WEEK_STARTING_SUNDAY: string[];
export declare const CURRENT_POLICY_VERION = "v2.0";
export declare const BUILT_INS_FOR_SET_FIELDS: (keyof Enduser)[];
export declare const BUILT_IN_BOOLEANS_FOR_SET_FIELDS: (keyof Enduser)[];
export declare const HEALTHIE_FORCE_SYNC_FIELD = "Healthie Force Sync";
export declare const DOCUMENT_REFERENCE_CODINGS: {
    system: string;
    code: string;
}[];
export declare const DOCUMENT_TYPE_CODINGS: {
    system: string;
    code: string;
    display: string;
}[];
export declare const PORTAL_PAGES_HIDDEN_BY_DEFAULT: string[];
export declare const USER_PERSONAL_EMAIL_OVERRIDE = "personal@tellescope.com";
export declare const TELLESCOPE_PORTAL_SOURCE = "Tellescope Portal";
export type AthenaDocumentType = ("admin" | "clinicaldocument" | "imagingresult" | "labresult" | "medicalrecord" | "phonemessage" | "physicianauth");
export declare const ATHENA_DOCUMENT_TYPES_TO_DISPLAY: {
    [key in AthenaDocumentType]: {
        display: string;
        subclasses: string[];
        sources: string[];
    };
};
export declare const DEFAULT_CALL_SUMMARY_PROMPT = "Summarize this phone call transcription. Include the key topics discussed, any action items or follow-ups mentioned, and the overall outcome of the call. Keep the summary concise (2-4 paragraphs).";
export declare const DEFAULT_CALL_SUMMARY_MAX_TOKENS = 500;
export declare const MAX_AI_SUMMARY_INPUT_TOKENS = 150000;
export declare const AI_SUMMARY_CACHE_TTL_MS: number;
export declare const DEFAULT_AI_SUMMARY_DATA_SOURCE_LIMIT = 25;
export declare const DEFAULT_AI_SUMMARY_MAX_OUTPUT_TOKENS = 600;
export declare const MAX_AI_SUMMARY_DATA_SOURCES = 25;
export declare const MAX_AI_SUMMARY_RECORD_CHARS = 8000;
export declare const MAX_AI_SUMMARY_CHAT_ROOMS = 100;
export declare const AI_SUMMARY_DATE_FIDELITY_INSTRUCTION: string;
export declare const DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT = 100;
export declare const SELECTABLE_AI_MODELS: readonly ['Claude Sonnet 5.5', 'Claude Opus 5.5', 'Claude Sonnet 5', 'Claude Opus 5', 'Claude Opus 4.8'];
export type SelectableAIModel = (typeof SELECTABLE_AI_MODELS)[number];
export declare const DEFAULT_AI_MODEL: SelectableAIModel;
export declare const EXAMPLE_AI_SUMMARY_PROMPT = "Summarize this patient's recent activity in 4-6 bullet points.\nFocus on changes since their last visit, current medications, recent symptoms or\ncomplaints, and any outstanding follow-ups. Keep clinical and concise.";
export declare const EXAMPLE_FORM_RESPONSE_SUMMARY_PROMPT = "Summarize what this patient reported on this form in 3-5 bullet points.\nLead with anything clinically urgent, then symptoms and their severity, then\nmedications and allergies mentioned. Note explicitly if a required answer was\nleft blank. Keep it factual \u2014 do not infer beyond what was answered.";
export declare const EXAMPLE_AI_SUGGESTED_REPLY_PROMPT = "Draft a warm, concise reply to the patient's message. Answer their question\ndirectly using the reference content and templates provided. Keep it to a short\nparagraph, avoid clinical advice we haven't already approved in writing, and\nclose by inviting them to reply if they need anything else.";
export declare const T2_TEMPLATE_EDITOR_STATE = "TELLESCOPE_2_TEMPLATE_EDITOR";
/******************************* Voice Agent (Phone Tree 'AI Agent' node) *******************************/
export declare const VOICE_AGENT_CONVERSATION_TYPE = "voice_agent";
export declare const DEFAULT_VOICE_AGENT_GREETING = "Hello! How can I help you today?";
export declare const SMS_AGENT_CONVERSATION_TYPE = "sms_agent";
export declare const SMS_AGENT_FORM_RESPONSE_SOURCE = "AI Text Agent";
export declare const VOICE_FORM_SUPPORTED_FIELD_TYPES: readonly ['string', 'stringLong', 'email', 'phone', 'multiple_choice', 'Dropdown', 'number', 'rating', 'date', 'dateString'];
export declare const VOICE_AGENT_FORM_RESPONSE_SOURCE = "AI Voice Agent";
export declare const SYSTEM_REVIEWER_ID = "system";
/** Durable state of a server-side agent loop over one ai_conversation (claim_run, save_run,
 *  get_run, cancel_run). `pause` and `state` are opaque JSON strings the API never parses. */
export declare const AI_CONVERSATION_RUN_PHASES: readonly ['idle', 'running', 'awaiting_approval', 'awaiting_answer', 'error'];
export declare const AI_CONVERSATION_RUN_PAUSE_MAX_LENGTH = 100000;
export declare const AI_CONVERSATION_RUN_STATE_MAX_LENGTH = 2000000;
export declare const AI_CONVERSATION_RUN_LEASE_SECONDS_MIN = 30;
export declare const AI_CONVERSATION_RUN_LEASE_SECONDS_MAX = 900;
export declare const AI_CONVERSATION_RUN_LEASE_SECONDS_DEFAULT = 120;
/** a run document is deleted this long after its last write */
export declare const AI_CONVERSATION_RUN_TTL_DAYS = 30;
/** Opaque JSON blob caps. Generous on purpose: a real agent definition carries its whole tool set
 *  and prompt, and a truncated one is unusable. 25 MB is the body-parser limit above both. */
export declare const AI_DOCUMENT_DEFINITION_MAX_LENGTH = 2000000;
export declare const AI_DOCUMENT_CARD_MAX_LENGTH = 2000;
/**
 * ai_documents fields that are legal ONLY when `kind === 'agent'`; sending any of them on a
 * document of any other kind is a 400 (the relationship constraint in schema.ts).
 *
 * Shared with the API so the endpoint and the schema constraint can never disagree about the set.
 */
export declare const AI_DOCUMENT_GOVERNANCE_FIELDS: readonly ["runAsUserId", "approverUserIds", "maxCredits", "autopilotEnabled", "scheduleCron"];
/**
 * Page size for ai_document_versions reads.
 *
 * Far below the platform's 100/1000 because each record carries a `definition` of up to
 * AI_DOCUMENT_DEFINITION_MAX_LENGTH characters. At the platform default one page would be ~200 MB of
 * JSON assembled in a single worker, and at the platform maximum ~2 GB — an out-of-memory stall
 * rather than a slow query. 20 bounds the worst case at ~40 MB (and a realistic ~100 KB definition
 * at ~2 MB), the same order as the 25 MB body-parser limit. Longer histories page with `lastId`.
 *
 * It is applied at all THREE entry points that decide a page size, because the obvious one is not
 * the only one: the `limit` parameter (validated against the model's readManyLimit), `ids` on
 * readMany (whose length becomes the limit, and is NOT validated against it), and the
 * `/bulk-read` endpoint (same). Capping only `limit` would leave the other two returning up to
 * 1,000 records, which is the exact scenario above.
 */
export declare const AI_DOCUMENT_VERSIONS_PAGE_LIMIT = 20;
/**
 * Models whose readMany page size is capped BELOW the platform's defaults, because one record is
 * large enough that an ordinary page is a memory problem rather than a slow query.
 *
 * api/v1/api.ts passes it to createDefaultEndpoints as the readManyLimit an explicit `limit` is
 * validated against, and database.ts's default_page_limit applies it to a caller that sends no
 * limit at all. Exported so clients can size their pages to it: a request for more is refused with
 * a 400, not truncated, so a client sending a default of 500 against a model capped at 20 gets
 * nothing back, not 20 records.
 */
export declare const MODEL_READ_MANY_LIMITS: Partial<Record<ModelName, number>>;
/** The one `kind` the server itself branches on. Every other slug is opaque to the backend. */
export declare const AI_DOCUMENT_AGENT_KIND = "agent";
//# sourceMappingURL=constants.d.ts.map