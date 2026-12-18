import { ObjectId } from "@tellescope/utilities";
import { CUD as CUDType, CustomUpdateOptions, Indexable, JSONType } from "@tellescope/types-utilities";
import { FilterType, CustomField, Preference, JourneyState, JourneyStatePriority, EmailEncoding, ChatRoomType, AccountType, MessageTemplateType, MeetingStatus, SessionType, AttendeeInfo, MeetingInfo, VideoCallParticipantEvent, CUDSubscription, FormField, AutomationEventType, AutomationActionType, FormResponseAutomationEvent, AutomationForMessage, AutomatedActionStatus, ChatAttachment, FormFieldType, FormResponseValue, MessageTemplateMode, AtJourneyStateAutomationCondition, ChatRoomUserInfo, RelatedRecord, FormResponseSignatureAudit, SearchOptions, AfterActionAutomationEvent, OnJourneyStartAutomationEvent, UnitOfTime, FormUnsubmittedEvent, CancelCondition, FormSubmitCancellationConditionInfo, NotificationPreference, ObservationCategory, ObservationStatusCode, ObservationValue, ObservationComponent, TicketCompletedAutomationEvent, FormResponseValueAnswer, PreviousFormFieldAfter, PreviousFormFieldRoot, FormResponseAnswerEmail, FormResponseAnswerFile, FormResponseAnswerMultipleChoice, FormResponseAnswerNumber, FormResponseAnswerPhone, FormResponseAnswerString, FormResponseAnswerSignature, OrganizationTheme, ManagedContentRecordType, FlowchartUI, PreviousFormFieldEquals, IntegrationAuthentication, FormResponseAnswerRating, FormResponseAnswerDate, FormResponseAnswerRanking, FormFieldOptions, BlockType, Block, PortalSettings, DatabaseRecordFieldType, OrganizationAccess, CalendarEventReminderNotificationInfo, PortalPage, PortalBlockType, PortalBlockForType, EnduserFormResponseForEvent, StateCredentialInfo, BaseAvailabilityBlock, CalendarEventLimit, WeeklyAvailability, MonthlyRestriction, Timezone, FormType, FormResponseAnswerStringLong, ManagedContentRecordAssignmentType, GenericAttachment, CommunicationsChannel, AccessPermissions, AccessForResource, AccessType, OrganizationLimits, OrganizationSettings, GenericQuantityWithUnit, CustomEnduserFieldType, CustomEnduserFields, FormResponseAnswerDateString, TellescopeGender, AppointmentTerm, Currency, PaymentProcessor, FormsUnsubmittedEvent, FormResponsesAutomationEvent, JourneyContext, AnalyticsQueryType, AnalyticsQueryForType, DateRange, FormResponseAnswerGroup, FormResponseAnswerDescription, FormResponseAnswerTable, TableInputChoices, TableInputChoiceType, CalendarEventPortalSettings, AvailabilityBlock, IndexUpdate, FormResponseAnswerAddress, ListQueryQualifier, AutomationTriggerEventType, AutomationTriggerActionType, EnduserListField, ListItemMutation, AutomationTriggerStatus, EnduserBuiltInField, AnalyticsQueryResultValue, AnalyticsQueryRange, SuperbillPatientInfo, SuperbillLineItem, AnalyticsFrameType, VideoIntegrationType, VALID_STATES, ScheduledJourney, FormScoring, EmbeddingType, UserCallRoutingBehavior, UserUIRestrictions, PortalSchemaRestrictions, ExternalChatGPTMessage, FormResponseAnswerTime, CustomDashboardBlock, Insurance, EnduserFieldSetter, PhoneTreeNode, Enduser, FormResponseAnswerStripe, PhoneTreeEnduserCondition, WaitForTriggerAutomationEvent, FormResponseAnswerDropdown, ListOfStringsWithQualifier, FormResponseAnswerFiles, FormResponseAnswerDatabaseSelect, FormResponseAnswerMedications, Language, TableViewColumn, FormFieldCalloutCondition, EnduserReportQuery, FormResponsesReportQuery, TicketSnooze, FormResponseAnswerRelatedContacts, PreviousFormCompoundLogic, GroupMMSMessage, GroupMMSUserState, ImageAttachment, SortingField, TicketReminder, EnduserInsurance, Pharmacy, FormResponseAnswerInsurance, FormResponseAnswerBridgeEligibility, FormResponseAnswerCandidEligibility, FormResponseAnswerStediEligibility, FormResponseAnswerPharmacySearch, DiagnosisType, Diagnosis, FormResponseAnswerAppointmentBooking, CanvasCoding, VitalConfigurationRange, SenderAssignmentStrategy, SmartMeterOrderLineItem, FormFieldFeedback, FormFieldOptionDetails, CandidProcedureCode, BasicWebhook, SyncDirection, AthenaFieldSync, AthenaSubscription, FormResponseAnswerHeight, FormResponseAnswerRedirect, FormResponseAnswerHiddenValue, LabeledField, FieldMapping, AnalyticsFrameGroupingCategory, FormResponseAnswerEmotii, BookingRestrictions, EnduserDiagnosis, EnduserProgram, RecordProgram, OrganizationProgram, FromPhoneRule, FormResponseAnswerAllergies, FormResponseAnswerConditions, FormResponseAnswerRichText, FormResponseAnswerChargebee, FormResponseAnswerBelugaPatientPreference, RecentViewer, OnCallOutcomeAutomationEvent, FormResponseAnswerTimezone, OutOfOfficeBlock, UserOutOfOffice, OnAIDecisionAutomationEvent, OnAIConversationOutcomeAutomationEvent, OnErrorAutomationEvent, AIContextSource, AgentMessageInput, AgentToolChoice, AgentToolInput, AgentTextBlock, AISummaryConfiguration, AISummaryDataSource, AISummaryDataSourceConfig, LinkedAccountAccessEntry, StripeCheckoutItem, ChargebeeCheckoutItem, ChargebeeCustomerIdEntry } from "@tellescope/types-models";
import { UserDisplayInfo } from "@tellescope/types-client";
export declare const { isDate, isEmail, isMobilePhone, isSlug, isMongoId, isMimeType, isURL, }: typeof import("validator");
import { ACTIVE_CAMPAIGN_TITLE, ATHENA_TITLE, BRIDGE_TITLE, CANDID_TITLE, CANVAS_TITLE, DEVELOP_HEALTH_TITLE, DOSESPOT_TITLE, EMOTII_TITLE, FULLSCRIPT_INTEGRATIONS_TITLE, MFAX_TITLE, OUTLOOK_INTEGRATIONS_TITLE, PAGER_DUTY_TITLE, SMART_METER_TITLE, STEDI_TITLE, SQUARE_INTEGRATIONS_TITLE, STRIPE_TITLE, ZENDESK_INTEGRATIONS_TITLE, ZOOM_TITLE, ZUS_TITLE } from "@tellescope/constants";
export interface ValidatorOptions {
    maxLength?: number;
    minLength?: number;
    shouldTruncate?: boolean;
    toLower?: boolean;
    isOptional?: boolean;
    emptyStringOk?: boolean;
    emptyListOk?: boolean;
    nullOk?: boolean;
    isObject?: boolean;
    isNumber?: boolean;
    listOf?: boolean;
    isBoolean?: boolean;
    errorMessage?: string;
    trim?: boolean;
    unique?: boolean;
    field?: string;
    escapeHTML?: boolean;
    sanitizeUserHTML?: boolean;
}
export interface ValidatorOptionsForValue extends ValidatorOptions {
    listOf?: false;
}
export interface ValidatorOptionsForList extends ValidatorOptions {
    listOf: true;
}
export type ValidatorOptionsUnion = ValidatorOptionsForValue | ValidatorOptionsForList;
export type EscapeWithOptions<R = any> = (o: ValidatorOptions) => (v: JSONType) => R;
export type EscapeFunction<R = any> = (v: JSONType) => R;
export type EscapeToList<R = any> = EscapeFunction<R[]>;
export type EscapeBuilder<R = any> = {
    (o?: ValidatorOptionsForValue): EscapeFunction<R>;
    (o?: ValidatorOptionsForList): EscapeFunction<R[]>;
};
export type ComplexEscapeBuilder<C, R = any> = (customization: C) => EscapeBuilder<R>;
export type ValidatorDefinition<R = any> = {
    validate: EscapeBuilder<R>;
    getType: () => string | object;
    getExample: () => string | number | boolean | object;
};
export type ValidatorBuilder<R = any, C = {}> = (options: ValidatorOptions & C) => ValidatorDefinition<R>;
export type InputValues<T> = {
    [K in keyof T]: JSONType;
};
export type InputValidation<T> = {
    [K in keyof T]: ValidatorDefinition;
};
export type InputValidationOld<T> = {
    [K in keyof T]: EscapeFunction;
};
export declare const MAX_FILE_SIZE = 1000000000;
type BuildValidator_T = {
    (escapeFunction: EscapeFunction, options: ValidatorOptionsForList): EscapeToList;
    (escapeFunction: EscapeFunction, options: ValidatorOptionsForValue): EscapeFunction;
};
export declare const build_validator: BuildValidator_T;
export declare const fieldsToValidationOld: <T>(fs: { [K in keyof T]: {
    validator: ValidatorDefinition;
    required?: boolean;
}; }) => InputValidationOld<T>;
export declare const binaryOrValidator: <A, B>(f1: EscapeFunction<A>, f2: EscapeFunction<B>) => EscapeBuilder<A | B>;
export declare const orValidator: <T>(validators: { [K in keyof T]: ValidatorDefinition<T[K]>; }, _o?: {
    isNumber?: boolean;
    isOptional?: boolean;
}) => ValidatorDefinition<T[keyof T]>;
export declare const filterCommandsValidator: EscapeBuilder<FilterType>;
export declare const convertCommand: (key: string, value: any) => {
    $exists: any;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt: any;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte: any;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt: any;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte: any;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all: any;
    $in?: undefined;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in: any;
    $nin?: undefined;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin: any;
    $ne?: undefined;
} | {
    $exists?: undefined;
    $lt?: undefined;
    $lte?: undefined;
    $gt?: undefined;
    $gte?: undefined;
    $all?: undefined;
    $in?: undefined;
    $nin?: undefined;
    $ne: any;
} | null;
export declare const convertCommands: (operators: Indexable<any>) => Indexable<any>;
interface ObjectOptions {
    emptyOk?: boolean;
    isOptional?: boolean;
    throwOnUnrecognizedField?: boolean;
    inputModifier?: (i: any) => any;
}
export declare const objectValidatorOld: <T extends object>(i: InputValidationOld<Required<T>>, objectOptions?: ObjectOptions) => EscapeBuilder<T>;
export declare const listValidatorOld: <T>(b: EscapeFunction<T>) => EscapeBuilder<T[]>;
export declare const objectValidator: <T extends object | undefined>(i: InputValidation<Required<T>>, objectOptions?: ObjectOptions) => ValidatorDefinition<T>;
export declare const listOfObjectsValidator: <T extends object>(i: InputValidation<Required<T>>, objectOptions?: {
    emptyOk: boolean;
}) => ValidatorDefinition<T[]>;
export declare const objectAnyFieldsValidator: <T>(valueValidator?: ValidatorDefinition<T>) => ValidatorDefinition<Indexable<T>>;
export declare const objectAnyFieldsAnyValuesValidator: ValidatorDefinition<Indexable<unknown>>;
export declare const basicFilterValidator: ValidatorDefinition<Indexable<any>>;
export declare const compoundFilterValidator: ValidatorDefinition<Indexable<any>>;
export declare const optionalEmptyObjectValidator: ValidatorDefinition<object>;
export declare const optionalAnyObjectValidator: ValidatorDefinition<object>;
export declare const escapeString: EscapeWithOptions<string>;
export declare const stringValidator: ValidatorDefinition<string>;
export declare const stringValidatorOptional: ValidatorDefinition<string>;
export declare const stringValidatorOptionalEmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator5000OptionalEmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator100: ValidatorDefinition<string>;
export declare const stringValidator100Optional: ValidatorDefinition<string>;
export declare const stringValidator100EscapeHTML: ValidatorDefinition<string>;
export declare const stringValidator105: ValidatorDefinition<string>;
export declare const stringValidator210: ValidatorDefinition<string>;
export declare const stringValidator250: ValidatorDefinition<string>;
export declare const stringValidator1000: ValidatorDefinition<string>;
export declare const stringValidator1000Optional: ValidatorDefinition<string>;
export declare const stringValidator5000: ValidatorDefinition<string>;
export declare const stringValidator20000ptional: ValidatorDefinition<string>;
export declare const stringValidator5000EmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator5000Optional: ValidatorDefinition<string>;
export declare const stringValidator25000: ValidatorDefinition<string>;
export declare const stringValidator100000: ValidatorDefinition<string>;
export declare const stringValidator100000EmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator100000OptionalEmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator100000OptionalEmptyOkayEscapeHTML: ValidatorDefinition<string>;
export declare const stringValidator25000OptionalEmptyOkay: ValidatorDefinition<string>;
export declare const stringValidator30000RichTextHTML: ValidatorDefinition<string>;
export declare const stringValidator25000EmptyOkay: ValidatorDefinition<string>;
export declare const SMSMessageValidator: ValidatorDefinition<string>;
/**
 * An opaque JSON string: stored verbatim, parsed only to check it is well-formed.
 *
 * Used for the ai_documents `card` and ai_document_versions `definition` blobs. The front end owns
 * the shape; storing the STRING rather than a typed object is deliberate, because a definition's
 * object keys are tool identifiers like `namespace.tool`, and Mongo reads a dot inside a `$set` key
 * as a path separator.
 *
 * Three things here are load-bearing:
 *
 *  1. `isObject` stays FALSE. build_validator's `isObject: true` branch JSON.parses the value and
 *     REPLACES it with the parsed object, so the field would reach Mongo as an object — exactly
 *     what this validator exists to avoid. The parse-check below is done by hand instead, the same
 *     way agentSystemValidator does it.
 *  2. `maxLength` is passed through explicitly. The option is `maxLength` (not `maxChars`) and
 *     defaults to DEFAULT_MAX_LENGTH (50,000), so a real definition would 400 without it.
 *  3. The length check happens HERE, before build_validator's generic one, because that one
 *     interpolates the entire value into its error message — a 2 MB definition would come back as
 *     a 2 MB error body and be written to the logs.
 */
export declare const jsonStringValidator: ({ maxLength, label }: {
    maxLength: number;
    label?: string;
}) => ValidatorDefinition<string>;
/** `^[a-z][a-z0-9-]{0,49}$` — a free slug, NOT an enum, so the front end can introduce a new kind
 *  of ai_document without a backend deploy. The server branches on exactly one value, 'agent'. */
export declare const AI_DOCUMENT_KIND_REGEX: RegExp;
export declare const aiDocumentKindValidator: ValidatorDefinition<string>;
export declare const listValidator: <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList) => ValidatorDefinition<T[]>;
export declare const listValidatorEmptyOk: <T>(b: ValidatorDefinition<T>, o?: ValidatorOptions) => ValidatorDefinition<T[]>;
export declare const listValidatorOptionalOrEmptyOk: <T>(b: ValidatorDefinition<T>, o?: ValidatorOptions) => ValidatorDefinition<T[]>;
export declare const listValidatorUnique: <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList) => ValidatorDefinition<T[]>;
export declare const listValidatorUniqueEmptyOkay: <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList) => ValidatorDefinition<T[]>;
export declare const listValidatorUniqueOptionalEmptyOkay: <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList) => ValidatorDefinition<T[]>;
export declare const listOfStringsValidator: ValidatorDefinition<string[]>;
export declare const listOfStringsValidatorOptionalOrEmptyOk: ValidatorDefinition<string[]>;
export declare const listOfStringsValidatorEmptyOk: ValidatorDefinition<string[]>;
export declare const listOfStringsValidatorUniqueOptionalOrEmptyOkay: ValidatorDefinition<string[]>;
export declare const listOfObjectAnyFieldsAnyValuesValidator: ValidatorDefinition<Indexable<unknown>[]>;
export declare const listOfUniqueStringsValidatorEmptyOk: ValidatorDefinition<string[]>;
export declare const booleanValidatorBuilder: ValidatorBuilder<boolean>;
export declare const booleanValidator: ValidatorDefinition<boolean>;
export declare const booleanValidatorOptional: ValidatorDefinition<boolean>;
export declare const escapeMongoId: EscapeFunction<string>;
export declare const mongoIdValidator: ValidatorDefinition<ObjectId>;
export declare const buildMongoIdStringValidator: ValidatorBuilder<string>;
export declare const nullValidator: EscapeBuilder<null>;
export declare const stringReadonlyValidator: ValidatorDefinition<string>;
export declare const mongoIdRequired: EscapeFunction<ObjectId>;
export declare const mongoIdOptional: EscapeFunction<ObjectId>;
export declare const listOfMongoIdValidator: ValidatorDefinition<ObjectId[]>;
export declare const mongoIdStringRequired: ValidatorDefinition<string>;
export declare const mongoIdStringOptional: ValidatorDefinition<string>;
export declare const listOfMongoIdStringValidator: ValidatorDefinition<string[]>;
export declare const listOfMongoIdStringValidatorOptional: ValidatorDefinition<string[]>;
export declare const listOfMongoIdStringValidatorEmptyOk: ValidatorDefinition<string[]>;
export declare const listOfMongoIdStringValidatorOptionalOrEmptyOk: ValidatorDefinition<string[]>;
export declare const sharedWithOrganizationIdsValidator: ValidatorDefinition<string[][]>;
export declare const listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk: ValidatorDefinition<string[][]>;
/**
 * The `isSlug` check that validator 13.11.0 applied, inlined verbatim.
 *
 * Production has always validated Organization `subdomain` with this exact pattern, and this is a
 * dependency upgrade, so the accept-set must not move: it keeps "Acme", "My-Org" and "demo_org_1"
 * valid, and — deliberately — also keeps accepting values that are NOT really valid DNS labels
 * ("acme.health", "org/sub", "my@org", "caf\u00e9", 64+ characters). Tightening that is a separate,
 * API-visible decision.
 *
 * Inlined rather than left as `isSlug(s)` because validator 13.15.35 narrowed the pattern to
 * lowercase-only with alphanumeric ends, which would start rejecting mixed-case subdomains that
 * customers already have, and would newly accept 1- and 2-character slugs that the UI has always
 * refused. Unlike `isDate`, this one is a genuine behavior change in the upgrade, so it is pinned
 * here. Verified identical to 13.11.0's `isSlug` across 24 inputs; regex, so timezone-independent.
 *
 * If the DNS-label tightening is wanted later, it needs its own PR plus a check of existing
 * `organizations.subdomain` values.
 *
 * Exported so the webapp's client-side check uses the same pattern: its bundled `isSlug` would
 * otherwise move to 13.15.35's stricter one and start rejecting subdomains the API still accepts.
 */
export declare const SUBDOMAIN_SLUG_REGEX: RegExp;
export declare const slugValidator: ValidatorDefinition<string>;
export declare const first_letter_capitalized: (s?: string) => string;
export declare const escape_name: (namestring: string) => string;
export declare const nameValidator: ValidatorDefinition<string>;
export declare const emailValidator: ValidatorDefinition<string>;
export declare const emailValidatorOptional: ValidatorDefinition<string>;
export declare const listOfEmailsValidatorUniqueOptionalOrEmptyOkay: ValidatorDefinition<string[]>;
export declare const emailValidatorEmptyOkay: ValidatorDefinition<string>;
export declare const numberValidatorBuilder: ValidatorBuilder<number, {
    lower: number;
    upper: number;
}>;
export declare const nonNegNumberValidator: ValidatorDefinition<number>;
export declare const nonNegNumberValidatorOptional: ValidatorDefinition<number>;
export declare const positiveNumberValidator: ValidatorDefinition<number>;
export declare const STEDI_PATIENT_CHECK_LIMIT_MAX = 1000000;
export declare const stediPatientCheckLimitValidator: ValidatorDefinition<number>;
export declare const numberValidator: ValidatorDefinition<number>;
export declare const numberValidatorOptional: ValidatorDefinition<number>;
export declare const listOfNumbersValidatorUniqueOptionalOrEmptyOkay: ValidatorDefinition<number[]>;
export declare const inclusionProjectionValidator: ValidatorDefinition<Indexable<number>>;
export declare const numberValidatorMin1Max31: ValidatorDefinition<number>;
export declare const numberValidatorMin0Max23Optional: ValidatorDefinition<number>;
export declare const numberValidatorMin0Max59Optional: ValidatorDefinition<number>;
export declare const externalIdNumberValidator: ValidatorDefinition<number>;
export declare const externalIdNumberValidatorOptional: ValidatorDefinition<number>;
export declare const fileSizeValidator: ValidatorDefinition<number>;
export declare const numberValidatorMin1Max100Optional: ValidatorDefinition<number>;
export declare const automatedActionCancelReasonValidator: ValidatorDefinition<number>;
export declare const numberOrStringValidatorEmptyOkay: ValidatorDefinition<string | number>;
export declare const numberOrStringValidatorOptional: ValidatorDefinition<string | number>;
export declare const dateValidator: ValidatorDefinition<Date>;
export declare const dateOptionalOrEmptyStringValidator: ValidatorDefinition<Date>;
export declare const dateValidatorOptional: ValidatorDefinition<Date>;
export declare const dateRangeValidator: ValidatorDefinition<DateRange>;
export declare const dateRangeOptionalValidator: ValidatorDefinition<DateRange>;
export declare const exactMatchValidator: <T extends string | number | null>(matches: T[], options?: ValidatorOptions) => ValidatorDefinition<T>;
export declare const exactMatchValidatorOptional: <T extends string | null>(matches: T[]) => ValidatorDefinition<T>;
export declare const exactMatchListValidator: <T extends string | null>(matches: T[]) => ValidatorDefinition<T[]>;
export { VALID_STATES };
export declare const stateValidator: ValidatorDefinition<string>;
export declare const stateValidatorOptional: ValidatorDefinition<string>;
export declare const journeysValidator: ValidatorDefinition<Indexable>;
export declare const escape_phone_number: (p?: string) => string;
export declare const phoneValidator: ValidatorDefinition<string>;
export declare const phoneValidatorOptional: ValidatorDefinition<string>;
export declare const parse_phone_number: (phone?: string | null) => string | undefined;
export declare const fileTypeValidator: ValidatorDefinition<string>;
export declare const urlValidator: ValidatorDefinition<string>;
export declare const HTTPS_LINK_ERROR_MESSAGE = "Link must be an https:// URL";
export declare const httpsEmbedLinkValidatorEmptyOkay: ValidatorDefinition<string>;
export declare const httpsEmbedLinkValidatorOptional: ValidatorDefinition<string>;
export declare const sipUrlValidator: ValidatorDefinition<string>;
export declare const sipUrlValidatorOptional: ValidatorDefinition<string>;
export declare const safeBase64Validator: ValidatorDefinition<string>;
export declare const subdomainValidator: ValidatorDefinition<string>;
type FileResponse = {
    type: 'file';
    name: string;
    secureName: string;
};
export declare const fileResponseValidator: ValidatorDefinition<FileResponse>;
type SignatureResponse = {
    type: 'signature';
    signed: string | null;
    fullName: string;
};
export declare const signatureResponseValidator: ValidatorDefinition<SignatureResponse>;
export declare const labeledFieldsValidator: ValidatorDefinition<LabeledField[]>;
export declare const linkedAccountAccessEntryValidator: ValidatorDefinition<LinkedAccountAccessEntry>;
export declare const linkedAccountAccessValidator: ValidatorDefinition<LinkedAccountAccessEntry[]>;
export declare const stripeCheckoutQuantityValidator: ValidatorDefinition<number>;
export declare const stripeCheckoutItemValidator: ValidatorDefinition<StripeCheckoutItem>;
export declare const listOfStripeCheckoutItemsValidatorOptional: ValidatorDefinition<StripeCheckoutItem[]>;
export declare const chargebeeCheckoutItemValidator: ValidatorDefinition<ChargebeeCheckoutItem>;
export declare const listOfChargebeeCheckoutItemsValidator: ValidatorDefinition<ChargebeeCheckoutItem[]>;
export declare const FORM_FIELD_TYPES: FormFieldType[];
export declare const formFieldTypeValidator: ValidatorDefinition<FormFieldType>;
export declare const FORM_FIELD_VALIDATORS_BY_TYPE: {
    [K in FormFieldType | 'userEmail' | 'phoneNumber']: (value?: FormResponseValueAnswer[keyof FormResponseValueAnswer], options?: any, isOptional?: boolean) => any;
};
export declare const fieldsValidator: ValidatorDefinition<Indexable<string | CustomField>>;
export declare const preferenceValidator: ValidatorDefinition<Preference>;
export declare const updateOptionsValidator: ValidatorDefinition<CustomUpdateOptions>;
export declare const journeyStatePriorityValidator: ValidatorDefinition<JourneyStatePriority>;
export declare const journeyStateValidator: ValidatorDefinition<JourneyState>;
export declare const journeyStatesValidator: ValidatorDefinition<JourneyState[]>;
export declare const emailEncodingValidator: ValidatorDefinition<EmailEncoding>;
export declare const validateIndexable: <V>(keyValidator: EscapeFunction<string | number>, valueValidator: EscapeFunction<V>) => EscapeBuilder<{
    [index: string | number]: V;
}>;
export declare const indexableValidator: <V>(keyValidator: ValidatorDefinition<string>, valueValidator: ValidatorDefinition<V>) => ValidatorDefinition<{
    [index: string]: V;
}>;
export declare const indexableNumberValidator: <V>(keyValidator: ValidatorDefinition<number>, valueValidator: ValidatorDefinition<V>) => ValidatorDefinition<{
    [index: number]: V;
}>;
export declare const rejectionWithMessage: EscapeBuilder<undefined>;
export declare const numberToDateValidator: ValidatorDefinition<{
    [index: number]: Date;
}>;
export declare const idStringToDateValidator: ValidatorDefinition<{
    [index: string]: Date;
}>;
export declare const fieldTranslationsValidator: ValidatorDefinition<{
    [index: string]: string;
}>;
export declare const translationsValidator: ValidatorDefinition<{
    [index: string]: {
        [index: string]: string;
    };
}>;
export declare const RESERVED_INTAKE_FIELDS: string[];
export declare const INTERNAL_NAME_TO_DISPLAY_FIELD: {
    string: string;
    stringLong: string;
    file: string;
    dateString: string;
    date: string;
    rating: string;
    ranking: string;
    number: string;
    email: string;
    phone: string;
    multiple_choice: string;
    signature: string;
};
export declare const addressValidator: ValidatorDefinition<import("@tellescope/types-models").Address>;
export declare const addressOptionalValidator: ValidatorDefinition<import("@tellescope/types-models").Address>;
export declare const TELLESCOPE_GENDER: TellescopeGender[];
export declare const tellescopeGenderValidator: ValidatorDefinition<TellescopeGender>;
export declare const tellescopeGenderOptionalValidator: ValidatorDefinition<"" | TellescopeGender>;
export declare const insuranceOptionalValidator: ValidatorDefinition<EnduserInsurance>;
export declare const pharmacyValidator: ValidatorDefinition<Pharmacy>;
export declare const formResponseAnswerValidator: ValidatorDefinition<(FormResponseAnswerAddress & {
    type: "Address";
}) | (FormResponseAnswerAllergies & {
    type: "Allergies";
}) | (FormResponseAnswerAppointmentBooking & {
    type: "Appointment Booking";
}) | (FormResponseAnswerBelugaPatientPreference & {
    type: "Beluga Patient Preference";
}) | (FormResponseAnswerBridgeEligibility & {
    type: "Bridge Eligibility";
}) | (FormResponseAnswerCandidEligibility & {
    type: "Candid Eligibility";
}) | (FormResponseAnswerChargebee & {
    type: "Chargebee";
}) | (FormResponseAnswerConditions & {
    type: "Conditions";
}) | (FormResponseAnswerDatabaseSelect & {
    type: "Database Select";
}) | (FormResponseAnswerDate & {
    type: "date";
}) | (FormResponseAnswerDateString & {
    type: "dateString";
}) | (FormResponseAnswerDescription & {
    type: "description";
}) | (FormResponseAnswerDropdown & {
    type: "Dropdown";
}) | (FormResponseAnswerEmail & {
    type: "email";
}) | (FormResponseAnswerEmotii & {
    type: "Emotii";
}) | (FormResponseAnswerFile & {
    type: "file";
}) | (FormResponseAnswerFiles & {
    type: "files";
}) | (FormResponseAnswerGroup & {
    type: "Question Group";
}) | (FormResponseAnswerHeight & {
    type: "Height";
}) | (FormResponseAnswerHiddenValue & {
    type: "Hidden Value";
}) | (FormResponseAnswerInsurance & {
    type: "Insurance";
}) | (FormResponseAnswerMedications & {
    type: "Medications";
}) | (FormResponseAnswerMultipleChoice & {
    type: "multiple_choice";
}) | (FormResponseAnswerNumber & {
    type: "number";
}) | (FormResponseAnswerPharmacySearch & {
    type: "Pharmacy Search";
}) | (FormResponseAnswerPhone & {
    type: "phone";
}) | (FormResponseAnswerRanking & {
    type: "ranking";
}) | (FormResponseAnswerRating & {
    type: "rating";
}) | (FormResponseAnswerRedirect & {
    type: "Redirect";
}) | (FormResponseAnswerRelatedContacts & {
    type: "Related Contacts";
}) | (FormResponseAnswerRichText & {
    type: "Rich Text";
}) | (FormResponseAnswerSignature & {
    type: "signature";
}) | (FormResponseAnswerStediEligibility & {
    type: "Stedi Eligibility";
}) | (FormResponseAnswerString & {
    type: "string";
}) | (FormResponseAnswerStringLong & {
    type: "stringLong";
}) | (FormResponseAnswerStripe & {
    type: "Stripe";
}) | (FormResponseAnswerTable & {
    type: "Table Input";
}) | (FormResponseAnswerTime & {
    type: "Time";
}) | (FormResponseAnswerTimezone & {
    type: "Timezone";
})>;
export declare const mmddyyyyRegex: RegExp;
export declare const photonDisabledForEnduser: (enduser: Pick<Enduser, 'phone' | 'fname' | 'lname' | 'gender' | 'dateOfBirth'>) => boolean;
export declare const fullscriptDisabledForEnduser: (enduser: Pick<Enduser, 'email' | 'fname' | 'lname'>) => boolean;
export declare const canvasCodingValidator: ValidatorDefinition<CanvasCoding>;
export declare const canvasCodingValidatorOptional: ValidatorDefinition<CanvasCoding>;
export declare const formResponseValidator: ValidatorDefinition<FormResponseValue>;
export declare const formResponsesValidator: ValidatorDefinition<FormResponseValue[]>;
export declare const intakePhoneValidator: ValidatorDefinition<"hidden" | "optional" | "required">;
export declare const intakeDateOfBirthValidator: ValidatorDefinition<"hidden" | "optional" | "required">;
export declare const formFieldValidator: EscapeBuilder<FormField>;
export declare const listOfFormFieldsValidator: EscapeBuilder<FormField[]>;
export declare const CHAT_ROOM_TYPES: ChatRoomType[];
export declare const chatRoomTypeValidator: ValidatorDefinition<ChatRoomType>;
export declare const ACCOUNT_TYPES: AccountType[];
export declare const accountTypeValidator: ValidatorDefinition<string>;
export declare const MESSAGE_TEMPLATE_TYPES: MessageTemplateType[];
export declare const messageTemplateTypeValidator: ValidatorDefinition<MessageTemplateType>;
export declare const MEETING_STATUSES: MeetingStatus[];
export declare const meetingStatusValidator: ValidatorDefinition<MeetingStatus>;
export declare const CUD: CUDType[];
export declare const CUDStringValidator: ValidatorDefinition<CUDType>;
export declare const CUDValidator: ValidatorDefinition<CUDSubscription>;
export declare const UNITS_OF_TIME: UnitOfTime[];
export declare const UnitOfTimeValidator: ValidatorDefinition<UnitOfTime>;
export declare const WebhookSubscriptionValidator: ValidatorDefinition<{
    ai_conversations: CUDSubscription;
    ai_document_versions: CUDSubscription;
    ai_documents: CUDSubscription;
    allergy_codes: CUDSubscription;
    analytics_frames: CUDSubscription;
    api_keys: CUDSubscription;
    appointment_booking_pages: CUDSubscription;
    appointment_locations: CUDSubscription;
    automated_actions: CUDSubscription;
    automation_steps: CUDSubscription;
    automation_triggers: CUDSubscription;
    availability_blocks: CUDSubscription;
    background_errors: CUDSubscription;
    blocked_phones: CUDSubscription;
    calendar_event_RSVPs: CUDSubscription;
    calendar_event_templates: CUDSubscription;
    calendar_events: CUDSubscription;
    call_hold_queues: CUDSubscription;
    care_plans: CUDSubscription;
    chat_rooms: CUDSubscription;
    chats: CUDSubscription;
    comment_likes: CUDSubscription;
    configurations: CUDSubscription;
    custom_dashboards: CUDSubscription;
    database_records: CUDSubscription;
    databases: CUDSubscription;
    diagnosis_codes: CUDSubscription;
    email_sync_denials: CUDSubscription;
    emails: CUDSubscription;
    enduser_custom_types: CUDSubscription;
    enduser_eligibility_results: CUDSubscription;
    enduser_encounters: CUDSubscription;
    enduser_medications: CUDSubscription;
    enduser_observations: CUDSubscription;
    enduser_orders: CUDSubscription;
    enduser_problems: CUDSubscription;
    enduser_profile_views: CUDSubscription;
    enduser_status_updates: CUDSubscription;
    enduser_views: CUDSubscription;
    endusers: CUDSubscription;
    engagement_events: CUDSubscription;
    fax_logs: CUDSubscription;
    files: CUDSubscription;
    flowchart_notes: CUDSubscription;
    form_fields: CUDSubscription;
    form_groups: CUDSubscription;
    form_responses: CUDSubscription;
    forms: CUDSubscription;
    forum_posts: CUDSubscription;
    forums: CUDSubscription;
    group_mms_conversations: CUDSubscription;
    inbox_threads: CUDSubscription;
    integration_logs: CUDSubscription;
    integrations: CUDSubscription;
    journeys: CUDSubscription;
    managed_content_record_assignments: CUDSubscription;
    managed_content_records: CUDSubscription;
    meetings: CUDSubscription;
    message_template_snippets: CUDSubscription;
    notes: CUDSubscription;
    organization_payments: CUDSubscription;
    organizations: CUDSubscription;
    phone_calls: CUDSubscription;
    phone_trees: CUDSubscription;
    portal_brandings: CUDSubscription;
    portal_customizations: CUDSubscription;
    post_comments: CUDSubscription;
    post_likes: CUDSubscription;
    prescription_routes: CUDSubscription;
    products: CUDSubscription;
    purchase_credits: CUDSubscription;
    purchases: CUDSubscription;
    role_based_access_permissions: CUDSubscription;
    sms_messages: CUDSubscription;
    suggested_contacts: CUDSubscription;
    superbill_providers: CUDSubscription;
    superbills: CUDSubscription;
    table_views: CUDSubscription;
    templates: CUDSubscription;
    ticket_queues: CUDSubscription;
    ticket_templates: CUDSubscription;
    ticket_thread_comments: CUDSubscription;
    ticket_threads: CUDSubscription;
    tickets: CUDSubscription;
    time_tracks: CUDSubscription;
    user_logs: CUDSubscription;
    user_notifications: CUDSubscription;
    users: CUDSubscription;
    vital_configurations: CUDSubscription;
    waitlists: CUDSubscription;
    webhook_logs: CUDSubscription;
    webhooks: CUDSubscription;
}>;
export declare const sessionTypeValidator: ValidatorDefinition<SessionType>;
export declare const sessionTypeOrAnyoneValidatorOptional: ValidatorDefinition<"Anyone" | SessionType>;
export declare const listOfDisplayNameInfo: ValidatorDefinition<{
    fname: string;
    lname: string;
    id: string;
}[]>;
export declare const attendeeInfoValidator: ValidatorDefinition<AttendeeInfo>;
export declare const attendeeValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
    info: AttendeeInfo;
}>;
export declare const listOfAttendeesValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
    info: AttendeeInfo;
}[]>;
export declare const videoCallParticipantEventValidator: ValidatorDefinition<VideoCallParticipantEvent>;
export declare const listOfVideoCallParticipantEventsValidator: ValidatorDefinition<VideoCallParticipantEvent[]>;
export declare const meetingInfoValidator: ValidatorDefinition<{
    Meeting: MeetingInfo;
}>;
export declare const userIdentityValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
}>;
export declare const listOfUserIndentitiesValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
}[]>;
export declare const calendarEventAttendeeValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
    joinLinkToken?: string;
}>;
export declare const calendarEventAttendeesValidator: ValidatorDefinition<{
    type: SessionType;
    id: string;
    joinLinkToken?: string;
}[]>;
export declare const chatAttachmentValidator: ValidatorDefinition<ChatAttachment>;
export declare const listOfChatAttachmentsValidator: ValidatorDefinition<ChatAttachment[]>;
export declare const genericAttachmentValidator: ValidatorDefinition<GenericAttachment>;
export declare const listOfGenericAttachmentsValidator: ValidatorDefinition<GenericAttachment[]>;
export declare const meetingsListValidator: ValidatorDefinition<{
    id: string;
    updatedAt: string;
    status: MeetingStatus;
}[]>;
export declare const userDisplayInfoValidator: ValidatorDefinition<UserDisplayInfo>;
export declare const meetingDisplayInfoValidator: ValidatorDefinition<{
    [index: string]: UserDisplayInfo;
}>;
export declare const chatRoomUserInfoValidator: ValidatorDefinition<Indexable<ChatRoomUserInfo>>;
export declare const LIST_QUERY_QUALIFIERS: ListQueryQualifier[];
export declare const listQueryQualifiersValidator: ValidatorDefinition<ListQueryQualifier>;
export declare const listOfStringsWithQualifierValidator: ValidatorDefinition<ListOfStringsWithQualifier>;
export declare const listOfStringsWithQualifierValidatorOptional: ValidatorDefinition<ListOfStringsWithQualifier>;
export declare const listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay: ValidatorDefinition<ListOfStringsWithQualifier>;
export declare const AUTOMATION_ENDUSER_STATUS: AutomatedActionStatus[];
export declare const automatedActionStatusValidator: ValidatorDefinition<AutomatedActionStatus>;
export declare const AUTOMATION_EVENTS: AutomationEventType[];
export declare const automationEventTypeValidator: ValidatorDefinition<AutomationEventType>;
export declare const AUTOMATION_ACTIONS: AutomationActionType[];
export declare const automationActionTypeValidator: ValidatorDefinition<keyof import("@tellescope/types-models").AutomationActionForType>;
export declare const COMMUNICATIONS_CHANNELS: CommunicationsChannel[];
export declare const communicationsChannelValidator: ValidatorDefinition<CommunicationsChannel>;
export declare const communicationsChannelValidatorOptional: ValidatorDefinition<CommunicationsChannel>;
export declare const MESSAGE_TEMPLATE_MODES: MessageTemplateMode[];
export declare const messageTemplateModeValidator: ValidatorDefinition<MessageTemplateMode>;
export declare const calendarEventReminderValidator: ValidatorDefinition<{
    type: "Remove From Journey";
    info: {
        journeyId: string;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "add-to-journey";
    info: {
        journeyId: string;
        firstAttendeeOnly?: boolean;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "create-ticket";
    info: {
        title: string;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "enduser-notification";
    info: CalendarEventReminderNotificationInfo;
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "user-notification";
    info: CalendarEventReminderNotificationInfo;
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "webhook";
    info: {};
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
}>;
export declare const listOfCalendarEventRemindersValidator: ValidatorDefinition<({
    type: "Remove From Journey";
    info: {
        journeyId: string;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "add-to-journey";
    info: {
        journeyId: string;
        firstAttendeeOnly?: boolean;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "create-ticket";
    info: {
        title: string;
    };
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "enduser-notification";
    info: CalendarEventReminderNotificationInfo;
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "user-notification";
    info: CalendarEventReminderNotificationInfo;
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
} | {
    type: "webhook";
    info: {};
    msBeforeStartTime: number;
    dontSendIfPassed?: boolean;
    didRemind?: boolean;
    dontSendIfJoined?: boolean;
    skipEnduserIds?: string[];
})[]>;
export declare const cancelConditionValidator: ValidatorDefinition<({
    type: 'formResponse';
    info: FormSubmitCancellationConditionInfo;
} & {
    type: "formResponse";
}) | ({
    type: 'formResponses';
    info: FormSubmitCancellationConditionInfo & {
        unsubmittedFormCount: number;
    };
} & {
    type: "formResponses";
})>;
export declare const cancelConditionsValidator: ValidatorDefinition<CancelCondition[]>;
export declare const cancelConditionsValidatorOptional: ValidatorDefinition<CancelCondition[]>;
export declare const coldTransfersValidator: ValidatorDefinition<{
    transferredAt: Date;
    userId: string;
}[]>;
export declare const automationEventValidator: ValidatorDefinition<(AfterActionAutomationEvent & {
    type: "afterAction";
}) | (FormResponseAutomationEvent & {
    type: "formResponse";
}) | (FormResponsesAutomationEvent & {
    type: "formResponses";
}) | (FormUnsubmittedEvent & {
    type: "formUnsubmitted";
}) | (FormsUnsubmittedEvent & {
    type: "formsUnsubmitted";
}) | (OnAIConversationOutcomeAutomationEvent & {
    type: "onAIConversationOutcome";
}) | (OnAIDecisionAutomationEvent & {
    type: "onAIDecision";
}) | (OnCallOutcomeAutomationEvent & {
    type: "onCallOutcome";
}) | (OnErrorAutomationEvent & {
    type: "onError";
}) | (OnJourneyStartAutomationEvent & {
    type: "onJourneyStart";
}) | (TicketCompletedAutomationEvent & {
    type: "ticketCompleted";
}) | (WaitForTriggerAutomationEvent & {
    type: "waitForTrigger";
})>;
export declare const automationEventsValidator: ValidatorDefinition<((AfterActionAutomationEvent & {
    type: "afterAction";
}) | (FormResponseAutomationEvent & {
    type: "formResponse";
}) | (FormResponsesAutomationEvent & {
    type: "formResponses";
}) | (FormUnsubmittedEvent & {
    type: "formUnsubmitted";
}) | (FormsUnsubmittedEvent & {
    type: "formsUnsubmitted";
}) | (OnAIConversationOutcomeAutomationEvent & {
    type: "onAIConversationOutcome";
}) | (OnAIDecisionAutomationEvent & {
    type: "onAIDecision";
}) | (OnCallOutcomeAutomationEvent & {
    type: "onCallOutcome";
}) | (OnErrorAutomationEvent & {
    type: "onError";
}) | (OnJourneyStartAutomationEvent & {
    type: "onJourneyStart";
}) | (TicketCompletedAutomationEvent & {
    type: "ticketCompleted";
}) | (WaitForTriggerAutomationEvent & {
    type: "waitForTrigger";
}))[]>;
export declare const automationConditionValidator: ValidatorDefinition<AtJourneyStateAutomationCondition & {
    type: "atJourneyState";
}>;
export declare const listOfAutomationConditionsValidator: ValidatorDefinition<(AtJourneyStateAutomationCondition & {
    type: "atJourneyState";
})[]>;
export declare const ticketReminderValidator: ValidatorDefinition<TicketReminder>;
export declare const ticketActionValidator: ValidatorDefinition<(import("@tellescope/types-models").TicketActionBuilder<"Complete Form", {
    formId: string;
    formResponseId?: string;
    bulkForEvent?: boolean;
}> & {
    type: "Complete Form";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Create Prescription", {}> & {
    type: "Create Prescription";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send Chat", {
    templateId: string;
    chatId?: string;
    chatRoomId?: string;
    enableChatReply?: boolean;
}> & {
    type: "Send Chat";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send Email", {
    templateId: string;
    emailId?: string;
}> & {
    type: "Send Email";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send SMS", {
    templateId: string;
    smsId?: string;
    bulkForEvent?: boolean;
}> & {
    type: "Send SMS";
})>;
export declare const ticketActionsValidator: ValidatorDefinition<((import("@tellescope/types-models").TicketActionBuilder<"Complete Form", {
    formId: string;
    formResponseId?: string;
    bulkForEvent?: boolean;
}> & {
    type: "Complete Form";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Create Prescription", {}> & {
    type: "Create Prescription";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send Chat", {
    templateId: string;
    chatId?: string;
    chatRoomId?: string;
    enableChatReply?: boolean;
}> & {
    type: "Send Chat";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send Email", {
    templateId: string;
    emailId?: string;
}> & {
    type: "Send Email";
}) | (import("@tellescope/types-models").TicketActionBuilder<"Send SMS", {
    templateId: string;
    smsId?: string;
    bulkForEvent?: boolean;
}> & {
    type: "Send SMS";
}))[]>;
export declare const senderAssignmentStrategyValidatorOptional: ValidatorDefinition<SenderAssignmentStrategy>;
export declare const smartMeterLinesValidator: ValidatorDefinition<SmartMeterOrderLineItem[]>;
export declare const automationForMessageValidator: ValidatorDefinition<AutomationForMessage>;
export declare const developHealthDrugsValidator: ValidatorDefinition<{
    name: string;
    dosage: string;
    quantity: number;
}[]>;
export declare const developHealthDiagnosesValidator: ValidatorDefinition<{
    code: string;
}[]>;
export declare const developHealthMockResultValidator: ValidatorDefinition<{
    status: string;
    case: string;
}>;
export declare const AI_SUMMARY_DATA_SOURCES: AISummaryDataSource[];
export declare const aiSummaryDataSourceTypeValidator: ValidatorDefinition<AISummaryDataSource>;
export declare const aiSummaryDataSourceConfigValidator: ValidatorDefinition<AISummaryDataSourceConfig>;
export declare const selectableAIModelValidator: ValidatorDefinition<"Claude Opus 4.8" | "Claude Opus 5" | "Claude Opus 5.5" | "Claude Sonnet 5" | "Claude Sonnet 5.5">;
export declare const aiSummaryConfigurationValidator: ValidatorDefinition<AISummaryConfiguration>;
export declare const AIDecisionSourceValidator: ValidatorDefinition<AIContextSource>;
export declare const integerValidatorBuilder: ({ lower, upper }: {
    lower: number;
    upper: number;
}) => ValidatorDefinition<number>;
export declare const AIMessageInputValidator: ValidatorDefinition<{
    role: 'user' | 'assistant';
    text: string;
}>;
/***************************************************************************************************
 * ai_conversations.agent_message — Anthropic Messages API request shapes.
 *
 * Hand-rolled rather than composed from objectValidator / orValidator, for two reasons:
 *  - orValidator's rejection message JSON-dumps the value it could not match, and objectValidator's
 *    length check dumps the JSON it rejected. A transcript is PHI: it must never travel back inside
 *    a 400, so every throw below names the offending block by position and nothing else.
 *  - objectValidator silently DROPS fields it does not recognise. A `thinking` block whose
 *    `signature` was dropped is rejected by the model on the NEXT turn, far from the cause. Here
 *    every field is whitelisted explicitly and an unrecognised one is an error, not a silent strip.
 *
 * SHAPE ONLY. The cross-field rules — tool_use/tool_result pairing, the total character cap, the
 * cache_control marker budget, tools being present when the transcript uses them — live in
 * validateAgentRequest (packages/private/api/api/modules/bedrock.ts), which is a pure function so
 * those messages are unit-testable without this framework and without a Bedrock client.
 ***************************************************************************************************/
/** Per-string ceiling for any single block (text, thinking, a tool_result's text). */
export declare const AGENT_MAX_BLOCK_CHARS = 100000;
/** Whole-request ceiling, summed over messages + system + tools. */
export declare const AGENT_MAX_REQUEST_CHARS = 1000000;
/** Transcript length ceiling for one request. */
export declare const AGENT_MAX_MESSAGES = 1000;
/** Anthropic allows at most 4 prompt-caching breakpoints per request. */
export declare const AGENT_MAX_CACHE_CONTROL_MARKERS = 4;
/** `maxTokens` default and flat ceiling. The ceiling is checked BEFORE thinking headroom is added,
 *  so a 400 never depends on which model the request resolves to. */
export declare const AGENT_DEFAULT_MAX_TOKENS = 10000;
export declare const AGENT_MAX_MAX_TOKENS = 64000;
/** An ai_conversation stops accepting agent_message turns at this many stored entries. */
export declare const AI_CONVERSATION_MAX_STORED_MESSAGES = 1000;
/***************************************************************************************************
 * agent_message attachments (document / image blocks)
 *
 * A caller references a Tellescope `files` record by id; the server resolves it, reads the object
 * from S3 and substitutes the base64 source immediately before InvokeModel. These are the limits
 * that bound that work — the SHAPE of the block is checked here, the per-record rules (the file
 * exists in this tenant, is confirmed, is of a supported media type, fits the byte and page caps)
 * are enforced in bedrock.ts where the record and the object are available.
 ***************************************************************************************************/
/** Block types that carry a file reference rather than text. */
export declare const AGENT_ATTACHMENT_BLOCK_TYPES: string[];
/** At most this many attachment blocks in one request, across the whole transcript. */
export declare const AGENT_MAX_ATTACHMENTS = 5;
/** Per-file ceiling, enforced from S3's ContentLength before any bytes are buffered. */
export declare const AGENT_MAX_ATTACHMENT_BYTES: number;
/** A PDF with more pages than this is refused rather than sent (it would blow the context window). */
export declare const AGENT_MAX_PDF_PAGES = 100;
/** The media types each block type accepts. A `files` record whose `type` is absent — which an
 *  integration-synced file can be — matches neither and is refused. */
export declare const AGENT_DOCUMENT_MEDIA_TYPES: string[];
export declare const AGENT_IMAGE_MEDIA_TYPES: string[];
/** Deliberate OVER-estimates, used only for the pre-call write-ahead ceiling (never for billing,
 *  which always uses the usage metadata Bedrock returns). A page of PDF is in practice well under
 *  3000 tokens and an image well under 2000; erring high keeps the fail-closed ledger honest. */
export declare const ATTACHMENT_TOKENS_PER_PDF_PAGE = 3000;
export declare const ATTACHMENT_TOKENS_PER_IMAGE = 2000;
/** The content blocks this proxy forwards. Anything else (server_tool_use, web_search_tool_result,
 *  …) is rejected rather than passed through — an unknown block is a shape we neither bill nor
 *  audit. `document` / `image` are accepted as a FILE REFERENCE only (agent_attachment_block); an
 *  inline `source` is not accepted, so file bytes never travel in a request body. */
export declare const AGENT_SUPPORTED_BLOCK_TYPES: string[];
export declare const agentMessagesValidator: ValidatorDefinition<AgentMessageInput[]>;
/** `system` is a plain string or a list of text blocks (the list form is what carries cache_control). */
export declare const agentSystemValidator: ValidatorDefinition<string | AgentTextBlock[]>;
export declare const agentToolsValidator: ValidatorDefinition<AgentToolInput[]>;
export declare const agentToolChoiceValidator: ValidatorDefinition<AgentToolChoice>;
export declare const phoneTreeAgentToolValidator: ValidatorDefinition<import("@tellescope/types-models").PhoneTreeAgentToolBuilder<"Book Appointment", {
    appointmentBookingPageId: string;
    useWhen?: string;
}> | import("@tellescope/types-models").PhoneTreeAgentToolBuilder<"Submit Form", {
    formId: string;
    useWhen?: string;
}>>;
export type EnduserListFieldConfig = {
    /** The sub-fields that may appear in a mutation's `match`, in priority order.
     *
     *  The FIRST is the entry's identity sub-field: it is the value a `Field Equals` trigger on this
     *  list field compares against (see handle_field_update_triggers), and the one control the editor
     *  always renders. */
    matchKeys: string[];
    /** The sub-fields `Add List Item` / `Update List Item` may write. May be empty, for a list field
     *  whose entries carry nothing but their identity. */
    valueKeys: string[];
    /** What the field is called in the trigger editor's dropdowns. */
    label: string;
};
/**
 * The enduser list-of-objects fields automations may read and write, and the sub-fields of each that
 * they may match on and write.
 *
 * This is the ONLY place a sub-field of a list entry is named. The action validators, the save-time
 * check (list_item_mutation_error), the Mongo operations in handle_actions_for_triggers_inner, the
 * `Field Equals` / `Fields Changed` expansion in handle_field_update_triggers and the trigger editor
 * are all driven by it, so adding a list field here is a registry entry rather than a change in any
 * of them.
 *
 * Enforced when a trigger is SAVED rather than skipped at fire time: the alternative leaves a trigger
 * that looks configured in the editor and silently never does anything. It is re-applied at fire time
 * as well, so no stored key can reach a Mongo path.
 *
 * The one thing a new entry may still need is an editor in the webapp (list_mutation_actions.tsx):
 * without one, each sub-field gets a plain text box, which is right for a free-text sub-field and
 * wrong for one backed by a registry the way `programs` is.
 */
export declare const ENDUSER_LIST_FIELD_CONFIG: {
    [K in EnduserListField]: EnduserListFieldConfig;
};
export declare const ENDUSER_LIST_FIELDS: EnduserListField[];
/**
 * Every action type that carries a ListItemMutation: the three TRIGGER actions (the spaced,
 * title-cased keys) and their three JOURNEY STEP twins (the camelCase keys).
 *
 * The two families differ only in where they run and what the resulting write cascades into — the
 * info they carry, what makes them saveable and the Mongo work they do are shared, so everything
 * keyed off this list treats them alike.
 */
export declare const LIST_MUTATION_ACTION_TYPES: readonly ['Add List Item', 'Remove List Item', 'Update List Item', 'addListItem', 'removeListItem', 'updateListItem'];
export type ListMutationActionType = typeof LIST_MUTATION_ACTION_TYPES[number];
/**
 * What to call each action in a message a PERSON reads.
 *
 * A journey step's action type is a camelCase key, which is an implementation detail: the editor's
 * dropdown says "Add List Item", so its blocking error must too. Mapping here (rather than printing
 * `type`) is what keeps the trigger and journey versions of a rejection identically worded.
 */
export declare const LIST_MUTATION_ACTION_DISPLAY_NAMES: {
    [K in ListMutationActionType]: string;
};
/** The behaviour a type asks for, shared by a trigger action and its journey twin. */
export type ListMutationKind = 'add' | 'remove' | 'update';
export declare const LIST_MUTATION_ACTION_KINDS: {
    [K in ListMutationActionType]: ListMutationKind;
};
export declare const is_list_mutation_action: (action?: {
    type?: string;
    info?: any;
}) => action is {
    type: ListMutationActionType;
    info: Partial<ListItemMutation>;
};
/**
 * The blocking error for a list-item mutation action, or '' when it is saveable.
 *
 * Shared by the API (as an automation_triggers constraint) and by the trigger editor, so the two
 * reject the same actions with the same wording. It exists as a separate check because the field and
 * its sub-fields validate TOGETHER: `objectValidator` sees one key at a time and cannot tell whether
 * `status` is a sub-field `field` actually has.
 *
 * Keeping unrecognized keys out here is also what keeps `$`-prefixed and dotted keys out of the Mongo
 * paths that handle_actions_for_triggers_inner builds from them.
 */
export declare const list_item_mutation_error: (action?: {
    type?: string;
    info?: any;
}) => string;
export declare const automationActionValidator: ValidatorDefinition<never>;
export declare const journeyContextValidator: ValidatorDefinition<JourneyContext>;
export declare const relatedRecordValidator: ValidatorDefinition<RelatedRecord>;
export declare const listOfRelatedRecordsValidator: ValidatorDefinition<RelatedRecord[]>;
export declare const relatedRecordsValidatorOptional: ValidatorDefinition<RelatedRecord[]>;
export declare const formResponseSignatureAuditsValidator: ValidatorDefinition<FormResponseSignatureAudit[]>;
export declare const minimumShouldMatchValidatorOptional: ValidatorDefinition<number>;
export declare const searchOptionsValidator: ValidatorDefinition<SearchOptions>;
export declare const notificationPreferenceValidator: ValidatorDefinition<NotificationPreference>;
export declare const notificationPreferencesValidator: ValidatorDefinition<Indexable<NotificationPreference>>;
export declare const userPortalSettingsValidator: ValidatorDefinition<{
    [index: string]: string | boolean;
}>;
export declare const userPreferencesValidator: ValidatorDefinition<{
    [index: string]: string | boolean;
}>;
export declare const formFieldSettingsValidator: ValidatorDefinition<{
    [index: string]: string | number | boolean | string[];
}>;
export declare const FHIRObservationCategoryValidator: ValidatorDefinition<ObservationCategory>;
export declare const FHIR_OBSERVATION_STATUS_CODES: ObservationStatusCode[];
export declare const FHIRObservationStatusCodeValidator: ValidatorDefinition<ObservationStatusCode>;
export declare const FHIRObservationValueValidator: ValidatorDefinition<ObservationValue>;
export declare const observationComponentsValidator: ValidatorDefinition<ObservationComponent[]>;
export declare const previousFormFieldValidator: ValidatorDefinition<(PreviousFormCompoundLogic & {
    type: "compoundLogic";
}) | (PreviousFormFieldAfter & {
    type: "after";
}) | (PreviousFormFieldEquals & {
    type: "previousEquals";
}) | (PreviousFormFieldRoot & {
    type: "root";
})>;
export declare const previousFormFieldsValidator: ValidatorDefinition<((PreviousFormCompoundLogic & {
    type: "compoundLogic";
}) | (PreviousFormFieldAfter & {
    type: "after";
}) | (PreviousFormFieldEquals & {
    type: "previousEquals";
}) | (PreviousFormFieldRoot & {
    type: "root";
}))[]>;
export declare const portalSettingsValidator: ValidatorDefinition<PortalSettings>;
export declare const customPoliciesValidator: ValidatorDefinition<{
    title: string;
    url: string;
}[]>;
export declare const organizationThemeValidator: ValidatorDefinition<OrganizationTheme>;
export declare const MANAGED_CONTENT_RECORD_TYPES: ManagedContentRecordType[];
export declare const managedContentRecordTypeValidator: ValidatorDefinition<ManagedContentRecordType>;
export declare const MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES: ManagedContentRecordAssignmentType[];
export declare const managedContentRecordAssignmentTypeValidator: ValidatorDefinition<ManagedContentRecordAssignmentType>;
export declare const passwordValidator: ValidatorDefinition<string>;
export declare const flowchartUIValidator: ValidatorDefinition<FlowchartUI>;
export declare const integrationAuthenticationsValidator: ValidatorDefinition<IntegrationAuthentication>;
export declare const TABLE_INPUT_TYPES: TableInputChoiceType[];
export declare const tableInputTypesValidator: ValidatorDefinition<keyof TableInputChoices>;
export declare const tableInputChoiceValidator: ValidatorDefinition<import("@tellescope/types-models").TableChoiceBuilder<"Database", {
    databaseId: string;
    databaseLabel: string;
}> | import("@tellescope/types-models").TableChoiceBuilder<"Date", {}> | import("@tellescope/types-models").TableChoiceBuilder<"Select", {
    choices: string[];
}> | import("@tellescope/types-models").TableChoiceBuilder<"Text", {}>>;
export declare const formFieldFeedbackValidator: ValidatorDefinition<FormFieldFeedback>;
export declare const formFieldOptionDetailsValidator: ValidatorDefinition<FormFieldOptionDetails>;
export declare const formFieldOptionsValidator: ValidatorDefinition<FormFieldOptions>;
export declare const blockStyleValidator: ValidatorDefinition<{
    width: unknown;
    height: unknown;
    backgroundColor: unknown;
    borderColor: unknown;
    borderWidth: unknown;
    textColor: unknown;
}>;
export declare const blockValidator: ValidatorDefinition<Block>;
export declare const BLOCK_TYPES: BlockType[];
export declare const blockTypeValidator: ValidatorDefinition<BlockType>;
export declare const is_block_type: (type: any) => type is BlockType;
export declare const blocksValidator: ValidatorDefinition<Block[]>;
export declare const DATABASE_RECORD_FIELD_TYPES: DatabaseRecordFieldType[];
export declare const databaseRecordFieldTypeValidator: ValidatorDefinition<keyof import("@tellescope/types-models").DatabaseRecordFieldsInfo>;
export declare const is_database_record_field_type: (type: any) => type is DatabaseRecordFieldType;
export declare const databaseFieldValidator: ValidatorDefinition<{
    type: "Address";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Date";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Dropdown";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: ({
        options: string[];
    } & {
        width?: string;
    }) | undefined;
} | {
    type: "Email";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Multiple Select";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: ({
        options: string[];
    } & {
        width?: string;
    }) | undefined;
} | {
    type: "Number";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Phone";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text List";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text Long";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Timestamp";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
}>;
export declare const databaseFieldsValidator: ValidatorDefinition<({
    type: "Address";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Date";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Dropdown";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: ({
        options: string[];
    } & {
        width?: string;
    }) | undefined;
} | {
    type: "Email";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Multiple Select";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: ({
        options: string[];
    } & {
        width?: string;
    }) | undefined;
} | {
    type: "Number";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Phone";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text List";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Text Long";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
} | {
    type: "Timestamp";
    label: string;
    showConditions?: Record<any, any>;
    required?: boolean;
    hideFromTable?: boolean;
    wrap?: string;
    trimStrings?: boolean;
    options?: {
        width?: string;
    } | undefined;
})[]>;
export declare const databaseRecordValueValidator: ValidatorDefinition<{
    type: "Address";
    value: import("@tellescope/types-models").Address | undefined;
    label: string;
} | {
    type: "Date";
    value: string;
    label: string;
} | {
    type: "Dropdown";
    value: string;
    label: string;
} | {
    type: "Email";
    value: string;
    label: string;
} | {
    type: "Multiple Select";
    value: string[];
    label: string;
} | {
    type: "Number";
    value: number | "";
    label: string;
} | {
    type: "Phone";
    value: string;
    label: string;
} | {
    type: "Text";
    value: string;
    label: string;
} | {
    type: "Text List";
    value: string[];
    label: string;
} | {
    type: "Text Long";
    value: string;
    label: string;
} | {
    type: "Timestamp";
    value: string;
    label: string;
}>;
export declare const databaseRecordValuesValidator: ValidatorDefinition<({
    type: "Address";
    value: import("@tellescope/types-models").Address | undefined;
    label: string;
} | {
    type: "Date";
    value: string;
    label: string;
} | {
    type: "Dropdown";
    value: string;
    label: string;
} | {
    type: "Email";
    value: string;
    label: string;
} | {
    type: "Multiple Select";
    value: string[];
    label: string;
} | {
    type: "Number";
    value: number | "";
    label: string;
} | {
    type: "Phone";
    value: string;
    label: string;
} | {
    type: "Text";
    value: string;
    label: string;
} | {
    type: "Text List";
    value: string[];
    label: string;
} | {
    type: "Text Long";
    value: string;
    label: string;
} | {
    type: "Timestamp";
    value: string;
    label: string;
})[]>;
export declare const organizationAccessValidator: ValidatorDefinition<OrganizationAccess>;
export declare const PORTAL_PAGES: PortalPage[];
export declare const portalPageValidator: ValidatorDefinition<PortalPage>;
export declare const FORM_TYPES: FormType[];
export declare const formTypeValidator: ValidatorDefinition<FormType>;
export declare const portalBlockValidator: ValidatorDefinition<{
    type: "Appointment Booking Pages";
    info: {};
} | {
    type: "Events";
    info: {};
} | {
    type: "HTML";
    info: {
        html: string;
    };
} | {
    type: "Manage Subscription Button";
    info: {};
} | {
    type: "Orders";
    info: {};
} | {
    type: "carePlan";
    info: {};
} | {
    type: "careTeam";
    info: {
        title: string;
        roles?: string[];
        showAll?: boolean;
        hideContactButton?: boolean;
    };
} | {
    type: "chat";
    info: {};
} | {
    type: "education";
    info: {};
} | {
    type: "pinnedForms";
    info: {
        title?: string;
        formIds?: string[];
    };
} | {
    type: "text";
    info: {
        text: string;
    };
}>;
export declare const portalBlocksValidator: ValidatorDefinition<({
    type: "Appointment Booking Pages";
    info: {};
} | {
    type: "Events";
    info: {};
} | {
    type: "HTML";
    info: {
        html: string;
    };
} | {
    type: "Manage Subscription Button";
    info: {};
} | {
    type: "Orders";
    info: {};
} | {
    type: "carePlan";
    info: {};
} | {
    type: "careTeam";
    info: {
        title: string;
        roles?: string[];
        showAll?: boolean;
        hideContactButton?: boolean;
    };
} | {
    type: "chat";
    info: {};
} | {
    type: "education";
    info: {};
} | {
    type: "pinnedForms";
    info: {
        title?: string;
        formIds?: string[];
    };
} | {
    type: "text";
    info: {
        text: string;
    };
})[]>;
export declare const PORTAL_BLOCK_TYPES: PortalBlockType[];
export declare const portalTypeValidator: ValidatorDefinition<keyof PortalBlockForType>;
export declare const enduserFormResponseForEventValidator: ValidatorDefinition<EnduserFormResponseForEvent>;
export declare const enduserFormResponsesForEventValidator: ValidatorDefinition<EnduserFormResponseForEvent[]>;
export declare const genericUnitWithQuantityValidator: ValidatorDefinition<GenericQuantityWithUnit>;
export declare const stateCredentialValidator: ValidatorDefinition<StateCredentialInfo>;
export declare const stateCredentialsValidator: ValidatorDefinition<StateCredentialInfo[]>;
export declare const baseAvailabilityBlockValidator: ValidatorDefinition<BaseAvailabilityBlock>;
export declare const baseAvailabilityBlocksValidator: ValidatorDefinition<BaseAvailabilityBlock[]>;
export declare const monthlyRestrictionValidator: ValidatorDefinition<MonthlyRestriction>;
export declare const monthlyRestrictionOptionalValidator: ValidatorDefinition<MonthlyRestriction>;
export declare const weeklyAvailabilityValidator: ValidatorDefinition<WeeklyAvailability>;
export declare const weeklyAvailabilitiesValidator: ValidatorDefinition<WeeklyAvailability[]>;
export declare const calendarEventLimitValidator: ValidatorDefinition<CalendarEventLimit>;
export declare const calendarEventLimitsValidator: ValidatorDefinition<CalendarEventLimit[]>;
export declare const timezoneValidator: ValidatorDefinition<"Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/East-Saskatchewan" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "Zulu">;
export declare const timezoneValidatorOptional: ValidatorDefinition<"Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/East-Saskatchewan" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "Zulu">;
export declare const accessValidator: ValidatorDefinition<AccessType>;
export declare const CUSTOM_ENDUSER_FIELD_TYPES: CustomEnduserFieldType[];
export declare const customEnduserFieldTypeValidator: ValidatorDefinition<keyof CustomEnduserFields>;
export declare const AVAILABILITY_BLOCK_ENTITIES: AvailabilityBlock['entity'][];
export declare const availabilityEntitiesValidator: ValidatorDefinition<"organization" | "user">;
export declare const indexUpdateValidator: ValidatorDefinition<IndexUpdate>;
export declare const indexUpdatesValidator: ValidatorDefinition<IndexUpdate[]>;
export declare const customEnduserFieldValidator: ValidatorDefinition<{
    type: "Auto Detect";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Checkbox";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Database Select";
    info: {
        databaseId: string;
        columns: string[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Date";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "File";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Multiple Select";
    info: {
        options: string[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Multiple Text";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Number";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Select";
    info: {
        options: string[];
        other?: boolean;
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Table";
    info: {
        columns: import("@tellescope/types-models").TableInputChoice[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Text";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
}>;
export declare const customEnduserFieldsValidatorOptionalOrEmpty: ValidatorDefinition<({
    type: "Auto Detect";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Checkbox";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Database Select";
    info: {
        databaseId: string;
        columns: string[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Date";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "File";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Multiple Select";
    info: {
        options: string[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Multiple Text";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Number";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Select";
    info: {
        options: string[];
        other?: boolean;
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Table";
    info: {
        columns: import("@tellescope/types-models").TableInputChoice[];
    };
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
} | {
    type: "Text";
    info: {};
    field: string;
    required?: boolean;
    hiddenFromProfile?: boolean;
    requireConfirmation?: boolean;
    tags?: string[];
})[]>;
export declare const buildInFieldsValidator: ValidatorDefinition<EnduserBuiltInField[]>;
export declare const customDashboardViewValidator: ValidatorDefinition<import("@tellescope/types-models").CustomDashboardView | undefined>;
export declare const organizationSettingsValidator: ValidatorDefinition<OrganizationSettings>;
export declare const calendarEventPortalSettingsValidator: ValidatorDefinition<CalendarEventPortalSettings>;
export declare const vitalComparisonValidator: ValidatorDefinition<{
    type: "Less Than";
    value: number;
} | {
    type: "Greater Than";
    value: number;
} | {
    type: "Between";
    value: {
        lower: number;
        upper: number;
    };
}>;
export declare const vitalConfigurationRangeValidator: ValidatorDefinition<VitalConfigurationRange>;
export declare const vitalConfigurationRangesValidator: ValidatorDefinition<VitalConfigurationRange[]>;
export declare const AUTOMATION_TRIGGER_EVENT_TYPES: AutomationTriggerEventType[];
export declare const DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES: AutomationTriggerEventType[];
export declare const ACTIVE_AUTOMATION_TRIGGER_EVENT_TYPES: AutomationTriggerEventType[];
export declare const automationTriggerEventValidator: ValidatorDefinition<import("@tellescope/types-models").AutomationTriggerEventBuilder<"Appointment Cancelled", {
    titles?: string[];
    templateIds?: string[];
    excludeTemplateIds?: string[];
    excludeCancelUpcomingEventsJourney?: boolean;
    by?: '' | 'enduser' | 'user';
    cancelReasons?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Appointment Completed", {
    titles?: string[];
    templateIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Appointment Created", {
    titles?: string[];
    templateIds?: string[];
    excludeTemplateIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Appointment No-Showed", {
    titles?: string[];
    templateIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Appointment Rescheduled", {
    titles?: string[];
    detectManualReschedules?: boolean;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Beluga Visit Sync Failed", {
    formIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Contact Created", {
    entityTypes?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Database Entry Added", {
    databaseId: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Eligibility Result Received", {
    source: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Field Equals", {
    field: string;
    value: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Fields Changed", {
    fields: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"File Added", {
    source: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Form Group Completed", {
    groupId: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Form Group Incomplete", {
    groupId: string;
    intervalInMS: number;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Form Started", {
    formIds?: string[];
    sources?: ('Public Form' | 'Formsort')[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Form Submitted", {
    formId: string;
    otherFormIds?: string[];
    submitterType?: SessionType | 'Anyone';
    publicIdentifier?: string;
    hasExpiredEvent?: boolean;
    conditionsByFormId?: Record<string, any>;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Form Unsubmitted", {
    formId: string;
    intervalInMS: number;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Has Not Engaged", {
    intervalInMS: number;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Healthie Form Answer Group Created", {
    healthieFormIds?: string[];
    answersCondition?: Record<string, any>;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Healthie Note Locked", {
    healthieFormIds?: string[];
    answersCondition?: Record<string, any>;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Incoming Fax", {
    senderFaxNumbers?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Incoming Message", {
    noCareTeam?: boolean;
    destinations?: string[];
    channels?: string[];
    keywords?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Left Voicemail", {
    phoneNumbers?: string[];
    inputs?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Medication Added", {
    titles: string[];
    protocols: string[];
    titleCondition?: import("@tellescope/types-models").CompoundFilter<'title'>;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Message Delivery Failure", {}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Message Link Clicked", {
    templateIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Message Opened", {
    templateIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Missed Call", {
    phoneNumbers?: string[];
    inputs?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"No Recent Appointment", {
    intervalInMS: number;
    templateIds?: string[];
    titles?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"On Birthday", {
    minutes: number;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Order Created", {
    titles?: string[];
    titlePartials?: string[];
    titlePartialsIgnoreCase?: string[];
    fills?: string[];
    partialFrequency?: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Order Status Equals", {
    source: string;
    status?: string;
    fills?: string[];
    skus?: string[];
    skuPartials?: string[];
    titlePartials?: string[];
    titlePartialsAnd?: string[];
    protocols?: string[];
    frequencies?: string[];
    programs?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Outbound Chat Sent", {}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Pregnancy Ended", {
    reason?: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Problem Created", {
    titles?: string[];
    titlePartials?: string[];
    titlePartialsIgnoreCase?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Purchase Made", {
    titles?: string[];
    productIds?: string[];
    titlePartialMatches?: string[];
    couponCodes?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Refund Issued", {}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"SMS Reply", {
    templateIds: string[];
    replyKeywords?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Stripe: Payment Intent Failed", {}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Subscription Cancellation Scheduled", {
    productIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Subscription Ended", {
    productIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Subscription Paused", {
    productIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Subscription Payment Failed", {
    productIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Subscription Resumed", {
    productIds?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Tag Added", {
    tag: string;
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Vital Count", {
    units?: string[];
    minutes: number;
    comparison: import("@tellescope/types-models").VitalComparison;
    periodInMS: number;
    programs?: string[];
}, {}> | import("@tellescope/types-models").AutomationTriggerEventBuilder<"Vital Update", {
    configurationIds: string[];
    classifications: string[];
    ignoreDelayedReadings?: boolean;
    programs?: string[];
}, {}>>;
export declare const AUTOMATION_TRIGGER_ACTION_TYPES: AutomationTriggerActionType[];
/**
 * Actions that act on a record only certain events put into journeyContext, so they are meaningless
 * (and silently do nothing) paired with any other event.
 *
 * Declared once here so the API constraint (schema.ts, automation_triggers.constraints.relationship)
 * and the trigger editor's validate callback enforce and describe the same rule.
 */
export declare const AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS: {
    [K in AutomationTriggerActionType]?: AutomationTriggerEventType[];
};
export declare const automationTriggerActionValidator: ValidatorDefinition<import("@tellescope/types-models").AutomationTriggerActionBuilder<"Add Access Tags", {
    tags: string[];
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Add List Item", ListItemMutation> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Add Tags", {
    tags: string[];
    replaceExisting?: boolean;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Add To Journey", {
    journeyId: string;
    doNotRestart?: boolean;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Add to Waitlist", {
    waitlistId: string;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Assign Care Team", {
    tags: ListOfStringsWithQualifier;
    limitToOneUser?: boolean;
    setAsPrimary?: boolean;
    restrictByState?: boolean;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Assign to Incoming Message", {
    careTeamOnly?: boolean;
    tags?: ListOfStringsWithQualifier;
    maxUsers?: number;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Canvas: Add Patient", {}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Create User Notifications", {
    message: string;
    notificationType: string;
    careTeamOnly?: boolean;
    tags?: ListOfStringsWithQualifier;
    maxUsers?: number;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Grant Access From Waitlist", {
    waitlistId: string;
    count: number;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Move To Step", {}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Remove Care Team", {
    tags: ListOfStringsWithQualifier;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Remove From All Journeys", {}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Remove From Journey", {
    journeyId: string;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Remove List Item", Omit<ListItemMutation, "values">> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Remove Tags", {
    tags: string[];
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Reply to Chat", {
    message: string;
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Require Form Followups", {
    formIds: string[];
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Review Vital Reading", {}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Set Fields", {
    fields: EnduserFieldSetter[];
}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Update List Item", ListItemMutation> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Zendesk: Update Ticket Assignee", {}> | import("@tellescope/types-models").AutomationTriggerActionBuilder<"Zus: Delete Enrollment", {
    packageId: string;
}>>;
export declare const AUTOMATION_TRIGGER_STATUSES: AutomationTriggerStatus[];
export declare const automatioNTriggerStatusValidator: ValidatorDefinition<AutomationTriggerStatus>;
export declare const EMBEDDING_TYPES: EmbeddingType[];
export declare const embeddingTypeValidator: ValidatorDefinition<"text-embedding-ada-002">;
export declare const superbillPatientInfoValidator: ValidatorDefinition<SuperbillPatientInfo>;
export declare const superbillProviderInfoValidator: ValidatorDefinition<{
    phone: string;
    email: string;
    officeName: string;
    taxId: string;
    placeOfServiceCode?: string;
    providerName: string;
    providerNPI: string;
    providerLicense: string;
    address: import("@tellescope/types-models").Address;
}>;
export declare const billingCodeValidator: ValidatorDefinition<import("@tellescope/types-models").BillingCode>;
export declare const billingCodeValidatorOptional: ValidatorDefinition<import("@tellescope/types-models").BillingCode>;
export declare const superbillLineItemsValidator: ValidatorDefinition<SuperbillLineItem[]>;
export declare const ticketSnoozesValidator: ValidatorDefinition<TicketSnooze[]>;
export declare const accessPermissionValidator: ValidatorDefinition<AccessForResource>;
export declare const accessPermissionsValidator: ValidatorDefinition<AccessPermissions>;
export declare const organizationLimitsValidator: ValidatorDefinition<OrganizationLimits>;
declare const _LOGIN_FLOW_RESULTS: {
    readonly "continue-with-password": true;
    readonly "sent-email": true;
    readonly "sent-sms": true;
    readonly "requires-dob": true;
};
export type LoginFlowResult = keyof typeof _LOGIN_FLOW_RESULTS;
export declare const LOGIN_FLOW_RESULTS: LoginFlowResult[];
export declare const loginFlowResultValidator: ValidatorDefinition<"continue-with-password" | "requires-dob" | "sent-email" | "sent-sms">;
export declare const appointmentTermsValidator: ValidatorDefinition<AppointmentTerm[]>;
export declare const CURRENCIES: Currency[];
export declare const currencyValidator: ValidatorDefinition<"USD">;
export declare const PAYMENT_PROCESSORS: PaymentProcessor[];
export declare const paymentProcessorValidator: ValidatorDefinition<PaymentProcessor>;
export declare const normalize_chargebee_environment: (environment?: string | null) => string;
export declare const chargebeeEnvironmentValidator: ValidatorDefinition<string>;
export declare const chargebeeEnvironmentValidatorOptional: ValidatorDefinition<string>;
export declare const chargebeeCustomerIdEntryValidator: ValidatorDefinition<ChargebeeCustomerIdEntry>;
export declare const costValidator: ValidatorDefinition<{
    amount: number;
    currency: Currency;
}>;
export declare const purchaseCreditValueValidator: ValidatorDefinition<{
    type: "Credit";
    info: {
        amount: number;
        currency: Currency;
    };
}>;
export type IntegrationsTitleType = (typeof SQUARE_INTEGRATIONS_TITLE | typeof OUTLOOK_INTEGRATIONS_TITLE | typeof ZOOM_TITLE | typeof ZENDESK_INTEGRATIONS_TITLE | typeof FULLSCRIPT_INTEGRATIONS_TITLE | typeof ZUS_TITLE | typeof CANVAS_TITLE | typeof CANDID_TITLE | typeof PAGER_DUTY_TITLE | typeof SMART_METER_TITLE | typeof MFAX_TITLE | typeof ATHENA_TITLE | typeof DOSESPOT_TITLE | typeof ACTIVE_CAMPAIGN_TITLE | typeof STRIPE_TITLE | typeof EMOTII_TITLE | typeof DEVELOP_HEALTH_TITLE | typeof BRIDGE_TITLE | typeof STEDI_TITLE);
export declare const integrationTitleValidator: ValidatorDefinition<IntegrationsTitleType>;
export declare const VIDEO_INTEGRATION_TYPES: VideoIntegrationType[];
export declare const videoIntegrationTypesValidator: ValidatorDefinition<VideoIntegrationType>;
export declare const analyticsQueryResultsValidator: ValidatorDefinition<AnalyticsQueryResultValue[]>;
export declare const scheduledJourneysValidator: ValidatorDefinition<ScheduledJourney[]>;
export declare const formScoringValidator: ValidatorDefinition<FormScoring[]>;
export declare const analyticsQueryValidator: ValidatorDefinition<{
    resource: "Calendar Events";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        userIds?: string[];
        templateIds?: string[];
        starts?: DateRange;
        wasSelfScheduled?: boolean;
        wasCancelled?: boolean;
        wasCompleted?: boolean;
        wasRescheduled?: boolean;
        wasNoShowed?: boolean;
        scheduledBy?: string;
    } | undefined;
    grouping?: ({
        Type: boolean;
        "Scheduled By"?: boolean;
        "Completed By"?: boolean;
        alsoGroupByHost?: boolean;
        "Cancel Reason"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Chat Rooms";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Chats";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        "Chat Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Chat Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Emails";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: "Inbound" | "Outbound" | "Both";
        templateIds?: string[];
        subjects?: string[];
        "Email Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Email Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Endusers";
    info: {
        method: "Sum of Field";
        parameters: {
            field: string;
        };
    } | {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        activeSince?: Date | '';
        "Contacted Since"?: Date | '';
        "Submitted Forms"?: {
            qualifier: ListQueryQualifier;
            formIds: string[];
            formResponseCondition?: import("@tellescope/types-models").CompoundFilter<string>;
        };
        fields?: import("@tellescope/types-models").AnalyticsEnduserFilterField[];
        gender?: TellescopeGender;
        assignedTo?: {
            qualifier: ListQueryQualifier;
            userIds: string[];
        };
        born?: DateRange;
        tags?: ListOfStringsWithQualifier;
        entityTypes?: string[];
    } | undefined;
    grouping?: import("@tellescope/types-models").EnduserGrouping | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Files";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        names?: string[];
    } | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Form Responses";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        formIds?: string[];
        formResponseCondition?: import("@tellescope/types-models").CompoundFilter<string>;
        tags?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Submitted By"?: boolean;
        "Submission Status"?: boolean;
        "Public Identifier"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Submitted At" | ("Created At" | "Updated At")> | undefined;
} | {
    resource: "Journey Logs";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        automationStepIds?: string[];
    } | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Medications";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Meetings";
    info: {
        method: "Duration";
        parameters: undefined;
    } | {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: {
        Host?: boolean;
    } | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Orders";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Phone Calls";
    info: {
        method: "Duration";
        parameters: undefined;
    } | {
        method: "Total";
        parameters: undefined;
    } | {
        method: "Wait Time";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        "Phone Call Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Phone Call Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Purchase Credits";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Purchases";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        titles?: string[];
    } | undefined;
    grouping?: ({
        Title?: boolean;
        Cost?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "SMS Messages";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        messages?: string[];
        "SMS Tags"?: ListOfStringsWithQualifier;
        deliveryStatus?: 'All' | 'Delivered' | 'Failed';
    } | undefined;
    grouping?: ({
        "SMS Tags"?: boolean;
        Score?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Tickets";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        titles?: string[];
        closeReasons?: string[];
        userTags?: ListOfStringsWithQualifier;
        enduserFields?: import("@tellescope/types-models").AnalyticsEnduserFilterField[];
        closedAtRange?: DateRange;
    } | undefined;
    grouping?: ({
        Owner?: boolean;
        Title?: boolean;
        Outcome?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Closed At" | ("Created At" | "Updated At")> | undefined;
}>;
export declare const analyticsQueriesValidatorOptional: ValidatorDefinition<({
    resource: "Calendar Events";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        userIds?: string[];
        templateIds?: string[];
        starts?: DateRange;
        wasSelfScheduled?: boolean;
        wasCancelled?: boolean;
        wasCompleted?: boolean;
        wasRescheduled?: boolean;
        wasNoShowed?: boolean;
        scheduledBy?: string;
    } | undefined;
    grouping?: ({
        Type: boolean;
        "Scheduled By"?: boolean;
        "Completed By"?: boolean;
        alsoGroupByHost?: boolean;
        "Cancel Reason"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Chat Rooms";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Chats";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        "Chat Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Chat Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Emails";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: "Inbound" | "Outbound" | "Both";
        templateIds?: string[];
        subjects?: string[];
        "Email Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Email Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Endusers";
    info: {
        method: "Sum of Field";
        parameters: {
            field: string;
        };
    } | {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        activeSince?: Date | '';
        "Contacted Since"?: Date | '';
        "Submitted Forms"?: {
            qualifier: ListQueryQualifier;
            formIds: string[];
            formResponseCondition?: import("@tellescope/types-models").CompoundFilter<string>;
        };
        fields?: import("@tellescope/types-models").AnalyticsEnduserFilterField[];
        gender?: TellescopeGender;
        assignedTo?: {
            qualifier: ListQueryQualifier;
            userIds: string[];
        };
        born?: DateRange;
        tags?: ListOfStringsWithQualifier;
        entityTypes?: string[];
    } | undefined;
    grouping?: import("@tellescope/types-models").EnduserGrouping | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Files";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        names?: string[];
    } | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Form Responses";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        formIds?: string[];
        formResponseCondition?: import("@tellescope/types-models").CompoundFilter<string>;
        tags?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Submitted By"?: boolean;
        "Submission Status"?: boolean;
        "Public Identifier"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Submitted At" | ("Created At" | "Updated At")> | undefined;
} | {
    resource: "Journey Logs";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        automationStepIds?: string[];
    } | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Medications";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Meetings";
    info: {
        method: "Duration";
        parameters: undefined;
    } | {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: {
        Host?: boolean;
    } | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Orders";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Phone Calls";
    info: {
        method: "Duration";
        parameters: undefined;
    } | {
        method: "Total";
        parameters: undefined;
    } | {
        method: "Wait Time";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        "Phone Call Tags"?: ListOfStringsWithQualifier;
    } | undefined;
    grouping?: ({
        "Phone Call Tags"?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Purchase Credits";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {} | undefined;
    grouping?: (import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Purchases";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        titles?: string[];
    } | undefined;
    grouping?: ({
        Title?: boolean;
        Cost?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "SMS Messages";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        direction?: string;
        messages?: string[];
        "SMS Tags"?: ListOfStringsWithQualifier;
        deliveryStatus?: 'All' | 'Delivered' | 'Failed';
    } | undefined;
    grouping?: ({
        "SMS Tags"?: boolean;
        Score?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Created At" | "Updated At"> | undefined;
} | {
    resource: "Tickets";
    info: {
        method: "Total";
        parameters: undefined;
    };
    filter?: {
        titles?: string[];
        closeReasons?: string[];
        userTags?: ListOfStringsWithQualifier;
        enduserFields?: import("@tellescope/types-models").AnalyticsEnduserFilterField[];
        closedAtRange?: DateRange;
    } | undefined;
    grouping?: ({
        Owner?: boolean;
        Title?: boolean;
        Outcome?: boolean;
    } & import("@tellescope/types-models").EnduserGrouping & {
        Enduser: string;
    }) | undefined;
    range?: AnalyticsQueryRange<"Closed At" | ("Created At" | "Updated At")> | undefined;
})[]>;
export declare const ANALYTICS_FRAME_TYPES: AnalyticsFrameType[];
export declare const analyticsFrameTypeValidator: ValidatorDefinition<"Percentage">;
export declare const ANALYTICS_QUERY_TYPES: AnalyticsQueryType[];
export declare const analyticsQueryTypeValidator: ValidatorDefinition<keyof AnalyticsQueryForType>;
export declare const USER_CALL_ROUTING_BEHAVIORS: UserCallRoutingBehavior[];
export declare const userCallRoutingBehaviorValidator: ValidatorDefinition<UserCallRoutingBehavior>;
export declare const userFieldRedactionsValidator: ValidatorDefinition<Indexable<string[]>>;
export declare const userUIRestrictionsValidator: ValidatorDefinition<UserUIRestrictions>;
export declare const portalSchemaRestrictionsValidator: ValidatorDefinition<PortalSchemaRestrictions>;
export declare const externalChatGPTMessagesValidator: ValidatorDefinition<ExternalChatGPTMessage[]>;
export declare const sharedEnduserProfileViewBlockFields: {
    width: ValidatorDefinition<string>;
    maxHeight: ValidatorDefinition<number>;
};
export declare const enduserProfileViewBlockValidator: ValidatorDefinition<import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Diagnoses", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Events", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Field Group", {
    title: string;
    fields: string[];
    displayFields?: {
        field: string;
        display: string;
    }[];
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Files", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Form Responses", {
    title: string;
    formId?: string;
    fieldIds?: string[];
    showAllForms?: boolean;
    expandable?: boolean;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Labs", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Medications", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Shared Content", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Tickets", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Timeline", {
    title: string;
    filterTo?: string[];
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Zus Encounters", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"iFrame", {
    title: string;
    url: string;
    height: number;
}>>;
export declare const enduserProfileViewBlocksValidator: ValidatorDefinition<(import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Diagnoses", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Events", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Field Group", {
    title: string;
    fields: string[];
    displayFields?: {
        field: string;
        display: string;
    }[];
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Files", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Form Responses", {
    title: string;
    formId?: string;
    fieldIds?: string[];
    showAllForms?: boolean;
    expandable?: boolean;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Labs", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Medications", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Shared Content", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Tickets", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Timeline", {
    title: string;
    filterTo?: string[];
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"Zus Encounters", {
    title: string;
}> | import("@tellescope/types-models").EnduserProfileViewBlockBuilder<"iFrame", {
    title: string;
    url: string;
    height: number;
}>)[]>;
export declare const customDashboardBlockValidator: ValidatorDefinition<CustomDashboardBlock>;
export declare const customDashboardBlocksValidator: ValidatorDefinition<CustomDashboardBlock[]>;
export declare const insurancesValidator: ValidatorDefinition<Insurance[]>;
export declare const phoneTreeEventValidator: ValidatorDefinition<import("@tellescope/types-models").PhoneTreeEventBuilder<"After Action", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If False", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If No Users Answer", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If No Users Match", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If True", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Agent Outcome", {
    outcome: string;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Condition Branch", {
    branch: string;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Gather", {
    digits?: string;
    transcription?: string;
    handleNoInput?: boolean;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"Start", {}>>;
export declare const phoneTreeEventsValidator: ValidatorDefinition<(import("@tellescope/types-models").PhoneTreeEventBuilder<"After Action", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If False", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If No Users Answer", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If No Users Match", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"If True", {}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Agent Outcome", {
    outcome: string;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Condition Branch", {
    branch: string;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"On Gather", {
    digits?: string;
    transcription?: string;
    handleNoInput?: boolean;
}> | import("@tellescope/types-models").PhoneTreeEventBuilder<"Start", {}>)[]>;
export declare const phonePlaybackValidator: ValidatorDefinition<{
    type: 'Say';
    info: {
        script: string;
        url?: string;
    };
} | {
    type: "Play";
    info: {
        url: string;
        script?: string;
    };
}>;
export declare const phonePlaybackValidatorOptional: ValidatorDefinition<{
    type: 'Say';
    info: {
        script: string;
        url?: string;
    };
} | {
    type: "Play";
    info: {
        url: string;
        script?: string;
    };
} | {}>;
export declare const phoneTreeActionValidator: ValidatorDefinition<import("@tellescope/types-models").PhoneTreeActionBuilder<"AI Agent", import("@tellescope/types-models").AIAgentBaseConfig & {
    greeting?: string;
    voice?: string;
    language?: string;
    interruptible?: boolean;
    maxDurationSeconds?: number;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Add to Journey", {
    journeyId: string;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Add to Queue", {
    queueId: string;
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    holdPromptPlayback?: Partial<import("@tellescope/types-models").PhonePlayback>;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Conditional Split", {
    timezone?: Timezone;
    weeklyAvailabilities?: WeeklyAvailability[];
    hasCareTeam?: boolean;
    hasOneCareTeamMember?: boolean;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Dial Users", {
    userIds: string[];
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    duration?: number;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Enduser Condition Split", {
    branches: {
        name: string;
        enduserCondition?: Record<string, any>;
    }[];
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Forward Call", {
    to?: string;
    sipUrl?: string;
    sipUsername?: string;
    sipPassword?: string;
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Gather", {
    digits: boolean;
    speech: boolean;
    playback: import("@tellescope/types-models").PhonePlayback;
    duration?: number;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Play Message", {
    playback: import("@tellescope/types-models").PhonePlayback;
    journeyId?: string;
    outcome?: string;
    cancelAppointment?: boolean;
    confirmAppointment?: boolean;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Route Call", {
    prePlayback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    byCareTeamPrimary?: boolean;
    byCareTeam?: boolean;
    byRole?: string;
    byTags?: ListOfStringsWithQualifier;
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    duration?: number;
    addToCareTeam?: boolean;
    dialRecentAgent?: boolean;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Route Extensions", {
    extensions: {
        input: string;
        userId: string;
    }[];
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    duration?: number;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Select Care Team Member", {
    playback?: Partial<import("@tellescope/types-models").PhonePlayback>;
    playbackVoicemail?: Partial<import("@tellescope/types-models").PhonePlayback>;
}> | import("@tellescope/types-models").PhoneTreeActionBuilder<"Voicemail", {
    playback: import("@tellescope/types-models").PhonePlayback;
    journeyId?: string;
}>>;
export declare const phoneTreeNodeValidator: ValidatorDefinition<PhoneTreeNode>;
export declare const phoneTreeNodesValidator: ValidatorDefinition<PhoneTreeNode[]>;
export declare const PHONE_TREE_ENDUSER_CONDITIONS: PhoneTreeEnduserCondition[];
export declare const phoneTreeEnduserConditionValidator: ValidatorDefinition<PhoneTreeEnduserCondition>;
export declare const formCustomizationValidator: ValidatorDefinition<import("@tellescope/types-models").FormCustomization | undefined>;
export declare const languageValidator: ValidatorDefinition<Language>;
export declare const tableViewColumnsValidator: ValidatorDefinition<TableViewColumn[]>;
export declare const formFieldCalloutConditionsValidator: ValidatorDefinition<FormFieldCalloutCondition[]>;
export declare const endusersReportQueriesValidator: ValidatorDefinition<Indexable<EnduserReportQuery>>;
export declare const formResponsesReportQueriesValidator: ValidatorDefinition<Indexable<FormResponsesReportQuery>>;
export declare const phoneCallsReportQueriesValidator: ValidatorDefinition<Indexable<import("@tellescope/types-models").ReportQuery>>;
/** @deprecated Use is_valid_mm_dd_yyyy instead — it validates days-in-month and leap years */
export declare const isDateString: (_s?: string) => boolean;
export declare const is_valid_mm_dd_yyyy: (_s?: string) => boolean;
export declare const imageAttachmentValidator: ValidatorDefinition<ImageAttachment>;
export declare const mmsMessageValidator: ValidatorDefinition<GroupMMSMessage>;
export declare const mmsMessagesValidator: ValidatorDefinition<GroupMMSMessage[]>;
export declare const groupMMSUserStateValidator: ValidatorDefinition<GroupMMSUserState>;
export declare const groupMMSUserStatesValidator: ValidatorDefinition<GroupMMSUserState[]>;
export declare const sortingFieldsValidator: ValidatorDefinition<SortingField[]>;
export declare const DIAGNOSIS_TYPES: DiagnosisType[];
export declare const diagnosisTypeValidator: ValidatorDefinition<"ABF" | "ABJ" | "ABK" | "APR" | "BF" | "BJ" | "BK" | "DR" | "LOI" | "PR">;
export declare const candidProcedureCodeValidator: ValidatorDefinition<CandidProcedureCode>;
export declare const diagnosisValidator: ValidatorDefinition<Diagnosis>;
export declare const diagnosesValidator: ValidatorDefinition<Diagnosis[]>;
export declare const enduserProfileWebhooksValidator: ValidatorDefinition<BasicWebhook[]>;
export declare const syncDirectionValidator: ValidatorDefinition<SyncDirection>;
export declare const fieldSyncValidator: ValidatorDefinition<AthenaFieldSync>;
export declare const fieldsSyncValidator: ValidatorDefinition<AthenaFieldSync[]>;
export declare const athenaSubscriptionTypeValidator: ValidatorDefinition<"appointments" | "chart/healthhistory/problems" | "obepisode" | "orders" | "patients">;
export declare const athenaSubscriptionValidator: ValidatorDefinition<AthenaSubscription>;
export declare const athenaSubscriptionsValidator: ValidatorDefinition<AthenaSubscription[]>;
export declare const fieldMappingValidator: ValidatorDefinition<FieldMapping>;
export declare const fieldMappingsValidator: ValidatorDefinition<FieldMapping[]>;
export declare const analyticsFrameGroupingCategoryValidator: ValidatorDefinition<AnalyticsFrameGroupingCategory>;
export declare const analyticsFrameGroupingCategoriesValidator: ValidatorDefinition<AnalyticsFrameGroupingCategory[]>;
export declare const bookingRestrictionsByTemplateValidator: ValidatorDefinition<BookingRestrictions[]>;
export declare const enduserDiagnosisValidator: ValidatorDefinition<EnduserDiagnosis>;
export declare const recordProgramsValidator: ValidatorDefinition<RecordProgram[]>;
export declare const organizationProgramsValidator: ValidatorDefinition<OrganizationProgram[]>;
export declare const enduserProgramsValidator: ValidatorDefinition<EnduserProgram[]>;
export declare const MAX_FROM_PHONE_RULES = 100;
export declare const fromPhoneRulesValidator: ValidatorDefinition<FromPhoneRule[]>;
export declare const recentViewerValidator: ValidatorDefinition<RecentViewer>;
export declare const recentViewersValidator: ValidatorDefinition<RecentViewer[]>;
export declare const outOfOfficeBlockValidator: ValidatorDefinition<OutOfOfficeBlock>;
export declare const outOfOfficeBlocksValidator: ValidatorDefinition<OutOfOfficeBlock[]>;
export declare const userOutOfOfficeValidator: ValidatorDefinition<UserOutOfOffice>;
export declare const userOutOfOfficesValidator: ValidatorDefinition<UserOutOfOffice[]>;
export declare const emailCCValidator: ValidatorDefinition<{
    email: string;
    name?: string;
}>;
export declare const listOfEmailCCsValidator: ValidatorDefinition<{
    email: string;
    name?: string;
}[]>;
//# sourceMappingURL=validation.d.ts.map