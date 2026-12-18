import { ObjectId, is_https_embed_url, remove_script_tags, sanitize_html, sanitize_user_html } from "@tellescope/utilities"

import {
  CUD as CUDType,
  CustomUpdateOptions,
  Indexable,
  JSONType,
} from "@tellescope/types-utilities"

import {
  WEBHOOK_MODELS,
  WebhookSupportedModel, 
  FilterType,
  CustomField,
  Preference,
  JourneyState,
  JourneyStatePriority,
  EmailEncoding,
  ChatRoomType,
  AccountType,
  MessageTemplateType,
  MeetingStatus,
  SessionType,
  AttendeeInfo,
  MeetingInfo,
  VideoCallParticipantEvent,
  CUDSubscription,
  FormField,
  AutomationEventType,
  AutomationActionType,
  AutomationEvent,
  AutomationAction,
  FormResponseAutomationEvent,
  AutomationForMessage,
  AutomationForFormRequest,
  AutomationForJourneyAndState,
  AutomationForWebhook,
  SendEmailAutomationAction,
  SendSMSAutomationAction,
  SendFormAutomationAction,
  SendWebhookAutomationAction,  
  AutomatedActionStatus,
  ChatAttachment,
  FormFieldType,
  FormResponseValue,
  CalendarEventReminderType,
  MessageTemplateMode,
  AutomationCondition,
  AutomationConditionType,
  AtJourneyStateAutomationCondition,
  ChatRoomUserInfo,
  RelatedRecord,
  FormResponseSignatureAudit,
  SearchOptions,
  WithAutomationStepId,
  AfterActionEventInfo,
  AfterActionAutomationEvent,
  OnJourneyStartAutomationEvent,
  UnitOfTime,
  CreateTicketAutomationAction,
  FormUnsubmittedEvent,
  FormUnsubmittedEventInfo,
  CancelCondition,
  FormSubmitCancellationConditionInfo,
  SetEnduserStatusAutomationAction,
  SetEnduserStatusInfo,
  NotificationPreference,
  ObservationCategory,
  ObservationStatusCode,
  ObservationValue,
  ObservationComponent,
  ObservationComponentCoding,
  TicketCompletedAutomationEvent,
  CreateTicketActionInfo,
  CreateTicketAssignmentStrategy,
  CreateTicketAssignmentStrategyType,
  TicketCompletedEventInfo,
  FormResponseValueAnswer,
  PreviousFormField,
  PreviousFormFieldAfterInfo,
  PreviousFormFieldAfter,
  PreviousFormFieldType,
  PreviousFormFieldRoot,
  FormResponseAnswerEmail,
  FormResponseAnswerFile,
  FormResponseAnswerMultipleChoice,
  FormResponseAnswerNumber,
  FormResponseAnswerPhone,
  FormResponseAnswerString,
  FormResponseAnswerSignature,
  FormResponseAnswerFileValue,
  FormResponseAnswerSignatureValue,
  OrganizationTheme,
  ManagedContentRecordType,
  FlowchartUI,
  PreviousFormFieldEquals,
  PreviousFormFieldEqualsInfo,
  IntegrationAuthentication,
  OAuth2AuthenticationFields,
  FormResponseAnswerRating,
  FormResponseAnswerDate,
  FormResponseAnswerRanking,
  FormFieldOptions,
  BlockType,
  Block,
  BlockContentH1,
  BlockContentHTML,
  BlockContentRawHTML,
  BlockContentImage,
  BlockContentYoutube,
  BlockContentH2,
  PortalSettings,
  BlockContentPDF,
  DatabaseRecordFieldType,
  DatabaseRecordValues,
  DatabaseRecordField,
  OrganizationAccess,
  CalendarEventReminderInfoForType,
  CalendarEventReminderNotificationInfo,
  PortalPage,
  PortalBlockType,
  PortalBlockForType,
  CareTeamMemberPortalCustomizationInfo,
  EnduserFormResponseForEvent,
  StateCredentialInfo,
  BaseAvailabilityBlock,
  CalendarEventLimit,
  WeeklyAvailability,
  MonthlyRestriction,
  Timezone,
  TIMEZONE_MAP,
  FormType,
  FormResponseAnswerStringLong,
  ManagedContentRecordAssignmentType,
  GenericAttachment,
  CommunicationsChannel,
  AccessPermissions,
  AccessForResource,
  AccessType,
  BlockContentIFrame,
  OrganizationLimits,
  OrganizationSettings,
  GenericQuantityWithUnit,
  CustomEnduserFieldType,
  CustomEnduserFields,
  FormResponseAnswerDateString,
  TellescopeGender,
  AppointmentTerm,
  Currency,
  PaymentProcessor,
  PurchaseCreditInfo,
  PurchaseCreditInfoForType,
  PurcahseCreditType,
  Product,
  CancelConditions,
  FormsUnsubmittedEvent,
  FormResponsesAutomationEvent,
  JourneyContext,
  AnalyticsQueryType,
  AnalyticsQueryForType,
  AnalyticsQueryInfoForType,
  DateRange,
  AnalyticsQueryFilterForType,
  FormResponseAnswerGroup,
  FormSubField,
  FormResponseAnswerDescription,
  FormResponseAnswerTable,
  TableInputChoices,
  TableInputChoiceType,
  TableInputCell,
  CalendarEventPortalSettings,
  AvailabilityBlock,
  IndexUpdate,
  FormResponseAnswerAddress,
  ListQueryQualifier,
  AutomationTriggerEventType,
  AutomationTriggerEvents,
  AutomationTriggerActionType,
  AutomationTriggerActions,
  EnduserListField,
  ListItemMutation,
  AddListItemAutomationAction,
  RemoveListItemAutomationAction,
  UpdateListItemAutomationAction,
  AutomationTriggerStatus,
  EnduserBuiltInField,
  AnalyticsQueryResultValue,
  AnalyticsQueryGroupingForType,
  AnalyticsQueryRange,
  AnalyticsQueryRangeInterval,
  AnalyticsQueryRangeKeyForType,
  SuperbillProvider,
  SuperbillProviderInfo,
  SuperbillPatientInfo,
  SuperbillLineItem,
  AnalyticsFrameType,
  VideoIntegrationType,
  VALID_STATES,
  ScheduledJourney,
  FormScoring,
  EmbeddingType,
  UserCallRoutingBehavior,
  UserUIRestrictions,
  PortalSchemaRestrictions,
  ExternalChatGPTMessage,
  FormResponseAnswerTime,
  EnduserProfileViewBlocks,
  EnduserProfileViewBlockType,
  CustomDashboardBlock,
  Form,
  Insurance,
  SetEnduserFieldsAutomationAction,
  EnduserFieldSetter,
  PhoneTreeEventType,
  PhoneTreeEvents,
  PhoneTreeNode,
  PhoneTreeActionType,
  PhoneTreeActions,
  PhoneTreeAgentToolType,
  PhoneTreeAgentTools,
  PhonePlaybackType,
  PhonePlaybackInfo,
  Enduser,
  FormResponseAnswerStripe,
  PhoneTreeEnduserCondition,
  WaitForTriggerAutomationEvent,
  ShareContentAutomationAction,
  FormResponseAnswerDropdown,
  NotifyTeamAutomationAction,
  ListOfStringsWithQualifier,
  TicketActionType,
  TicketAction,
  TicketActions,
  FormResponseAnswerFiles,
  DatabaseRecordFields,
  FormResponseAnswerDatabaseSelect,
  DatabaseSelectResponse,
  AddEnduserTagsAutomationAction,
  AddToJourneyAutomationAction,
  FormResponseAnswerMedications,
  MedicationResponse,
  Language,
  RemoveFromJourneyAutomationAction,
  TableViewColumn,
  FormFieldCalloutCondition,
  FormFieldCalloutConditionComparison,
  EnduserReportQuery,
  FormResponsesReportQuery,
  PhoneCallsReportQuery,
  TypedField,
  TicketSnooze,
  IterableSendEmailAutomationAction,
  IterableCustomEventAutomationAction,
  IterableFieldsMapping,
  ZendeskCreateTicketAutomationAction,
  CreateCarePlanAutomationAction,
  CompleteCarePlanAutomationAction,
  CustomDashboardViewBlock,
  ZusSyncAutomationAction,
  FormResponseAnswerRelatedContacts,
  AssignToQueueInfo,
  PreviousFormCompoundLogic,
  GroupMMSMessage,
  GroupMMSUserState,
  ImageAttachment,
  SortingField,
  TicketReminder,
  EnduserInsurance,
  Pharmacy,
  FormResponseAnswerInsurance,
  FormResponseAnswerBridgeEligibility,
  FormResponseAnswerCandidEligibility,
  FormResponseAnswerStediEligibility,
  FormResponseAnswerPharmacySearch,
  CanvasConsentCategory,
  DiagnosisTypes,
  DiagnosisType,
  Diagnosis,
  FormResponseAnswerAppointmentBooking,
  CanvasCoding,
  VitalConfigurationRange,
  VitalComparisons,
  PagerDutyCreateIncidentAutomationAction,
  SenderAssignmentStrategyType,
  SenderAssignmentStrategy,
  SenderAssignmentStrategies,
  SmartMeterPlaceOrderAutomationAction,
  SmartMeterOrderLineItem,
  FormFieldFeedback,
  FormFieldOptionDetails,
  MultipleChoiceOptions,
  CandidProcedureCode,
  BasicWebhook,
  RemoveEnduserTagsAutomationAction,
  HealthieSyncAutomationAction,
  SyncDirection,
  AthenaFieldSync,
  AthenaSubscription,
  CompleteTicketsAutomationAction,
  ChangeContactTypeAutomationAction,
  FormResponseAnswerHeight,
  FormResponseAnswerRedirect,
  BlockContentLink,
  FormResponseAnswerHiddenValue,
  HealthieAddToCourseAutomationAction,
  LabeledField,
  HealthieSendChatAutomationAction,
  HealthiePushFormsAutomationAction,
  ZusPullAutomationAction,
  FieldMapping,
  ActiveCampaignSyncAutomationAction,
  AnalyticsFrameGroupingCategory,
  FormResponseAnswerEmotii,
  BookingRestrictions,
  SwitchToRelatedContactAutomationAction,
  ElationSyncAutomationAction,
  CanvasSyncAutomationAction,
  EnduserDiagnosis,
  EnduserProgram,
  RecordProgram,
  OrganizationProgram,
  FromPhoneRule,
  FromPhoneRuleUserCondition,
  SendChatAutomationAction,
  FormResponseAnswerAllergies,
  AllergyResponse,
  FormResponseAnswerConditions,
  ActiveCampaignAddToListsAutomationAction,
  BaseResponse,
  ConditionResponse,
  PushFormsAutomationAction,
  FormResponseAnswerRichText,
  DevelopHealthMedicationEligibilityAutomationAction,
  RemoveFromAllJourneysAutomationAction,
  FormResponseAnswerChargebee,
  FormResponseAnswerBelugaPatientPreference,
  CancelFutureAppointmentsAutomationAction,
  CustomerIOIdentifyAction,
  CustomerIOTrackAction,
  AddAccessTagsAutomationAction,
  RemoveAccessTagsAutomationAction,
  CancelCurrentEventAction,
  ConfirmCurrentEventAction,
  CanvasCreateNoteAutomationAction,
  CanvasAddToGroupAutomationAction,
  RecentViewer,
  AthenaSyncAutomationAction,
  ZusSubscribeAutomationAction,
  OutboundCallAutomationAction,
  OnCallOutcomeAutomationEvent,
  AssignCareTeamAutomationAction,
  RemoveCareTeamAutomationAction,
  CallUserAutomationAction,
  StripeChargeCardOnFileAutomationAction,
  StripeCancelSubscriptionAutomationAction,
  ChargebeeChargeCardOnFileAutomationAction,
  FormResponseAnswerTimezone,
  BrandedWebhookActions,
  OutOfOfficeBlock,
  UserOutOfOffice,
  MetriportSyncAutomationAction,
  MetriportPushFormResponseAutomationAction,
  AIDecisionAutomationAction,
  GenerateEnduserSummaryAutomationAction,
  GenerateSuggestedReplyAutomationAction,
  CreateNoteAutomationAction,
  StartAIConversationAutomationAction,
  StartAIConversationActionInfo,
  AssignInboxItemAutomationAction,
  CreateScriptSureDraftAutomationAction,
  PushVITLPatientAutomationAction,
  BelugaAutoRxAutomationAction,
  BelugaAutoRxPatientPreferenceItem,
  BelugaUpdateVisitAutomationAction,
  BelugaUpdateVisitPatientPreferenceItem,
  BelugaTriggerRefillAutomationAction,
  MdiTriggerRefillAutomationAction,
  BelugaTriggerRefillPatientPreferenceItem,
  OnAIDecisionAutomationEvent,
  OnAIConversationOutcomeAutomationEvent,
  OnErrorEventInfo,
  OnErrorAutomationEvent,
  AIContextSource,
  AgentAttachmentBlock,
  AgentCacheControl,
  AgentContentBlock,
  AgentMessageInput,
  AgentToolChoice,
  AgentToolInput,
  AgentTextBlock,
  AISummaryConfiguration,
  AISummaryDataSource,
  AISummaryDataSourceConfig,
  LinkedAccountAccessEntry,
  StripeCheckoutItem,
  ChargebeeCheckoutItem,
  ChargebeeCustomerIdEntry,
} from "@tellescope/types-models"
import {
  AppointmentBookingPage,
  UserDisplayInfo,
} from "@tellescope/types-client"

import v from 'validator'
export const {
  isDate,
  isEmail,
  isMobilePhone,
  isSlug,
  isMongoId,
  isMimeType,
  isURL,
} = v
import isBoolean from "validator/lib/isBoolean" // better for tree-shaking in more configurations

// import {
//   BUSINESS_TYPE,
// } from "@tellescope/constants"

import {
  filter_object,
  is_defined,
  is_object,
  is_whitespace,
  is_well_formed_compound_filter,
  object_is_empty,
  to_object_id,
} from "@tellescope/utilities"
import {
  ACTIVE_CAMPAIGN_TITLE,
  ALL_ACCESS,
  ASSIGNED_ACCESS,
  ATHENA_TITLE,
  AUTOMATED_ACTION_CANCEL_REASONS,
  BRIDGE_TITLE,
  CANDID_TITLE,
  CANVAS_TITLE,
  DEFAULT_ACCESS,
  DEVELOP_HEALTH_TITLE,
  DOSESPOT_TITLE,
  EMOTII_TITLE,
  ENDUSER_FIELD_TYPES,
  FULLSCRIPT_INTEGRATIONS_TITLE,
  INSURANCE_RELATIONSHIPS,
  MFAX_TITLE,
  NO_ACCESS,
  OUTLOOK_INTEGRATIONS_TITLE,
  PAGER_DUTY_TITLE,
  SELECTABLE_AI_MODELS,
  SelectableAIModel,
  SMART_METER_TITLE,
  STEDI_TITLE,
  SQUARE_INTEGRATIONS_TITLE,
  STRIPE_TITLE,
  ZENDESK_INTEGRATIONS_TITLE,
  ZOOM_TITLE,
  ZUS_TITLE,
 } from "@tellescope/constants"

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
  unique?: boolean, // should list contain uniques
  field?: string,
  escapeHTML?: boolean, // strips ALL tags, for values that are meant to be plain text
  sanitizeUserHTML?: boolean, // keeps formatting but drops anything executable or framing, for values stored AND rendered as HTML
}
export interface ValidatorOptionsForValue extends ValidatorOptions {
  listOf?: false;
}
export interface ValidatorOptionsForList extends ValidatorOptions {
  listOf: true;
}
export type ValidatorOptionsUnion = ValidatorOptionsForValue | ValidatorOptionsForList

export type EscapeWithOptions<R=any> = (o: ValidatorOptions) => (v: JSONType) => R
export type EscapeFunction<R=any> = (v: JSONType) => R
export type EscapeToList<R=any> = EscapeFunction<R[]>

export type EscapeBuilder <R=any> = {
  (o?: ValidatorOptionsForValue): EscapeFunction<R>;
  (o?: ValidatorOptionsForList):  EscapeFunction<R[]>;
}
export type ComplexEscapeBuilder <C,R=any> = (customization: C) => EscapeBuilder<R>

export type ValidatorDefinition <R=any> = {
  validate: EscapeBuilder<R>,
  getType: () => string | object,
  getExample: () => string | number | boolean | object,
}
export type ValidatorBuilder <R=any, C={}> = (options: ValidatorOptions & C) => ValidatorDefinition<R>

const EXAMPLE_OBJECT_ID = '60398b0231a295e64f084fd9'
const getTypeString = () => "string"
const getTypeNumber = () => "number"
const getExampleString = () => 'example string'
const getExampleObjectId = () => EXAMPLE_OBJECT_ID

export type InputValues <T> = { [K in keyof T]: JSONType }
export type InputValidation<T> = { [K in keyof T]: ValidatorDefinition }
export type InputValidationOld<T> = { [K in keyof T]: EscapeFunction }

const escape_fieldValue = (f: any) => (
  typeof f === 'string'
    ? remove_script_tags(f)
    : f
)

export const MAX_FILE_SIZE = 1000000000 // 1gb megabytes in bytes
const DEFAULT_MAX_LENGTH = 50000
type BuildValidator_T = {
  (escapeFunction: EscapeFunction, options: ValidatorOptionsForList): EscapeToList;
  (escapeFunction: EscapeFunction, options: ValidatorOptionsForValue): EscapeFunction;
}
export const build_validator: BuildValidator_T = (escapeFunction, options={} as ValidatorOptionsUnion): EscapeToList | EscapeFunction => {
  const { 
    shouldTruncate, isOptional, toLower,
    emptyStringOk, emptyListOk, nullOk,
    isObject, isNumber, listOf, isBoolean,
    unique, field='', escapeHTML, sanitizeUserHTML,
  } = options

  const minLength = options.minLength || 0
  const maxLength = options.maxLength || DEFAULT_MAX_LENGTH

  return (fieldValue: JSONType) => {
    if (isOptional && fieldValue === undefined) return undefined
    if (isOptional && fieldValue === null && !nullOk) return undefined
    if (nullOk && fieldValue === null) return null

    // ensure this comes before emptyStringOk to ensure empty string types are coerced to empty array when empty list is ok
    if (listOf && (fieldValue as JSONType[])?.length === 0) {
      if (emptyListOk) return []
      else throw new Error("Expecting a list of values but list is empty")
    }

    if ((emptyStringOk || isOptional) && fieldValue === '') return ''
    if (!emptyStringOk && fieldValue === '') throw `Expecting non-empty string but got ${escape_fieldValue(fieldValue)}`
    if (isObject && typeof fieldValue !== 'object') {
      try {
        if (typeof fieldValue !== 'string') throw ''

        // be helpful and decodeURI if needed (%22 is invalid in JSON unless at least one '"" is present, so this should be safe)
        if (fieldValue && fieldValue.includes('%22') && !fieldValue.includes('"')) {
          fieldValue = JSON.parse(decodeURIComponent(fieldValue)) 
        } else {
          fieldValue = JSON.parse(fieldValue) // seems necessary for parsing query string
        }

      } catch(err) {
        throw `Expecting an object but got ${escape_fieldValue(fieldValue)}`
      }
    }
    if (isNumber && fieldValue === 0) return 0 // avoid falsey issues later

    if (!isOptional && !fieldValue && !(isBoolean && fieldValue === false)) {
      throw { message: 'missing value', field }
    }

    // asserts for listOf === true, that fieldValue typed as array
    if (listOf && !Array.isArray(fieldValue)) throw `Expecting a list of values but got ${escape_fieldValue(fieldValue)}`

    if (toLower && typeof fieldValue === 'string') {
      fieldValue = fieldValue.toLowerCase()
    }

    let values = listOf && Array.isArray(fieldValue) ? fieldValue.filter(a => !!a || (a === 0 && isNumber)) : [fieldValue]
    if (listOf && unique && Array.isArray(values)) {
      values = Array.from(new Set(values))
    }
    let escapedValues = []

    if (values.length > 1000) throw new Error("Arrays should not contain more than 1000 elements")

    for (let value of values) { 
        if (emptyStringOk && value === '') {
          escapedValues.push(''); continue;
        }
        let escapedValue = escapeFunction(value) // may throw exception, this is fine

        if (typeof escapedValue === 'string' && escapeHTML) {
          escapedValue = sanitize_html(escapedValue)
        }

        // before the maxLength check below, so the limit applies to what actually gets stored
        // (sanitizing can lengthen a value: external links gain target/rel)
        if (typeof escapedValue === 'string' && sanitizeUserHTML) {
          escapedValue = sanitize_user_html(escapedValue)
        }

        if (typeof escapedValue === 'string') { // is string
            if (escapedValue.length > maxLength) {
                if (shouldTruncate) {
                    escapedValue = escapedValue.substring(0, maxLength)
                } else {
                    throw `Length of escapedValue ${escapedValue} exceeds maxLength ${maxLength}`
                }
            }
            if (escapedValue.length < minLength) {
              throw new Error(`Length of escapedValue ${escapedValue} shorter than minLength ${minLength}`)
            }

            if (!isOptional && escapedValue.length === 0) {
                throw `Value has 0 length after escaping but field is required`
            }
        } else if (isObject && is_object(escapedValue)) { // is parsed JSON
            let parsed = JSON.stringify(escapedValue)
            if (parsed.length > maxLength) {
              throw `Length of JSON ${parsed} exceeds maxLength ${maxLength}`
            }
        } 
        escapedValues.push(escapedValue)
    }
    return listOf ? escapedValues : escapedValues[0]
  }
}

export const fieldsToValidationOld = <T>(fs: { [K in keyof T]: { validator: ValidatorDefinition, required?: boolean } }): InputValidationOld<T> => {
  const validation = {} as InputValidationOld<T>

  for (const f in fs) {
    validation[f] =  fs[f].validator.validate({ isOptional: !fs[f].required }) 
  }

  return validation
}


/********************************* VALIDATORS *********************************/
const optionsWithDefaults = (options={} as ValidatorOptions) => {
  return {
    maxLength: options.maxLength || 1000,
    minLength: options.minLength || 0,
    shouldTruncate: options.shouldTruncate || false,
    isOptional: options.isOptional || false,
    emptyStringOk: options.emptyStringOk || false,
    nullOk: options.nullOk || false,
    isObject: options.isObject || false,
    isNumber: options.isNumber || false,
    isBoolean: options.isBoolean || false,
    listOf: options.listOf || false,
    emptyListOk: options.emptyListOk || false,
  }
}

export const binaryOrValidator = <A, B>(f1: EscapeFunction<A>, f2: EscapeFunction<B>): EscapeBuilder<A | B> => (o={}) => build_validator(
  value => {
    try {
      return f1(value)
    } catch(err) {
      return f2(value)
    }
  }, 
  { ...o, listOf: false }
)
export const orValidator = <T>(validators: { [K in keyof T]: ValidatorDefinition<T[K]> }, _o?: { isNumber?: boolean, isOptional?: boolean }): ValidatorDefinition<T[keyof T]> => ({
  validate: (o={}) => build_validator(
    value => {
      for (const field in validators) {
        const escape = validators[field]
        try {
          // console.log(field, value)
          return escape.validate()(value)
        } catch(err) { 
          // console.error(err)
          continue 
        }
      }
      throw `Value does not match any of the expected options: ${typeof value === 'object' ? JSON.stringify(value, null, 2) : ''}`
    },
    { ..._o, ...o, listOf: false }
  ),
  getExample: () => (Object.values(validators)[0] as ValidatorDefinition).getExample(),
  getType: () => [Object.values(validators).map(v => (v as ValidatorDefinition).getType())]
})

export const filterCommandsValidator: EscapeBuilder<FilterType> = (o={}) => build_validator(
  (value: any) => {
    if (!is_object(value)) { throw new Error("Expecting object value for FilterType") }
    
    // this incorrectly prevents multiple combinations (e.g. gt and lt)
    // if (value._exists && typeof value._exists === 'boolean' ) return { _exists: value._exists }
    // if (value._gt && typeof value._gt === 'number' ) return { _gt: value._gt }
    // if (value._gte && typeof value._gte === 'number' ) return { _gte: value._gte }
    // if (value._lt && typeof value._lt === 'number' ) return { _lt: value._lt }
    // if (value._lte && typeof value._gt === 'number' ) return { _lte: value._lte }
    // if (value._all && Array.isArray(value._all)) return { _all: value._all }
    // if (value._in && Array.isArray(value._in)) return { _in: value._in }
    // if (value._nin && Array.isArray(value._nin)) return { _nin: value._nin }
    // if (value._ne) return { _ne: value._ne }
    
    if (Object.keys(value).find(k => k.startsWith('$'))) { // ignore any $ injections
      throw new Error(`Unknown filter value ${JSON.stringify(value)}`)
    }

    return value
  }, { ...o, isObject: true, listOf: false }
)

export const convertCommand = (key: string, value: any) => {
  if (key === '_exists') {
    return { $exists: value }
  } else if (key === '_lt') {
    return { $lt: value }
  } else if (key === '_lte') {
    return { $lte: value }
  } else if (key === '_gt') {
    return { $gt: value }
  } else if (key === '_gte') {
    return { $gte: value }
  } else if (key === '_all') {
    return { $all: value }
  } else if (key === '_in') {
    return { $in: value }
  } else if (key === '_nin') {
    return { $nin: value }
  } else if (key === '_ne') {
    return { $ne: value }
  }

  return null
}

export const convertCommands = (operators: Indexable<any>) => {
  const filterOperators = {} as Indexable

  for (const field in operators) {
    const value = operators[field] as FilterType
    const keys = Object.keys(value)

    for (const key of keys) {
      const converted = convertCommand(key, value[key as keyof typeof value])
      if (converted) {
        filterOperators[field] = { ...filterOperators[field], ...converted }
      }
    } 
  }

  return filterOperators
}

interface ObjectOptions {
  emptyOk?: boolean,
  isOptional?: boolean,
  throwOnUnrecognizedField?: boolean,
  inputModifier?: (i: any) => any,
}

export const objectValidatorOld = <T extends object>(i: InputValidationOld<Required<T>>, objectOptions={ emptyOk: true } as ObjectOptions): EscapeBuilder<T>  => (o={}) => build_validator(
  (object: any) => {
    const emptyOk = objectOptions.emptyOk ?? true
    const validated = {} as T

    if (!is_object(object)) {
      throw new Error(`Expected a non-null object by got ${object}`)
    }
    if (!emptyOk && object_is_empty(object)) {
      throw new Error(`Expected a non-empty object`)
    }

    // don't throw on unrecognized fields, just ignore/don't validate them
    if (objectOptions.throwOnUnrecognizedField) {
      const unrecognizedFields = []
      for (const field in object) {
        if (!(i as Indexable)[field]) {
          unrecognizedFields.push(field)
        } 
      }
      if (unrecognizedFields.length > 0) {
        throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`)
      }
    }

    for (const field in i) {
      const value = (object as Indexable)[field] 
      const escaped = i[field](value) // may be required
      if (escaped === undefined) continue

      validated[field] = escaped
    }

    return validated
  }, { ...o, isObject: true, listOf: false }
)
export const listValidatorOld = <T>(b: EscapeFunction<T>): EscapeBuilder<T[]> => o => build_validator(
  b, { ...o, listOf: true }
)

const exampleObject = (fields: InputValidation<any>) => {
  const examples = {} as Indexable<string | number | boolean | object>

  for (const field in fields) {
    examples[field] = fields[field].getExample()
  }

  return examples
}
const typeObject = (fields: InputValidation<any>) => {
  const types = {} as Indexable<string | object>

  for (const field in fields) {
    types[field] = fields[field].getType()
  }

  return types
}

export const objectValidator = <T extends object | undefined>(i: InputValidation<Required<T>>, objectOptions={ emptyOk: true } as ObjectOptions): ValidatorDefinition<T>  => ({
  validate: (o={}) => build_validator(
    (_object: any) => {
      const object = objectOptions.inputModifier?.(_object) || _object
      const emptyOk = objectOptions.emptyOk ?? true
      // const isOptional = !!objectOptions.isOptional || o.isOptional
      const validated = {} as T

      if (!is_object(object)) {
        throw new Error(`Expected a non-null object by got ${object}`)
      }
      if (!emptyOk && object_is_empty(object)) {
        throw new Error(`Expected a non-empty object`)
      }

      // don't throw on unrecognized fields, just ignore/don't validate them
      if (objectOptions.throwOnUnrecognizedField) {
        const unrecognizedFields = []
        for (const field in object) {
          if (!(i as Indexable)[field]) {
            unrecognizedFields.push(field)
          } 
        }
        if (unrecognizedFields.length > 0) {
          throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`)
        }
      }

      for (const field in i) {
        // console.log('validating field of object', field)
        const value = (object as Indexable)[field] 
        try {
          const escaped = i[field].validate({ field })(value) // may be required

          // console.log('escaped', escaped)
          if (escaped === undefined) continue

          (validated as Indexable)[field] = escaped
        } catch(err: any) {
          if (err.message === 'missing value') {
            throw { ...err, field: o.field || field }
          }
          throw err
        }
      }

      return validated
    }, { ...o, maxLength: 100000, isObject: true, listOf: false, isOptional: !!objectOptions.isOptional || o.isOptional }
  ),
  getExample: () => exampleObject(i),
  getType: () => typeObject(i),
})

export const listOfObjectsValidator = <T extends object>(i: InputValidation<Required<T>>, objectOptions={ emptyOk: true }): ValidatorDefinition<T[]> => ({
  validate: (o={}) => build_validator(
    (object: any) => {
      const emptyOk = !!objectOptions.emptyOk || o.emptyListOk
      const validated = {} as T

      if (!is_object(object)) {
        throw new Error(`Expected a non-null object by got ${object}`)
      }
      if (!emptyOk && object_is_empty(object)) {
        throw new Error(`Expected a non-empty object`)
      }

      // don't throw on unrecognized fields, just ignore/don't validate them
      // const unrecognizedFields = []
      // for (const field in object) {
      //   if (!(i as Indexable)[field]) {
      //     unrecognizedFields.push(field)
      //   } 
      // }
      // if (unrecognizedFields.length > 0) {
      //   throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`)
      // }

      for (const field in i) {
        const value = (object as Indexable)[field] 

        const escaped = i[field].validate()(value) // may be required
        if (escaped === undefined) continue

        validated[field] = escaped
      }

      return validated
    }, { ...o, isObject: true, listOf: true, emptyListOk: !!objectOptions.emptyOk || o.emptyListOk }
  ),
  getExample: () => [exampleObject(i)], // don't forget list
  getType: () => [typeObject(i)] // don't forget list
})

export const objectAnyFieldsValidator = <T>(valueValidator?: ValidatorDefinition<T>): ValidatorDefinition<Indexable<T>> => ({
  validate: (o={}) => build_validator(
    (object={} as any) => {
      if (!is_object(object)) { throw new Error("Expected a non-null object by got ${object}") }

      const validated = {} as Indexable

      for (const field in object) {
        if (valueValidator) {
          validated[field] = valueValidator.validate()(object[field])
        } else if (typeof object[field] === 'number') {
          validated[field] = numberValidator.validate()(object[field])
        } else if (typeof object[field] === 'string') {
          validated[field] = stringValidator.validate({ emptyStringOk: true })(object[field])
        } else if (object[field] === null) {
          validated[field] = null
        } else {
          if (valueValidator) {
            throw new Error(`Field ${field} is not a string or number`)
          }
          validated[field] = object[field]
        }
      }

      return validated
    }, { ...o, isObject: true, listOf: false, isOptional: true }
  ),
  getExample: () => `{ "key": ${valueValidator?.getExample?.() ?? '"value"'} }`,
  getType: () => `{ "key": ${valueValidator?.getType?.() ?? 'string'} }`,
})
export const objectAnyFieldsAnyValuesValidator = objectAnyFieldsValidator()

// Values inside conditional logic were previously compiled and executed with new Function()
// by responses_satisfy_conditions when they took the form $JS(...). That sink is removed; this rejects
// the syntax at write time so it cannot be reintroduced through stored configuration.
//
// The check recurses because a CompoundFilter nests arbitrarily —
// { $and: [{ condition: { <fieldId>: { $gt: "..." } } }] } — while objectAnyFieldsValidator only
// inspects top-level values, so the string was never previously examined at all.
const JS_EXPRESSION_PREFIX = '$JS('
const MAX_FILTER_DEPTH = 200 // far beyond any real form logic; guards against stack overflow on hostile input

const throw_on_js_expression = (value: any, depth=0): void => {
  if (depth > MAX_FILTER_DEPTH) { throw new Error("Conditional logic is nested too deeply") }

  if (typeof value === 'string') {
    if (value.trimStart().startsWith(JS_EXPRESSION_PREFIX)) {
      throw new Error(`Conditional logic values may not contain ${JS_EXPRESSION_PREFIX}...) expressions`)
    }
    return
  }
  if (Array.isArray(value)) {
    for (const entry of value) { throw_on_js_expression(entry, depth + 1) }
    return
  }
  if (is_object(value)) {
    for (const key in value) { throw_on_js_expression(value[key], depth + 1) }
  }
}

const with_js_expression_check = (validator: ValidatorDefinition<Indexable>): ValidatorDefinition<Indexable> => ({
  ...validator,
  validate: ((o: any={}) => { // any: EscapeBuilder is an overloaded signature, so the options union can't be forwarded
    const escape = validator.validate(o) as EscapeFunction<Indexable>
    return (value: JSONType) => {
      const validated = escape(value)
      throw_on_js_expression(validated)
      return validated
    }
  }) as EscapeBuilder<Indexable>,
})

export const basicFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator)
export const compoundFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator)

export const optionalEmptyObjectValidator: ValidatorDefinition<object> = ({
  validate: (o={}) => build_validator(
    (object: any) => { 
      return {} 
    }, 
    { ...o, isOptional: true, isObject: true, listOf: false }
  ),
  getExample: () => `{ }`,
  getType: () => `{ }`,
})

export const optionalAnyObjectValidator: ValidatorDefinition<object> = ({
  validate: (o={}) => build_validator(
    (object: any) => { 
      if (typeof object !== 'object') throw "Must be an object value"
      return object
    }, 
    { ...o, isOptional: true, isObject: true, listOf: false }
  ),
  getExample: () => `{ }`,
  getType: () => `{ }`,
})


export const escapeString: EscapeWithOptions<string> = (o={}) => string => {
  if (typeof string !== "string") throw new Error('Expecting string value')

  if (o.trim) {
    string = string.trim()

    if (o.isOptional && string === '') {
      throw new Error(o.errorMessage || "String is only whitespace")
    }
  }
  return string
}

export const stringValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: o.maxLength ?? 1000, listOf: false  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidatorOptional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: o.maxLength ?? 1000, listOf: false, isOptional: true, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidatorOptionalEmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: o.maxLength ?? 1000, listOf: false, isOptional: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator5000OptionalEmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: o.maxLength ?? 5000, listOf: false, isOptional: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator100: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100, listOf: false  }
  ),
  getExample: getExampleString,
  getType: getTypeString
}
export const stringValidator100Optional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: getExampleString,
  getType: getTypeString
}
export const stringValidator100EscapeHTML: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100, listOf: false, escapeHTML: true }
  ),
  getExample: getExampleString,
  getType: getTypeString
}
export const stringValidator105: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 105, listOf: false }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}

export const stringValidator210: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 210, listOf: false  }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator250: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 250, listOf: false  }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator1000: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 1000, listOf: false  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator1000Optional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 1000, listOf: false, isOptional: true, emptyStringOk: true,  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator5000: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 5000, listOf: false  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator20000ptional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 20000, listOf: false, isOptional: true, emptyStringOk: true,  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator5000EmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 5000, listOf: false, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator5000Optional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator25000: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 25000, listOf: false  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator100000: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100000, listOf: false  }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator100000EmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100000, listOf: false, emptyStringOk: true }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator100000OptionalEmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator100000OptionalEmptyOkayEscapeHTML: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true, escapeHTML: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator25000OptionalEmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 25000, isOptional: true, listOf: false, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
// For HTML authored by whoever fills out a form (including anonymous visitors on public intake pages),
// which is stored as HTML and later rendered as HTML. 30000 rather than the 25000 of its plain-text
// neighbor is headroom for the sanitizer's own additions (~40 characters of target/rel per external
// link), so an answer that was accepted once is still accepted when the client re-submits the stored,
// slightly longer version of it.
export const stringValidator30000RichTextHTML: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 30000, isOptional: true, listOf: false, emptyStringOk: true, sanitizeUserHTML: true }
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const stringValidator25000EmptyOkay: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 25000, listOf: false, emptyStringOk: true } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}
export const SMSMessageValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    escapeString(o), { ...o, maxLength: 1200, listOf: false  } 
  ),
  getExample: getExampleString,
  getType: getTypeString,
}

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
export const jsonStringValidator = (
  { maxLength, label='value' }: { maxLength: number, label?: string }
): ValidatorDefinition<string> => ({
  validate: (o={}) => build_validator(
    (value: any) => {
      if (typeof value !== 'string') throw new Error(`${label} must be a JSON string`)
      // length first: never interpolate the value itself into an error
      if (value.length > maxLength) {
        throw new Error(`${label} exceeds the ${maxLength} character limit (received ${value.length})`)
      }

      let parsed: any
      try {
        parsed = JSON.parse(value)
      } catch (err) {
        throw new Error(`${label} must be a JSON string, but it is not valid JSON`)
      }
      // is_object is true for arrays and false for null, so both are screened explicitly
      if (!is_object(parsed) || Array.isArray(parsed)) {
        throw new Error(`${label} must be a JSON string encoding an object`)
      }

      return value // the parse is a check, not a transform — the original string is what is stored
    },
    { ...o, isObject: false, listOf: false, maxLength },
  ),
  getExample: () => '{"format":"tellescope-ai-app","version":1}',
  getType: getTypeString,
})

/** `^[a-z][a-z0-9-]{0,49}$` — a free slug, NOT an enum, so the front end can introduce a new kind
 *  of ai_document without a backend deploy. The server branches on exactly one value, 'agent'. */
export const AI_DOCUMENT_KIND_REGEX = /^[a-z][a-z0-9-]{0,49}$/
export const aiDocumentKindValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    (value: any) => {
      if (typeof value !== 'string') throw new Error('kind must be a string')
      if (!AI_DOCUMENT_KIND_REGEX.test(value)) {
        throw new Error(
          "kind must be a lowercase slug of 1-50 characters matching ^[a-z][a-z0-9-]{0,49}$ (e.g. 'app', 'agent')"
        )
      }
      return value
    },
    { ...o, listOf: false, maxLength: 50 },
  ),
  getExample: () => 'app',
  getType: getTypeString,
}

export const listValidator = <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ..._o, ...o, listOf: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})
export const listValidatorEmptyOk = <T>(b: ValidatorDefinition<T>, o?: ValidatorOptions): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ...o, listOf: true, emptyListOk: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})
export const listValidatorOptionalOrEmptyOk = <T>(b: ValidatorDefinition<T>, o?: ValidatorOptions): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ...o, listOf: true, emptyListOk: true, isOptional: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})
export const listValidatorUnique = <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ..._o, ...o, listOf: true, unique: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})
export const listValidatorUniqueEmptyOkay = <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ..._o, ...o, listOf: true, unique: true, emptyListOk: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})
export const listValidatorUniqueOptionalEmptyOkay = <T>(b: ValidatorDefinition<T>, _o?: ValidatorOptions | ValidatorOptionsForList): ValidatorDefinition<T[]> => ({
  validate: o => build_validator(b.validate(o as any), { ..._o, ...o, listOf: true, unique: true, emptyListOk: true, isOptional: true }),
  getExample: () => [b.getExample()],
  getType: () => [b.getExample()],
})

export const listOfStringsValidator = listValidator(stringValidator) 
export const listOfStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(stringValidator) 
export const listOfStringsValidatorEmptyOk = listValidatorEmptyOk(stringValidator) 
export const listOfStringsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(stringValidator)
export const listOfObjectAnyFieldsAnyValuesValidator = listValidator(objectAnyFieldsAnyValuesValidator)

export const listOfUniqueStringsValidatorEmptyOk = listValidatorUniqueEmptyOkay(stringValidator) 

export const booleanValidatorBuilder: ValidatorBuilder<boolean> = (defaults) => ({
  validate: (options={}) => build_validator(
    boolean => {
      if (boolean === 'true') return true
      if (boolean === 'false') return false

      if (typeof boolean !== 'boolean') {
        throw new Error(options.errorMessage || "Invalid boolean")
      }
      return boolean
    }, 
    { ...defaults, ...options, isBoolean: true, listOf: false }
  ),
  getExample: () => true,
  getType: () => "boolean",
})
export const booleanValidator = booleanValidatorBuilder({ })
export const booleanValidatorOptional = booleanValidatorBuilder({ isOptional: true })

export const escapeMongoId: EscapeFunction<string> = (mongoId: any) => {
  if (typeof mongoId !== 'string') throw new Error('Expecting string id')
  if (!isMongoId(mongoId)) {
    throw new Error("Invalid id")
  }
  return mongoId
}
export const mongoIdValidator: ValidatorDefinition<ObjectId> = {
  validate: (o={}) => build_validator(
    s => to_object_id(escapeMongoId(s)), { ...optionsWithDefaults(o), maxLength: 100, listOf: false } 
  ),
  getType: getTypeString,
  getExample: getExampleObjectId,
}
export const buildMongoIdStringValidator: ValidatorBuilder<string> = (options) => ({
  validate: (o={}) => build_validator(
    escapeMongoId, { ...optionsWithDefaults({ ...options, ...o }), maxLength: 100, listOf: false } 
  ),
  getType: getTypeString,
  getExample: getExampleObjectId,
})

export const nullValidator: EscapeBuilder<null> = (o={}) => build_validator(
  v => {
    if (v !== null) throw Error('Expecting null')

    return v
  }, 
  { ...o, listOf: false }
) 

export const stringReadonlyValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    s => { throw new Error("This field cannot be updated") }, 
    { ...o, isOptional: true, emptyStringOk: true, listOf: false }
  ),
  getType: getTypeString,
  getExample: () => "string (readonly)",
}

export const mongoIdRequired = mongoIdValidator.validate()
export const mongoIdOptional = mongoIdValidator.validate({ isOptional: true })
export const listOfMongoIdValidator = listValidator(mongoIdValidator)

export const mongoIdStringRequired = buildMongoIdStringValidator({ isOptional: false })
export const mongoIdStringOptional = buildMongoIdStringValidator({ isOptional: true })
export const listOfMongoIdStringValidator = listValidator(mongoIdStringRequired)
export const listOfMongoIdStringValidatorOptional = listValidator(mongoIdStringRequired, { isOptional: true })
export const listOfMongoIdStringValidatorEmptyOk = listValidatorEmptyOk(mongoIdStringRequired)
export const listOfMongoIdStringValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(mongoIdStringRequired)
export const sharedWithOrganizationIdsValidator = listValidatorEmptyOk(listValidator(mongoIdStringRequired))
export const listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(listValidator(mongoIdStringRequired))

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
export const SUBDOMAIN_SLUG_REGEX = /^[^\s-_](?!.*?[-_]{2,})[a-z0-9-\\][^\s]*[^-_\s]$/

export const slugValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    s => {
      if (typeof s !== 'string') throw new Error("Expecting a string")
      if (!SUBDOMAIN_SLUG_REGEX.test(s)) throw new Error(`Invalid format for ${s}`)
      return s
    },
    { ...optionsWithDefaults(o), maxLength: 10000, listOf: false },
  ),
  getType: getTypeString,
  getExample: () => 'this-is-a-slug',
}

export const first_letter_capitalized = (s='') => s.charAt(0).toUpperCase() + s.slice(1)
export const escape_name = (namestring: string) => namestring.replaceAll(/[^a-zA-Z0-9-_ /.]/g, '').substring(0, 100)

// enforces first-letter capitalization
export const nameValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    name => {
      if (typeof name !== 'string') throw new Error('Expecting string value')

      // need to explicitly trim here, trim: true not currently working (mar 7, 2024)
      name = name.trim().substring(0, 100) // escape_name(name)  
      if (!name) throw new Error("Invalid name")

      return first_letter_capitalized(name) 
    }, 
    { ...options, maxLength: 100, trim: true, listOf: false }
  ),
  getExample: () => 'John',
  getType: getTypeString,
}

export const emailValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (email) => {
      if (typeof email !== 'string') throw new Error('Expecting string value')
      if (!isEmail(email)) { throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`) }

      return email.toLowerCase()
    }, 
    { ...options, maxLength: 250, listOf: false }
  ),
  getExample: () => "example@tellescope.com",
  getType: getTypeString,
}
export const emailValidatorOptional: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (email) => {
      if (typeof email !== 'string') throw new Error('Expecting string value')
      if (!isEmail(email)) { throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`) }

      return email.toLowerCase()
    }, 
    { ...options, maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => "example@tellescope.com",
  getType: getTypeString,
}

// Unique, optional list of emails (empty list accepted). Each entry runs the same isEmail
// check and lowercasing as emailValidator, so callers get normalized addresses.
export const listOfEmailsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(emailValidator)

export const emailValidatorEmptyOkay: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (email) => {
      if (typeof email !== 'string') throw new Error('Expecting string value')
      if (!isEmail(email)) { throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`) }

      return email.toLowerCase()
    }, 
    { ...options, maxLength: 250, emptyStringOk: true, listOf: false }
  ),
  getExample: () => "example@tellescope.com",
  getType: getTypeString,
}


export const numberValidatorBuilder: ValidatorBuilder<number, { lower: number, upper: number }> = ({ lower, upper, ...higherOptions }) => ({
  validate: (options={}) => {
    options.isNumber = true

    return build_validator(
    (number: any) => {
        number = Number(number) // ok to throw error!
        if (typeof number !== "number" || isNaN(number)) {
          throw new Error(options.errorMessage || `Not a valid number`)
        }
        if (!(lower || upper)) return number

        if (!(number >= lower && number <= upper)) {
          throw new Error(options.errorMessage || `Not a valid number for [${lower}-${upper}]`)
        }
        return number
      }, 
      { ...optionsWithDefaults({ ...higherOptions, ...options }), listOf: false, }
    )
  },
  getExample: () => lower, // `a number from ${lower} to ${upper}`,
  getType: getTypeNumber,
})

export const nonNegNumberValidator = numberValidatorBuilder({ lower: 0, upper: 10000000000000 }) // max is 2286 in UTC MS
export const nonNegNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: 10000000000000, isOptional: true }) // max is 2286 in UTC MS
export const positiveNumberValidator = numberValidatorBuilder({ lower: 1, upper: 10000000000000 }) // max is 2286 in UTC MS
export const STEDI_PATIENT_CHECK_LIMIT_MAX = 1_000_000
const stediPatientCheckLimitRange = numberValidatorBuilder({ lower: 1, upper: STEDI_PATIENT_CHECK_LIMIT_MAX })
// A whole number from 1: build_validator passes any number validator's 0 through before its bounds
// check, so the lower bound and integrality are enforced here as well.
export const stediPatientCheckLimitValidator: ValidatorDefinition<number> = {
  validate: ((o: any = {}) => {
    const inRange = stediPatientCheckLimitRange.validate(o) as EscapeFunction<number>
    return (value: JSONType) => {
      const n = inRange(value)
      if (n === undefined || n === null || (n as any) === '') return n
      if (!Number.isInteger(n) || n < 1) {
        throw new Error(`Must be a whole number from 1 to ${STEDI_PATIENT_CHECK_LIMIT_MAX}`)
      }
      return n
    }
  }) as EscapeBuilder<number>,
  getExample: () => 300,
  getType: stediPatientCheckLimitRange.getType,
}
export const numberValidator = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000 }) // max is 2286 in UTC MS
export const numberValidatorOptional = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000, isOptional: true, emptyStringOk: true }) // max is 2286 in UTC MS
export const listOfNumbersValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(numberValidator, { isNumber: true })
export const inclusionProjectionValidator = objectAnyFieldsValidator(numberValidatorBuilder({ lower: 1, upper: 1 }))

// Day of month and time validators for automation events
export const numberValidatorMin1Max31 = numberValidatorBuilder({ lower: 1, upper: 31 })
export const numberValidatorMin0Max23Optional = numberValidatorBuilder({ lower: 0, upper: 23, isOptional: true })
export const numberValidatorMin0Max59Optional = numberValidatorBuilder({ lower: 0, upper: 59, isOptional: true })

export const externalIdNumberValidator = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER })
export const externalIdNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER, isOptional: true })
export const fileSizeValidator = numberValidatorBuilder({ lower: 0, upper: MAX_FILE_SIZE })
export const numberValidatorMin1Max100Optional = numberValidatorBuilder({ lower: 1, upper: 100, isOptional: true })

// AutomatedAction.cancelReason is an index into AUTOMATED_ACTION_CANCEL_REASONS, which is append-only,
// so the upper bound grows with the array rather than being pinned to a literal
export const automatedActionCancelReasonValidator = numberValidatorBuilder({ lower: 0, upper: AUTOMATED_ACTION_CANCEL_REASONS.length - 1 })

export const numberOrStringValidatorEmptyOkay = orValidator({
  number: numberValidator,
  string: stringValidator5000EmptyOkay,
})
export const numberOrStringValidatorOptional = orValidator({
  number: numberValidatorOptional,
  string: stringValidatorOptional
})

// Fixed rather than `new Date()`: getExample is evaluated once per date field when the OpenAPI
// spec is generated, producing ~512 timestamps. A live clock made every regeneration of
// packages/public/schema/openapi.json emit a ~1900-line diff of nothing but changed examples.
const EXAMPLE_DATE_ISO = new Date('2024-01-01T00:00:00.000Z').toISOString()

// NOTE on `isDate` below, which reads backwards and is deliberately left that way.
//
// A true return REJECTS. That is not what it looks like, but it IS what production has always done:
// bare YYYY-MM-DD is rejected, ISO datetimes are accepted, and an unparseable string is accepted and
// stored as an `Invalid Date`. Changing any of that is an API-visible change to ~135 schema fields
// and belongs in its own PR, not in a dependency upgrade.
//
// What DID change, and why this comment exists: in validator 13.11.0 `isDate` was timezone-dependent
// (its last step compared a UTC-parsed date against a local-time `.getDate()`), so it returned false
// west of Greenwich and true in UTC. The servers run UTC, so the behavior above is what production
// did — but a US developer's machine disagreed, which made this code look broken locally. 13.12.0
// fixed the timezone bug (#2257). Verified across 26 inputs and four timezones: 13.15.35 returns
// exactly what 13.11.0 returned under UTC, everywhere. So the upgrade preserves production behavior
// and additionally makes it reproducible off-server. `api_tests/validation_behavior_locks` pins it.
//
// Known, deliberately NOT fixed here: an unparseable string persists as an `Invalid Date`.

export const dateValidator: ValidatorDefinition<Date> = {
  validate: (options={}) => build_validator(
    (date: any) => {
      if (isDate(date)) throw new Error(options.errorMessage || "Invalid date")

      return new Date(date)
    },
    { ...options, maxLength: 250, listOf: false }
  ),
  getExample: () => EXAMPLE_DATE_ISO,
  getType: () => "Date",
}
export const dateOptionalOrEmptyStringValidator: ValidatorDefinition<Date> = {
  validate: (options={}) => build_validator(
    (date: any) => {
      if (date === '') return date
      // coerce to string in case date is an actual Date object
      if (isDate(date?.toString())) throw new Error(options.errorMessage || "Invalid date")

      return new Date(date)
    }, 
    { ...options, maxLength: 250, emptyStringOk: true, isOptional: true, listOf: false }
  ),
  getExample: () => EXAMPLE_DATE_ISO,
  getType: () => "Date",
}
export const dateValidatorOptional: ValidatorDefinition<Date> = {
  validate: (options={}) => build_validator(
    (date: any) => {
      if (isDate(date)) throw new Error(options.errorMessage || "Invalid date")

      return new Date(date)
    },
    { ...options, maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => EXAMPLE_DATE_ISO,
  getType: () => "Date",
}
export const dateRangeValidator = objectValidator<DateRange>({
  from: dateOptionalOrEmptyStringValidator,
  to: dateOptionalOrEmptyStringValidator,
})
export const dateRangeOptionalValidator = objectValidator<DateRange>({
  from: dateOptionalOrEmptyStringValidator,
  to: dateOptionalOrEmptyStringValidator,
}, { isOptional: true, emptyOk: true })


export const exactMatchValidator = <T extends string | number | null>(matches: T[], options?: ValidatorOptions): ValidatorDefinition<T> => ({
  validate: (o={}) => build_validator(
    (match: JSONType) => {
      if (matches.filter(m => m === match).length === 0) {
        throw new Error(`Value must match one of ${matches}`)
      }
      return match
    }, 
    { ...o, nullOk: matches.includes(null as any), listOf: false }
  ),
  getExample: () => matches[0] ?? 'null',
  getType: getTypeString,
})
export const exactMatchValidatorOptional = <T extends string | null>(matches: T[]): ValidatorDefinition<T> => ({
  validate: (o={}) => build_validator(
    (match: JSONType) => {
      if (matches.filter(m => m === match).length === 0) {
        throw new Error(`Value must match one of ${matches}`)
      }
      return match
    }, 
    { ...o, nullOk: matches.includes(null as any), listOf: false, isOptional: true }
  ),
  getExample: () => matches[0] ?? 'null',
  getType: getTypeString,
})
export const exactMatchListValidator = <T extends string | null>(matches: T[]) => listValidator(exactMatchValidator(matches))

// export for backwards compatibility after moving to types-models
export { VALID_STATES }
export const stateValidator = exactMatchValidator(VALID_STATES)
export const stateValidatorOptional = exactMatchValidatorOptional(VALID_STATES)

export const journeysValidator: ValidatorDefinition<Indexable> = {
  validate: (options={}) => build_validator(
    (journeys) => {
      if (typeof journeys !== 'object') {
        throw new Error('Expecting an object')
      }

      const mIdValidator = mongoIdValidator.validate()
      const stateValidator   = stringValidator.validate({ isOptional: true, maxLength: 75, errorMessage: "Journey state names may not exceed 75 characters" })
      for (const j in journeys) {
        mIdValidator(j);
        (journeys as Indexable)[j] = stateValidator(journeys[j as keyof typeof journeys]);
      }
      return journeys
    }, 
    { ...options, isObject: true, listOf: false }
  ),
  getExample: () => ({ [EXAMPLE_OBJECT_ID]: "status" }),
  getType: () => ({ string: "string" }),
}

export const escape_phone_number = (p='') => p.replace(/[^\d+]/g, '')

// SMS short codes are valid message endpoints but not E.164: no country code and no leading '+'.
// escape_phone_number preserves '+', so '+1894546' fails this and falls through to the strict
// path below — which is what keeps short codes stored in the bare form inbound matching expects.
const SHORT_CODE_REGEX = /^\d{5,6}$/

export const phoneValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    phone => {
      if (typeof phone !== "string") throw new Error(`Expecting phone to be string but got ${phone}`)

      let escaped = escape_phone_number(phone)
      if (escaped === '311') return escaped
      if (SHORT_CODE_REGEX.test(escaped)) return escaped
      if (escaped.length < 10) throw new Error(`Phone number must be at least 10 digits`)

      escaped = escaped.startsWith('+') ? escaped
              : escaped.length === 10   ? '+1' + escaped // assume US country code for now
                                        : "+"  + escaped // assume country code provided, but missing leading +

      // phone numbers from Gambia, which is not supported by isMobilePhone
      if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
        return escaped
      }

      if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
        throw `Invalid phone number: ${phone}`
      }

      return escaped
    }, 
    { ...options, maxLength: 25, listOf: false }
  ),
  getExample: () => "+15555555555",
  getType: getTypeString,
}
export const phoneValidatorOptional: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    phone => {
      if (typeof phone !== "string") throw new Error(`Expecting phone to be string but got ${phone}`)

      let escaped = escape_phone_number(phone)
      if (escaped === '311') return escaped
      if (SHORT_CODE_REGEX.test(escaped)) return escaped
      if (escaped.length < 10) throw new Error(`Phone number must be at least 10 digits`)

      escaped = escaped.startsWith('+') ? escaped
              : escaped.length === 10   ? '+1' + escaped // assume US country code for now
                                        : "+"  + escaped // assume country code provided, but missing leading +

      // phone numbers from Gambia, which is not supported by isMobilePhone
      if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
        return escaped
      }

      if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
        throw `Invalid phone number: ${phone}`
      }

      return escaped
    },
    { ...options, maxLength: 25, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => "+15555555555",
  getType: getTypeString,
}

// phoneValidator throws on anything unparseable, which is right for API input and wrong for
// integration payloads — a junk phone number from a webhook must not fail the whole request.
// Returns the normalized +1XXXXXXXXXX form, or undefined when the value is missing or unusable.
// Callers that need a string can use `|| ''`; callers that should leave a field unset can test
// for undefined.
export const parse_phone_number = (phone?: string | null): string | undefined => {
  if (!phone) return undefined

  try {
    return phoneValidator.validate()(phone)
  } catch(err) {
    return undefined
  }
}

export const fileTypeValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (s: any) => {
      if (typeof s !== 'string') throw new Error("fileType must be a string")
      if (!isMimeType(s)) throw new Error(`${s} is not a valid file type`)

      return s
    }, 
    { 
      ...options, 
      emptyStringOk: true,  // allow empty string for unknown file types
      listOf: false,
    }
  ),
  getExample: () => 'text/plain',
  getType: getTypeString,
}
export const urlValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (s: any) => {
      if (typeof s !== 'string') throw new Error("URL must be a string")
      if (!isURL(s)) throw new Error(`${s} is not a valid URL`)

      return s
    }, 
    { ...options, listOf: false }
  ),
  getExample: () => '"https://www.tellescope.com"',
  getType: getTypeString,
}

export const HTTPS_LINK_ERROR_MESSAGE = 'Link must be an https:// URL'

// The address of an embedded frame or document link: trimmed and stored trimmed, then it must be an
// absolute https:// URL (is_https_embed_url). An empty value is allowed.
const validate_https_embed_link = (s: any) => {
  if (typeof s !== 'string') throw new Error(HTTPS_LINK_ERROR_MESSAGE)

  const trimmed = s.trim()
  if (!is_https_embed_url(trimmed)) throw new Error(HTTPS_LINK_ERROR_MESSAGE)

  return trimmed
}
export const httpsEmbedLinkValidatorEmptyOkay: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    validate_https_embed_link,
    { ...options, maxLength: 5000, listOf: false, emptyStringOk: true }
  ),
  getExample: () => 'https://www.tellescope.com',
  getType: getTypeString,
}
export const httpsEmbedLinkValidatorOptional: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    validate_https_embed_link,
    { ...options, maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => 'https://www.tellescope.com',
  getType: getTypeString,
}

// requires a SIP URI like sip:agent@pbx.example.com (or sips:), with a user@host portion
const validate_sip_url = (s: any) => {
  if (typeof s !== 'string') throw new Error("SIP URL must be a string")

  const match = /^sips?:(.+)$/i.exec(s.trim())
  if (!match) throw new Error(`${s} is not a valid SIP URL (must start with sip: or sips:)`)

  const remainder = match[1]
  const atIndex = remainder.indexOf('@')
  if (atIndex <= 0 || atIndex >= remainder.length - 1) {
    throw new Error(`${s} is not a valid SIP URL (must contain a user@host portion)`)
  }

  return s.trim()
}
export const sipUrlValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    validate_sip_url,
    { ...options, maxLength: 256, listOf: false }
  ),
  getExample: () => "sip:agent@pbx.example.com",
  getType: getTypeString,
}
export const sipUrlValidatorOptional: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    validate_sip_url,
    { ...options, maxLength: 256, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => "sip:agent@pbx.example.com",
  getType: getTypeString,
}

export const safeBase64Validator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    (sb64: any) => {
      if (typeof sb64 !== 'string') throw new Error("Expecting string")

      // https://stackoverflow.com/questions/12930007/how-to-validate-base64-string-using-regex-in-javascript
      // regex with = + and / replaced as get_random_base64_URL_safe 
      if (!/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}..|[A-Za-z0-9_-]{3}.)?$/.test(sb64)) {
        throw `Invalid safe base64`
      }
      return sb64
    },
    { ...options, listOf: false }
  ),
  getExample: () => '129vjas0fkj1234jgfmnaef',
  getType: getTypeString,
}

export const subdomainValidator: ValidatorDefinition<string> = {
  validate: (options={}) => build_validator(
    subdomain => {
      if (typeof subdomain !== 'string') throw new Error("Expecting string value") 

      subdomain = subdomain.toLowerCase()
      if (subdomain.startsWith('-')) {
        subdomain = subdomain.substring(1)
      }
      while (subdomain.endsWith('-')) {
        subdomain = subdomain.substring(0, subdomain.length - 1)
      }

      subdomain = subdomain.replace(/[^a-zA-Z\d-]/g, '')

      return subdomain
    }, 
    { ...options, maxLength: 50, listOf: false }
  ),
  getExample: () => 'example',
  getType: getTypeString,
}

type FileResponse = { type: 'file', name: string, secureName: string }
// export const fileResponseValidator: EscapeBuilder<FileResponse> = (options={}) => build_validator(
//   (file: any) => {
//     if (!file.secureName) throw new Error("Missing name")
//     return {
//       type: 'file',
//       name: stringValidator({ shouldTruncate: true, maxLength: 250 })(file.name).substring(0, 250),
//       secureName: safeBase64Validator()(file.secureName)
//     }
//   }, 
//   { ...options, isObject: true, listOf: false }
// )
export const fileResponseValidator = objectValidator<FileResponse>({
  type: exactMatchValidator(['file']),
  name: stringValidator1000,
  secureName: stringValidator250,
})

type SignatureResponse = { type: 'signature', signed: string | null, fullName: string }
export const signatureResponseValidator = objectValidator<SignatureResponse>({
  type: exactMatchValidator(['signature']),
  fullName: stringValidator100,
  signed: booleanValidator, 
})

export const labeledFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator<LabeledField>({
  field: stringValidator100,
  value: stringValidator5000,
}))

export const linkedAccountAccessEntryValidator = objectValidator<LinkedAccountAccessEntry>({
  userId: mongoIdStringRequired,
  email: emailValidator,
  fname: stringValidatorOptional,
  lname: stringValidatorOptional,
  orgName: stringValidatorOptional,
  status: exactMatchValidator<'pending' | 'accepted'>(['pending', 'accepted']),
  createdAt: dateValidator,
  // Optional: admin pre-granted entries (invite_user's linkedAccountAccessFor) are created
  // already-accepted and have no pending window to expire.
  requestExpiresAt: dateValidatorOptional,
})
export const linkedAccountAccessValidator = listValidatorOptionalOrEmptyOk(linkedAccountAccessEntryValidator)

// Quantity for one products/prepare-stripe-checkout line. Deliberately only "is a number": the
// whole-number, at-least-1 and at-most-99 rules are all enforced in resolve_checkout_items /
// validate_checkout_items (api/integrations/payments/stripe_line_items.ts) instead.
//
// Not a style choice - a validator here CANNOT reject quantity: 0. build_validator returns 0 early
// for any isNumber field ("avoid falsey issues later") before the escape function runs, and every
// number validator sets isNumber. Dropping isNumber instead would make 0 fail the generic
// `!fieldValue` check with "missing value", which is wrong and unhelpful. Keeping all four quantity
// rules in one place also keeps their messages consistent with each other.
// The wide bounds are a sanity limit only - they are not the quantity rules. getExample is
// overridden because numberValidatorBuilder examples with its lower bound, which would document
// the quantity of a checkout line as -1000000.
export const stripeCheckoutQuantityValidator: ValidatorDefinition<number> = {
  ...numberValidatorBuilder({ lower: -1000000, upper: 1000000 }),
  getExample: () => 1,
}

// The "exactly one of productId / stripePriceId / subscriptionPriceId" rule is NOT enforced here:
// it is enforced in resolve_checkout_items alongside the other cart guards, so every rejection on
// this endpoint carries a { code: 400, message } the caller can act on.
export const stripeCheckoutItemValidator = objectValidator<StripeCheckoutItem>({
  productId: mongoIdStringOptional,
  stripePriceId: stringValidator100Optional,
  subscriptionPriceId: stringValidator100Optional,
  quantity: stripeCheckoutQuantityValidator,
})
export const listOfStripeCheckoutItemsValidatorOptional = listValidator(stripeCheckoutItemValidator, { isOptional: true })

// quantity's whole-number, at-least-1 and plan/flat-fee rules are enforced in the handler, for the same
// reasons as stripeCheckoutQuantityValidator
export const chargebeeCheckoutItemValidator = objectValidator<ChargebeeCheckoutItem>({
  productId: mongoIdStringRequired,
  quantity: stripeCheckoutQuantityValidator,
})
export const listOfChargebeeCheckoutItemsValidator = listValidator(chargebeeCheckoutItemValidator)


const DEFAULT_ENDUSER_FIELDS = [
  '_id', 'email', 'phone', 'fname', 'lname', 'journeys', 'tags', 'preference'
]

// todo: move preference to FIELD_TYPES with drop-down option in user-facing forms
// const FIELD_TYPES = ['string', 'number', 'email', 'phone', 'multiple_choice', 'file', 'signature']
// const VALIDATE_OPTIONS_FOR_FIELD_TYPES = {
//   'multiple_choice': {
//     choices: listOfStringsValidator({  maxLength: 100, errorMessage: "Multiple choice options must be under 100 characters, and you must have at least one option." }),
//     radio: booleanValidator({ errorMessage: "radio must be a boolean" }),
//     other: booleanValidator({ isOptional: true, errorMessage: "other must be a boolean" }),
//     REQUIRED: ['choices', 'radio'],
//   }
// }

const _FORM_FIELD_TYPES: { [K in FormFieldType]: any } = {
  "Appointment Booking": '',
  email: '',
  file: '',
  files: '',
  multiple_choice: '',
  number: '',
  phone: '',
  signature: '',
  string: '',
  stringLong: '',
  ranking: '',
  rating: '',
  date: '',
  dateString: '',
  "Question Group": '',
  "Table Input": '',
  description: '',
  Address: '',
  Time: '',
  Stripe: '',
  Chargebee: '',
  Dropdown: '',
  "Database Select": '',
  Medications: '',
  "Related Contacts": "",
  'Insurance': '',
  'Bridge Eligibility': '',
  'Candid Eligibility': '',
  'Stedi Eligibility': '',
  Height: '',
  Redirect: '',
  'Hidden Value': '',
  Emotii: '',
  Allergies: "",
  Conditions: "",
  "Rich Text": "",
  Timezone: '',
  "Beluga Patient Preference": '',
  "Pharmacy Search": '',
}
export const FORM_FIELD_TYPES = Object.keys(_FORM_FIELD_TYPES) as FormFieldType[]
export const formFieldTypeValidator = exactMatchValidator<FormFieldType>(FORM_FIELD_TYPES)

export const FORM_FIELD_VALIDATORS_BY_TYPE: { [K in FormFieldType | 'userEmail' | 'phoneNumber']: (value?: FormResponseValueAnswer[keyof FormResponseValueAnswer], options?: any, isOptional?: boolean) => any } = {
  Timezone: stringValidator.validate({ isOptional: true, emptyStringOk: true }),
  'Chargebee': objectAnyFieldsAnyValuesValidator.validate(),
  'Allergies': objectAnyFieldsAnyValuesValidator.validate(),
  'Beluga Patient Preference': listValidator(objectAnyFieldsAnyValuesValidator).validate(),
  'Conditions': objectAnyFieldsAnyValuesValidator.validate(),
  "Emotii": stringValidator.validate({ maxLength: 5000 }),
  "Hidden Value": stringValidator.validate({ maxLength: 5000 }),
  'Appointment Booking': stringValidator.validate({ maxLength: 100, isOptional: true }),
  'Redirect': stringValidator.validate({ maxLength: 100 }),
  'Related Contacts': objectAnyFieldsAnyValuesValidator.validate(),
  'Insurance': objectAnyFieldsAnyValuesValidator.validate(),
  'Bridge Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
  'Candid Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
  'Stedi Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
  'Pharmacy Search': objectAnyFieldsAnyValuesValidator.validate(),
  'Address': objectAnyFieldsAnyValuesValidator.validate(),
  'Database Select': objectAnyFieldsAnyValuesValidator.validate(),
  'Height': objectAnyFieldsAnyValuesValidator.validate(),
  'Time': stringValidator.validate({ maxLength: 100 }),
  'Stripe': stringValidator.validate({ maxLength: 100 }),
  'Medications': listValidator(objectAnyFieldsAnyValuesValidator).validate(),
  Dropdown: listOfStringsValidator.validate({ emptyListOk: true }),
  'description': g => '',
  'Table Input': (g) => Array.isArray(g) ? g : [],
  'Question Group': (g) => Array.isArray(g) ? g : [],
  // need to keep consistent with other validation
  'string': stringValidator.validate({ maxLength: 5000, emptyStringOk: true, errorMessage: "Response must not exceed 5000 characters" }),
  'stringLong': stringValidator.validate({ maxLength: 20000, emptyStringOk: true, errorMessage: "Response must not exceed 20000 characters" }),
  'Rich Text': stringValidator.validate({ maxLength: 25000, emptyStringOk: true, errorMessage: "Response must not exceed 25000 characters" }),

  'number': numberValidator.validate({ errorMessage: "Response must be a number" }),
  'email': emailValidator.validate(),

  'userEmail': emailValidator.validate(), 
  'phone': phoneValidator.validate(),
  'phoneNumber': phoneValidator.validate(), // backwards compatibility with old field name for phone

  "date": dateValidator.validate(),
  "dateString": stringValidator100.validate(),
  "ranking": listOfStringsValidator.validate(),
  "rating": numberValidator.validate(),

  // fileInfo: FileResponse
  'file': (fileInfo: any, _, isOptional) => {
    if (isOptional && (!fileInfo || object_is_empty(fileInfo))) { 
      return { type: 'file', secureName: null }
    }
    return fileResponseValidator.validate()(fileInfo)
  },
  'files': fs => fs,
  'signature': (sigInfo: any, _, isOptional) => {
    if (isOptional && (!sigInfo || object_is_empty(sigInfo)))  {
      return { type: 'signature', signed: null }
    }
    return signatureResponseValidator.validate()(sigInfo)
  },

  // choiceInfo: { indexes: [], otherText?: string }  
  'multiple_choice': (choiceInfo: any, fieldOptions: MultipleChoiceOptions, isOptional) => {
    if (isOptional && !choiceInfo) return []

    const { indexes, otherText } = choiceInfo

    if (!indexes || indexes.length === undefined) { // no indexes (or empty array) provided
      throw new Error('At least 1 choice is required')
    }

    const parsed = []
    const choices = fieldOptions.choices || []
    for (const i of indexes) {
      if (typeof i !== 'number') throw new Error(`Choice ${i} is not a valid index`)
      if (i < 0 || i >= choices.length) throw new Error(`Choice ${i} is not a valid index`)

      parsed.push(choices[i])
    }
    if (otherText && fieldOptions.other === true) parsed.push(otherText)
    // todo: add length limit to otherText?

    if (parsed.length === 0) throw new Error(`No options provided`)
    if (parsed.length > 1 && fieldOptions.radio === true) throw new Error(`Only 1 choice is allowed`)


    return parsed
   },
}
export const fieldsValidator: ValidatorDefinition<Indexable<string | CustomField>> = {
  validate: (options={}) => build_validator(
    (fields: any) => {
      if (!is_object(fields)) throw new Error("Expecting an object")

      for (const k in fields) {
        if (DEFAULT_ENDUSER_FIELDS.includes(k)) throw new Error(`key ${k} conflicts with a built-in field.`)
        if (k.startsWith('_')) throw new Error("Fields that start with '_' are not allowed")
        if (is_whitespace(k)) {
          delete fields[k]
          continue
        }

        if (k.length > 256) throw new Error(`key ${k} is greater than 256 characters`)

        const val = fields[k]
        if (typeof val === 'string') {
          if (val.length > 2000) fields[k] = val.substring(0, 2000)
          continue
        } else if (typeof val === 'number' || val === null || typeof val === 'boolean') {
          continue // nothing to restrict on number type yet
        } else if (typeof val === 'object') {
          if (JSON.stringify(val).length > 25000) throw new Error(`object value for key ${k} exceeds the maximum length of 25000 characters in string representation`)
          // previous restricted structure for fields object
          // try {
          //   if (val.type && typeof val.type === 'string') { // form responses can be stored as custom fields (form responses is simple array)
          //     FORM_FIELD_VALIDATORS_BY_TYPE[val.type as keyof typeof FORM_FIELD_VALIDATORS_BY_TYPE](val, undefined as never, undefined as never)
          //     continue
          //   }
          //   if (val.length && typeof val.length === 'number') { // array of strings is ok too, (inclusive of multiple-choice responses)
          //     if (val.find((s: any) => typeof s !== 'string') !== undefined) {
          //       throw new Error('List must contain only strings')
          //     }
          //     continue 
          //   }

          //   if (val.value === undefined) throw new Error(`value field is undefined for key ${k}`)
          //   if (JSON.stringify(val).length > 1024) throw new Error(`object value for key ${k} exceeds the maximum length of 1024 characters in string representation`)

          //   const escaped = { value: val.value } as Indexable // create new object to omit unrecognized fields
          //   escaped.title = val.title // optional
          //   escaped.description = val.description // optional
          //   fields[k] = escaped
          // } catch(err) {
          //   throw new Error(`object value is invalid JSON for key ${k}`)
          // }
        } else {
          throw new Error(`Expecting value to be a string or object but got ${typeof val} for key ${k}`)
        }
      }

      return fields
    }, 
    { ...options, maxLength: 100000, isObject: true, listOf: false }
  ),
  getExample: () => `{}`,
  getType: () => `{}`,
}

export const preferenceValidator = exactMatchValidator<Preference>(['email', 'sms', 'call', 'chat'])

export const updateOptionsValidator = objectValidator<CustomUpdateOptions>({
  replaceObjectFields: booleanValidatorOptional,
  dontSendWebhook: booleanValidatorOptional,
}, { isOptional: true })

export const journeyStatePriorityValidator = exactMatchValidator<JourneyStatePriority>(["Disengaged", "N/A", "Engaged"])

export const journeyStateValidator = objectValidator<JourneyState>({
  name: stringValidator100,
  priority: journeyStatePriorityValidator, // deprecated
  description: stringValidatorOptional, // deprecated
  requiresFollowup: booleanValidatorOptional, // deprecated
})
// deprecated
// export const journeyStateUpdateValidator = objectValidator<JourneyState>({
//   name: stringValidator100({ isOptional: true }),
//   priority: journeyStatePriorityValidator({ isOptional: true }),
//   description: stringValidator({ isOptional: true }),
//   requiresFollowup: booleanValidator({ isOptional: true }),
// })
export const journeyStatesValidator = listValidator(journeyStateValidator)

export const emailEncodingValidator = exactMatchValidator<EmailEncoding>(['', 'base64'])

export const validateIndexable = <V>(keyValidator: EscapeFunction<string | number>, valueValidator: EscapeFunction<V>): EscapeBuilder<{ [index: string | number]: V }> => o => build_validator(
  v => {
    if (!is_object(v)) throw new Error("Expecting an object")

    const validated = {} as Indexable

    for (const k in v) {
      validated[keyValidator(k)] = valueValidator(v[k as keyof typeof v])
    }

    return validated
  },
  { ...o, isObject: true, listOf: false }
)
export const indexableValidator = <V>(keyValidator: ValidatorDefinition<string>, valueValidator: ValidatorDefinition<V>): ValidatorDefinition<{ [index: string]: V }> => ({
  validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
  getExample: () => `{ ${keyValidator.getExample()}: ${valueValidator.getExample()} }`,
  getType: () => `{ ${keyValidator.getType()}: ${valueValidator.getType()} }`,
})
export const indexableNumberValidator = <V>(keyValidator: ValidatorDefinition<number>, valueValidator: ValidatorDefinition<V>): ValidatorDefinition<{ [index: number]: V }> => ({
  validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
  getExample: () => `{ ${keyValidator.getExample()}: ${valueValidator.getExample()} }`,
  getType: () => `{ ${keyValidator.getType()}: ${valueValidator.getType()} }`,
})

export const rejectionWithMessage: EscapeBuilder<undefined> = o => build_validator(
  v => { throw new Error(o?.errorMessage || 'This field is not valid') }, 
  { ...o, isOptional: true, listOf: false, }
)

export const numberToDateValidator = indexableNumberValidator(numberValidator, dateValidator)
export const idStringToDateValidator = indexableValidator(mongoIdStringRequired, dateOptionalOrEmptyStringValidator)

// Reusable translations validator for any model's `translations` field. Shape-agnostic:
// { [fieldName]: { [languageCode]: translatedText } }. Field names and language codes are arbitrary
// strings, so the same validator works across models regardless of which fields are translated.
export const fieldTranslationsValidator = indexableValidator(stringValidator100, stringValidator25000)
export const translationsValidator = indexableValidator(stringValidator100, fieldTranslationsValidator)

// todo: move preference to FIELD_TYPES with drop-down option in user-facing forms
const FIELD_TYPES = ['string', 'number', 'email', 'phone', 'multiple_choice', 'file', 'signature']
const VALIDATE_OPTIONS_FOR_FIELD_TYPES = {
  'multiple_choice': {
    choices: listOfStringsValidator,
    radio: booleanValidator,
    other: booleanValidatorOptional,
    REQUIRED: ['choices', 'radio'],
  }
}
export const RESERVED_INTAKE_FIELDS = ['_id', 'id', 'externalId', 'phoneConsent', 'emailConsent', 'tags', 'journeys', 'updatedAt', 'preference', 'assignedTo', 'lastCommunication']

export const INTERNAL_NAME_TO_DISPLAY_FIELD = { 
  "string": 'Text',
  "stringLong": 'Text Long',
  'file': "File",
  'dateString': "Date",
  'date': "Date & Time",
  'rating': "Rating",
  'ranking': "Ranking",
  "number": 'Number',
  "email": "Email",
  "phone": "Phone Number",
  multiple_choice: "Multiple Choice",
  "signature": "Signature",
}

const isFormField = (f: JSONType, fieldOptions={ forUpdate: false }) => {
  if (!is_object(f)) throw new Error("Expecting an object")
  const field = f as Indexable

  const { forUpdate } = fieldOptions
  if (forUpdate) {
    const { isOptional, type, title, description, intakeField, options } = field 
    if (
      object_is_empty(filter_object({
        isOptional, type, title, description, intakeField, options
      }, is_defined))
    )
    { 
      throw `No update provided` 
    }
  } 

  if (forUpdate === false || field.isOptional !== undefined)
    field.isOptional = !!field.isOptional // coerce to bool, defaulting to false (required)


  if (!forUpdate && !field.type) throw `field.type is required` // fieldName otherwise given as 'field' in validation for every subfield
  if (field.type) exactMatchValidator(FIELD_TYPES).validate(field.type)

  if (!forUpdate && !field.title) throw `field.title is required` // fieldName otherwise given as 'field' in validation for every subfield
  if (field.title) {
    field.title = stringValidator.validate({ 
      maxLength: 100, 
      errorMessage: "field title is required and must not exceed 100 characters" 
    })(field.title)
  }

  if (!forUpdate || field.description !== undefined){ // don't overwrite description on update with ''
    field.description = stringValidator.validate({ 
      isOptional: true,
      maxLength: 500, 
      errorMessage: "field description must be under 500 characters" 
    })(field.description) || ''
  }

  field.options = field.options || {} // ensure at least an empty object is provided
  if (VALIDATE_OPTIONS_FOR_FIELD_TYPES[field.type as keyof typeof VALIDATE_OPTIONS_FOR_FIELD_TYPES] !== undefined) {
    if (typeof field.options !== 'object') throw new Error(`Expected options to be an object but got ${typeof field.options}`)

    const validators = VALIDATE_OPTIONS_FOR_FIELD_TYPES[field.type as keyof typeof VALIDATE_OPTIONS_FOR_FIELD_TYPES]
    const requiredOptions = validators.REQUIRED
    if (requiredOptions.length > Object.keys(field.options).length) {
      for (const k of requiredOptions) {
        if (field.options[k] === undefined) {
          throw new Error(`Missing required field ${k}`)
        }
      }
    }

    for (const k in field.options) {
      if (validators[k as keyof typeof validators] === undefined) {
        throw new Error(`Got unexpected option ${k} for field of type ${INTERNAL_NAME_TO_DISPLAY_FIELD[field.type as keyof typeof INTERNAL_NAME_TO_DISPLAY_FIELD] || 'Text'}`)
      }
      field.options[k] = (validators[k as keyof typeof validators] as ValidatorDefinition).validate(field.options[k])
    }
  }

  if (field.intakeField !== undefined) { // allow null to unset intake
    if (RESERVED_INTAKE_FIELDS.includes(field.intakeField)) {
      throw new Error(`${field.intakeField} is reserved for internal use only and cannot be used as an intake field`)
    }

    const intakeTypes = ENDUSER_FIELD_TYPES[field.intakeField as keyof typeof ENDUSER_FIELD_TYPES]
    if (intakeTypes && !intakeTypes.includes(field.type)) {
      throw new Error(
        `Intake field ${field.intakeField} requires a form field type of ${intakeTypes.join(', ') || 'Text'}`
      )
    }
  }

  return field
}

export const addressValidator = objectValidator<SuperbillProvider['address']>({
  city: stringValidator,
  state: stateValidator,
  lineOne: stringValidator,
  lineTwo: stringValidatorOptional,
  zipCode: stringValidator100,
  zipPlusFour: stringValidator1000Optional,
  title: stringValidator1000Optional,
})
export const addressOptionalValidator = objectValidator<SuperbillProvider['address']>({
  city: stringValidatorOptional,
  state: stateValidatorOptional,
  lineOne: stringValidatorOptional,
  lineTwo: stringValidatorOptional,
  zipCode: stringValidator1000Optional,
  zipPlusFour: stringValidator1000Optional,
  title: stringValidator1000Optional,
}, { isOptional: true, emptyOk: true })

const _TELLESCOPE_GENDER: { [K in TellescopeGender]: any} = {
  Female: '',
  Male: '',
  Other: '',
  Unknown: '',
} 
export const TELLESCOPE_GENDER = Object.keys(_TELLESCOPE_GENDER) as TellescopeGender[]
export const tellescopeGenderValidator = exactMatchValidator<TellescopeGender>(TELLESCOPE_GENDER)
export const tellescopeGenderOptionalValidator = exactMatchValidatorOptional<TellescopeGender | ''>([...TELLESCOPE_GENDER, ''])

export const insuranceOptionalValidator = objectValidator<EnduserInsurance>({
  memberId: stringValidatorOptional,
  payerId: stringValidatorOptional, // required for Candid encounter
  payerName: stringValidatorOptional,
  cardFront: stringValidatorOptional,
  cardBack: stringValidatorOptional,
  relationship: exactMatchValidatorOptional(INSURANCE_RELATIONSHIPS),
  coverageId: stringValidatorOptional,
  requestId: stringValidatorOptional,
  eligibility: stringValidator100000OptionalEmptyOkay,
  // eligible: booleanValidatorOptional,
  eligibilityRanAt: dateValidatorOptional,
  status: stringValidatorOptional,
  relationshipDetails: objectValidator<EnduserInsurance['relationshipDetails']>({
    // address: addressOptionalValidator, // optional for Candid
    fname: stringValidatorOptional, // required for Canvas/Candid
    lname: stringValidatorOptional, // required for Canvas/Candid
    gender: tellescopeGenderOptionalValidator, // required for Canvas/Candid
    dateOfBirth: stringValidatorOptional, // required for Canvas, optional for Candid
  }, { isOptional: true, emptyOk: true }),
  payerType: stringValidatorOptional,
  groupNumber: stringValidatorOptional,
  planName: stringValidatorOptional,
  startDate: stringValidatorOptional,
  authorizationStartDate: stringValidatorOptional,
  authorizationEndDate: stringValidatorOptional,
  track: stringValidatorOptional,
  visitsAuthorized: nonNegNumberValidatorOptional,
  visitsUsed: nonNegNumberValidatorOptional,
  procedureCodes: listOfStringsValidatorOptionalOrEmptyOk,
  diagnosisCodes: listOfStringsValidatorOptionalOrEmptyOk,
  healthieAuthorizationId: stringValidatorOptional,
  healthiePolicyId: stringValidatorOptional,
}, { isOptional: true, emptyOk: true })

export const pharmacyValidator = objectValidator<Pharmacy>({
  npi: stringValidatorOptional,
  ncpdpId: stringValidator,
  businessName: stringValidator,
  primaryTelephone: stringValidator,
  addressLine1: stringValidatorOptional,
  city: stringValidatorOptional,
  stateProvince: stringValidatorOptional,
  postalCode: stringValidatorOptional,
}, { isOptional: true, emptyOk: true })

// validate optional vs not at endpoint-level
export const formResponseAnswerValidator = orValidator<{ [K in FormFieldType]: FormResponseValueAnswer & { type: K } } >({
  Height: objectValidator<FormResponseAnswerHeight>({
    type: exactMatchValidator(['Height']),
    value: objectValidator<FormResponseAnswerHeight['value']>({
      feet: numberValidatorOptional,
      inches: numberValidatorOptional,
    }, { emptyOk: true, isOptional: true}),
  }),
  "Appointment Booking": objectValidator<FormResponseAnswerAppointmentBooking>({
    type: exactMatchValidator(['Appointment Booking']),
    value: stringValidatorOptional,
  }),
  "Redirect": objectValidator<FormResponseAnswerRedirect>({
    type: exactMatchValidator(['Redirect']),
    value: stringValidator,
  }),
  "Related Contacts": objectValidator<FormResponseAnswerRelatedContacts>({
    type: exactMatchValidator(['Related Contacts']),
    value: listValidatorOptionalOrEmptyOk(objectAnyFieldsAnyValuesValidator),
  }),
  "Insurance": objectValidator<FormResponseAnswerInsurance>({
    type: exactMatchValidator(['Insurance']),
    value: insuranceOptionalValidator,
  }),
  "Bridge Eligibility": objectValidator<FormResponseAnswerBridgeEligibility>({
    type: exactMatchValidator(['Bridge Eligibility']),
    value: objectValidator<FormResponseAnswerBridgeEligibility['value']>({
      payerId: stringValidatorOptional, // Payer ID used for this eligibility check (for caching)
      status: stringValidatorOptional, // Aggregated eligibility status
      userIds: listValidatorOptionalOrEmptyOk(mongoIdStringOptional), // Aggregated user IDs who cover the patient
    }, { isOptional: true, emptyOk: true }),
  }),
  "Candid Eligibility": objectValidator<FormResponseAnswerCandidEligibility>({
    type: exactMatchValidator(['Candid Eligibility']),
    value: objectValidator<FormResponseAnswerCandidEligibility['value']>({
      payerId: stringValidatorOptional, // Payer ID used for this eligibility check
      status: stringValidatorOptional, // Candid eligibility_status: ACTIVE | INACTIVE | UNKNOWN
      eligibilityStatus: stringValidatorOptional, // explicit alias for status
      benefits: optionalEmptyObjectValidator, // Benefits data from eligibility check
      planMetadata: optionalEmptyObjectValidator, // Plan metadata from eligibility check
    }, { isOptional: true, emptyOk: true }),
  }),
  "Stedi Eligibility": objectValidator<FormResponseAnswerStediEligibility>({
    type: exactMatchValidator(['Stedi Eligibility']),
    value: objectValidator<FormResponseAnswerStediEligibility['value']>({
      payerId: stringValidatorOptional, // tradingPartnerServiceId used for this eligibility check
      status: stringValidatorOptional, // derived eligibility status: ACTIVE | INACTIVE | UNKNOWN
      eligibilityStatus: stringValidatorOptional, // explicit alias for status
      benefits: optionalEmptyObjectValidator, // benefitsInformation data from eligibility check
      planMetadata: optionalEmptyObjectValidator, // Plan metadata from eligibility check
    }, { isOptional: true, emptyOk: true }),
  }),
  "Question Group": objectValidator<FormResponseAnswerGroup>({
    type: exactMatchValidator(['Question Group']),
    value: listValidatorEmptyOk(objectValidator<FormSubField>({
      id: mongoIdStringRequired,
    }))
  }),
  "Address": objectValidator<FormResponseAnswerAddress>({
    type: exactMatchValidator(['Address']),
    value: objectValidator<FormResponseAnswerAddress['value']>({ 
      addressLineOne: stringValidator1000Optional,
      addressLineTwo: stringValidator1000Optional,
      city: stringValidator1000Optional,
      state: stateValidatorOptional,
      zipCode: stringValidator1000Optional,
      zipPlusFour: stringValidator1000Optional,
    }, { emptyOk: true, isOptional: true })
  }),
  "Table Input": objectValidator<FormResponseAnswerTable>({
    type: exactMatchValidator(['Table Input']),
    value: listValidatorOptionalOrEmptyOk( // optional to support optional Table Input questions
      listValidator(objectValidator<TableInputCell>({
        label: stringValidator,
        entry: stringValidatorOptionalEmptyOkay,
      })
    ))
  }),
  description: objectValidator<FormResponseAnswerDescription>({
    type: exactMatchValidator(['description']),
    value: stringValidator25000OptionalEmptyOkay,
  }),
  email: objectValidator<FormResponseAnswerEmail>({
    type: exactMatchValidator(['email']),
    value: emailValidatorOptional,
  }),
  number: objectValidator<FormResponseAnswerNumber>({
    type: exactMatchValidator(['number']),
    value: numberValidatorOptional,
  }),
  rating: objectValidator<FormResponseAnswerRating>({
    type: exactMatchValidator(['rating']),
    value: numberValidatorOptional, 
  }),
  phone: objectValidator<FormResponseAnswerPhone>({
    type: exactMatchValidator(['phone']),
    value: phoneValidatorOptional,
  }),
  string: objectValidator<FormResponseAnswerString>({
    type: exactMatchValidator(['string']),
    value: stringValidator5000Optional,
  }, {
    inputModifier: (o => {
      if (typeof o?.value === 'number') { return { ...o, value: o.value.toString() } }
      if (Array.isArray(o?.value) && o.value.length === 1 && typeof o?.value[0] === 'string') {
        return { ...o, value: o.value[0] }
      }
      return o
    })
  }),
  Time: objectValidator<FormResponseAnswerTime>({
    type: exactMatchValidator(['Time']),
    value: stringValidator1000Optional,
  }),
  "Hidden Value": objectValidator<FormResponseAnswerHiddenValue>({
    type: exactMatchValidator(['Hidden Value']),
    value: stringValidator1000Optional,
  }),
  "Emotii": objectValidator<FormResponseAnswerEmotii>({
    type: exactMatchValidator(['Emotii']),
    value: stringValidator1000Optional,
  }),
  Stripe: objectValidator<FormResponseAnswerStripe>({
    type: exactMatchValidator(['Stripe']),
    value: stringValidator1000Optional,
  }),
  Timezone: objectValidator<FormResponseAnswerTimezone>({
    type: exactMatchValidator(['Timezone']),
    value: stringValidator1000Optional,
  }),
  // need to keep consistent with other validation
  stringLong: objectValidator<FormResponseAnswerStringLong>({
    type: exactMatchValidator(['stringLong']),
    value: stringValidator20000ptional,
  }),
  // Rich Text answers are HTML written by the form filler and rendered as HTML by staff-facing views,
  // exports and PDFs, so they're sanitized here, on write: every client write path (create/update,
  // submit_form_response, save_field_response) goes through this validator, which makes it the one
  // place all of them share. Server-side writers that bypass validation (Formsort, Healthie sync,
  // AI form filling) don't construct 'Rich Text' answers today — any that starts to must pass the
  // value through sanitize_user_html itself.
  "Rich Text": objectValidator<FormResponseAnswerRichText>({
    type: exactMatchValidator(['Rich Text']),
    value: stringValidator30000RichTextHTML,
  }),
  date: objectValidator<FormResponseAnswerDate>({
    type: exactMatchValidator(['date']),
    value: dateValidatorOptional,
  }),
  dateString: objectValidator<FormResponseAnswerDateString>({
    type: exactMatchValidator(['dateString']),
    value: stringValidator1000Optional,
  }),
  file: objectValidator<FormResponseAnswerFile>({
    type: exactMatchValidator(['file']),
    value: objectValidator<FormResponseAnswerFileValue>({
      name: stringValidator5000,
      secureName: stringValidator250,
      type: stringValidator1000Optional,
    }, { emptyOk: false, isOptional: true }),
  }),
  files: objectValidator<FormResponseAnswerFiles>({
    type: exactMatchValidator(['files']),
    value: listValidatorOptionalOrEmptyOk(objectValidator<FormResponseAnswerFileValue>({
      name: stringValidator5000,
      secureName: stringValidator250,
      type: stringValidator1000Optional,
    }, { emptyOk: false, isOptional: true })),
  }),
  multiple_choice: objectValidator<FormResponseAnswerMultipleChoice>({
    type: exactMatchValidator(['multiple_choice']),
    value: listOfStringsValidatorOptionalOrEmptyOk,
  }, {
    inputModifier: (o => {
      if (typeof o?.value === 'string') { return { ...o, value: [o.value] } }
      return o
    })
  }),
  Dropdown: objectValidator<FormResponseAnswerDropdown>({
    type: exactMatchValidator(['Dropdown']),
    value: listOfStringsValidatorOptionalOrEmptyOk,
  }, {
    inputModifier: (o => {
      if (typeof o?.value === 'string') { return { ...o, value: [o.value] } }
      return o
    })
  }),
  ranking: objectValidator<FormResponseAnswerRanking>({
    type: exactMatchValidator(['ranking']),
    value:  listOfStringsValidatorOptionalOrEmptyOk,
  }),
  signature: objectValidator<FormResponseAnswerSignature>({
    type: exactMatchValidator(['signature']),
    value: objectValidator<FormResponseAnswerSignatureValue>({
      fullName: stringValidator1000Optional,
      signed: booleanValidatorOptional,
      pdfAttachment: stringValidatorOptional,
      url: stringValidator1000Optional,
      signedPdfSecureName: stringReadonlyValidator, // created/set in backend only
    }, { emptyOk: false, isOptional: true }),
  }),
  "Database Select": objectValidator<FormResponseAnswerDatabaseSelect>({
    type: exactMatchValidator(['Database Select']),
    value: listValidatorOptionalOrEmptyOk(
      objectValidator<DatabaseSelectResponse>({
        recordId: stringValidatorOptional, // for radio, may not be objectId
        databaseId: mongoIdStringOptional,
        text: stringValidator25000,
      }, { emptyOk: false, isOptional: true })
    ),
  }, {
    inputModifier: (o => {
      if (typeof o?.value === 'string') {
        return { ...o, value: [{ text: o.value }] }
      }
      if (Array.isArray(o?.value) && typeof o?.value?.[0] === 'string') {
        return { ...o, value: o.value.map((text: string) => ({ text })) }
      }

      return o
    })  
  }),
  "Medications": objectValidator<FormResponseAnswerMedications>({
    type: exactMatchValidator(['Medications']),
    value: listValidatorOptionalOrEmptyOk(
      objectValidator<MedicationResponse>({
        displayTerm: stringValidatorOptionalEmptyOkay,
        drugName: stringValidatorOptionalEmptyOkay,
        drugSynonym: stringValidatorOptionalEmptyOkay,
        otherDrug: stringValidatorOptionalEmptyOkay,
        NDCs: listOfStringsValidatorOptionalOrEmptyOk,
        rxNormCode: stringValidatorOptionalEmptyOkay,
        fdbCode: stringValidatorOptionalEmptyOkay,
        reasonForTaking: stringValidatorOptionalEmptyOkay,
        dosage: objectValidator<MedicationResponse['dosage']>({
          description: stringValidatorOptionalEmptyOkay,
          value: stringValidatorOptionalEmptyOkay,
          unit: stringValidatorOptionalEmptyOkay,
          quantity: stringValidatorOptionalEmptyOkay,
          frequency: stringValidatorOptionalEmptyOkay,
          frequencyDescriptor: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: true, isOptional: true }),
      }, { emptyOk: false, isOptional: true })
    ),
  }),
  "Allergies": objectValidator<FormResponseAnswerAllergies>({
    type: exactMatchValidator(['Allergies']),
    value: listValidatorOptionalOrEmptyOk(
      objectValidator<AllergyResponse>({
        code: stringValidator100,
        display: stringValidator,
        system: stringValidatorOptional,
        note: stringValidatorOptional,
        severity: stringValidatorOptional,
      })
    ),
  }),
  "Conditions": objectValidator<FormResponseAnswerConditions>({
    type: exactMatchValidator(['Conditions']),
    value: listValidatorOptionalOrEmptyOk(
      objectValidator<ConditionResponse>({
        code: stringValidator100,
        display: stringValidator,
        system: stringValidator1000,
      })
    ),
  }),
  Chargebee: objectValidator<FormResponseAnswerChargebee>({
    type: exactMatchValidator(['Chargebee']),
    value: objectValidator<Required<FormResponseAnswerChargebee>['value']>({
      url: stringValidatorOptional
    }, { emptyOk: true, isOptional: true })
  }),
  "Beluga Patient Preference": objectValidator<FormResponseAnswerBelugaPatientPreference>({
    type: exactMatchValidator(['Beluga Patient Preference']),
    value: listValidatorOptionalOrEmptyOk(objectAnyFieldsAnyValuesValidator)
  }),
  "Pharmacy Search": objectValidator<FormResponseAnswerPharmacySearch>({
    type: exactMatchValidator(['Pharmacy Search']),
    value: pharmacyValidator
  })
})

export const mmddyyyyRegex = /^\d{2}-\d{2}-\d{4}$/
export const photonDisabledForEnduser = (
  enduser: Pick<Enduser, 'phone' | 'fname' | 'lname' | 'gender' | 'dateOfBirth'>
) => !(
  enduser.fname && enduser.lname && enduser.gender && enduser.phone
  && enduser.dateOfBirth && mmddyyyyRegex.test(enduser.dateOfBirth)
)

export const fullscriptDisabledForEnduser = (enduser: Pick<Enduser, 'email' | 'fname' | 'lname'>) => !(
  enduser.fname && enduser.lname && enduser.email
)

export const canvasCodingValidator = objectValidator<CanvasCoding>({
  code: stringValidator,
  display: stringValidator,
  system: stringValidator,
}, { })

export const canvasCodingValidatorOptional = objectValidator<CanvasCoding>({
  code: stringValidatorOptional,
  display: stringValidatorOptional,
  system: stringValidatorOptional,
}, { })

export const formResponseValidator = objectValidator<FormResponseValue>({
  fieldId: stringValidatorOptionalEmptyOkay,
  fieldTitle: stringValidator5000EmptyOkay,
  fieldDescription: stringValidator5000Optional,
  fieldHtmlDescription: stringValidator25000OptionalEmptyOkay,
  answer: formResponseAnswerValidator,
  answerIsHTML: booleanValidatorOptional,
  externalId: stringValidatorOptional,
  sharedWithEnduser: booleanValidatorOptional,
  isCalledOut: booleanValidatorOptional,
  isHighlightedOnTimeline: booleanValidatorOptional,
  computedValueKey: stringValidatorOptional,
  disabled: booleanValidatorOptional,
  intakeField: stringValidatorOptionalEmptyOkay,
  // OpenLoop Partners API, answer-level mapping - see FormResponseValue
  // Optional, not canvasCodingValidator: an ingested coding may arrive with only a code, and the
  // ingestion endpoint stores '' for the rest - which the all-required variant rejects, hard-failing any
  // later validated write that carries the stored answers back.
  openLoopCodings: listValidatorOptionalOrEmptyOk(canvasCodingValidatorOptional),
  openLoopValueType: exactMatchValidatorOptional<'integer' | 'decimal'>(['integer', 'decimal']),
})
export const formResponsesValidator = listValidator(formResponseValidator)

export const intakePhoneValidator = exactMatchValidator<Required<Form>['intakePhone']>(['optional', 'required', 'hidden'])
export const intakeDateOfBirthValidator = exactMatchValidator<Required<Form>['intakeDateOfBirth']>(['optional', 'required', 'hidden'])

export const formFieldValidator: EscapeBuilder<FormField> = (options={}, fieldOptions={ forUpdate: false }) => build_validator(
  v => isFormField(v, fieldOptions), 
  { ...options, isObject: true, listOf: false }
)
export const listOfFormFieldsValidator: EscapeBuilder<FormField[]> = (options={}, fieldOptions={ forUpdate: false }) => build_validator(
  v => isFormField(v, fieldOptions), 
  { ...options, isObject: true, listOf: true, emptyListOk: true }
)


// // to ensure all topics in type have coverage at compile-time
// const _CHAT_ROOM_TOPICS: { [K in ChatRoomTopic]: any } = {
//   task: '',
//   enduser: '',
// }
// export const CHAT_ROOM_TOPICS = Object.keys(_CHAT_ROOM_TOPICS) as ChatRoomTopic[]
// export const chatRoomTopicValidator = exactMatchValidator<ChatRoomTopic>(CHAT_ROOM_TOPICS)

// to ensure all topics in type have coverage at compile-time
const _CHAT_ROOM_TYPES: { [K in ChatRoomType]: any } = {
  internal: '',
  external: '',
  'Group Chat': '',
}
export const CHAT_ROOM_TYPES = Object.keys(_CHAT_ROOM_TYPES) as ChatRoomType[]
export const chatRoomTypeValidator = exactMatchValidator<ChatRoomType>(CHAT_ROOM_TYPES)


const _ACCOUNT_TYPES: { [K in AccountType]: any } = {
  Business: '',
}
export const ACCOUNT_TYPES = Object.keys(_ACCOUNT_TYPES) as AccountType[]
export const accountTypeValidator = exactMatchValidator<AccountType>(ACCOUNT_TYPES)

const _MESSAGE_TEMPLATE_TYPES: { [K in MessageTemplateType]: any } = {
  enduser: '',
  team: '',
  Reply: '',
}
export const MESSAGE_TEMPLATE_TYPES = Object.keys(_MESSAGE_TEMPLATE_TYPES) as MessageTemplateType[]
export const messageTemplateTypeValidator = exactMatchValidator<MessageTemplateType>(MESSAGE_TEMPLATE_TYPES)

const _MEETING_STATUSES: { [K in MeetingStatus]: any } = {
  ended: '',
  live: '',
  scheduled: '',
}
export const MEETING_STATUSES = Object.keys(_MEETING_STATUSES) as MeetingStatus[]
export const meetingStatusValidator = exactMatchValidator<MeetingStatus>(MEETING_STATUSES)

const _CUD: { [K in CUDType]: any } = {
  create: '',
  update: '',
  delete: '',
}
export const CUD = Object.keys(_CUD) as CUDType[]

export const CUDStringValidator = exactMatchValidator<CUDType>(CUD)

export const CUDValidator = objectValidator<CUDSubscription>({
  create: booleanValidatorOptional,
  update: booleanValidatorOptional,
  delete: booleanValidatorOptional,
}, { isOptional: true })

const _UNIT_OF_TIME: { [K in UnitOfTime]: any } = {
  Days: '',
  Hours: '',
  Minutes: '',
  Seconds: '',
}
export const UNITS_OF_TIME = Object.keys(_UNIT_OF_TIME) as UnitOfTime[]

export const UnitOfTimeValidator = exactMatchValidator<UnitOfTime>(UNITS_OF_TIME)

const WebhookSubscriptionValidatorObject = {} as { [K in WebhookSupportedModel]: ValidatorDefinition<CUDSubscription> } 
for (const model in WEBHOOK_MODELS) {
  WebhookSubscriptionValidatorObject[model as WebhookSupportedModel] = CUDValidator
}
export const WebhookSubscriptionValidator = objectValidator<{ [K in WebhookSupportedModel]: CUDSubscription}>(
  WebhookSubscriptionValidatorObject,
  { throwOnUnrecognizedField: true }
)

export const sessionTypeValidator = exactMatchValidator<SessionType>(['user', 'enduser'])
export const sessionTypeOrAnyoneValidatorOptional = exactMatchValidatorOptional<SessionType | 'Anyone'>(['user', 'enduser', 'Anyone'])

export const listOfDisplayNameInfo = listValidator(objectValidator<{ fname: string, lname: string, id: string }>({ 
  fname: nameValidator, 
  lname: nameValidator,
  id: listOfMongoIdStringValidator,
}))

export const attendeeInfoValidator = objectValidator<AttendeeInfo>({
  AttendeeId: stringValidator,
  ExternalUserId: mongoIdStringRequired,
  JoinToken: stringValidator,
})

export const attendeeValidator = objectValidator<{
  type: SessionType,
  id: string,
  info: AttendeeInfo,
}>({ 
  type: sessionTypeValidator,
  id: mongoIdStringRequired,
  info: attendeeInfoValidator,
}) 
export const listOfAttendeesValidator = listValidator(attendeeValidator)

export const videoCallParticipantEventValidator = objectValidator<VideoCallParticipantEvent>({
  id: stringValidator250,
  type: exactMatchValidator<'connected' | 'disconnected'>(['connected', 'disconnected']),
  timestamp: dateValidator,
  meetingId: mongoIdStringRequired,
  participantSid: stringValidatorOptional,
  durationSeconds: nonNegNumberValidatorOptional,
})
export const listOfVideoCallParticipantEventsValidator = listValidator(videoCallParticipantEventValidator)
export const meetingInfoValidator = objectValidator<{ Meeting: MeetingInfo }>({ 
  Meeting: objectAnyFieldsAnyValuesValidator,
}) 

export const userIdentityValidator = objectValidator<{
  type: SessionType,
  id: string,
}>({ 
  type: sessionTypeValidator,
  id: mongoIdStringRequired,
}) 
export const listOfUserIndentitiesValidator = listValidatorEmptyOk(userIdentityValidator)

export const calendarEventAttendeeValidator = objectValidator<{
  type: SessionType,
  id: string,
  joinLinkToken?: string,
}>({ 
  type: sessionTypeValidator,
  id: mongoIdStringRequired,
  joinLinkToken: stringValidatorOptionalEmptyOkay,
}) 
export const calendarEventAttendeesValidator = listValidator(calendarEventAttendeeValidator)

export const chatAttachmentValidator = objectValidator<ChatAttachment>({ 
  type: stringValidator100,
  name: stringValidatorOptional,
  secureName: stringValidator250,
}) 
export const listOfChatAttachmentsValidator = listValidatorEmptyOk(chatAttachmentValidator)

export const genericAttachmentValidator = objectValidator<GenericAttachment>({ 
  displayName: stringValidator1000,
  fileId: mongoIdStringRequired,
  type: stringValidatorOptional,
  secureName: stringValidator250,
}) 
export const listOfGenericAttachmentsValidator = listValidatorEmptyOk(genericAttachmentValidator)

export const meetingsListValidator = listValidator(objectValidator<{
  id: string,
  updatedAt: string,
  status: MeetingStatus,
}>({
  id: mongoIdStringRequired,
  updatedAt: stringValidator,
  status: meetingStatusValidator,
}))

export const userDisplayInfoValidator = objectValidator<UserDisplayInfo>({
  id: mongoIdStringRequired,
  createdAt: dateValidator,
  avatar: stringValidator,
  fname: nameValidator, 
  lname: nameValidator,
  lastActive: dateValidator,
  lastLogout: dateValidator,
  email: emailValidator,
})
export const meetingDisplayInfoValidator = indexableValidator(mongoIdStringRequired, userDisplayInfoValidator)

export const chatRoomUserInfoValidator = objectAnyFieldsValidator(objectValidator<ChatRoomUserInfo>({
  unreadCount: nonNegNumberValidator,
  markedUnread: booleanValidatorOptional,
}))

const _LIST_QUERY_QUALIFIERS: { [K in ListQueryQualifier]: any} = {
  "One Of": '',
  "All Of": "",
} 
export const LIST_QUERY_QUALIFIERS = Object.keys(_LIST_QUERY_QUALIFIERS) as ListQueryQualifier[]
export const listQueryQualifiersValidator = exactMatchValidator<ListQueryQualifier>(LIST_QUERY_QUALIFIERS)

export const listOfStringsWithQualifierValidator = objectValidator<ListOfStringsWithQualifier>({
  qualifier: listQueryQualifiersValidator,
  values: listOfStringsValidator,
})
export const listOfStringsWithQualifierValidatorOptional = objectValidator<ListOfStringsWithQualifier>({
  qualifier: listQueryQualifiersValidator,
  values: listOfStringsValidator,
}, { isOptional: true })

export const listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay = objectValidator<ListOfStringsWithQualifier>({
  qualifier: listQueryQualifiersValidator,
  values: listOfStringsValidatorEmptyOk,
}, { isOptional: true })

const _AUTOMATION_ENDUSER_STATUS: { [K in AutomatedActionStatus]: any } = {
  active: '',
  finished: '',
  cancelled: '',
  error: '',
}
export const AUTOMATION_ENDUSER_STATUS = Object.keys(_AUTOMATION_ENDUSER_STATUS) as AutomatedActionStatus[]
export const automatedActionStatusValidator = exactMatchValidator<AutomatedActionStatus>(AUTOMATION_ENDUSER_STATUS)

const _AUTOMATION_EVENTS: { [K in AutomationEventType]: any } = {
  formResponse: '',
  formResponses: '',
  afterAction: '',
  onJourneyStart: '',
  formUnsubmitted: '',
  formsUnsubmitted: '',
  ticketCompleted: '',
  waitForTrigger: '',
  onCallOutcome: '',
  onAIDecision: '',
  onAIConversationOutcome: '',
  onError: '',
}
export const AUTOMATION_EVENTS = Object.keys(_AUTOMATION_EVENTS) as AutomationEventType[]
export const automationEventTypeValidator = exactMatchValidator<AutomationEventType>(AUTOMATION_EVENTS)

const _AUTOMATION_ACTIONS: { [K in AutomationActionType]: any } = {
  createTicket: '',
  createCarePlan: '',
  completeCarePlan: '',
  sendEmail: '',
  sendSMS: '',
  sendChat: '',
  pushFormsToPortal: '',
  sendForm: '',
  sendWebhook: '',
  setEnduserStatus: '',
  setEnduserFields: '',
  shareContent: '',
  notifyTeam: '',
  addEnduserTags: '',
  removeEnduserTags: '',
  addListItem: '',
  removeListItem: '',
  updateListItem: '',
  addToJourney: '',
  removeFromJourney: '',
  removeFromAllJourneys: '',
  iterableSendEmail: '',
  iterableCustomEvent: '',
  zendeskCreateTicket: '',
  zusSync: '',
  zusPull: '',
  zusSubscribe: '',
  pagerDutyCreateIncident: '',
  smartMeterPlaceOrder: '',
  belugaAutoRx: '',
  belugaUpdateVisit: '',
  belugaTriggerRefill: '',
  mdiTriggerRefill: '',
  healthieSync: '',
  healthieAddToCourse: '',
  healthieSendChat: '',
  healthiePushForms: '',
  completeTickets: '',
  changeContactType: '',
  activeCampaignSync: '',
  activeCampaignAddToLists: '',
  switchToRelatedContact: '',
  canvasSync: '',
  canvasCreateNote: '',
  canvasAddToGroup: '',
  elationSync: '',
  developHealthMedEligibility: '',
  cancelFutureAppointments: '',
  customerIOIdentify: '',
  customerIOTrack: '',
  addAccessTags: '',
  removeAccessTags: '',
  cancelCurrentEvent: '',
  confirmCurrentEvent: '',
  athenaSync: '',
  outboundCall: '',
  assignCareTeam: '',
  removeCareTeam: '',
  callUser: '',
  stripeChargeCardOnFile: '',
  stripeCancelSubscription: '',
  chargebeeChargeCardOnFile: '',
  metriportSync: '',
  metriportPushFormResponse: '',
  aiDecision: '',
  generateEnduserSummary: '',
  generateSuggestedReply: '',
  createNote: '',
  startAIConversation: '',
  assignInboxItem: '',
  createScriptSureDraft: '',
  pushVITLPatient: '',
}
export const AUTOMATION_ACTIONS = Object.keys(_AUTOMATION_ACTIONS) as AutomationActionType[]
export const automationActionTypeValidator = exactMatchValidator<AutomationActionType>(AUTOMATION_ACTIONS)

const _COMMUNICATIONS_CHANNELS: { [K in CommunicationsChannel]: any } = {
  Email: '',
  SMS: '',
  Chat: '',
}
export const COMMUNICATIONS_CHANNELS = Object.keys(_COMMUNICATIONS_CHANNELS) as CommunicationsChannel[]
export const communicationsChannelValidator = exactMatchValidator<CommunicationsChannel>(COMMUNICATIONS_CHANNELS)
export const communicationsChannelValidatorOptional = exactMatchValidatorOptional<CommunicationsChannel>(COMMUNICATIONS_CHANNELS)

const _MESSAGE_TEMPLATE_MODES: { [K in MessageTemplateMode]: any } = {
  richtext: '',
  html: '',
}
export const MESSAGE_TEMPLATE_MODES = Object.keys(_MESSAGE_TEMPLATE_MODES) as MessageTemplateMode[]
export const messageTemplateModeValidator = exactMatchValidator<MessageTemplateMode>(MESSAGE_TEMPLATE_MODES)

const sharedReminderValidators = {
  msBeforeStartTime: numberValidator,
  didRemind: booleanValidatorOptional,
  dontSendIfPassed: booleanValidatorOptional,
  dontSendIfJoined: booleanValidatorOptional,
  skipEnduserIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
}

export const calendarEventReminderValidator = orValidator<{ [K in CalendarEventReminderType]: CalendarEventReminderInfoForType[K] } >({
  webhook: objectValidator<CalendarEventReminderInfoForType['webhook']>({
    info: objectValidator<{}>({}, { emptyOk: true, isOptional: true }),
    type: exactMatchValidator<'webhook'>(['webhook']), 
    ...sharedReminderValidators, 
  }),
  'add-to-journey': objectValidator<CalendarEventReminderInfoForType['add-to-journey']>({
    info: objectValidator<CalendarEventReminderInfoForType['add-to-journey']['info']>({
      journeyId: mongoIdStringRequired,
      firstAttendeeOnly: booleanValidatorOptional,
    }),
    type: exactMatchValidator<'add-to-journey'>(['add-to-journey']), 
    ...sharedReminderValidators, 
  }),
  'Remove From Journey': objectValidator<CalendarEventReminderInfoForType['Remove From Journey']>({
    info: objectValidator<CalendarEventReminderInfoForType['Remove From Journey']['info']>({
      journeyId: mongoIdStringRequired,
    }),
    type: exactMatchValidator<'Remove From Journey'>(['Remove From Journey']), 
    ...sharedReminderValidators, 
  }),
  "enduser-notification": objectValidator<CalendarEventReminderInfoForType['enduser-notification']>({
    info: objectValidator<CalendarEventReminderNotificationInfo>({
      templateId: mongoIdStringOptional, 
      channel: communicationsChannelValidatorOptional,
      useTemplateForSMS: booleanValidatorOptional,
    }, { emptyOk: true }),
    type: exactMatchValidator<'enduser-notification'>(['enduser-notification']), 
    ...sharedReminderValidators, 
  }),
  "user-notification": objectValidator<CalendarEventReminderInfoForType['user-notification']>({
    info: objectValidator<CalendarEventReminderNotificationInfo>({
      templateId: mongoIdStringOptional,
      channel: communicationsChannelValidatorOptional,
      useTemplateForSMS: booleanValidatorOptional,
    }, { emptyOk: true }),
    type: exactMatchValidator<'user-notification'>(['user-notification']), 
    ...sharedReminderValidators, 
  }),
  "create-ticket": objectValidator<CalendarEventReminderInfoForType['create-ticket']>({
    info: objectValidator<CalendarEventReminderInfoForType['create-ticket']['info']>({
      title: stringValidator1000Optional,
    }, { emptyOk: true }),
    type: exactMatchValidator<'create-ticket'>(['create-ticket']), 
    ...sharedReminderValidators, 
  }),
})
export const listOfCalendarEventRemindersValidator = listValidatorEmptyOk(calendarEventReminderValidator)


export const cancelConditionValidator = orValidator<{ [K in keyof CancelConditions]: CancelCondition & { type: K } } >({
  formResponse: objectValidator<CancelConditions['formResponse']>({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator<CancelConditions['formResponse']['info']>({
      automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
  }),
  formResponses: objectValidator<CancelConditions['formResponses']>({
    type: exactMatchValidator(['formResponses']),
    info: objectValidator<CancelConditions['formResponses']['info']>({
      automationStepId: mongoIdStringRequired,
      unsubmittedFormCount: numberValidator,
    }, { emptyOk: false }),
  }),
})

export const cancelConditionsValidator = listOfObjectsValidator<CancelCondition>({
  type: exactMatchValidator(['formResponse']),
  info: objectValidator<FormSubmitCancellationConditionInfo>({
    automationStepId: mongoIdStringRequired,
  }, { emptyOk: false }),
})
export const cancelConditionsValidatorOptional = listValidatorOptionalOrEmptyOk(objectValidator<CancelCondition>({
  type: exactMatchValidator(['formResponse']),
  info: objectValidator<FormSubmitCancellationConditionInfo>({
    automationStepId: mongoIdStringRequired,
  }, { emptyOk: false }),
}))

export const coldTransfersValidator = listValidatorOptionalOrEmptyOk(objectValidator<{ transferredAt: Date, userId: string }>({
  transferredAt: dateValidator,
  userId: mongoIdStringRequired,
}, { emptyOk: false }))

const delayValidation = { 
  automationStepId: mongoIdStringRequired, 
  delayInMS: nonNegNumberValidator, // use 0 when no delay
  delay: nonNegNumberValidator, // for UI only
  unit: UnitOfTimeValidator, // for UI only
  cancelConditions: cancelConditionsValidatorOptional,
  officeHoursOnly: booleanValidatorOptional,
  useEnduserTimezone: booleanValidatorOptional,
  abTestCondition: stringValidatorOptionalEmptyOkay,
}

export const automationEventValidator = orValidator<{ [K in AutomationEventType]: AutomationEvent & { type: K } } >({
  formResponse: objectValidator<FormResponseAutomationEvent>({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator<WithAutomationStepId>({ 
      automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
  }),
  formResponses: objectValidator<FormResponsesAutomationEvent>({
    type: exactMatchValidator(['formResponses']),
    info: objectValidator<WithAutomationStepId>({ 
      automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
  }),
  afterAction: objectValidator<AfterActionAutomationEvent>({
    type: exactMatchValidator(['afterAction']),
    info: objectValidator<AfterActionAutomationEvent['info']>({
      ...delayValidation,
      formCondition: objectValidator<AfterActionAutomationEvent['info']['formCondition']>({
        formId: mongoIdStringRequired,
        formFieldId: mongoIdStringRequired,
        before: booleanValidatorOptional,
      }, { isOptional: true, emptyOk: true, }),
      fieldCondition: objectValidator<AfterActionAutomationEvent['info']['fieldCondition']>({
        field: stringValidator,
        before: booleanValidatorOptional,
      }, { isOptional: true, emptyOk: true, }),
      eventCondition: objectValidator<AfterActionAutomationEvent['info']['eventCondition']>({
        before: booleanValidatorOptional,
      }, { isOptional: true, emptyOk: true }),
      dayOfMonthCondition: objectValidator<AfterActionAutomationEvent['info']['dayOfMonthCondition']>({
        dayOfMonth: numberValidatorMin1Max31,
        hour: numberValidatorMin0Max23Optional,
        minute: numberValidatorMin0Max59Optional,
      }, { isOptional: true, emptyOk: true }),
      skipIfDelayPassed: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  formUnsubmitted: objectValidator<FormUnsubmittedEvent>({
    type: exactMatchValidator(['formUnsubmitted']),
    info: objectValidator<FormUnsubmittedEventInfo>({ 
      ...delayValidation,
      automationStepId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  formsUnsubmitted: objectValidator<FormsUnsubmittedEvent>({
    type: exactMatchValidator(['formsUnsubmitted']),
    info: objectValidator<FormUnsubmittedEventInfo>({ 
      ...delayValidation,
      automationStepId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  onJourneyStart: objectValidator<OnJourneyStartAutomationEvent>({
    type: exactMatchValidator(['onJourneyStart']),
    info: objectValidator<{}>({ }, { emptyOk: true }),
  }),
  ticketCompleted: objectValidator<TicketCompletedAutomationEvent>({
    type: exactMatchValidator(['ticketCompleted']),
    info: objectValidator<TicketCompletedEventInfo>({ 
      automationStepId: mongoIdStringRequired, 
      closedForReason: stringValidatorOptional,
    }, { emptyOk: false }),
  }),
  waitForTrigger: objectValidator<WaitForTriggerAutomationEvent>({
    type: exactMatchValidator(['waitForTrigger']),
    info: objectValidator<WaitForTriggerAutomationEvent['info']>({ 
      automationStepId: mongoIdStringRequired, 
      triggerId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  onCallOutcome: objectValidator<OnCallOutcomeAutomationEvent>({
    type: exactMatchValidator(['onCallOutcome']),
    info: objectValidator<OnCallOutcomeAutomationEvent['info']>({ 
      automationStepId: mongoIdStringRequired, 
      outcome: stringValidator,
    }, { emptyOk: false }),
  }),
  onAIDecision: objectValidator<OnAIDecisionAutomationEvent>({
    type: exactMatchValidator(['onAIDecision']),
    info: objectValidator<OnAIDecisionAutomationEvent['info']>({
      automationStepId: mongoIdStringRequired,
      outcomes: listOfStringsValidator,
    }, { emptyOk: false }),
  }),
  onAIConversationOutcome: objectValidator<OnAIConversationOutcomeAutomationEvent>({
    type: exactMatchValidator(['onAIConversationOutcome']),
    info: objectValidator<OnAIConversationOutcomeAutomationEvent['info']>({
      automationStepId: mongoIdStringRequired,
      outcome: stringValidator,
    }, { emptyOk: false }),
  }),
  onError: objectValidator<OnErrorAutomationEvent>({
    type: exactMatchValidator(['onError']),
    info: objectValidator<OnErrorEventInfo>({
      automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
  }),
})
export const automationEventsValidator = listValidatorEmptyOk(automationEventValidator)

export const automationConditionValidator = orValidator<{ [K in AutomationConditionType]: AutomationCondition & { type: K } } >({
  atJourneyState: objectValidator<AtJourneyStateAutomationCondition>({
    type: exactMatchValidator(['atJourneyState']),
    info: objectValidator<AutomationForJourneyAndState>({ state: stringValidator100, journeyId: mongoIdStringRequired }, { emptyOk: false }),
  }),
})
export const listOfAutomationConditionsValidator = listValidatorEmptyOk(automationConditionValidator)

export const ticketReminderValidator = objectValidator<TicketReminder>({
  msBeforeDueDate: numberValidator,
  didRemind: booleanValidatorOptional,
  queueId: mongoIdStringOptional,
})

export const ticketActionValidator = orValidator<{ [K in TicketActionType]: TicketAction & { type: K } } >({
  "Complete Form": objectValidator<TicketActions['Complete Form']>({
    type: exactMatchValidator(['Complete Form']),
    info: objectValidator<TicketActions['Complete Form']['info']>({ 
      formId: mongoIdStringRequired, 
      formResponseId: mongoIdStringOptional, 
      bulkForEvent: booleanValidatorOptional, // for bulk SMS to all event attendees
    }, { emptyOk: false }),
    completedAt: dateOptionalOrEmptyStringValidator,
    optional: booleanValidatorOptional,
  }),
  "Create Prescription": objectValidator<TicketActions['Create Prescription']>({
    type: exactMatchValidator(['Create Prescription']),
    info: objectValidator<TicketActions['Create Prescription']['info']>({}, { emptyOk: true, isOptional: true }),
    completedAt: dateOptionalOrEmptyStringValidator,
    optional: booleanValidatorOptional,
  }),
  "Send SMS": objectValidator<TicketActions['Send SMS']>({
    type: exactMatchValidator(['Send SMS']),
    info: objectValidator<TicketActions['Send SMS']['info']>({ 
      templateId: mongoIdStringRequired,
      smsId: mongoIdStringOptional, 
      bulkForEvent: booleanValidatorOptional, // for bulk SMS to all event attendees
    }, { emptyOk: false }),
    completedAt: dateOptionalOrEmptyStringValidator,
    optional: booleanValidatorOptional,
  }),
  "Send Email": objectValidator<TicketActions['Send Email']>({
    type: exactMatchValidator(['Send Email']),
    info: objectValidator<TicketActions['Send Email']['info']>({ 
      templateId: mongoIdStringRequired,
      emailId: mongoIdStringOptional, 
    }, { emptyOk: false }),
    completedAt: dateOptionalOrEmptyStringValidator,
    optional: booleanValidatorOptional,
  }),
  "Send Chat": objectValidator<TicketActions['Send Chat']>({
    type: exactMatchValidator(['Send Chat']),
    info: objectValidator<TicketActions['Send Chat']['info']>({ 
      templateId: mongoIdStringRequired,
      chatId: mongoIdStringOptional,
      chatRoomId: mongoIdStringOptional,
      enableChatReply: booleanValidatorOptional,
    }, { emptyOk: false }),
    completedAt: dateOptionalOrEmptyStringValidator,
    optional: booleanValidatorOptional,
  }),
})
export const ticketActionsValidator = listValidatorOptionalOrEmptyOk(ticketActionValidator)

export const senderAssignmentStrategyValidatorOptional = orValidator<{ 
  [K in SenderAssignmentStrategyType]: SenderAssignmentStrategy
}>({
  'Care Team Primary': objectValidator<SenderAssignmentStrategies['Care Team Primary']>({ 
    type: exactMatchValidator<'Care Team Primary'>(['Care Team Primary']),
    info: objectValidator<object>({}, { emptyOk: true }),
  }),
  'Default': objectValidator<SenderAssignmentStrategies['Default']>({
    type: exactMatchValidator<'Default'>(['Default']),
    info: objectValidator<object>({}, { emptyOk: true }),
  }),
  'Care Team': objectValidator<SenderAssignmentStrategies['Care Team']>({
    type: exactMatchValidator<'Care Team'>(['Care Team']),
    info: objectValidator<SenderAssignmentStrategies['Care Team']['info']>({
      tags: listOfStringsWithQualifierValidatorOptional,
    }, { emptyOk: true }),
  }),
}, { isOptional: true })

export const smartMeterLinesValidator = listValidator(objectValidator<SmartMeterOrderLineItem>({
  quantity: nonNegNumberValidator,
  sku: stringValidator,
}))

export const automationForMessageValidator = objectValidator<AutomationForMessage>({ 
  senderId: mongoIdStringRequired, 
  templateId: mongoIdStringRequired,
  assignment: senderAssignmentStrategyValidatorOptional,
  sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
  hiddenFromTimeline: booleanValidatorOptional,
}, { emptyOk: false })

export const developHealthDrugsValidator = listValidator(objectValidator<{ name: string, dosage: string, quantity: number }>({
  name: stringValidator,
  dosage: stringValidator,
  quantity: numberValidator,
}))
export const developHealthDiagnosesValidator = listValidatorEmptyOk(objectValidator<{ code: string }>({
  code: stringValidator,
}))
export const developHealthMockResultValidator = objectValidator<{ status: string, case: string }>({
  status: stringValidator,
  case: stringValidator,
}, { emptyOk: true, isOptional: true })

const sharedAutomationActionValidators = {
  continueOnError: booleanValidatorOptional,
  isBrandedWebhook: booleanValidatorOptional,
}
const sendWebhookInfoValidator = objectValidator<AutomationForWebhook>({ 
  message: stringValidator5000Optional, // optional when custom url is provided
  url: stringValidator20000ptional,
  fields: labeledFieldsValidator,
  secret: stringValidatorOptional,
  method: stringValidatorOptional,
  headers: labeledFieldsValidator,
  rawJSONBody: stringValidator25000OptionalEmptyOkay,
}, { emptyOk: false })

export const AI_SUMMARY_DATA_SOURCES: AISummaryDataSource[] = [
  'enduser_observations','form_responses','chats','phone_calls',
  'calendar_events','tickets','sms_messages','group_mms_conversations','emails',
  'enduser_orders','enduser_medications','purchases',
  'managed_content_records','templates', // org-wide reference sources, selected by ids
]

export const aiSummaryDataSourceTypeValidator = exactMatchValidator<AISummaryDataSource>(AI_SUMMARY_DATA_SOURCES)

export const aiSummaryDataSourceConfigValidator = objectValidator<AISummaryDataSourceConfig>({
  type: aiSummaryDataSourceTypeValidator,
  limit: nonNegNumberValidatorOptional,
  lookbackMS: nonNegNumberValidatorOptional,
  filter: objectAnyFieldsAnyValuesValidator,
  ids: listOfMongoIdStringValidatorOptionalOrEmptyOk,
  label: stringValidator100Optional,
})

export const selectableAIModelValidator = exactMatchValidatorOptional<SelectableAIModel>([...SELECTABLE_AI_MODELS])

export const aiSummaryConfigurationValidator = objectValidator<AISummaryConfiguration>({
  enabled: booleanValidatorOptional,
  prompt: stringValidator5000OptionalEmptyOkay,
  dataSources: listValidatorOptionalOrEmptyOk(aiSummaryDataSourceConfigValidator),
  maxOutputTokens: nonNegNumberValidatorOptional,
  includeProfileFields: booleanValidatorOptional,
  model: selectableAIModelValidator,
}, { isOptional: true, emptyOk: true })

export const AIDecisionSourceValidator = objectValidator<AIContextSource>({
  limit: numberValidator,
  type: stringValidator,
})

// A whole JSON number from `lower` to `upper`. Unlike numberValidatorBuilder, a fraction, a numeric
// string or a boolean is refused (Number() would turn '1' and true into 1).
export const integerValidatorBuilder = ({ lower, upper }: { lower: number, upper: number }): ValidatorDefinition<number> => ({
  validate: (o={}) => {
    o.isNumber = true
    return build_validator(
      (value: any) => {
        if (typeof value !== 'number' || !Number.isInteger(value) || value < lower || value > upper) {
          throw new Error(o.errorMessage || `Expecting an integer from ${lower} to ${upper}`)
        }
        return value
      },
      { ...optionsWithDefaults(o), listOf: false },
    )
  },
  getExample: () => lower,
  getType: getTypeNumber,
})

export const AIMessageInputValidator = objectValidator<{ role: 'user' | 'assistant', text: string }>({
  role: exactMatchValidator(['user', 'assistant']),
  text: stringValidator100000,
}, { emptyOk: false })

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
export const AGENT_MAX_BLOCK_CHARS = 100000
/** Whole-request ceiling, summed over messages + system + tools. */
export const AGENT_MAX_REQUEST_CHARS = 1000000
/** Transcript length ceiling for one request. */
export const AGENT_MAX_MESSAGES = 1000
/** Anthropic allows at most 4 prompt-caching breakpoints per request. */
export const AGENT_MAX_CACHE_CONTROL_MARKERS = 4
/** `maxTokens` default and flat ceiling. The ceiling is checked BEFORE thinking headroom is added,
 *  so a 400 never depends on which model the request resolves to. */
export const AGENT_DEFAULT_MAX_TOKENS = 10000
export const AGENT_MAX_MAX_TOKENS = 64000
/** An ai_conversation stops accepting agent_message turns at this many stored entries. */
export const AI_CONVERSATION_MAX_STORED_MESSAGES = 1000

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
export const AGENT_ATTACHMENT_BLOCK_TYPES = ['document', 'image']
/** At most this many attachment blocks in one request, across the whole transcript. */
export const AGENT_MAX_ATTACHMENTS = 5
/** Per-file ceiling, enforced from S3's ContentLength before any bytes are buffered. */
export const AGENT_MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024
/** A PDF with more pages than this is refused rather than sent (it would blow the context window). */
export const AGENT_MAX_PDF_PAGES = 100
/** The media types each block type accepts. A `files` record whose `type` is absent — which an
 *  integration-synced file can be — matches neither and is refused. */
export const AGENT_DOCUMENT_MEDIA_TYPES = ['application/pdf']
export const AGENT_IMAGE_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

/** Deliberate OVER-estimates, used only for the pre-call write-ahead ceiling (never for billing,
 *  which always uses the usage metadata Bedrock returns). A page of PDF is in practice well under
 *  3000 tokens and an image well under 2000; erring high keeps the fail-closed ledger honest. */
export const ATTACHMENT_TOKENS_PER_PDF_PAGE = 3000
export const ATTACHMENT_TOKENS_PER_IMAGE = 2000

/** Keys that must never reach a Mongo document (operator/path syntax, prototype pollution). */
const UNSAFE_JSON_KEYS = ['__proto__', 'constructor', 'prototype']

/** Nesting ceiling for a tool's JSON Schema and for the arguments a model produces. */
const AGENT_MAX_JSON_DEPTH = 20

const agent_plain_object = (value: any, label: string): Indexable => {
  if (!is_object(value) || Array.isArray(value)) throw new Error(`${label} must be an object`)
  return value as Indexable
}

const agent_string = (value: any, label: string, max=AGENT_MAX_BLOCK_CHARS): string => {
  if (typeof value !== 'string') throw new Error(`${label} must be a string`)
  if (value.length > max) throw new Error(`${label} exceeds the ${max} character limit`)
  return value
}

const agent_boolean = (value: any, label: string): boolean => {
  if (typeof value !== 'boolean') throw new Error(`${label} must be a boolean`)
  return value
}

const agent_no_unrecognized_fields = (value: Indexable, allowed: string[], label: string) => {
  const unrecognized = Object.keys(value).filter(k => !allowed.includes(k))
  if (unrecognized.length) {
    throw new Error(`${label} has unsupported field(s) [${unrecognized.join(', ')}]`)
  }
}

/**
 * Bounded structural check for free-form JSON (a tool's `input_schema`, a tool_use's `input`).
 * `restrictKeys` is on only for values that get PERSISTED into the ai_conversations ledger: Mongo
 * treats `$`-prefixed and dotted keys as operators/paths, and `__proto__` is a pollution vector.
 * A tool's `input_schema` is never persisted and legitimately uses `$schema` / `$ref` / `$defs`,
 * so it is checked for depth alone.
 */
const agent_json_value = (value: any, label: string, restrictKeys: boolean, depth=0): any => {
  if (depth > AGENT_MAX_JSON_DEPTH) throw new Error(`${label} is nested more than ${AGENT_MAX_JSON_DEPTH} levels deep`)
  if (value === null) return null
  if (Array.isArray(value)) return value.map(v => agent_json_value(v, label, restrictKeys, depth + 1))
  if (is_object(value)) {
    const validated = {} as Indexable
    for (const key in value) {
      if (restrictKeys && (key.startsWith('$') || key.includes('.') || UNSAFE_JSON_KEYS.includes(key))) {
        throw new Error(`${label} has an unsupported key "${key}"`)
      }
      validated[key] = agent_json_value((value as Indexable)[key], label, restrictKeys, depth + 1)
    }
    return validated
  }
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return value
  throw new Error(`${label} contains a value that is not valid JSON`)
}

const agent_cache_control = (value: any, label: string): AgentCacheControl | undefined => {
  if (value === undefined) return undefined
  const object = agent_plain_object(value, label)
  agent_no_unrecognized_fields(object, ['type'], label)
  // `ttl` is deliberately NOT accepted: the 1h cache is billed at a different write rate than the
  // 1.25x the credit ledger charges (CACHE_WRITE_PRICE_MULTIPLIER), so accepting it would
  // under-charge. Adding it needs a pricing decision, not a validator change.
  if (object.type !== 'ephemeral') throw new Error(`${label}.type must be "ephemeral"`)
  return { type: 'ephemeral' }
}

const agent_text_block = (value: any, label: string): AgentTextBlock => {
  const object = agent_plain_object(value, label)
  agent_no_unrecognized_fields(object, ['type', 'text', 'cache_control'], label)
  const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`)
  return {
    type: 'text',
    text: agent_string(object.text, `${label}.text`),
    ...(cache_control ? { cache_control } : {}),
  }
}

/** The content blocks this proxy forwards. Anything else (server_tool_use, web_search_tool_result,
 *  …) is rejected rather than passed through — an unknown block is a shape we neither bill nor
 *  audit. `document` / `image` are accepted as a FILE REFERENCE only (agent_attachment_block); an
 *  inline `source` is not accepted, so file bytes never travel in a request body. */
export const AGENT_SUPPORTED_BLOCK_TYPES = [
  'text', 'thinking', 'redacted_thinking', 'tool_use', 'tool_result', ...AGENT_ATTACHMENT_BLOCK_TYPES,
]

/**
 * `{ type: 'document' | 'image', fileId, cache_control? }` and nothing else.
 *
 * `source` is deliberately NOT accepted: accepting inline base64 would put file bytes inside
 * AGENT_MAX_REQUEST_CHARS and inside the ai_conversations ledger, which is exactly what
 * referencing by id avoids. Rejecting it by the unrecognised-field rule also means a client that
 * copied an Anthropic example gets a message naming the field rather than a silent strip.
 */
const agent_attachment_block = (value: Indexable, label: string): AgentAttachmentBlock => {
  agent_no_unrecognized_fields(value, ['type', 'fileId', 'cache_control'], label)
  const cache_control = agent_cache_control(value.cache_control, `${label}.cache_control`)
  if (typeof value.fileId !== 'string' || !isMongoId(value.fileId)) {
    throw new Error(`${label}.fileId must be the id of a Tellescope file`)
  }
  return {
    type: value.type as 'document' | 'image',
    fileId: value.fileId,
    ...(cache_control ? { cache_control } : {}),
  }
}

/**
 * A block inside a `tool_result`'s content list. Text only — an attachment is answered for by the
 * client, so it belongs in the user's own message, not inside a tool's result. Named explicitly
 * rather than falling through agent_text_block's unrecognised-field rule so the 400 says why.
 */
const agent_tool_result_block = (value: any, label: string): AgentTextBlock => {
  if (is_object(value) && AGENT_ATTACHMENT_BLOCK_TYPES.includes((value as Indexable).type as string)) {
    throw new Error(
      `${label} is a ${(value as Indexable).type} attachment;`
      + ` attachments are only allowed as blocks of a user message, not inside a tool_result`
    )
  }
  return agent_text_block(value, label)
}

const agent_content_block = (value: any, label: string): AgentContentBlock => {
  const object = agent_plain_object(value, label)
  const type = object.type

  if (typeof type !== 'string' || !AGENT_SUPPORTED_BLOCK_TYPES.includes(type)) {
    throw new Error(
      `${label}.type ${typeof type === 'string' ? `"${type}" is not supported` : 'is missing'}`
      + ` (supported: ${AGENT_SUPPORTED_BLOCK_TYPES.join(', ')})`
    )
  }

  if (type === 'text') return agent_text_block(object, label)

  if (AGENT_ATTACHMENT_BLOCK_TYPES.includes(type)) return agent_attachment_block(object, label)

  if (type === 'thinking') {
    agent_no_unrecognized_fields(object, ['type', 'thinking', 'signature'], label)
    return {
      type: 'thinking',
      thinking: agent_string(object.thinking, `${label}.thinking`),
      // round-tripped verbatim: the model rejects the next turn if the signature is altered/absent
      signature: agent_string(object.signature, `${label}.signature`),
    }
  }

  if (type === 'redacted_thinking') {
    agent_no_unrecognized_fields(object, ['type', 'data'], label)
    return { type: 'redacted_thinking', data: agent_string(object.data, `${label}.data`) }
  }

  if (type === 'tool_use') {
    agent_no_unrecognized_fields(object, ['type', 'id', 'name', 'input', 'cache_control'], label)
    const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`)
    return {
      type: 'tool_use',
      id: agent_string(object.id, `${label}.id`, 200),
      name: agent_string(object.name, `${label}.name`, 200),
      input: agent_json_value(agent_plain_object(object.input, `${label}.input`), `${label}.input`, true),
      ...(cache_control ? { cache_control } : {}),
    }
  }

  // tool_result
  agent_no_unrecognized_fields(object, ['type', 'tool_use_id', 'content', 'is_error', 'cache_control'], label)
  const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`)
  const content = (
    object.content === undefined ? undefined
    : typeof object.content === 'string' ? agent_string(object.content, `${label}.content`)
    : Array.isArray(object.content)
      ? object.content.map((block: any, i: number) => agent_tool_result_block(block, `${label}.content[${i}]`))
      : (() => { throw new Error(`${label}.content must be a string or a list of text blocks`) })()
  )
  return {
    type: 'tool_result',
    tool_use_id: agent_string(object.tool_use_id, `${label}.tool_use_id`, 200),
    ...(content !== undefined ? { content } : {}),
    ...(object.is_error !== undefined ? { is_error: agent_boolean(object.is_error, `${label}.is_error`) } : {}),
    ...(cache_control ? { cache_control } : {}),
  }
}

const agent_messages = (value: any): AgentMessageInput[] => {
  if (!Array.isArray(value)) throw new Error('messages must be a list of { role, content } objects')
  if (value.length > AGENT_MAX_MESSAGES) {
    throw new Error(`messages has ${value.length} entries, more than the ${AGENT_MAX_MESSAGES} allowed in one request`)
  }
  // Cheap guard taken BEFORE the per-block walk so a hostile body is not walked at all, and so
  // build_validator's own length check (which would dump the JSON into the error) is unreachable.
  if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
    throw new Error(`messages exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`)
  }

  return value.map((message: any, i: number) => {
    const label = `messages[${i}]`
    const object = agent_plain_object(message, label)
    agent_no_unrecognized_fields(object, ['role', 'content'], label)
    if (object.role !== 'user' && object.role !== 'assistant') {
      throw new Error(`${label}.role must be "user" or "assistant"`)
    }
    if (!Array.isArray(object.content)) throw new Error(`${label}.content must be a list of content blocks`)

    return {
      role: object.role,
      content: object.content.map((block: any, j: number) => agent_content_block(block, `${label}.content[${j}]`)),
    }
  })
}

export const agentMessagesValidator: ValidatorDefinition<AgentMessageInput[]> = {
  // listOf stays false: build_validator's list handling drops falsy entries and reports index-less
  // errors, and an EMPTY transcript must reach validateAgentRequest, which names it in the 400.
  validate: (o={}) => build_validator(
    agent_messages, { ...o, isObject: true, listOf: false, maxLength: AGENT_MAX_REQUEST_CHARS },
  ),
  getExample: () => [{ role: 'user', content: [{ type: 'text', text: 'Hello' }] }],
  getType: () => [{ role: 'user | assistant', content: [{ type: 'text', text: 'string' }] }],
}

/** `system` is a plain string or a list of text blocks (the list form is what carries cache_control). */
export const agentSystemValidator: ValidatorDefinition<string | AgentTextBlock[]> = {
  validate: (o={}) => build_validator(
    (value: any) => {
      if (typeof value === 'string') return agent_string(value, 'system', AGENT_MAX_REQUEST_CHARS)
      if (!Array.isArray(value)) throw new Error('system must be a string or a list of text blocks')
      if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
        throw new Error(`system exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`)
      }
      return value.map((block: any, i: number) => agent_text_block(block, `system[${i}]`))
    },
    // isObject stays FALSE: build_validator's isObject branch JSON.parses any non-object value,
    // which turns a plain-string system prompt — the form most callers send — into
    // "Expecting an object but got ...". A JSON body delivers the list form as a real array, so
    // nothing needs parsing here.
    { ...o, isObject: false, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS },
  ),
  getExample: () => [{ type: 'text', text: 'You are a helpful assistant' }],
  getType: () => 'string | [{ type: "text", text: string }]',
}

export const agentToolsValidator: ValidatorDefinition<AgentToolInput[]> = {
  validate: (o={}) => build_validator(
    (value: any) => {
      if (!Array.isArray(value)) throw new Error('tools must be a list of tool definitions')
      if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
        throw new Error(`tools exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`)
      }
      return value.map((tool: any, i: number) => {
        const label = `tools[${i}]`
        const object = agent_plain_object(tool, label)
        agent_no_unrecognized_fields(object, ['name', 'description', 'input_schema', 'cache_control'], label)
        const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`)
        return {
          name: agent_string(object.name, `${label}.name`, 200),
          ...(object.description !== undefined
            ? { description: agent_string(object.description, `${label}.description`) }
            : {}),
          // not persisted, so `$schema` / `$ref` / `$defs` stay legal — depth-checked only
          input_schema: agent_json_value(
            agent_plain_object(object.input_schema, `${label}.input_schema`), `${label}.input_schema`, false,
          ),
          ...(cache_control ? { cache_control } : {}),
        }
      })
    },
    { ...o, isObject: true, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS },
  ),
  getExample: () => [{ name: 'get_patient', description: 'Look up a patient', input_schema: { type: 'object' } }],
  getType: () => [{ name: 'string', description: 'string', input_schema: '{ ... }' }],
}

export const agentToolChoiceValidator: ValidatorDefinition<AgentToolChoice> = {
  validate: (o={}) => build_validator(
    (value: any) => {
      const object = agent_plain_object(value, 'tool_choice')
      agent_no_unrecognized_fields(object, ['type', 'name', 'disable_parallel_tool_use'], 'tool_choice')
      if (!['auto', 'any', 'tool', 'none'].includes(object.type)) {
        throw new Error('tool_choice.type must be one of auto, any, tool, none')
      }
      if (object.type === 'tool' && typeof object.name !== 'string') {
        throw new Error('tool_choice.name is required when tool_choice.type is "tool"')
      }
      return {
        type: object.type,
        ...(object.name !== undefined ? { name: agent_string(object.name, 'tool_choice.name', 200) } : {}),
        ...(object.disable_parallel_tool_use !== undefined
          ? { disable_parallel_tool_use: agent_boolean(object.disable_parallel_tool_use, 'tool_choice.disable_parallel_tool_use') }
          : {}),
      } as AgentToolChoice
    },
    { ...o, isObject: true, listOf: false, isOptional: true },
  ),
  getExample: () => ({ type: 'auto' }),
  getType: () => ({ type: 'auto | any | tool | none', name: 'string' }),
}

// capabilities granted to an AI agent (phone tree 'AI Agent' node or 'startAIConversation' journey
// action) — extensible like phoneTreeActionValidator (one branch per tool type). Defined ABOVE
// automationActionValidator, which references it (const TDZ — declaration order matters at module load).
export const phoneTreeAgentToolValidator = orValidator<{ [K in PhoneTreeAgentToolType]: PhoneTreeAgentTools[K] }>({
  "Submit Form": objectValidator<PhoneTreeAgentTools["Submit Form"]>({
    type: exactMatchValidator(['Submit Form']),
    info: objectValidator<PhoneTreeAgentTools["Submit Form"]['info']>({
      formId: mongoIdStringRequired,
      useWhen: stringValidator1000Optional,
    }),
  }),
  "Book Appointment": objectValidator<PhoneTreeAgentTools["Book Appointment"]>({
    type: exactMatchValidator(['Book Appointment']),
    info: objectValidator<PhoneTreeAgentTools["Book Appointment"]['info']>({
      appointmentBookingPageId: mongoIdStringRequired,
      useWhen: stringValidator1000Optional,
    }),
  }),
})

/* ======================= enduser list-of-objects fields =======================
 *
 * Declared ABOVE automationActionValidator deliberately: the journey-step list-item validators
 * below reference ENDUSER_LIST_FIELDS and the two mutation validators at module-eval time, so a
 * definition further down the file would be a temporal-dead-zone ReferenceError on import rather
 * than a compile error. automationTriggerActionValidator uses the same declarations later on.
 */
export type EnduserListFieldConfig = {
  /** The sub-fields that may appear in a mutation's `match`, in priority order.
   *
   *  The FIRST is the entry's identity sub-field: it is the value a `Field Equals` trigger on this
   *  list field compares against (see handle_field_update_triggers), and the one control the editor
   *  always renders. */
  matchKeys: string[],
  /** The sub-fields `Add List Item` / `Update List Item` may write. May be empty, for a list field
   *  whose entries carry nothing but their identity. */
  valueKeys: string[],
  /** What the field is called in the trigger editor's dropdowns. */
  label: string,
}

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
export const ENDUSER_LIST_FIELD_CONFIG: { [K in EnduserListField]: EnduserListFieldConfig } = {
  programs: { matchKeys: ['name'], valueKeys: ['status'], label: 'Programs' },
}
export const ENDUSER_LIST_FIELDS = (
  Object.keys(ENDUSER_LIST_FIELD_CONFIG) as EnduserListField[]
)

/**
 * Every action type that carries a ListItemMutation: the three TRIGGER actions (the spaced,
 * title-cased keys) and their three JOURNEY STEP twins (the camelCase keys).
 *
 * The two families differ only in where they run and what the resulting write cascades into — the
 * info they carry, what makes them saveable and the Mongo work they do are shared, so everything
 * keyed off this list treats them alike.
 */
export const LIST_MUTATION_ACTION_TYPES = [
  'Add List Item', 'Remove List Item', 'Update List Item',
  'addListItem', 'removeListItem', 'updateListItem',
] as const
export type ListMutationActionType = typeof LIST_MUTATION_ACTION_TYPES[number]

/**
 * What to call each action in a message a PERSON reads.
 *
 * A journey step's action type is a camelCase key, which is an implementation detail: the editor's
 * dropdown says "Add List Item", so its blocking error must too. Mapping here (rather than printing
 * `type`) is what keeps the trigger and journey versions of a rejection identically worded.
 */
export const LIST_MUTATION_ACTION_DISPLAY_NAMES: { [K in ListMutationActionType]: string } = {
  'Add List Item': 'Add List Item',
  'Remove List Item': 'Remove List Item',
  'Update List Item': 'Update List Item',
  addListItem: 'Add List Item',
  removeListItem: 'Remove List Item',
  updateListItem: 'Update List Item',
}

/** The behaviour a type asks for, shared by a trigger action and its journey twin. */
export type ListMutationKind = 'add' | 'remove' | 'update'
export const LIST_MUTATION_ACTION_KINDS: { [K in ListMutationActionType]: ListMutationKind } = {
  'Add List Item': 'add',
  'Remove List Item': 'remove',
  'Update List Item': 'update',
  addListItem: 'add',
  removeListItem: 'remove',
  updateListItem: 'update',
}

export const is_list_mutation_action = (action?: { type?: string, info?: any }): action is {
  type: ListMutationActionType, info: Partial<ListItemMutation>,
} => (
  LIST_MUTATION_ACTION_TYPES.includes(action?.type as ListMutationActionType)
)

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
export const list_item_mutation_error = (action?: { type?: string, info?: any }): string => {
  if (!is_list_mutation_action(action)) return ''

  // the action is named to the person as the editor's dropdown names it, never by its raw `type`:
  // a journey step's type is the camelCase `addListItem`, which means nothing to whoever is reading
  const type = LIST_MUTATION_ACTION_DISPLAY_NAMES[action.type]
  const kind = LIST_MUTATION_ACTION_KINDS[action.type]
  const field = action.info?.field as EnduserListField
  // hasOwnProperty: a field of "constructor" or "toString" finds a function on the prototype, which a
  // truthiness check would accept as a configured list field
  const config = Object.prototype.hasOwnProperty.call(ENDUSER_LIST_FIELD_CONFIG, field)
    ? ENDUSER_LIST_FIELD_CONFIG[field]
    : undefined
  if (!config) {
    return `The "${type}" action does not support the field "${field ?? ''}"`
  }

  const match = action.info?.match
  if (!match || typeof match !== 'object' || Object.keys(match).length === 0) {
    return `The "${type}" action must match on ${config.matchKeys.join(' and ')}`
  }
  for (const key in match) {
    if (!config.matchKeys.includes(key)) {
      return `The "${type}" action cannot match "${field}" on "${key}"`
    }
    // deliberately not trimmed: a value of only spaces is a real (if unwise) one elsewhere in the
    // product, and matching is exact, so trimming here would match something other than what was saved
    if (typeof match[key] !== 'string' || match[key] === '') {
      return `Select a ${field} ${key} for the "${type}" action`
    }
  }

  // Remove List Item matches on `match` alone and removes every entry carrying it, whatever else
  // those entries hold — its type carries no `values` at all
  if (kind === 'remove') return ''

  const values = action.info?.values ?? {}
  if (typeof values !== 'object') {
    return `The "${type}" action has an invalid value to set`
  }
  for (const key in values) {
    if (!config.valueKeys.includes(key)) {
      return `The "${type}" action cannot set "${key}" on "${field}"`
    }
  }
  // an Update that sets nothing would match entries and write nothing, every time it fires
  if (kind === 'update' && Object.keys(values).length === 0) {
    return `The "${type}" action must set at least one of ${config.valueKeys.join(', ')}`
  }

  return ''
}

// a match value is required and matched exactly; a value may be '' , which CLEARS that sub-field
const listItemMutationMatchValidator = objectAnyFieldsValidator(stringValidator100)
const listItemMutationValuesValidator = objectAnyFieldsValidator(stringValidator100Optional)

export const automationActionValidator = orValidator<{ [K in AutomationActionType]: AutomationAction & { type: K } } | { [K in BrandedWebhookActions]: SendWebhookAutomationAction } >({
  developHealthMedEligibility: objectValidator<DevelopHealthMedicationEligibilityAutomationAction>({
    type: exactMatchValidator(['developHealthMedEligibility']),
    info: objectValidator<DevelopHealthMedicationEligibilityAutomationAction['info']>({ 
      drugs: developHealthDrugsValidator,
      diagnoses: developHealthDiagnosesValidator,
      mock_result: developHealthMockResultValidator,
      providerUserId: mongoIdStringRequired,
    }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  setEnduserStatus: objectValidator<SetEnduserStatusAutomationAction>({
    type: exactMatchValidator(['setEnduserStatus']),
    info: objectValidator<SetEnduserStatusInfo>({ status: stringValidator250 }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  sendEmail: objectValidator<SendEmailAutomationAction>({
    type: exactMatchValidator(['sendEmail']),
    info: objectValidator<SendEmailAutomationAction['info']>({
      senderId: mongoIdStringRequired,
      templateId: mongoIdStringRequired,
      assignment: senderAssignmentStrategyValidatorOptional,
      fromEmailOverride: emailValidatorOptional,
      sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
      ccRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
      hiddenFromTimeline: booleanValidatorOptional,
      customEmailField: stringValidatorOptional,
    }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  sendSMS: objectValidator<SendSMSAutomationAction>({
    type: exactMatchValidator(['sendSMS']),
    info: objectValidator<SendSMSAutomationAction['info']>({
      senderId: mongoIdStringRequired,
      templateId: mongoIdStringRequired,
      assignment: senderAssignmentStrategyValidatorOptional,
      phoneNumberOverride: phoneValidatorOptional,
      sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
      hiddenFromTimeline: booleanValidatorOptional,
    }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  notifyTeam: objectValidator<NotifyTeamAutomationAction>({
    type: exactMatchValidator(['notifyTeam']),
    info: objectValidator<NotifyTeamAutomationAction['info']>(
      {
        templateId: mongoIdStringRequired,
        forAssigned: booleanValidatorOptional,
        roles: listOfStringsValidatorOptionalOrEmptyOk,
        tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
        dontSendEmail: booleanValidatorOptional,
        sendSMS: booleanValidatorOptional,
        smsTemplateId: mongoIdStringOptional,
      },
      { emptyOk: false }
    ),
    ...sharedAutomationActionValidators,
  }),
  sendForm: objectValidator<SendFormAutomationAction>({
    type: exactMatchValidator(['sendForm']),
    info: objectValidator<AutomationForFormRequest>({ 
      senderId: mongoIdStringRequired, 
      formId: mongoIdStringRequired,
      channel: communicationsChannelValidatorOptional,
      assignment: senderAssignmentStrategyValidatorOptional,
    }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  shareContent: objectValidator<ShareContentAutomationAction>({
    type: exactMatchValidator(['shareContent']),
    info: objectValidator<ShareContentAutomationAction['info']>({ 
      managedContentRecordIds: listOfMongoIdStringValidator, 
    }, { emptyOk: false }),
    ...sharedAutomationActionValidators,
  }),
  createTicket: objectValidator<CreateTicketAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['createTicket']),
    info: objectValidator<CreateTicketActionInfo>({ 
      title: stringValidator1000,
      description: stringValidatorOptionalEmptyOkay,
      assignmentStrategy: orValidator<{ [K in CreateTicketAssignmentStrategyType ]: CreateTicketAssignmentStrategy }>({
        'care-team-random': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'care-team-random'>(['care-team-random']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
        'care-team-primary': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'care-team-primary'>(['care-team-primary']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
        'previous-owner': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'previous-owner'>(['previous-owner']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
        'by-tags': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'by-tags'>(['by-tags']),
          info: listOfStringsWithQualifierValidator,
        }),
        'queue': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'queue'>(['queue']),
          info: objectValidator<AssignToQueueInfo>({
            queueId: mongoIdStringRequired,
            tags: listOfStringsWithQualifierValidatorOptional,
          }),
        }),
        'Recently-Booked Appointment Host': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'Recently-Booked Appointment Host'>(['Recently-Booked Appointment Host']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
        'Form Submitter for Journey Trigger': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'Form Submitter for Journey Trigger'>(['Form Submitter for Journey Trigger']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
        'default': objectValidator<CreateTicketAssignmentStrategy>({ 
          type: exactMatchValidator<'default'>(['default']),
          info: objectValidator<object>({}, { emptyOk: true }),
        }),
      }), 
      closeReasons: listOfStringsValidatorOptionalOrEmptyOk,
      restrictByState: booleanValidatorOptional,
      restrictByCareTeam: booleanValidatorOptional,
      defaultAssignee: mongoIdStringRequired,
      forCarePlan: booleanValidatorOptional,
      hiddenFromTickets: booleanValidatorOptional,
      htmlDescription: stringValidator100000OptionalEmptyOkay, // keep consistent with validator on Tickets model
      actions: ticketActionsValidator,
      dueDateOffsetInMS: numberValidatorOptional,
      skipDaysOfWeekForDueDate: listOfNumbersValidatorUniqueOptionalOrEmptyOkay,
      closeOnFinishedActions: booleanValidatorOptional,
      requireConfirmation: booleanValidatorOptional,
      reminders: listValidatorOptionalOrEmptyOk(ticketReminderValidator),
      priority: numberValidatorOptional,
      preserveContext: booleanValidatorOptional,
      tags: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
      contextFormIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      contextEnduserFields: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
      contextContentIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      disableEditTitle: booleanValidatorOptional,
      skipCareTeamAssignment: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  sendWebhook: objectValidator<SendWebhookAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['sendWebhook']),
    info: sendWebhookInfoValidator,
  }),
  setEnduserFields: objectValidator<SetEnduserFieldsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['setEnduserFields']),
    info: objectValidator<SetEnduserFieldsAutomationAction['info']>({
      fields: listValidator(objectValidator<EnduserFieldSetter>({
        name: stringValidator,
        type: stringValidator,
        value: stringValidatorOptionalEmptyOkay,
        increment: numberValidatorOptional,
        dateDifferenceOptions: objectValidator({
          date1: stringValidator,
          date2: stringValidator,
        }, { isOptional: true }),
      }))
    }, { emptyOk: false }),
  }),
  addEnduserTags: objectValidator<AddEnduserTagsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['addEnduserTags']),
    info: objectValidator<AddEnduserTagsAutomationAction['info']>({ 
      tags: listOfStringsValidator, 
      replaceExisting: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  removeEnduserTags: objectValidator<RemoveEnduserTagsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeEnduserTags']),
    info: objectValidator<RemoveEnduserTagsAutomationAction['info']>({ 
      tags: listOfStringsValidator, 
    }, { emptyOk: false }),
  }),

  // The journey-step twins of the Add / Remove / Update List Item TRIGGER actions: same info shape,
  // same save-time check (list_item_mutation_error, applied as an automation_steps relationship
  // constraint), same Mongo work (apply_list_item_mutation). Unlike the trigger validators these
  // spread sharedAutomationActionValidators, which every journey action carries.
  addListItem: objectValidator<AddListItemAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['addListItem']),
    info: objectValidator<AddListItemAutomationAction['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
      values: listItemMutationValuesValidator,
    }, { emptyOk: false }),
  }),
  // no `values`: the action removes EVERY entry matching, whatever else those entries hold
  removeListItem: objectValidator<RemoveListItemAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeListItem']),
    info: objectValidator<RemoveListItemAutomationAction['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
    }, { emptyOk: false }),
  }),
  updateListItem: objectValidator<UpdateListItemAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['updateListItem']),
    info: objectValidator<UpdateListItemAutomationAction['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
      values: listItemMutationValuesValidator,
    }, { emptyOk: false }),
  }),
  addAccessTags: objectValidator<AddAccessTagsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['addAccessTags']),
    info: objectValidator<AddAccessTagsAutomationAction['info']>({ 
      tags: listOfStringsValidator, 
      replaceExisting: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  removeAccessTags: objectValidator<RemoveAccessTagsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeAccessTags']),
    info: objectValidator<RemoveAccessTagsAutomationAction['info']>({ 
      tags: listOfStringsValidator, 
    }, { emptyOk: false }),
  }),
  addToJourney: objectValidator<AddToJourneyAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['addToJourney']),
    info: objectValidator<AddToJourneyAutomationAction['info']>({ 
      journeyId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  removeFromJourney: objectValidator<RemoveFromJourneyAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeFromJourney']),
    info: objectValidator<RemoveFromJourneyAutomationAction['info']>({ 
      journeyId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  removeFromAllJourneys: objectValidator<RemoveFromAllJourneysAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeFromAllJourneys']),
    info: objectValidator<RemoveFromAllJourneysAutomationAction['info']>({}, { emptyOk: true, isOptional: true }),
  }),
  iterableSendEmail: objectValidator<IterableSendEmailAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['iterableSendEmail']),
    info: objectValidator<IterableSendEmailAutomationAction['info']>({ 
      campaignId: stringValidator, 
    }, { emptyOk: false }),
  }),
  iterableCustomEvent: objectValidator<IterableCustomEventAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['iterableCustomEvent']),
    info: objectValidator<IterableCustomEventAutomationAction['info']>({ 
      eventName: stringValidator, 
      description: stringValidator, 
      dataFieldsMapping: listValidatorOptionalOrEmptyOk(
        objectValidator<IterableFieldsMapping>({
          iterable: stringValidator,
          tellescope: stringValidator,
        })
      ),
      environment: stringValidatorOptional,
      customEmailField: stringValidatorOptional,
    }, { emptyOk: false }),
  }),
  zendeskCreateTicket: objectValidator<ZendeskCreateTicketAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['zendeskCreateTicket']),
    info: objectValidator<ZendeskCreateTicketAutomationAction['info']>({
      templateId: mongoIdStringRequired,
      defaultSenderId: mongoIdStringRequired,
      isInternalNote: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  createCarePlan: objectValidator<CreateCarePlanAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['createCarePlan']),
    info: objectValidator<CreateCarePlanAutomationAction['info']>({ 
      title: stringValidator1000, 
      htmlDescription: stringValidator100000EmptyOkay, 
      hideRemainingTicketsProgress: booleanValidatorOptional,
      highlightedEnduserFields: listOfStringsValidatorOptionalOrEmptyOk,
      closeAutomaticallyByTicket: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),
  completeCarePlan: objectValidator<CompleteCarePlanAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['completeCarePlan']),
    info: objectValidator<CompleteCarePlanAutomationAction['info']>({ }, { emptyOk: true }),
  }), 
  metriportSync: objectValidator<MetriportSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['metriportSync']),
    info: objectValidator<MetriportSyncAutomationAction['info']>({ 
      facilityId: stringValidator1000,
      integrationTitle: stringValidatorOptionalEmptyOkay,
    }, { emptyOk: true }),
  }),
  metriportPushFormResponse: objectValidator<MetriportPushFormResponseAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['metriportPushFormResponse']),
    info: objectValidator<MetriportPushFormResponseAutomationAction['info']>({
      formId: mongoIdStringOptional,
      integrationTitle: stringValidatorOptionalEmptyOkay,
    }, { emptyOk: true }),
  }),
  zusSync: objectValidator<ZusSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['zusSync']),
    info: objectValidator<ZusSyncAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  zusPull: objectValidator<ZusPullAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['zusPull']),
    info: objectValidator<ZusPullAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  zusSubscribe: objectValidator<ZusSubscribeAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['zusSubscribe']),
    info: objectValidator<ZusSubscribeAutomationAction['info']>({
      practitionerId: stringValidator,
      packageIds: listOfStringsValidator,
     }),
  }),
  pagerDutyCreateIncident: objectValidator<PagerDutyCreateIncidentAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['pagerDutyCreateIncident']),
    info: objectValidator<PagerDutyCreateIncidentAutomationAction['info']>({
      title: stringValidator,
      type: stringValidator,
      serviceId: stringValidator,
     }),
  }),
  smartMeterPlaceOrder: objectValidator<SmartMeterPlaceOrderAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['smartMeterPlaceOrder']),
    info: objectValidator<SmartMeterPlaceOrderAutomationAction['info']>({
      lines: smartMeterLinesValidator,
      shipping: stringValidator100,
     }),
  }),
  belugaAutoRx: objectValidator<BelugaAutoRxAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['belugaAutoRx']),
    info: objectValidator<BelugaAutoRxAutomationAction['info']>({
      formId: mongoIdStringRequired,
      patientPreference: objectValidator<BelugaAutoRxPatientPreferenceItem>({
        name: stringValidatorOptional,
        strength: stringValidatorOptional,
        refills: stringValidatorOptional,
        quantity: stringValidatorOptional,
        medId: stringValidatorOptional,
      }, { isOptional: true, emptyOk: true }),
      pharmacyId: stringValidatorOptional,
      useOrganizationMapping: booleanValidatorOptional,
      customFieldName: stringValidatorOptional,
    }),
  }),
  belugaUpdateVisit: objectValidator<BelugaUpdateVisitAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['belugaUpdateVisit']),
    info: objectValidator<BelugaUpdateVisitAutomationAction['info']>({
      formId: mongoIdStringRequired,
      patientPreferences: listValidatorOptionalOrEmptyOk(objectValidator<BelugaUpdateVisitPatientPreferenceItem>({
        name: stringValidatorOptional,
        strength: stringValidatorOptional,
        refills: stringValidatorOptional,
        quantity: stringValidatorOptional,
        daysSupply: stringValidatorOptional,
        medId: stringValidatorOptional,
      })),
      pharmacyId: stringValidatorOptional,
      useOrganizationMapping: booleanValidatorOptional,
      customFieldName: stringValidatorOptional,
    }),
  }),
  belugaTriggerRefill: objectValidator<BelugaTriggerRefillAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['belugaTriggerRefill']),
    info: objectValidator<BelugaTriggerRefillAutomationAction['info']>({
      formId: mongoIdStringRequired,
      patientPreferences: listValidatorOptionalOrEmptyOk(objectValidator<BelugaTriggerRefillPatientPreferenceItem>({
        medId: stringValidatorOptional,
      })),
      useOrganizationMapping: booleanValidatorOptional,
      customFieldName: stringValidatorOptional,
    }),
  }),
  mdiTriggerRefill: objectValidator<MdiTriggerRefillAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['mdiTriggerRefill']),
    info: objectValidator<MdiTriggerRefillAutomationAction['info']>({
      onlySubmitWhenDue: booleanValidatorOptional,
      // the list validator drops blank entries (the editor adds one per "Add"); the handler trims the rest
      offeringIds: listValidatorOptionalOrEmptyOk(stringValidator100),
    }),
  }),
  sendChat: objectValidator<SendChatAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['sendChat']),
    info: objectValidator<SendChatAutomationAction['info']>({
      templateId: mongoIdStringRequired,
      identifier: stringValidator100,
      includeCareTeam: booleanValidatorOptional,
      careTeamTags: listOfStringsWithQualifierValidatorOptional,
      userIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
    }),
  }),
  healthieSync: objectValidator<HealthieSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['healthieSync']),
    info: objectValidator<HealthieSyncAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  elationSync: objectValidator<ElationSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['elationSync']),
    info: objectValidator<ElationSyncAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  athenaSync: objectValidator<AthenaSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['athenaSync']),
    info: objectValidator<AthenaSyncAutomationAction['info']>({ departmentid: stringValidator100 }, { emptyOk: true }),
  }),
  canvasSync: objectValidator<CanvasSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['canvasSync']),
    info: objectValidator<CanvasSyncAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  canvasCreateNote: objectValidator<CanvasCreateNoteAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['canvasCreateNote']),
    info: objectValidator<CanvasCreateNoteAutomationAction['info']>({
      formIds: listOfMongoIdStringValidator,
      matchCareTeamTagsForCanvasPractitionerResolution: listOfStringsWithQualifierValidator,
      noteCoding: canvasCodingValidator,
      syncAllFormResponses: booleanValidatorOptional,
    }),
  }),
  canvasAddToGroup: objectValidator<CanvasAddToGroupAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['canvasAddToGroup']),
    info: objectValidator<CanvasAddToGroupAutomationAction['info']>({
      groupId: stringValidator100,
    }),
  }),
  healthieAddToCourse: objectValidator<HealthieAddToCourseAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['healthieAddToCourse']),
    info: objectValidator<HealthieAddToCourseAutomationAction['info']>({ courseId: stringValidator100 }),
  }),
  healthieSendChat: objectValidator<HealthieSendChatAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['healthieSendChat']),
    info: objectValidator<HealthieSendChatAutomationAction['info']>({
      templateId: mongoIdStringRequired,
      identifier: stringValidator100,
      includeCareTeam: booleanValidatorOptional,
    }),
  }),
  healthiePushForms: objectValidator<HealthiePushFormsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['healthiePushForms']),
    info: objectValidator<HealthiePushFormsAutomationAction['info']>({
      formIds: listOfMongoIdStringValidator,
    }),
  }),
  completeTickets: objectValidator<CompleteTicketsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['completeTickets']),
    info: objectValidator<CompleteTicketsAutomationAction['info']>({
      journeyIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }),
  }),
  changeContactType: objectValidator<ChangeContactTypeAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['changeContactType']),
    info: objectValidator<ChangeContactTypeAutomationAction['info']>({
      type: stringValidatorOptional, // can be empty string for default contact type or id for others
    }),
  }),
  activeCampaignSync: objectValidator<ActiveCampaignSyncAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['activeCampaignSync']),
    info: objectValidator<ActiveCampaignSyncAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  activeCampaignAddToLists: objectValidator<ActiveCampaignAddToListsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['activeCampaignAddToLists']),
    info: objectValidator<ActiveCampaignAddToListsAutomationAction['info']>({
      listIds: listOfStringsValidator,
    }),
  }),
  switchToRelatedContact: objectValidator<SwitchToRelatedContactAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['switchToRelatedContact']),
    info: objectValidator<SwitchToRelatedContactAutomationAction['info']>({ 
      type: stringValidator100,
      otherTypes: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
    }, {  }),
  }),
  pushFormsToPortal: objectValidator<PushFormsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['pushFormsToPortal']),
    info: objectValidator<PushFormsAutomationAction['info']>({
      formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      formGroupIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { emptyOk: false }),
  }),
  cancelFutureAppointments: objectValidator<CancelFutureAppointmentsAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['cancelFutureAppointments']),
    info: objectValidator<CancelFutureAppointmentsAutomationAction['info']>({ }, { emptyOk: true }),
  }),
  customerIOIdentify: objectValidator<CustomerIOIdentifyAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['customerIOIdentify']),
    info: objectValidator<CustomerIOIdentifyAction['info']>({ }, { emptyOk: true }),
  }),
  customerIOTrack: objectValidator<CustomerIOTrackAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['customerIOTrack']),
    info: objectValidator<CustomerIOTrackAction['info']>({ 
      event: stringValidator,
      trackProperties: listOfStringsValidatorOptionalOrEmptyOk,
    }, { emptyOk: false }),
  }),
  cancelCurrentEvent: objectValidator<CancelCurrentEventAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['cancelCurrentEvent']),
    info: objectValidator<CancelCurrentEventAction['info']>({}, { emptyOk: true, isOptional: true }),
  }),
  confirmCurrentEvent: objectValidator<ConfirmCurrentEventAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['confirmCurrentEvent']),
    info: objectValidator<ConfirmCurrentEventAction['info']>({}, { emptyOk: true, isOptional: true }),
  }),
  outboundCall: objectValidator<OutboundCallAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['outboundCall']),
    info: objectValidator<OutboundCallAutomationAction['info']>({ 
      treeId: mongoIdStringRequired, 
    }, { emptyOk: false }),
  }),
  assignCareTeam: objectValidator<AssignCareTeamAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['assignCareTeam']),
    info: objectValidator<AssignCareTeamAutomationAction['info']>({
      tags: listOfStringsWithQualifierValidator,
      limitToOneUser: booleanValidatorOptional,
      setAsPrimary: booleanValidatorOptional,
      restrictByState: booleanValidatorOptional,
    }, { emptyOk: false }) // at least tags is required
  }),
  removeCareTeam: objectValidator<RemoveCareTeamAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['removeCareTeam']),
    info: objectValidator<RemoveCareTeamAutomationAction['info']>({ 
      tags: listOfStringsWithQualifierValidator,
    }, { emptyOk: false }) // at least tags is required
  }),
  callUser: objectValidator<CallUserAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['callUser']),
    info: objectValidator<CallUserAutomationAction['info']>({
      message: stringValidator25000,
      routeBy: exactMatchValidator<CallUserAutomationAction['info']['routeBy']>(['Appointment Host', 'Match Users']),
      restrictToCareTeam: booleanValidatorOptional,
      tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
      limit: numberValidatorOptional,
    }, { emptyOk: false })
  }),
  stripeChargeCardOnFile: objectValidator<StripeChargeCardOnFileAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['stripeChargeCardOnFile']),
    info: objectValidator<StripeChargeCardOnFileAutomationAction['info']>({
      stripeKey: stringValidatorOptionalEmptyOkay,
      priceIds: listOfStringsValidatorEmptyOk,
      productIds: listOfStringsValidatorOptionalOrEmptyOk,
      subscriptionPriceId: stringValidatorOptionalEmptyOkay,
    }, { emptyOk: false }) // at least tags is required
  }),
  stripeCancelSubscription: objectValidator<StripeCancelSubscriptionAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['stripeCancelSubscription']),
    info: objectValidator<StripeCancelSubscriptionAutomationAction['info']>({
      stripeKey: stringValidatorOptionalEmptyOkay,
      metadataKey: stringValidator100,
      metadataValue: stringValidator100,
      cancelImmediately: booleanValidatorOptional,
    }, { emptyOk: false })
  }),
  chargebeeChargeCardOnFile: objectValidator<ChargebeeChargeCardOnFileAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['chargebeeChargeCardOnFile']),
    info: objectValidator<ChargebeeChargeCardOnFileAutomationAction['info']>({
      chargebeeEnvironment: stringValidator,
      chargebeeBusinessEntityId: stringValidator100Optional,
      chargeType: exactMatchValidator(['One-Time', 'Subscription']),
      itemPriceId: stringValidator,
      quantity: numberValidatorMin1Max100Optional,
      couponIds: listOfStringsValidatorOptionalOrEmptyOk,
    }, { emptyOk: false })
  }),
  aiDecision: objectValidator<AIDecisionAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['aiDecision']),
    info: objectValidator<AIDecisionAutomationAction['info']>({
      outcomes: listOfStringsValidator,
      prompt: stringValidator5000OptionalEmptyOkay,                        // legacy, now optional
      sources: listValidatorOptionalOrEmptyOk(AIDecisionSourceValidator),  // legacy, now optional
      aiSummaryConfiguration: aiSummaryConfigurationValidator,             // new shared config (optional)
    }, { emptyOk: false }) // at least outcomes is required
  }),
  generateEnduserSummary: objectValidator<GenerateEnduserSummaryAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['generateEnduserSummary']),
    info: objectValidator<GenerateEnduserSummaryAutomationAction['info']>({
      aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
    }, { emptyOk: true }) // config is optional; an empty info is valid
  }),
  generateSuggestedReply: objectValidator<GenerateSuggestedReplyAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['generateSuggestedReply']),
    info: objectValidator<GenerateSuggestedReplyAutomationAction['info']>({
      aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
    }, { emptyOk: true }) // config is optional; an empty info is valid
  }),
  createNote: objectValidator<CreateNoteAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['createNote']),
    info: objectValidator<CreateNoteAutomationAction['info']>({
      title: stringValidator250,
      text: stringValidator5000OptionalEmptyOkay,
      tags: listOfStringsValidatorOptionalOrEmptyOk,
      hiddenFromTimeline: booleanValidatorOptional,
      aiSummaryConfiguration: aiSummaryConfigurationValidator, // when enabled, text is AI-generated
    }, { emptyOk: false }) // title is required
  }),
  startAIConversation: objectValidator<StartAIConversationAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['startAIConversation']),
    info: objectValidator<StartAIConversationActionInfo>({
      channel: exactMatchValidator(['SMS']),
      senderId: mongoIdStringRequired,
      fromNumber: phoneValidatorOptional,
      initialMessage: SMSMessageValidator, // required, ≤1200 chars (SMS cap)
      prompt: stringValidator5000,
      outcomes: listValidator(objectValidator({
        value: stringValidator250,
        description: stringValidator1000,
      })),
      tools: listValidatorOptionalOrEmptyOk(phoneTreeAgentToolValidator),
      model: selectableAIModelValidator,
      maxTokensPerTurn: numberValidatorOptional,
      maxTurns: numberValidatorOptional,
      maxCreditsPerCall: numberValidatorOptional,
      inactivityTimeoutHours: numberValidatorOptional,
    }, { emptyOk: false }),
  }),
  assignInboxItem: objectValidator<AssignInboxItemAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['assignInboxItem']),
    info: objectValidator<AssignInboxItemAutomationAction['info']>({
      tags: listOfStringsWithQualifierValidator,
      limit: nonNegNumberValidator,
    }, { emptyOk: false }) // at least tags is required
  }),
  createScriptSureDraft: objectValidator<CreateScriptSureDraftAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['createScriptSureDraft']),
    info: objectValidator<CreateScriptSureDraftAutomationAction['info']>({
      prescriptionRouteId: mongoIdStringOptional,
      matchMedicationTitle: stringValidatorOptional,
      matchEnduserState: booleanValidatorOptional,
    }, { emptyOk: false }),
  }),

  pushVITLPatient: objectValidator<PushVITLPatientAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(['pushVITLPatient']),
    info: objectValidator<PushVITLPatientAutomationAction['info']>({ }, { emptyOk: true }),
  }),


  "Puppeteer: Start Agent": objectValidator<SendWebhookAutomationAction>({
    ...sharedAutomationActionValidators,
    type: exactMatchValidator(["Puppeteer: Start Agent"]),
    info: sendWebhookInfoValidator,
  }),
})

export const journeyContextValidator = objectValidator<JourneyContext>({
  calendarEventId: mongoIdStringOptional,
  formResponseId: mongoIdStringOptional,
  purchaseId: mongoIdStringOptional,
  templateId: mongoIdStringOptional,
  orderId: mongoIdStringOptional,
  observationId: mongoIdStringOptional,
  phoneCallId: mongoIdStringOptional,
  smsId: mongoIdStringOptional,
  chatId: mongoIdStringOptional,
  emailId: mongoIdStringOptional,
  formGroupId: mongoIdStringOptional,
  publicIdentifier: stringValidatorOptional,
  databaseRecordId: mongoIdStringOptional,
  databaseRecordCreator: mongoIdStringOptional,
  eligibilityResultId: mongoIdStringOptional,
  fileId: mongoIdStringOptional,
  chatRoomId: mongoIdStringOptional,
  twilioNumber: stringValidatorOptionalEmptyOkay,
  ticketThreadId: mongoIdStringOptional,
  ticketThreadCommentId: mongoIdStringOptional,
  medicationId: mongoIdStringOptional,
  faxLogId: mongoIdStringOptional,
  // Subscription cancellation snapshot (Stripe, or Chargebee despite the names) — a processor id, not a Mongo id, and a
  // millisecond timestamp. nonNegNumber's upper bound is year 2286, which covers any cancel date.
  stripeSubscriptionId: stringValidator100Optional,
  stripeSubscriptionCancelAt: nonNegNumberValidatorOptional,
  stripeSubscriptionCancelAtPeriodEnd: booleanValidatorOptional,
})

export const relatedRecordValidator = objectValidator<RelatedRecord>({
  type: stringValidator100,
  id: stringValidator100,
  creator: mongoIdStringOptional,
  environment: stringValidatorOptional,
})
export const listOfRelatedRecordsValidator = listValidatorEmptyOk(relatedRecordValidator)
export const relatedRecordsValidatorOptional = listValidatorOptionalOrEmptyOk(relatedRecordValidator)

// server-written by submit_form_response (readonly in the schema); see FormResponse.signatureAudits
export const formResponseSignatureAuditsValidator = listValidatorOptionalOrEmptyOk(objectValidator<FormResponseSignatureAudit>({
  fieldId: mongoIdStringRequired,
  fullName: stringValidator1000,
  ipAddress: stringValidator100,
  signedAt: dateValidator,
}))

export const minimumShouldMatchValidatorOptional: ValidatorDefinition<number> = {
  validate: (o={}) => {
    o.isNumber = true
    return build_validator(
      (value: any) => {
        const number = Number(value)
        if (!Number.isInteger(number) || number < 0 || number > 100) {
          throw new Error(o.errorMessage || `Expecting an integer from 0 to 100`)
        }
        return number
      },
      { ...optionsWithDefaults({ isOptional: true, ...o }), listOf: false },
    )
  },
  getExample: () => 1,
  getType: getTypeNumber,
}

export const searchOptionsValidator = objectValidator<SearchOptions>({
  query: stringValidator100,
  minSearchScore: nonNegNumberValidatorOptional,
  minimumShouldMatch: minimumShouldMatchValidatorOptional,
})

export const notificationPreferenceValidator = objectValidator<NotificationPreference>({
  email: booleanValidatorOptional,
  browser: booleanValidatorOptional,
})
export const notificationPreferencesValidator = objectAnyFieldsValidator(notificationPreferenceValidator)

// keys: <=250 chars; values: boolean OR string <=250 chars.
// boolean listed FIRST in orValidator so real booleans aren't coerced to strings.
// isOptional is required on the orValidator: without it, orValidator's outer
// build_validator falsy-guard (validation.ts:527) rejects a `false` value as
// "missing value" before the inner boolean branch ever runs (a `true` value is
// truthy and slips through, so the bug only manifests for `false`).
// Named userPortalSettingsValidator to avoid collision with the existing
// (organization) portalSettingsValidator below.
export const userPortalSettingsValidator = indexableValidator(
  stringValidator250,
  orValidator({ boolean: booleanValidator, string: stringValidator250 }, { isOptional: true }),
)

// User.preferences: generic bag for frontend-only per-user settings. Same shape as
// User.portalSettings, but redacted from endusers (see the users block in schema.ts).
export const userPreferencesValidator = userPortalSettingsValidator

// A list branch that rejects the WHOLE value when any element is not a string, before
// build_validator's list handling gets to hide the problem. That filter is
// `values.filter(a => !!a || (a === 0 && isNumber))`, which silently DROPS falsey elements: without
// this guard `[0]` stored `[]` and `['a', 0, 'b']` stored `['a', 'b']`.
// (An empty-string element is still dropped by the same filter — `['a', '']` stores `['a']` — which
// is what every other list validator in this file does and is harmless for a settings list.)
const strictStringListValidator = (elementValidator: ValidatorDefinition<string>): ValidatorDefinition<string[]> => ({
  validate: ((o: any={}) => { // any: EscapeBuilder is an overloaded signature, so the options union can't be forwarded
    const escape = listValidatorOptionalOrEmptyOk(elementValidator).validate(o) as EscapeFunction<string[]>

    return (value: JSONType) => {
      if (!Array.isArray(value)) throw new Error("Expecting a list of strings")
      if (value.some(v => typeof v !== 'string')) throw new Error("Expecting a list of strings")
      return escape(value)
    }
  }) as EscapeBuilder<string[]>,
  getExample: () => [elementValidator.getExample()],
  getType: () => [elementValidator.getExample()],
})

// numberValidator coerces with Number(), so as the last branch of an orValidator it claims whatever
// no earlier branch wanted and invents a value for it: `Number([1])` is 1, `Number(['x'.repeat(251)])`
// is NaN but `Number(['0'.repeat(251)])` is 0. Requiring an actual number keeps the coercion from
// rescuing a value that every other branch rejected. Numeric strings are unaffected: the string
// branch runs first and stores them as strings.
const strictNumberValidator: ValidatorDefinition<number> = {
  ...numberValidator,
  validate: ((o: any={}) => { // any: EscapeBuilder is an overloaded signature, so the options union can't be forwarded
    const escape = numberValidator.validate(o) as EscapeFunction<number>

    return (value: JSONType) => {
      if (typeof value !== 'number') throw new Error("Expecting a number")
      return escape(value)
    }
  }) as EscapeBuilder<number>,
}

// FormField.settings: open, string-keyed bag of per-field settings. Key-generic by design — no
// per-key rules — so a form frontend can add keys without a schema release. Same shape as
// userPortalSettingsValidator, widened to numbers and string lists.
//
// Two things here are load-bearing, and dropping either rejects legitimate values as 'missing value':
//   - `isOptional` on the orValidator, so the outer build_validator lets `false`, `0` and `''`
//     through to the branches instead of failing them as missing.
//   - an empty-ok list validator, so `[]` is accepted rather than "list is empty".
//
// A branch that throws falls through to the next one, so every branch has to reject what it is not
// rather than coerce it, or it claims values meant for nobody. escapeString throws on non-strings;
// the two strict* validators above are why the list and number branches now do the same.
//
// booleanValidator is the one exception, inherited from userPortalSettingsValidator: it coerces the
// STRINGS 'true' and 'false', which is why branch ORDER is load-bearing and boolean must stay ahead
// of string. Those two words are therefore the only values that do not read back as their own type.
// Harmless for every key here; worth knowing before adding a key whose string values could be
// either word.
export const formFieldSettingsValidator = indexableValidator(
  stringValidator250,
  orValidator({
    boolean: booleanValidator,
    string: stringValidator250,
    // stringValidator250 per element, deliberately, so the 250-char cap is the same whether a value
    // arrives as a string or as one element of a list. The off-the-shelf
    // listOfStringsValidatorOptionalOrEmptyOk validates elements with the plain stringValidator
    // (1000 chars), which would make the cap depend on the shape rather than the value — and this
    // document is served to every enduser through info_for_access_code.
    stringList: strictStringListValidator(stringValidator250),
    number: strictNumberValidator,
  }, { isOptional: true }),
)

export const FHIRObservationCategoryValidator = exactMatchValidator<ObservationCategory>(['vital-signs', 'laboratory'])

const _FHIR_OBSERVATION_STATUS_CODES: { [K in ObservationStatusCode]: any } = {
  "entered-in-error": '',
  amended : '',
  cancelled: '',
  corrected: '',
  final: '',
  preliminary: '',
  registered: '',
  unknown: '',
}
export const FHIR_OBSERVATION_STATUS_CODES = Object.keys(_FHIR_OBSERVATION_STATUS_CODES) as ObservationStatusCode[]
export const FHIRObservationStatusCodeValidator = exactMatchValidator<ObservationStatusCode>(FHIR_OBSERVATION_STATUS_CODES)

export const FHIRObservationValueValidator = objectValidator<ObservationValue>({
  unit: stringValidator,
  value: numberValidator,
})

export const observationComponentsValidator = listValidatorOptionalOrEmptyOk(
  objectValidator<ObservationComponent>({
    code: objectValidator<ObservationComponent['code']>({
      text: stringValidator,
      coding: listValidatorOptionalOrEmptyOk(objectValidator<ObservationComponentCoding>({
        system: stringValidator,
        code: stringValidator,
        display: stringValidatorOptional,
      })),
    }, { emptyOk: false }),
    valueQuantity: FHIRObservationValueValidator,
  })
)


export const previousFormFieldValidator = orValidator<{ [K in PreviousFormFieldType]: PreviousFormField & { type: K } } >({
  root: objectValidator<PreviousFormFieldRoot>({
    type: exactMatchValidator(['root']),
    info: objectValidator<{}>({}, { emptyOk: true }),
  }),
  "after": objectValidator<PreviousFormFieldAfter>({
    type: exactMatchValidator(['after']),
    info: objectValidator<PreviousFormFieldAfterInfo>({ fieldId: mongoIdStringRequired }, { emptyOk: false }),
  }),
  "previousEquals": objectValidator<PreviousFormFieldEquals>({
    type: exactMatchValidator(['previousEquals']),
    info: objectValidator<PreviousFormFieldEqualsInfo>({ 
      fieldId: mongoIdStringRequired,
      equals: stringValidator250,
    }, { emptyOk: false }),
  }),
  "compoundLogic": objectValidator<PreviousFormCompoundLogic>({
    type: exactMatchValidator(['compoundLogic']),
    info: objectValidator<PreviousFormCompoundLogic['info']>({ 
      fieldId: mongoIdStringRequired,
      priority: numberValidator,
      label: stringValidatorOptionalEmptyOkay,
      condition: compoundFilterValidator,
    }, { emptyOk: false }),
  }),
})
export const previousFormFieldsValidator = listValidatorEmptyOk(previousFormFieldValidator)

export const portalSettingsValidator = objectValidator<PortalSettings>({
  authentication: objectValidator<PortalSettings['authentication']>({
    landingTitle: stringValidator1000Optional,
    landingGraphic: stringValidator1000Optional,
    landingLogo: stringValidator1000Optional,
    loginDescription: stringValidator1000Optional,
    loginGraphic: stringValidator1000Optional,
    loginTitle: stringValidator1000Optional,
    loginBottomHTML: stringValidator5000OptionalEmptyOkay,
    registerDescription: stringValidator1000Optional,
    registerGraphic: stringValidator1000Optional,
    registerTitle: stringValidator1000Optional,
    hideRegister: booleanValidatorOptional,
    dontPromptSetPassword: booleanValidatorOptional,
    requireOTP: booleanValidatorOptional,
    requireOTPAfterPassword: booleanValidatorOptional,
  }, { isOptional: true, emptyOk: true, }),
  communication: objectValidator<PortalSettings['communication']>({
    allowEnduserInitiatedChat: booleanValidatorOptional,
    allowChatCareTeamSelection: booleanValidatorOptional,
    sendEmailNotificationsToEnduser: booleanValidatorOptional,
    sendSMSNotificationsToEnduser: booleanValidatorOptional,
    enduserInitiatedChatDefaultSubject: stringValidator5000OptionalEmptyOkay,
    showFloatingChatIcon: booleanValidatorOptional,
  }, { isOptional: true, emptyOk: true }),
  orders: objectValidator<PortalSettings['orders']>({
    customOrderTrackingURL: stringValidatorOptionalEmptyOkay,
  }, { isOptional: true, emptyOk: true }),
  documents: objectValidator<PortalSettings['documents']>({
    hideMissingAnswers: booleanValidatorOptional,
    availableFormsTitle: stringValidatorOptionalEmptyOkay,
    outstandingFormsTitle: stringValidatorOptionalEmptyOkay,
    hidePinnedFormStartsFromOutstandingBanner: booleanValidatorOptional,
  }, { isOptional: true, emptyOk: true }),
  hideSettingsPage: booleanValidatorOptional,
})

export const customPoliciesValidator = listValidatorOptionalOrEmptyOk(objectValidator<{ title: string, url: string }>({ 
  title: stringValidator1000,
  url: stringValidator1000,
}))

export const organizationThemeValidator = objectValidator<OrganizationTheme>({
  logoURL: stringValidatorOptional, // these don't really need to be optional
  themeColor: stringValidatorOptional, // these don't really need to be optional
  themeColorSecondary: stringValidatorOptional, // these don't really need to be optional
  name: stringValidator250,
  subdomain: stringValidator250,
  businessId: mongoIdStringRequired,
  faviconURL: stringValidator250,
  customPortalURL: stringValidator250,
  portalSettings: portalSettingsValidator,
  organizationIds: listOfStringsValidatorOptionalOrEmptyOk,
  customPrivacyPolicy: stringValidatorOptional,
  customTermsOfService: stringValidatorOptional,
  customPoliciesVersion: stringValidatorOptional,
  requireCustomTermsOnMagicLink: booleanValidatorOptional,
  customPolicies: customPoliciesValidator,
  hasConnectedVital: booleanValidatorOptional,
  brandId: mongoIdStringOptional,
  portalV2SchemaURL: stringValidatorOptional,
  disablePublicRegistration: booleanValidatorOptional,
  disablePhoneLogin: booleanValidatorOptional,
})

const _MANAGED_CONTENT_RECORD_TYPES: { [K in ManagedContentRecordType]: any } = {
  Article: '',
  PDF: '',
  Video: '',
}
export const MANAGED_CONTENT_RECORD_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_TYPES) as ManagedContentRecordType[]
export const managedContentRecordTypeValidator = exactMatchValidator<ManagedContentRecordType>(MANAGED_CONTENT_RECORD_TYPES)

const _MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES: { [K in ManagedContentRecordAssignmentType]: any } = {
  'All': '',
  'By Tags': '',
  Manual: '',
  Individual: '',
}
export const MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES) as ManagedContentRecordAssignmentType[]
export const managedContentRecordAssignmentTypeValidator = exactMatchValidator<ManagedContentRecordAssignmentType>(MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES)

export const passwordValidator: ValidatorDefinition<string> = {
  getExample: getExampleString,
  getType: getTypeString,
  validate: (
    (o) => build_validator((password) => {
      if (typeof password !== 'string') {
        throw new Error("Password must be a string")
      }
      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long")
      }

      if (
          (password.match(/[a-z]/g)?.length ?? 0) < 1 // 1 lowercase
      || (
        (password.match(/[A-Z]/g)?.length ?? 0) < 1 // 1 uppercase
        && (password.match(/[0-9]/g)?.length ?? 0) < 1 // 1 number
        && (password.match(/[^a-zA-Z0-9]/g)?.length ?? 0) < 1 // 1 special character
      )
      ) {
      console.error('bad password regex')
        throw new Error('Password must included 1 uppercase letter, 1 number, or 1 symbol') 
      }

      return password 
    }, { ...o, listOf: false, emptyStringOk: false, })
  ),
}

export const flowchartUIValidator = objectValidator<FlowchartUI>({
  x: numberValidator,
  y: numberValidator,
}, { emptyOk: true })



export const integrationAuthenticationsValidator = objectValidator<IntegrationAuthentication>({
  type: exactMatchValidator(['oauth2', 'apiKey']),
  info: objectValidator<OAuth2AuthenticationFields>({
    access_token: stringValidator250,
    refresh_token: stringValidator250,
    scope: stringValidator25000EmptyOkay,
    expiry_date: nonNegNumberValidator,
    token_type: exactMatchValidator<'Bearer'>(['Bearer']),
    external_id: stringValidatorOptional,
    state: stringValidatorOptional,
    email: emailValidatorOptional,
  }),
})

const _TABLE_INPUT_TYPES: { [K in TableInputChoiceType]: any } = {
  Date: '',
  Text: '',
  Select: '',
  Database: '',
}
export const TABLE_INPUT_TYPES = Object.keys(_TABLE_INPUT_TYPES) as TableInputChoiceType[]
export const tableInputTypesValidator = exactMatchValidator<TableInputChoiceType>(TABLE_INPUT_TYPES)

export const tableInputChoiceValidator = orValidator<{ [K in TableInputChoiceType]: TableInputChoices[K] }>({
  Text: objectValidator<TableInputChoices['Text']>({
    type: exactMatchValidator<'Text'>(['Text']),
    label: stringValidator1000,
    info: optionalEmptyObjectValidator,
  }),
  Date: objectValidator<TableInputChoices['Date']>({
    type: exactMatchValidator<'Date'>(['Date']),
    label: stringValidator1000,
    info: optionalEmptyObjectValidator,
  }),
  Select: objectValidator<TableInputChoices['Select']>({
    type: exactMatchValidator<'Select'>(['Select']),
    label: stringValidator1000,
    info: objectValidator<TableInputChoices['Select']['info']>({
      choices: listOfStringsValidator,
    }),
  }),
  Database: objectValidator<TableInputChoices['Database']>({
    type: exactMatchValidator<'Database'>(['Database']),
    label: stringValidator1000,
    info: objectValidator<TableInputChoices['Database']['info']>({
      databaseId: mongoIdStringRequired,
      databaseLabel: stringValidator1000,
    }),
  }),
})

export const formFieldFeedbackValidator = objectValidator<FormFieldFeedback>({
  ifEquals: stringValidator,
  display: stringValidator,
})
export const formFieldOptionDetailsValidator = objectValidator<FormFieldOptionDetails>({
  option: stringValidator,
  description: stringValidator5000Optional,
  showCondition: compoundFilterValidator,
})

export const formFieldOptionsValidator = objectValidator<FormFieldOptions>({
  default: stringValidatorOptional,
  bookingPageId: stringValidatorOptional,
  tableChoices: listValidatorOptionalOrEmptyOk(tableInputChoiceValidator),
  choices: listOfStringsValidatorOptionalOrEmptyOk,
  optionDetails: listValidatorOptionalOrEmptyOk(formFieldOptionDetailsValidator),
  radioChoices: listOfStringsValidatorOptionalOrEmptyOk,
  canvasCodings: listValidatorOptionalOrEmptyOk(canvasCodingValidator),
  openLoopValueType: exactMatchValidatorOptional<'integer' | 'decimal'>(['integer', 'decimal']),
  from: numberValidatorOptional,
  to: numberValidatorOptional,
  other: booleanValidatorOptional,
  radio: booleanValidatorOptional,
  pdfAttachment: stringValidator5000Optional,
  subFields: listValidatorOptionalOrEmptyOk(objectValidator<FormSubField>({ 
    id: mongoIdStringRequired,
  })),
  validFileTypes: listOfStringsValidatorOptionalOrEmptyOk,
  maxFileSize: numberValidatorOptional,
  hideFromPortal: booleanValidatorOptional,
  productIds: listOfStringsValidatorOptionalOrEmptyOk,
  chargeImmediately: booleanValidatorOptional,
  saveCardOnFile: booleanValidatorOptional,
  signatureUrl: httpsEmbedLinkValidatorOptional,
  maxLength: numberValidatorOptional,
  minLength: numberValidatorOptional,
  repeat: booleanValidatorOptional,
  databaseId: mongoIdStringOptional,
  databaseLabel: stringValidatorOptionalEmptyOkay,
  databaseLabels: listOfStringsValidatorOptionalOrEmptyOk,
  filterByEnduserState: booleanValidatorOptional,
  databaseFilter: objectValidator<FormFieldOptions['databaseFilter']>({
    databaseLabel: stringValidator1000Optional,
    fieldId: mongoIdStringOptional,
  }, { isOptional: true, emptyOk: true }),
  useDatePicker: booleanValidatorOptional,
  sharedIntakeFields: listOfStringsValidatorOptionalOrEmptyOk,
  hiddenDefaultFields: listOfStringsValidatorOptionalOrEmptyOk,
  copyResponse: booleanValidatorOptional,
  disableGoBack: booleanValidatorOptional,
  disableNext: booleanValidatorOptional,
  canvasConsentCategory: objectValidator<CanvasConsentCategory>({
    code: stringValidator,
    display: stringValidator,
    system: stringValidator,
  }, { isOptional: true, emptyOk: true }),
  canvasDocumentCoding: objectValidator<FormFieldOptions['canvasDocumentCoding']>({
    code: stringValidator,
    system: stringValidator,
  }, { isOptional: true, emptyOk: true }),
  canvasDocumentType: objectValidator<FormFieldOptions['canvasDocumentType']>({
    code: stringValidator,
    system: stringValidator,
    display: stringValidator,
  }, { isOptional: true, emptyOk: true }),
  canvasDocumentComment: stringValidatorOptional,
  canvasReviewMode: stringValidatorOptional,
  customPriceMessage: stringValidatorOptional,
  billingProvider: stringValidatorOptional,
  addressFields: listOfStringsValidatorOptionalOrEmptyOk,
  validStates: listOfStringsValidatorOptionalOrEmptyOk,
  autoAdvance: booleanValidatorOptional,
  autoSubmit: booleanValidatorOptional,
  userTags: listOfStringsValidatorOptionalOrEmptyOk,
  userFilterTags: listOfStringsValidatorOptionalOrEmptyOk,
  prefillSignature: booleanValidatorOptional,
  prefillCurrentDate: booleanValidatorOptional,
  requirePredefinedInsurer: booleanValidatorOptional,
  bridgeServiceTypeIds: listOfStringsValidatorOptionalOrEmptyOk,
  bridgeEligibilityType: exactMatchValidatorOptional(['Soft', 'Hard']),
  useBridgeEligibilityResult: booleanValidatorOptional,
  candidServiceCode: stringValidatorOptional,
  candidNPI: stringValidatorOptional,
  stediServiceCode: stringValidatorOptional,
  stediNPI: stringValidatorOptional,
  includeGroupNumber: booleanValidatorOptional,
  holdAppointmentMinutes: numberValidatorOptional,
  rangeStepSize: numberValidatorOptional,
  redirectFormId: mongoIdStringOptional,
  redirectFormGroupId: mongoIdStringOptional,
  redirectExternalUrl: stringValidatorOptional,
  customTypeId: mongoIdStringOptional,
  groupPadding: numberValidatorOptional,
  saveIntakeOnPartial: booleanValidatorOptional,
  max: numberValidatorOptional,
  min: numberValidatorOptional,
  minDateOffsetMs: numberValidatorOptional,
  maxDateOffsetMs: numberValidatorOptional,
  stripeKey: stringValidatorOptionalEmptyOkay,
  stripeProductSelectionMode: booleanValidatorOptional,
  productConditions: listValidatorOptionalOrEmptyOk(objectValidator({
    productId: mongoIdStringRequired,
    showCondition: compoundFilterValidator,
  })),
  stripeCouponCodes: listOfStringsValidatorOptionalOrEmptyOk,
  useStripeEmbeddedCheckout: booleanValidatorOptional,
  dataSource: stringValidatorOptionalEmptyOkay,
  esignatureTermsCompanyName: stringValidatorOptionalEmptyOkay,
  observationCode: stringValidatorOptionalEmptyOkay,
  observationDisplay: stringValidatorOptionalEmptyOkay,
  observationUnit: stringValidatorOptionalEmptyOkay,
  // empty must round-trip, so clearing the Vitals chart unit select persists as "off"
  vitalUnit: stringValidatorOptionalEmptyOkay,
  autoUploadFiles: booleanValidatorOptional,
  chargebeeEnvironment: stringValidatorOptional,
  chargebeeBusinessEntityId: stringValidatorOptional,
  chargebeePlanId: stringValidatorOptional,
  chargebeeItemId: stringValidatorOptional,
  chargebeeCollectPaymentMethodOnly: booleanValidatorOptional,
  chargebeeCouponIds: listOfStringsValidatorOptionalOrEmptyOk,
  relatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
  elationHistoryType: stringValidatorOptional,
  elationIsAllergy: booleanValidatorOptional,
  elationAppendToNote: booleanValidatorOptional,
  elationAppendToNotePrefix: stringValidatorOptionalEmptyOkay,
  allowAddToDatabase: booleanValidatorOptional,
  historicalDataSources: listValidatorOptionalOrEmptyOk(
    objectValidator({
      type: exactMatchValidator<string>(['Observations', 'Medications']),
      limit: numberValidatorOptional,
      filter: objectAnyFieldsAnyValuesValidator,
    })
  ),
})

export const blockStyleValidator = objectValidator({
  width: numberValidatorOptional,
  height: numberValidatorOptional,
  backgroundColor: stringValidatorOptional,
  borderColor: stringValidatorOptional,
  borderWidth: numberValidatorOptional,
  textColor: stringValidatorOptional,
}, { isOptional: true, emptyOk: true })

const blockUnionValidator = orValidator<{ [K in BlockType]: Block & { type: K } } >({
  h1: objectValidator<BlockContentH1>({
    type: exactMatchValidator(['h1']),
    info: objectValidator<BlockContentH1['info']>({
      text: stringValidator5000EmptyOkay,
    }),
    style: blockStyleValidator,
  }),
  h2: objectValidator<BlockContentH2>({
    type: exactMatchValidator(['h2']),
    info: objectValidator<BlockContentH1['info']>({
      text: stringValidator5000EmptyOkay,
    }),
    style: blockStyleValidator,
  }),
  html: objectValidator<BlockContentHTML>({
    type: exactMatchValidator(['html']),
    info: objectValidator<BlockContentHTML['info']>({
      html: stringValidator25000EmptyOkay,
    }),
    style: blockStyleValidator,
  }),
  'raw-html': objectValidator<BlockContentRawHTML>({
    type: exactMatchValidator(['raw-html']),
    info: objectValidator<BlockContentRawHTML['info']>({
      html: stringValidator25000EmptyOkay,
    }),
    style: blockStyleValidator,
  }),
  image: objectValidator<BlockContentImage>({
    type: exactMatchValidator(['image']),
    info: objectValidator<BlockContentImage['info']>({
      link: httpsEmbedLinkValidatorEmptyOkay,
      name: stringValidatorOptional,
      alt: stringValidatorOptional,
      height: numberValidatorOptional,
      maxHeight: numberValidatorOptional,
      width: numberValidatorOptional,
      maxWidth: numberValidatorOptional,
    }),
    style: blockStyleValidator,
  }),
  pdf: objectValidator<BlockContentPDF>({
    type: exactMatchValidator(['pdf']),
    info: objectValidator<BlockContentPDF['info']>({
      link: httpsEmbedLinkValidatorEmptyOkay,
      name: stringValidatorOptional,
      alt: stringValidatorOptional,
      height: numberValidatorOptional,
      maxHeight: numberValidatorOptional,
      width: numberValidatorOptional,
      maxWidth: numberValidatorOptional,
    }),
    style: blockStyleValidator,
  }),
  youtube: objectValidator<BlockContentYoutube>({
    type: exactMatchValidator(['youtube']),
    info: objectValidator<BlockContentYoutube['info']>({
      link: httpsEmbedLinkValidatorEmptyOkay,
      name: stringValidatorOptional,
      alt: stringValidatorOptional,
      height: numberValidatorOptional,
      maxHeight: numberValidatorOptional,
      width: numberValidatorOptional,
      maxWidth: numberValidatorOptional,
    }),
    style: blockStyleValidator,
  }),
  iframe: objectValidator<BlockContentIFrame>({
    type: exactMatchValidator(['iframe']),
    info: objectValidator<BlockContentIFrame['info']>({
      link: httpsEmbedLinkValidatorEmptyOkay,
      name: stringValidatorOptional,
      alt: stringValidatorOptional,
      height: numberValidatorOptional,
      maxHeight: numberValidatorOptional,
      width: numberValidatorOptional,
      maxWidth: numberValidatorOptional,
    }),
    style: blockStyleValidator,
  }),
  "content-link": objectValidator<BlockContentLink>({
    type: exactMatchValidator(["content-link"]),
    info: objectValidator<BlockContentLink['info']>({
      recordId: mongoIdStringRequired,
    }),
    style: blockStyleValidator,
  }),
})

// Block types whose `info.link` is the address of an embedded frame or document
const HTTPS_LINK_BLOCK_TYPES: BlockType[] = ['image', 'pdf', 'youtube', 'iframe']

// blockUnionValidator tries each block shape and reports only a generic mismatch, so the link rule is
// checked first here, where its own message can reach the caller.
export const blockValidator: ValidatorDefinition<Block> = {
  ...blockUnionValidator,
  validate: ((o?: any) => {
    const validate_block = blockUnionValidator.validate(o) as EscapeFunction<Block>
    return (value: JSONType) => {
      const block = value as any
      if (
        is_object(block) && HTTPS_LINK_BLOCK_TYPES.includes(block.type)
        && is_object(block.info) && typeof block.info.link === 'string'
      ) {
        httpsEmbedLinkValidatorEmptyOkay.validate()(block.info.link)
      }
      return validate_block(value)
    }
  }) as EscapeBuilder<Block>,
}

const _BLOCK_TYPES: { [K in BlockType]: any } = {
  h1: '',
  h2: '',
  html: '',
  'raw-html': '',
  image: '',
  pdf: '',
  youtube: '',
  iframe: '',
  "content-link": '',
}
export const BLOCK_TYPES = Object.keys(_BLOCK_TYPES) as BlockType[]
export const blockTypeValidator = exactMatchValidator<BlockType>(BLOCK_TYPES)
export const is_block_type = (type: any): type is BlockType => BLOCK_TYPES.includes(type)

export const blocksValidator = listValidatorEmptyOk(blockValidator)

const _DATABASE_RECORD_FIELD_TYPES: { [K in DatabaseRecordFieldType]: any } = {
  Text: '',
  "Text Long": '',
  "Text List": '',
  Number: '',
  Address: '',
  'Multiple Select': '',
  Email: '',
  Phone: '',
  Date: '',
  Dropdown: '',
  Timestamp: '',
}
export const DATABASE_RECORD_FIELD_TYPES = Object.keys(_DATABASE_RECORD_FIELD_TYPES) as DatabaseRecordFieldType[]
export const databaseRecordFieldTypeValidator = exactMatchValidator<DatabaseRecordFieldType>(DATABASE_RECORD_FIELD_TYPES)
export const is_database_record_field_type = (type: any): type is DatabaseRecordFieldType => DATABASE_RECORD_FIELD_TYPES.includes(type)

export const databaseFieldValidator = orValidator<{ [K in DatabaseRecordFieldType]: DatabaseRecordFields[K] }>({
  Text: objectValidator<DatabaseRecordFields['Text']>({
    type: exactMatchValidator(['Text']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Text']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  Email: objectValidator<DatabaseRecordFields['Email']>({
    type: exactMatchValidator(['Email']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Email']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  Phone: objectValidator<DatabaseRecordFields['Phone']>({
    type: exactMatchValidator(['Phone']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Phone']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Text Long': objectValidator<DatabaseRecordFields['Text Long']>({
    type: exactMatchValidator(['Text Long']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Text Long']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Text List': objectValidator<DatabaseRecordFields['Text List']>({
    type: exactMatchValidator(['Text List']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Text List']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Number': objectValidator<DatabaseRecordFields['Number']>({
    type: exactMatchValidator(['Number']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Number']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Address': objectValidator<DatabaseRecordFields['Address']>({
    type: exactMatchValidator(['Address']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Address']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Multiple Select': objectValidator<DatabaseRecordFields['Multiple Select']>({
    type: exactMatchValidator(['Multiple Select']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Multiple Select']['options']>({
      width: stringValidatorOptionalEmptyOkay,
      options: listOfStringsValidatorEmptyOk,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Dropdown': objectValidator<DatabaseRecordFields['Dropdown']>({
    type: exactMatchValidator(['Dropdown']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Dropdown']['options']>({
      width: stringValidatorOptionalEmptyOkay,
      options: listOfStringsValidatorEmptyOk,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Timestamp': objectValidator<DatabaseRecordFields['Timestamp']>({
    type: exactMatchValidator(['Timestamp']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Timestamp']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
  'Date': objectValidator<DatabaseRecordFields['Date']>({
    type: exactMatchValidator(['Date']),
    label: stringValidator250,
    showConditions: optionalAnyObjectValidator,
    hideFromTable: booleanValidatorOptional,
    wrap: stringValidatorOptional,
    required: booleanValidatorOptional,
    trimStrings: booleanValidatorOptional,
    options: objectValidator<DatabaseRecordFields['Date']['options']>({
      width: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
  }),
})
export const databaseFieldsValidator = listValidator(databaseFieldValidator)


export const databaseRecordValueValidator = orValidator<{ [K in DatabaseRecordFieldType]: DatabaseRecordValues[K] } >({
  Text: objectValidator<DatabaseRecordValues['Text']>({
    type: exactMatchValidator(['Text']),
    value: stringValidator5000OptionalEmptyOkay,
    label: stringValidator250,
  }), 
  Phone: objectValidator<DatabaseRecordValues['Phone']>({
    type: exactMatchValidator(['Phone']),
    value: phoneValidatorOptional,
    label: stringValidator250,
  }), 
  Email: objectValidator<DatabaseRecordValues['Email']>({
    type: exactMatchValidator(['Email']),
    value: emailValidatorOptional,
    label: stringValidator250,
  }), 
  'Text Long': objectValidator<DatabaseRecordValues['Text Long']>({
    type: exactMatchValidator(['Text Long']),
    value: stringValidator5000OptionalEmptyOkay,
    label: stringValidator250,
  }), 
  'Text List': objectValidator<DatabaseRecordValues['Text List']>({
    type: exactMatchValidator(['Text List']),
    value: listOfStringsValidatorOptionalOrEmptyOk,
    label: stringValidator250,
  }), 
  'Number': objectValidator<DatabaseRecordValues['Number']>({
    type: exactMatchValidator(['Number']),
    value: numberValidatorOptional,
    label: stringValidator250,
  }), 
  'Address': objectValidator<DatabaseRecordValues['Address']>({
    type: exactMatchValidator(['Address']),
    value: addressOptionalValidator,
    label: stringValidator250,
  }), 
  'Multiple Select': objectValidator<DatabaseRecordValues['Multiple Select']>({
    type: exactMatchValidator(['Multiple Select']),
    value: listOfStringsValidatorOptionalOrEmptyOk,
    label: stringValidator250,
  }), 
  'Dropdown': objectValidator<DatabaseRecordValues['Dropdown']>({
    type: exactMatchValidator(['Dropdown']),
    value: stringValidatorOptional,
    label: stringValidator250,
  }), 
  'Date': objectValidator<DatabaseRecordValues['Date']>({
    type: exactMatchValidator(['Date']),
    value: stringValidatorOptional,
    label: stringValidator250,
  }), 
  'Timestamp': objectValidator<DatabaseRecordValues['Timestamp']>({
    type: exactMatchValidator(['Timestamp']),
    value: stringValidatorOptional,
    label: stringValidator250,
  }), 
})
export const databaseRecordValuesValidator = listValidator(databaseRecordValueValidator)

export const organizationAccessValidator = objectValidator<OrganizationAccess>({
  create: booleanValidatorOptional,
  update: booleanValidatorOptional,
  read: booleanValidatorOptional,
  delete: booleanValidatorOptional,
})

const _PORTAL_PAGES: { [K in PortalPage]: any } = {
  "Care Plan": true,
  "Appointment Booking": true,
  Documents: true,
  Education: true,
  Home: true,
  Community: true,
  Communications: true,
  "My Events": true,
  Orders: true,
  Vitals: true,
}
export const PORTAL_PAGES = Object.keys(_PORTAL_PAGES) as PortalPage[]
export const portalPageValidator = exactMatchValidator<PortalPage>(PORTAL_PAGES)

const _FORM_TYPES: { [K in FormType]: any } = {
  note: true,
  enduserFacing: true,
}
export const FORM_TYPES = Object.keys(_FORM_TYPES) as FormType[]
export const formTypeValidator = exactMatchValidator<FormType>(FORM_TYPES)


export const portalBlockValidator = orValidator<{ [K in PortalBlockType]: PortalBlockForType[K] } >({
  carePlan: objectValidator<PortalBlockForType['carePlan']>({
    type: exactMatchValidator(['carePlan']),
    info: objectValidator<PortalBlockForType['carePlan']['info']>({}, { emptyOk: true })
  }), 
  education: objectValidator<PortalBlockForType['education']>({
    type: exactMatchValidator(['education']),
    info: objectValidator<PortalBlockForType['education']['info']>({}, { emptyOk: true })
  }), 
  Events: objectValidator<PortalBlockForType['Events']>({
    type: exactMatchValidator(['Events']),
    info: objectValidator<PortalBlockForType['Events']['info']>({}, { emptyOk: true })
  }), 
  careTeam: objectValidator<PortalBlockForType['careTeam']>({
    type: exactMatchValidator(['careTeam']),
    info: objectValidator<PortalBlockForType['careTeam']['info']>({
      title: stringValidator,
      roles: listOfStringsValidatorOptionalOrEmptyOk,
      showAll: booleanValidatorOptional,
      hideContactButton: booleanValidatorOptional,
      // members: listValidatorEmptyOk(
      //   objectValidator<CareTeamMemberPortalCustomizationInfo>({
      //     title: stringValidator(),
      //     role: stringValidator({ isOptional: true }),
      //   })()
      // )()
    })
  }), 
  text: objectValidator<PortalBlockForType['text']>({
    type: exactMatchValidator(['text']),
    info: objectValidator<PortalBlockForType['text']['info']>({
      text: stringValidator5000,
    })
  }), 
  chat: objectValidator<PortalBlockForType['chat']>({
    type: exactMatchValidator(['chat']),
    info: objectValidator<PortalBlockForType['chat']['info']>({}, { emptyOk: true })
  }), 
  "Manage Subscription Button": objectValidator<PortalBlockForType['Manage Subscription Button']>({
    type: exactMatchValidator(['Manage Subscription Button']),
    info: objectValidator<PortalBlockForType['Manage Subscription Button']['info']>({}, { emptyOk: true })
  }), 
  "Orders": objectValidator<PortalBlockForType['Orders']>({
    type: exactMatchValidator(['Orders']),
    info: objectValidator<PortalBlockForType['Orders']['info']>({}, { emptyOk: true })
  }), 
  HTML: objectValidator<PortalBlockForType['HTML']>({
    type: exactMatchValidator(['HTML']),
    info: objectValidator<PortalBlockForType['HTML']['info']>({
      html: stringValidator25000,
    })
  }),
  pinnedForms: objectValidator<PortalBlockForType['pinnedForms']>({
    type: exactMatchValidator(['pinnedForms']),
    info: objectValidator<PortalBlockForType['pinnedForms']['info']>({
      title: stringValidatorOptional,
      formIds: listOfMongoIdStringValidatorEmptyOk,
    })
  }),
  "Appointment Booking Pages": objectValidator<PortalBlockForType['Appointment Booking Pages']>({
    type: exactMatchValidator(['Appointment Booking Pages']),
    info: objectValidator<PortalBlockForType['Appointment Booking Pages']['info']>({}, { emptyOk: true })
  }),
})
export const portalBlocksValidator = listValidatorEmptyOk(portalBlockValidator)

const _PORTAL_BLOCK_TYPES: { [K in PortalBlockType]: any } = {
  carePlan: '',
  careTeam: '',
  education: '',
  text: '',
  Events: '',
  chat: '',
  "Manage Subscription Button": '',
  Orders: '',
  HTML: '',
  pinnedForms: '',
  "Appointment Booking Pages": '',
}
export const PORTAL_BLOCK_TYPES = Object.keys(_PORTAL_BLOCK_TYPES) as PortalBlockType[]
export const portalTypeValidator = exactMatchValidator<PortalBlockType>(PORTAL_BLOCK_TYPES)


export const enduserFormResponseForEventValidator = objectValidator<EnduserFormResponseForEvent>({
  enduserId: mongoIdStringRequired,
  formId: mongoIdStringRequired,
  accessCode: stringValidator1000,
})
export const enduserFormResponsesForEventValidator = listValidatorEmptyOk(enduserFormResponseForEventValidator)

export const genericUnitWithQuantityValidator = objectValidator<GenericQuantityWithUnit>({
  value: numberOrStringValidatorEmptyOkay,
  unit: stringValidator1000,
})

export const stateCredentialValidator = objectValidator<StateCredentialInfo>({
  expiresAt: dateValidatorOptional,
  licenseId: stringValidatorOptionalEmptyOkay,
  state: stateValidator,
})
export const stateCredentialsValidator = listValidatorEmptyOk(stateCredentialValidator)

export const baseAvailabilityBlockValidator = objectValidator<BaseAvailabilityBlock>({
  durationInMinutes: nonNegNumberValidator,
  startTimeInMS: nonNegNumberValidator,
  userId: mongoIdStringRequired,
  externalId: stringValidatorOptionalEmptyOkay,
  priority: numberValidatorOptional,
})
export const baseAvailabilityBlocksValidator = listValidatorEmptyOk(baseAvailabilityBlockValidator)

const monthlyOccurrenceValidator: ValidatorDefinition<1 | 2 | 3 | 4 | 5> = {
  validate: (o={}) => build_validator(
    (value: JSONType) => {
      if (![1, 2, 3, 4, 5].includes(value as number)) {
        throw new Error(`Value must be one of 1, 2, 3, 4, 5`)
      }
      return value as 1 | 2 | 3 | 4 | 5
    },
    { ...o, listOf: false }
  ),
  getExample: () => 1,
  getType: getTypeString,
}

export const monthlyRestrictionValidator = objectValidator<MonthlyRestriction>({
  occurrences: listValidator(monthlyOccurrenceValidator),
})
export const monthlyRestrictionOptionalValidator = objectValidator<MonthlyRestriction>({
  occurrences: listValidator(monthlyOccurrenceValidator),
}, { isOptional: true, emptyOk: true })

export const weeklyAvailabilityValidator = objectValidator<WeeklyAvailability>({
  dayOfWeekStartingSundayIndexedByZero: nonNegNumberValidator,
  endTimeInMinutes: nonNegNumberValidator,
  startTimeInMinutes: nonNegNumberValidator,
  locationId: mongoIdStringOptional,
  locationIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
  active: dateRangeOptionalValidator,
  validTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
  intervalInMinutes: numberValidatorOptional,
  priority: numberValidatorOptional,
  bufferStartMinutes: numberValidatorOptional,
  monthlyRestriction: monthlyRestrictionOptionalValidator,
})
export const weeklyAvailabilitiesValidator = listValidatorEmptyOk(weeklyAvailabilityValidator)

export const calendarEventLimitValidator = objectValidator<CalendarEventLimit>({
  templateId: mongoIdStringRequired,
  otherTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
  period: nonNegNumberValidator,
  limit: nonNegNumberValidator,
})
export const calendarEventLimitsValidator = listValidatorEmptyOk(calendarEventLimitValidator)

export const timezoneValidator = exactMatchValidator<Timezone>(Object.keys(TIMEZONE_MAP) as Timezone[])
export const timezoneValidatorOptional = exactMatchValidator<Timezone>(Object.keys(TIMEZONE_MAP) as Timezone[], { isOptional: true })

export const accessValidator = exactMatchValidator<AccessType>([
  ALL_ACCESS, DEFAULT_ACCESS, ASSIGNED_ACCESS, NO_ACCESS,
])

const _CUSTOM_ENDUSER_FIELD_TYPES: { [K in CustomEnduserFieldType]: any } = {
  "Select": true,
  "Multiple Select": true,
  "Text": true,
  "Multiple Text": true,
  "Date": true,
  "Auto Detect": true,
  Table: true,
  File: true,
  Number: true,
  Checkbox: true,
  "Database Select": true,
}
export const CUSTOM_ENDUSER_FIELD_TYPES = Object.keys(_CUSTOM_ENDUSER_FIELD_TYPES) as CustomEnduserFieldType[]
export const customEnduserFieldTypeValidator = exactMatchValidator<CustomEnduserFieldType>(CUSTOM_ENDUSER_FIELD_TYPES)

const _AVAILABILITY_BLOCK_ENTITIES: { [K in AvailabilityBlock['entity']]: any } = {
  organization: true,
  user: true,
}
export const AVAILABILITY_BLOCK_ENTITIES = Object.keys(_AVAILABILITY_BLOCK_ENTITIES) as AvailabilityBlock['entity'][]
export const availabilityEntitiesValidator = exactMatchValidator<AvailabilityBlock['entity']>(AVAILABILITY_BLOCK_ENTITIES)

export const indexUpdateValidator = objectValidator<IndexUpdate>({
  id: mongoIdStringRequired,
  index: nonNegNumberValidator,
})
export const indexUpdatesValidator = listValidator(indexUpdateValidator)

export const customEnduserFieldValidator = orValidator<{ [K in CustomEnduserFieldType]: CustomEnduserFields[K] } >({
  Select: objectValidator<CustomEnduserFields['Select']>({
    type: exactMatchValidator(['Select']),
    info: objectValidator<CustomEnduserFields['Select']['info']>({
      options: listOfStringsValidator,
      other: booleanValidatorOptional,
    }),
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Multiple Select": objectValidator<CustomEnduserFields['Multiple Select']>({
    type: exactMatchValidator(['Multiple Select']),
    info: objectValidator<CustomEnduserFields['Multiple Select']['info']>({
      options: listOfStringsValidator,
    }),
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  Text: objectValidator<CustomEnduserFields['Text']>({
    type: exactMatchValidator(['Text']),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  Number: objectValidator<CustomEnduserFields['Number']>({
    type: exactMatchValidator(['Number']),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  File: objectValidator<CustomEnduserFields['File']>({
    type: exactMatchValidator(['File']),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Multiple Text": objectValidator<CustomEnduserFields["Multiple Text"]>({
    type: exactMatchValidator(["Multiple Text"]),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  Date: objectValidator<CustomEnduserFields['Date']>({
    type: exactMatchValidator(['Date']),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Auto Detect": objectValidator<CustomEnduserFields["Auto Detect"]>({
    type: exactMatchValidator(["Auto Detect"]),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Table": objectValidator<CustomEnduserFields["Table"]>({
    type: exactMatchValidator(["Table"]),
    info: objectValidator<CustomEnduserFields['Table']['info']>({
      columns: listValidator(tableInputChoiceValidator),
    }),
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Checkbox": objectValidator<CustomEnduserFields["Checkbox"]>({
    type: exactMatchValidator(["Checkbox"]),
    info: optionalEmptyObjectValidator,
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
  "Database Select": objectValidator<CustomEnduserFields["Database Select"]>({
    type: exactMatchValidator(["Database Select"]),
    info: objectValidator<CustomEnduserFields['Database Select']['info']>({
      databaseId: mongoIdStringRequired,
      columns: listOfStringsValidator,
    }),
    field: stringValidator,
    required: booleanValidatorOptional,
    hiddenFromProfile: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
  }), 
})
export const customEnduserFieldsValidatorOptionalOrEmpty = listValidatorOptionalOrEmptyOk(customEnduserFieldValidator)

export const buildInFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator<EnduserBuiltInField>({
  field: stringValidator100,
  label: stringValidator100,
  hidden: booleanValidatorOptional,
  required: booleanValidatorOptional,
  requireConfirmation: booleanValidatorOptional,
}))

export const customDashboardViewValidator = (
  objectValidator<Required<OrganizationSettings>['dashboard']['view']>({
    blocks: listValidatorOptionalOrEmptyOk(objectValidator<CustomDashboardViewBlock>({
      // any bounded string, so new block types don't require backend changes
      // (unrecognized types render as empty blocks client-side, same posture as customDashboardBlockValidator)
      type: stringValidator100,
      info: objectAnyFieldsAnyValuesValidator,
    }))
  }, { isOptional: true, emptyOk: true })
)

export const organizationSettingsValidator = objectValidator<OrganizationSettings>({
  endusers: objectValidator<OrganizationSettings['endusers']>({
    disableMultipleChatRooms: booleanValidatorOptional,
    disableCalendarEventAutoAssignment: booleanValidatorOptional,
    disableAdhocFields: booleanValidatorOptional,
    disableAdhocTags: booleanValidatorOptional,
    autoReplyEnabled: booleanValidatorOptional,
    recordCalls: booleanValidatorOptional,
    transcribeCalls: booleanValidatorOptional,
    transcribeVoicemails: booleanValidatorOptional,
    copyCallRecordingsToFiles: booleanValidatorOptional,
    deleteTwilioRecordingsAfterCopy: booleanValidatorOptional,
    summarizeCallRecordings: booleanValidatorOptional,
    summarizeCallRecordingsPrompt: stringValidatorOptionalEmptyOkay,
    summarizeCallRecordingsMaxTokens: numberValidatorOptional,
    showFreeNote: booleanValidatorOptional,
    autoSaveFreeNote: booleanValidatorOptional,
    canDeleteFreeNote: booleanValidatorOptional,
    customFields: customEnduserFieldsValidatorOptionalOrEmpty,
    builtinFields: buildInFieldsValidator,
    tags: listOfStringsValidatorOptionalOrEmptyOk,
    transcribeCallInboundPlayback: stringValidatorOptionalEmptyOkay,
    sendSMSOnZoomStart: booleanValidatorOptional,
    enableGroupMMS: booleanValidatorOptional,
    enableAccessTags: booleanValidatorOptional,
    flaggedFileText: stringValidatorOptional,
    defaultPhoneNumber: stringValidatorOptional,
    showBulkFormInput: booleanValidatorOptional,
    autofillSignature: booleanValidatorOptional,
    showFullVitalsTab: booleanValidatorOptional,
    canMoveCalls: booleanValidatorOptional,
    canMoveSMS: booleanValidatorOptional,
    showDeleteCallRecordingOnTimeline: booleanValidatorOptional,
    inboxRepliesMarkRead: booleanValidatorOptional,
    recordCallAudioPlayback: stringValidatorOptional,
    dontRecordCallsToPhone: listOfStringsValidatorOptionalOrEmptyOk,
    disableAutoreplyForCustomEntities: booleanValidatorOptional,
    alwaysShowInsurance: booleanValidatorOptional,
    defaultToOutboundConferenceCall: booleanValidatorOptional,
    sharedInboxReadStatus: booleanValidatorOptional,
    dontMarkReadForAssigned: booleanValidatorOptional,
    matchEmailAndNames: booleanValidatorOptional,
    caseInsensitiveMatching: booleanValidatorOptional,
    disablePublicRegistration: booleanValidatorOptional,
    disablePublicFormStarts: booleanValidatorOptional,
    disablePublicBookingStarts: booleanValidatorOptional,
    disablePhoneLogin: booleanValidatorOptional,
    disablePortalLogin: booleanValidatorOptional,
    hideNotesFromComposeForm: booleanValidatorOptional,
    showSalesforceId: booleanValidatorOptional,
    loopQueueCallSound: booleanValidatorOptional,
    showOrdersInSidebar: booleanValidatorOptional,
    showDiagnoses: booleanValidatorOptional,
    requireObservationInvalidationReason: booleanValidatorOptional,
    showDeviceOrders: booleanValidatorOptional,
    showPrograms: booleanValidatorOptional,
    defaultHideFilesFromPortal: booleanValidatorOptional,
    hideUnorderedFullscriptMeds: booleanValidatorOptional,
    detailField: stringValidatorOptional,
    showDownloadCallRecordings: booleanValidatorOptional,
    launchDosespotWebhookURL: stringValidatorOptionalEmptyOkay,
    reverseTimeline: booleanValidatorOptional,
    delayedReadingIntervalInMS: numberValidatorOptional,
    createChatRoomWithBlankUserIds: booleanValidatorOptional,
    showAlternateEmailsEditor: booleanValidatorOptional,
    excludeCareTeamFromSearch: booleanValidatorOptional,
    showVideoCallsOnTimeline: booleanValidatorOptional,
    allowOverrideEmailUniqueness: booleanValidatorOptional,
    endPhoneCallWhenVideoJoined: booleanValidatorOptional,
  }, { isOptional: true }),
  tickets: objectValidator<OrganizationSettings['tickets']>({
    defaultJourneyDueDateOffsetInMS: numberValidatorOptional,
    disableSnooze: booleanValidatorOptional,
    showCommunications: booleanValidatorOptional,
    showJourneys: booleanValidatorOptional,
    showMedications: booleanValidatorOptional,
    showObservations: booleanValidatorOptional,
    requireDueDate: booleanValidatorOptional,
    allowArchival: booleanValidatorOptional,
    returnToTicketsList: booleanValidatorOptional,
    dontAddToCareTeamOnTicketAssignment: booleanValidatorOptional,
  }, { isOptional: true }),
  calendar: objectValidator<OrganizationSettings['calendar']>({
    dayStart: objectValidator<Required<OrganizationSettings>['calendar']['dayStart']>({
      hour: numberValidator, 
      minute: numberValidatorOptional, 
      // timezone: timezoneValidator, // weird stuff happens at the boundaries with timezones, leave out for now
    }, { isOptional: true }),
    dayEnd: objectValidator<Required<OrganizationSettings>['calendar']['dayEnd']>({
      hour: numberValidator, 
      minute: numberValidatorOptional, 
      // timezone: timezoneValidator, // weird stuff happens at the boundaries with timezones, leave out for now
    }, { isOptional: true }),
    bookingStartOffset: objectValidator<Required<OrganizationSettings>['calendar']['bookingStartOffset']>({
      month: numberValidatorOptional, 
      day: numberValidatorOptional, 
      hour: numberValidatorOptional, 
    }, { isOptional: true }),
    bookingEndOffset: objectValidator<Required<OrganizationSettings>['calendar']['bookingEndOffset']>({
      month: numberValidatorOptional, 
      day: numberValidatorOptional, 
      hour: numberValidatorOptional, 
    }, { isOptional: true }),
    templateRequired: booleanValidatorOptional,
    locationRequired: booleanValidatorOptional,
    cancelReasons: listOfStringsValidatorOptionalOrEmptyOk,
    copyRemindersByDefault: booleanValidatorOptional,
    showMakeRecurringOnProfile: booleanValidatorOptional,
    hideProviderTab: booleanValidatorOptional,
  }, { isOptional: true }),
  dashboard: objectValidator<OrganizationSettings['dashboard']>({
    view: customDashboardViewValidator,
  }, { isOptional: true, emptyOk: true, }),
  users: objectValidator<OrganizationSettings['users']>({
    sessionDurationInHours: numberValidatorOptional,
    enableResourceAccessTags: booleanValidatorOptional,
  }, { isOptional: true, emptyOk: true, }),
  integrations: objectValidator<OrganizationSettings['integrations']>({
    vitalLabOrderPhysicianOptional: booleanValidatorOptional,
    syncLabResultObservations: booleanValidatorOptional,
    athenaAppointmentSyncJITSeconds: numberValidatorOptional,
  }, { isOptional: true, emptyOk: true, }),
  interface: objectValidator<OrganizationSettings['interface']>({
    dontPersistSearches: booleanValidatorOptional,
    showEndusersV2: booleanValidatorOptional,
    showInboxV2: booleanValidatorOptional,
    showDialerInTopbar: booleanValidatorOptional,
  }, { isOptional: true, emptyOk: true, }),
  timeTracking: objectValidator<OrganizationSettings['timeTracking']>({
    enabled: booleanValidatorOptional,
    setAppointmentDurationOnTimeTrackClose: booleanValidatorOptional,
    inactivityThresholdInSeconds: numberValidatorOptional,
  }, { isOptional: true, emptyOk: true, }),
})

export const calendarEventPortalSettingsValidator = objectValidator<CalendarEventPortalSettings>({
  hideUsers: booleanValidatorOptional,
})

export const vitalComparisonValidator = orValidator({
  "Less Than": objectValidator<VitalComparisons['Less Than']>({
    type: exactMatchValidator(['Less Than']),      
    value: numberValidator,
  }),
  "Greater Than": objectValidator<VitalComparisons['Greater Than']>({
    type: exactMatchValidator(['Greater Than']),      
    value: numberValidator,
  }),
  "Between": objectValidator<VitalComparisons['Between']>({
    type: exactMatchValidator(['Between']),      
    value: objectValidator<VitalComparisons['Between']['value']>({
      lower: numberValidator,
      upper: numberValidator,
    }),
  }),
})

export const vitalConfigurationRangeValidator = objectValidator<VitalConfigurationRange>({
  classification: stringValidator100,
  trendIntervalInMS: numberValidatorOptional,
  comparison: vitalComparisonValidator,
  deviationFromProfileWeight: booleanValidatorOptional,
  autoReview: booleanValidatorOptional,
  autoReviewConditions: optionalAnyObjectValidator,
})
export const vitalConfigurationRangesValidator = listValidator(vitalConfigurationRangeValidator)

const _AUTOMATION_TRIGGER_EVENT_TYPES: { [K in AutomationTriggerEventType]: any } = {
  "Form Submitted": true,
  "Form Unsubmitted": true,
  "Form Started": true,
  "Purchase Made": true,
  "Refund Issued": true,
  "Subscription Ended": true,
  "Subscription Payment Failed": true,
  "Subscription Paused": true,
  "Subscription Resumed": true,
  "Subscription Cancellation Scheduled": true,
  "Stripe: Payment Intent Failed": true,
  "Appointment No-Showed": true,
  "Appointment Created": true,
  "Appointment Cancelled": true,
  "Appointment Completed": true,
  "Appointment Rescheduled": true,
  "Field Equals": true,
  "Fields Changed": true,
  "Tag Added": true,
  "Contact Created": true,
  "No Recent Appointment": true,
  "Medication Added": true,
  "On Birthday": true,
  "Has Not Engaged": true,
  "Vital Count": true,
  'Vital Update': true,
  "SMS Reply": true,
  "Order Status Equals": true,
  "Missed Call": true,
  "Order Created": true,
  "Problem Created": true,
  "Message Delivery Failure": true,
  "Incoming Message": true,
  "Outbound Chat Sent": true,
  "Pregnancy Ended": true,
  "Form Group Completed": true,
  "Form Group Incomplete": true,
  "Left Voicemail": true,
  "Message Opened": true,
  "Message Link Clicked": true,
  "Healthie Note Locked": true,
  "Healthie Form Answer Group Created": true,
  "Database Entry Added": true,
  "Eligibility Result Received": true,
  "File Added": true,
  "Incoming Fax": true,
  "Beluga Visit Sync Failed": true,
}
export const AUTOMATION_TRIGGER_EVENT_TYPES = Object.keys(_AUTOMATION_TRIGGER_EVENT_TYPES) as AutomationTriggerEventType[]

// Deprecated event types - not available for new triggers
export const DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES: AutomationTriggerEventType[] = [
  'Form Unsubmitted'
]

// Active event types for UI when creating new triggers
export const ACTIVE_AUTOMATION_TRIGGER_EVENT_TYPES = AUTOMATION_TRIGGER_EVENT_TYPES.filter(
  t => !DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES.includes(t)
) as AutomationTriggerEventType[]

export const automationTriggerEventValidator = orValidator<{ [K in AutomationTriggerEventType]: AutomationTriggerEvents[K] } >({
  "Form Submitted": objectValidator<AutomationTriggerEvents["Form Submitted"]>({
    type: exactMatchValidator(['Form Submitted']),
    info: objectValidator<AutomationTriggerEvents['Form Submitted']['info']>({
      formId: mongoIdStringRequired,
      otherFormIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      publicIdentifier: stringValidatorOptionalEmptyOkay,
      submitterType: sessionTypeOrAnyoneValidatorOptional,
      hasExpiredEvent: booleanValidatorOptional,
      conditionsByFormId: compoundFilterValidator,
    }),
    conditions: orValidator({
      // both arms must carry the $JS guard: orValidator returns the first arm that does not
      // throw, so an unguarded permissive arm here would accept the payload before `included` is tried
      optional: with_js_expression_check(optionalAnyObjectValidator),
      included: compoundFilterValidator,
    }, { isOptional: true }),
  }), 
  "Form Unsubmitted": objectValidator<AutomationTriggerEvents["Form Unsubmitted"]>({
    type: exactMatchValidator(['Form Unsubmitted']),
    info: objectValidator<AutomationTriggerEvents['Form Unsubmitted']['info']>({
      formId: mongoIdStringRequired,
      intervalInMS: nonNegNumberValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Form Started": objectValidator<AutomationTriggerEvents["Form Started"]>({
    type: exactMatchValidator(['Form Started']),
    info: objectValidator<AutomationTriggerEvents['Form Started']['info']>({
      formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      sources: listValidatorOptionalOrEmptyOk(exactMatchValidator(['Public Form', 'Formsort'])),
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Field Equals": objectValidator<AutomationTriggerEvents["Field Equals"]>({
    type: exactMatchValidator(['Field Equals']),
    info: objectValidator<AutomationTriggerEvents['Field Equals']['info']>({
      field: stringValidator1000,
      value: stringValidator1000,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Fields Changed": objectValidator<AutomationTriggerEvents["Fields Changed"]>({
    type: exactMatchValidator(['Fields Changed']),
    info: objectValidator<AutomationTriggerEvents['Fields Changed']['info']>({
      fields: listOfStringsValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Contact Created": objectValidator<AutomationTriggerEvents["Contact Created"]>({
    type: exactMatchValidator(['Contact Created']),
    info: objectValidator<AutomationTriggerEvents['Contact Created']['info']>({
      entityTypes: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "No Recent Appointment": objectValidator<AutomationTriggerEvents["No Recent Appointment"]>({
    type: exactMatchValidator(['No Recent Appointment']),
    info: objectValidator<AutomationTriggerEvents['No Recent Appointment']['info']>({
      intervalInMS: nonNegNumberValidator,
      templateIds: listOfStringsValidatorOptionalOrEmptyOk,
      titles: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Purchase Made": objectValidator<AutomationTriggerEvents["Purchase Made"]>({
    type: exactMatchValidator(['Purchase Made']),
    info: objectValidator<AutomationTriggerEvents['Purchase Made']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      titlePartialMatches: listOfStringsValidatorOptionalOrEmptyOk,
      couponCodes: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Refund Issued": objectValidator<AutomationTriggerEvents["Refund Issued"]>({
    type: exactMatchValidator(['Refund Issued']),
    info: optionalEmptyObjectValidator,
    conditions: optionalEmptyObjectValidator,
  }), 
  "Subscription Ended": objectValidator<AutomationTriggerEvents["Subscription Ended"]>({
    type: exactMatchValidator(['Subscription Ended']),
    info: objectValidator<AutomationTriggerEvents['Subscription Ended']['info']>({
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Subscription Payment Failed": objectValidator<AutomationTriggerEvents["Subscription Payment Failed"]>({
    type: exactMatchValidator(['Subscription Payment Failed']),
    // isOptional/emptyOk keeps an omitted or empty info valid, as it was under
    // optionalEmptyObjectValidator (which hardcodes isOptional, unlike a bare objectValidator)
    info: objectValidator<AutomationTriggerEvents['Subscription Payment Failed']['info']>({
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Subscription Paused": objectValidator<AutomationTriggerEvents["Subscription Paused"]>({
    type: exactMatchValidator(['Subscription Paused']),
    // isOptional/emptyOk so that an omitted or empty info stays valid, matching every other
    // productIds-only event (a bare objectValidator would require info to be present)
    info: objectValidator<AutomationTriggerEvents['Subscription Paused']['info']>({
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Subscription Resumed": objectValidator<AutomationTriggerEvents["Subscription Resumed"]>({
    type: exactMatchValidator(['Subscription Resumed']),
    info: objectValidator<AutomationTriggerEvents['Subscription Resumed']['info']>({
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Subscription Cancellation Scheduled": objectValidator<AutomationTriggerEvents["Subscription Cancellation Scheduled"]>({
    type: exactMatchValidator(['Subscription Cancellation Scheduled']),
    // isOptional/emptyOk so that an omitted or empty info stays valid, matching Subscription Paused
    // and every other productIds-only event (a bare objectValidator would require info to be present)
    info: objectValidator<AutomationTriggerEvents['Subscription Cancellation Scheduled']['info']>({
      productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Stripe: Payment Intent Failed": objectValidator<AutomationTriggerEvents["Stripe: Payment Intent Failed"]>({
    type: exactMatchValidator(['Stripe: Payment Intent Failed']),
    info: optionalEmptyObjectValidator,
    conditions: optionalEmptyObjectValidator,
  }),
  "Message Delivery Failure": objectValidator<AutomationTriggerEvents["Message Delivery Failure"]>({
    type: exactMatchValidator(['Message Delivery Failure']),
    info: optionalEmptyObjectValidator,
    conditions: optionalEmptyObjectValidator,
  }), 
  "Incoming Message": objectValidator<AutomationTriggerEvents["Incoming Message"]>({
    type: exactMatchValidator(['Incoming Message']),
    info: objectValidator<AutomationTriggerEvents['Incoming Message']['info']>({
      noCareTeam: booleanValidatorOptional,
      destinations: listOfStringsValidatorOptionalOrEmptyOk,
      channels: listOfStringsValidatorOptionalOrEmptyOk,
      keywords: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Outbound Chat Sent": objectValidator<AutomationTriggerEvents["Outbound Chat Sent"]>({
    type: exactMatchValidator(['Outbound Chat Sent']),
    info: optionalEmptyObjectValidator,
    conditions: optionalEmptyObjectValidator,
  }),
  "Appointment No-Showed": objectValidator<AutomationTriggerEvents["Appointment No-Showed"]>({
    type: exactMatchValidator(['Appointment No-Showed']),
    info: objectValidator<AutomationTriggerEvents['Appointment No-Showed']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Appointment Created": objectValidator<AutomationTriggerEvents["Appointment Created"]>({
    type: exactMatchValidator(['Appointment Created']),
    info: objectValidator<AutomationTriggerEvents['Appointment Created']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      excludeTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Appointment Completed": objectValidator<AutomationTriggerEvents["Appointment Completed"]>({
    type: exactMatchValidator(['Appointment Completed']),
    info: objectValidator<AutomationTriggerEvents['Appointment Completed']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Appointment Cancelled": objectValidator<AutomationTriggerEvents["Appointment Cancelled"]>({
    type: exactMatchValidator(['Appointment Cancelled']),
    info: objectValidator<AutomationTriggerEvents['Appointment Cancelled']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      by: exactMatchValidatorOptional(['', 'enduser', 'user']),
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      excludeTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      excludeCancelUpcomingEventsJourney: booleanValidatorOptional,
      cancelReasons: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Appointment Rescheduled": objectValidator<AutomationTriggerEvents["Appointment Rescheduled"]>({
    type: exactMatchValidator(['Appointment Rescheduled']),
    info: objectValidator<AutomationTriggerEvents['Appointment Rescheduled']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      detectManualReschedules: booleanValidatorOptional,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Medication Added": objectValidator<AutomationTriggerEvents["Medication Added"]>({
    type: exactMatchValidator(['Medication Added']),
    info: objectValidator<AutomationTriggerEvents['Medication Added']['info']>({
      titles: listOfStringsValidatorEmptyOk,
      protocols: listOfStringsValidatorEmptyOk,
      titleCondition: optionalAnyObjectValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "On Birthday": objectValidator<AutomationTriggerEvents["On Birthday"]>({
    type: exactMatchValidator(['On Birthday']),
    info: objectValidator<AutomationTriggerEvents['On Birthday']['info']>({
      minutes: nonNegNumberValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Has Not Engaged": objectValidator<AutomationTriggerEvents["Has Not Engaged"]>({
    type: exactMatchValidator(['Has Not Engaged']),
    info: objectValidator<AutomationTriggerEvents['Has Not Engaged']['info']>({
      intervalInMS: nonNegNumberValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Vital Count": objectValidator<AutomationTriggerEvents["Vital Count"]>({
    type: exactMatchValidator(['Vital Count']),
    info: objectValidator<AutomationTriggerEvents['Vital Count']['info']>({
      minutes: nonNegNumberValidator,
      units: listOfStringsValidatorEmptyOk,
      comparison: vitalComparisonValidator,
      periodInMS: numberValidator,
      programs: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Vital Update": objectValidator<AutomationTriggerEvents["Vital Update"]>({
    type: exactMatchValidator(['Vital Update']),
    info: objectValidator<AutomationTriggerEvents['Vital Update']['info']>({
      configurationIds: listOfMongoIdStringValidator,
      classifications: listOfStringsValidator,
      ignoreDelayedReadings: booleanValidatorOptional,
      programs: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "SMS Reply": objectValidator<AutomationTriggerEvents["SMS Reply"]>({
    type: exactMatchValidator(['SMS Reply']),
    info: objectValidator<AutomationTriggerEvents['SMS Reply']['info']>({
      templateIds: listOfMongoIdStringValidator,
      replyKeywords: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Order Status Equals": objectValidator<AutomationTriggerEvents["Order Status Equals"]>({
    type: exactMatchValidator(['Order Status Equals']),
    info: objectValidator<AutomationTriggerEvents['Order Status Equals']['info']>({
      source: stringValidator100,
      status: stringValidator100Optional,
      fills: listOfStringsValidatorOptionalOrEmptyOk,
      skus: listOfStringsValidatorOptionalOrEmptyOk,
      skuPartials: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartialsAnd: listOfStringsValidatorOptionalOrEmptyOk,
      protocols: listOfStringsValidatorOptionalOrEmptyOk,
      frequencies: listOfStringsValidatorOptionalOrEmptyOk,
      programs: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Missed Call": objectValidator<AutomationTriggerEvents["Missed Call"]>({
    type: exactMatchValidator(['Missed Call']),
    info: objectValidator<AutomationTriggerEvents['Missed Call']['info']>({
      inputs: listOfStringsValidatorOptionalOrEmptyOk,
      phoneNumbers: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Left Voicemail": objectValidator<AutomationTriggerEvents["Left Voicemail"]>({
    type: exactMatchValidator(['Left Voicemail']),
    info: objectValidator<AutomationTriggerEvents['Left Voicemail']['info']>({
      inputs: listOfStringsValidatorOptionalOrEmptyOk,
      phoneNumbers: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Order Created": objectValidator<AutomationTriggerEvents["Order Created"]>({
    type: exactMatchValidator(['Order Created']),
    info: objectValidator<AutomationTriggerEvents['Order Created']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartialsIgnoreCase: listOfStringsValidatorOptionalOrEmptyOk,
      fills: listOfStringsValidatorOptionalOrEmptyOk,
      partialFrequency: stringValidatorOptional,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Problem Created": objectValidator<AutomationTriggerEvents["Problem Created"]>({
    type: exactMatchValidator(['Problem Created']),
    info: objectValidator<AutomationTriggerEvents['Problem Created']['info']>({
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
      titlePartialsIgnoreCase: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Pregnancy Ended": objectValidator<AutomationTriggerEvents["Pregnancy Ended"]>({
    type: exactMatchValidator(['Pregnancy Ended']),
    info: objectValidator<AutomationTriggerEvents['Pregnancy Ended']['info']>({
      reason: stringValidatorOptional,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Form Group Completed": objectValidator<AutomationTriggerEvents["Form Group Completed"]>({
    type: exactMatchValidator(['Form Group Completed']),
    info: objectValidator<AutomationTriggerEvents['Form Group Completed']['info']>({
      groupId: mongoIdStringRequired,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Form Group Incomplete": objectValidator<AutomationTriggerEvents["Form Group Incomplete"]>({
    type: exactMatchValidator(['Form Group Incomplete']),
    info: objectValidator<AutomationTriggerEvents['Form Group Incomplete']['info']>({
      groupId: mongoIdStringRequired,
      intervalInMS: nonNegNumberValidator,
    }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Message Opened": objectValidator<AutomationTriggerEvents["Message Opened"]>({
    type: exactMatchValidator(['Message Opened']),
    info: objectValidator<AutomationTriggerEvents['Message Opened']['info']>({
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Message Link Clicked": objectValidator<AutomationTriggerEvents["Message Link Clicked"]>({
    type: exactMatchValidator(['Message Link Clicked']),
    info: objectValidator<AutomationTriggerEvents['Message Link Clicked']['info']>({
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Healthie Note Locked": objectValidator<AutomationTriggerEvents["Healthie Note Locked"]>({
    type: exactMatchValidator(['Healthie Note Locked']),
    info: objectValidator<AutomationTriggerEvents['Healthie Note Locked']['info']>({
      healthieFormIds: listOfStringsValidatorOptionalOrEmptyOk,
      answersCondition: objectAnyFieldsAnyValuesValidator,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Healthie Form Answer Group Created": objectValidator<AutomationTriggerEvents["Healthie Form Answer Group Created"]>({
    type: exactMatchValidator(['Healthie Form Answer Group Created']),
    info: objectValidator<AutomationTriggerEvents['Healthie Form Answer Group Created']['info']>({
      healthieFormIds: listOfStringsValidatorOptionalOrEmptyOk,
      answersCondition: objectAnyFieldsAnyValuesValidator,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Database Entry Added": objectValidator<AutomationTriggerEvents["Database Entry Added"]>({
    type: exactMatchValidator(['Database Entry Added']),
    info: objectValidator<AutomationTriggerEvents['Database Entry Added']['info']>({
      databaseId: mongoIdStringRequired,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }), 
  "Eligibility Result Received": objectValidator<AutomationTriggerEvents["Eligibility Result Received"]>({
    type: exactMatchValidator(['Eligibility Result Received']),
    info: objectValidator<AutomationTriggerEvents['Eligibility Result Received']['info']>({
      source: stringValidator100,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "File Added": objectValidator<AutomationTriggerEvents["File Added"]>({
    type: exactMatchValidator(['File Added']),
    info: objectValidator<AutomationTriggerEvents['File Added']['info']>({
      source: stringValidator100,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Tag Added": objectValidator<AutomationTriggerEvents["Tag Added"]>({
    type: exactMatchValidator(['Tag Added']),
    info: objectValidator<AutomationTriggerEvents['Tag Added']['info']>({
      tag: stringValidator100,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Incoming Fax": objectValidator<AutomationTriggerEvents["Incoming Fax"]>({
    type: exactMatchValidator(['Incoming Fax']),
    info: objectValidator<AutomationTriggerEvents['Incoming Fax']['info']>({
      senderFaxNumbers: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    conditions: optionalEmptyObjectValidator,
  }),
  "Beluga Visit Sync Failed": objectValidator<AutomationTriggerEvents["Beluga Visit Sync Failed"]>({
    type: exactMatchValidator(['Beluga Visit Sync Failed']),
    info: objectValidator<AutomationTriggerEvents['Beluga Visit Sync Failed']['info']>({
      formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { emptyOk: true }),
    conditions: optionalEmptyObjectValidator,
  }),
})

const _AUTOMATION_TRIGGER_ACTION_TYPES: { [K in AutomationTriggerActionType]: any } = {
  "Add To Journey": true,
  "Remove From Journey": true,
  "Move To Step": true,
  "Set Fields": true,
  "Add Tags": true,
  "Remove Tags": true,
  "Add Access Tags": true,
  "Add List Item": true,
  "Remove List Item": true,
  "Update List Item": true,
  "Assign Care Team": true,
  "Remove Care Team": true,
  "Remove From All Journeys": true,
  "Canvas: Add Patient": true,
  "Zus: Delete Enrollment": true,
  "Require Form Followups": true,
  "Add to Waitlist": true,
  "Grant Access From Waitlist": true,
  "Reply to Chat": true,
  "Create User Notifications": true,
  "Assign to Incoming Message": true,
  "Zendesk: Update Ticket Assignee": true,
  "Review Vital Reading": true,
}
export const AUTOMATION_TRIGGER_ACTION_TYPES = Object.keys(_AUTOMATION_TRIGGER_ACTION_TYPES) as AutomationTriggerActionType[]

/**
 * Actions that act on a record only certain events put into journeyContext, so they are meaningless
 * (and silently do nothing) paired with any other event.
 *
 * Declared once here so the API constraint (schema.ts, automation_triggers.constraints.relationship)
 * and the trigger editor's validate callback enforce and describe the same rule.
 */
export const AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS: {
  [K in AutomationTriggerActionType]?: AutomationTriggerEventType[]
} = {
  // needs journeyContext.observationId, which only the Vital Update event supplies
  "Review Vital Reading": ['Vital Update'],
}


export const automationTriggerActionValidator = orValidator<{ [K in AutomationTriggerActionType]: AutomationTriggerActions[K] } >({
  "Add To Journey": objectValidator<AutomationTriggerActions["Add To Journey"]>({
    type: exactMatchValidator(['Add To Journey']),
    info: objectValidator<AutomationTriggerActions['Add To Journey']['info']>({
      journeyId: mongoIdStringRequired,
      doNotRestart: booleanValidatorOptional,
    }),
  }), 
  "Remove From Journey": objectValidator<AutomationTriggerActions["Remove From Journey"]>({
    type: exactMatchValidator(['Remove From Journey']),
    info: objectValidator<AutomationTriggerActions['Remove From Journey']['info']>({
      journeyId: mongoIdStringRequired,
    }),
  }), 
  "Move To Step": objectValidator<AutomationTriggerActions["Move To Step"]>({
    type: exactMatchValidator(['Move To Step']),
    info: optionalEmptyObjectValidator,
  }), 
  "Add Tags": objectValidator<AutomationTriggerActions["Add Tags"]>({
    type: exactMatchValidator(['Add Tags']),
    info: objectValidator<AutomationTriggerActions['Add Tags']['info']>({
      tags: listOfStringsValidator,
      replaceExisting: booleanValidatorOptional,
    }),
  }),
  "Remove Tags": objectValidator<AutomationTriggerActions["Remove Tags"]>({
    type: exactMatchValidator(['Remove Tags']),
    info: objectValidator<AutomationTriggerActions['Remove Tags']['info']>({
      tags: listOfStringsValidator,
    }),
  }),
  // `match` holds match keys, never values to set: there is deliberately no rename action, since a
  // rename would migrate no condition, saved filter or trigger that matches the old value exactly.
  // WHICH sub-fields either map may carry is checked by list_item_mutation_error, which sees `field`
  // and its sub-fields together — an object validator sees one key at a time.
  "Add List Item": objectValidator<AutomationTriggerActions["Add List Item"]>({
    type: exactMatchValidator(['Add List Item']),
    info: objectValidator<AutomationTriggerActions['Add List Item']['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
      values: listItemMutationValuesValidator,
    }),
  }),
  "Remove List Item": objectValidator<AutomationTriggerActions["Remove List Item"]>({
    type: exactMatchValidator(['Remove List Item']),
    info: objectValidator<AutomationTriggerActions['Remove List Item']['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
    }),
  }),
  "Update List Item": objectValidator<AutomationTriggerActions["Update List Item"]>({
    type: exactMatchValidator(['Update List Item']),
    info: objectValidator<AutomationTriggerActions['Update List Item']['info']>({
      field: exactMatchValidator(ENDUSER_LIST_FIELDS),
      match: listItemMutationMatchValidator,
      values: listItemMutationValuesValidator,
    }),
  }),
  "Add Access Tags": objectValidator<AutomationTriggerActions["Add Access Tags"]>({
    type: exactMatchValidator(['Add Access Tags']),
    info: objectValidator<AutomationTriggerActions['Add Access Tags']['info']>({
      tags: listOfStringsValidator,
    }),
  }),
  "Assign Care Team": objectValidator<AutomationTriggerActions["Assign Care Team"]>({
    type: exactMatchValidator(['Assign Care Team']),
    info: objectValidator<AutomationTriggerActions['Assign Care Team']['info']>({
      tags: listOfStringsWithQualifierValidator,
      limitToOneUser: booleanValidatorOptional,
      setAsPrimary: booleanValidatorOptional,
      restrictByState: booleanValidatorOptional,
    }),
  }), 
  "Remove Care Team": objectValidator<AutomationTriggerActions["Remove Care Team"]>({
    type: exactMatchValidator(['Remove Care Team']),
    info: objectValidator<AutomationTriggerActions['Remove Care Team']['info']>({
      tags: listOfStringsWithQualifierValidator,
    }),
  }), 
  "Set Fields": objectValidator<AutomationTriggerActions["Set Fields"]>({
    type: exactMatchValidator(['Set Fields']),
    info: objectValidator<AutomationTriggerActions['Set Fields']['info']>({
      fields: listValidator(objectValidator<EnduserFieldSetter>({
        name: stringValidator,
        type: stringValidator,
        value: stringValidatorOptionalEmptyOkay,
        increment: numberValidatorOptional,
        dateDifferenceOptions: objectValidator({
          date1: stringValidator,
          date2: stringValidator,
        }, { isOptional: true }),
      }))
    }),
  }), 
  "Remove From All Journeys": objectValidator<AutomationTriggerActions["Remove From All Journeys"]>({
    type: exactMatchValidator(['Remove From All Journeys']),
    info: optionalEmptyObjectValidator,
  }), 
  "Canvas: Add Patient": objectValidator<AutomationTriggerActions["Canvas: Add Patient"]>({
    type: exactMatchValidator(['Canvas: Add Patient']),
    info: optionalEmptyObjectValidator,
  }), 
  "Zus: Delete Enrollment": objectValidator<AutomationTriggerActions["Zus: Delete Enrollment"]>({
    type: exactMatchValidator(['Zus: Delete Enrollment']),
    info: objectValidator<AutomationTriggerActions['Zus: Delete Enrollment']['info']>({
      packageId: stringValidator100,
    }),
  }), 
  "Require Form Followups": objectValidator<AutomationTriggerActions["Require Form Followups"]>({
    type: exactMatchValidator(['Require Form Followups']),
    info: objectValidator<AutomationTriggerActions['Require Form Followups']['info']>({
      formIds: listOfUniqueStringsValidatorEmptyOk,
    }),
  }),
  "Add to Waitlist": objectValidator<AutomationTriggerActions["Add to Waitlist"]>({
    type: exactMatchValidator(['Add to Waitlist']),
    info: objectValidator<AutomationTriggerActions['Add to Waitlist']['info']>({
      waitlistId: mongoIdStringRequired,
    }),
  }),
  "Grant Access From Waitlist": objectValidator<AutomationTriggerActions["Grant Access From Waitlist"]>({
    type: exactMatchValidator(['Grant Access From Waitlist']),
    info: objectValidator<AutomationTriggerActions['Grant Access From Waitlist']['info']>({
      waitlistId: mongoIdStringRequired,
      count: numberValidator,
    }),
  }),
  "Reply to Chat": objectValidator<AutomationTriggerActions["Reply to Chat"]>({
    type: exactMatchValidator(['Reply to Chat']),
    info: objectValidator<AutomationTriggerActions['Reply to Chat']['info']>({
      message: stringValidator,
    }),
  }),
  "Create User Notifications": objectValidator<AutomationTriggerActions["Create User Notifications"]>({
    type: exactMatchValidator(['Create User Notifications']),
    info: objectValidator<AutomationTriggerActions['Create User Notifications']['info']>({
      message: stringValidator,
      notificationType: stringValidator,
      careTeamOnly: booleanValidatorOptional,
      tags: listOfStringsWithQualifierValidatorOptional,
      maxUsers: numberValidatorOptional,
    }),
  }),
  "Assign to Incoming Message": objectValidator<AutomationTriggerActions["Assign to Incoming Message"]>({
    type: exactMatchValidator(['Assign to Incoming Message']),
    info: objectValidator<AutomationTriggerActions['Assign to Incoming Message']['info']>({
      careTeamOnly: booleanValidatorOptional,
      tags: listOfStringsWithQualifierValidatorOptional,
      maxUsers: numberValidatorOptional,
    }),
  }),
  "Zendesk: Update Ticket Assignee": objectValidator<AutomationTriggerActions["Zendesk: Update Ticket Assignee"]>({
    type: exactMatchValidator(['Zendesk: Update Ticket Assignee']),
    info: objectValidator<AutomationTriggerActions['Zendesk: Update Ticket Assignee']['info']>({
    }),
  }),
  "Review Vital Reading": objectValidator<AutomationTriggerActions["Review Vital Reading"]>({
    type: exactMatchValidator(['Review Vital Reading']),
    info: optionalEmptyObjectValidator,
  }),
})


const _AUTOMATION_TRIGGER_STATUSES: { [K in AutomationTriggerStatus]: any } = {
  Active: true,
  Inactive: true,
}
export const AUTOMATION_TRIGGER_STATUSES = Object.keys(_AUTOMATION_TRIGGER_STATUSES) as AutomationTriggerStatus[]
export const automatioNTriggerStatusValidator = exactMatchValidator<AutomationTriggerStatus>(AUTOMATION_TRIGGER_STATUSES)

const _EMBEDDING_TYPES: { [K in EmbeddingType]: any } = {
  "text-embedding-ada-002": true,
}
export const EMBEDDING_TYPES = Object.keys(_EMBEDDING_TYPES) as EmbeddingType[]
export const embeddingTypeValidator = exactMatchValidator<EmbeddingType>(EMBEDDING_TYPES)

export const superbillPatientInfoValidator = objectValidator<SuperbillPatientInfo>({
  dateOfBirth: stringValidator,
  name: stringValidator,
  phone: stringValidator,
})
export const superbillProviderInfoValidator = objectValidator<SuperbillProviderInfo>({
  address: addressValidator,
  email: emailValidator,
  officeName: stringValidator1000,
  phone: stringValidator,
  placeOfServiceCode: stringValidatorOptionalEmptyOkay,
  providerLicense: stringValidator,
  providerName: stringValidator,
  providerNPI: stringValidator,
  taxId: stringValidator,
})
export const billingCodeValidator = objectValidator<SuperbillLineItem['billingCode']>({
  code: numberOrStringValidatorOptional, 
  label: stringValidator,
})
export const billingCodeValidatorOptional = objectValidator<SuperbillLineItem['billingCode']>({
  code: numberValidatorOptional, 
  label: stringValidatorOptional,
}, { emptyOk: true, isOptional: true })

const superbillLineItemValidator = objectValidator<SuperbillLineItem>({
  billingCode: billingCodeValidator,
  quantity: numberValidator,
  cost: objectValidator<SuperbillLineItem['cost']>({
    amount: numberValidator,
    currency: stringValidator,
  }),
  discount: numberValidatorOptional,
  diagnosisCodes: listOfStringsValidatorOptionalOrEmptyOk,
})
export const superbillLineItemsValidator = listValidator(superbillLineItemValidator)

const ticketSnoozeValidator = objectValidator<TicketSnooze>({
  at: dateValidator,
  until: dateValidator,
  reason: stringValidatorOptional,
})
export const ticketSnoozesValidator = listValidatorOptionalOrEmptyOk(ticketSnoozeValidator)

// for each model name, this should be optional, but when a model name is provided, all CRUD fields should be required
// if this changes (e.g. CRUD fields are made optional), must merge better in authentication.ts in API
export const accessPermissionValidator = objectValidator<AccessForResource>({
  create: accessValidator,
  delete: accessValidator,
  read: accessValidator,
  update: accessValidator,
  showInSidebar: booleanValidatorOptional,
}, { isOptional: true })
export const accessPermissionsValidator = objectValidator<AccessPermissions>({
  enduser_custom_types: accessPermissionValidator,
  superbill_providers: accessPermissionValidator,
  superbills: accessPermissionValidator,
  availability_blocks: accessPermissionValidator,
  analytics_frames: accessPermissionValidator,
  endusers: accessPermissionValidator,
  enduser_status_updates: accessPermissionValidator,
  engagement_events: accessPermissionValidator,
  journeys: accessPermissionValidator,
  api_keys: accessPermissionValidator,
  emails: accessPermissionValidator,
  sms_messages: accessPermissionValidator,
  chat_rooms: accessPermissionValidator,
  chats: accessPermissionValidator,
  users: accessPermissionValidator,
  templates: accessPermissionValidator,
  files: accessPermissionValidator,
  tickets: accessPermissionValidator,
  ticket_templates: accessPermissionValidator,
  meetings: accessPermissionValidator, 
  notes: accessPermissionValidator, 
  forms: accessPermissionValidator,
  form_fields: accessPermissionValidator,
  form_responses: accessPermissionValidator,
  calendar_events: accessPermissionValidator,
  calendar_event_templates: accessPermissionValidator,
  calendar_event_RSVPs: accessPermissionValidator,
  automation_steps: accessPermissionValidator,
  automated_actions: accessPermissionValidator,
  webhooks: accessPermissionValidator, 
  user_logs: accessPermissionValidator,
  user_notifications: accessPermissionValidator,
  enduser_observations: accessPermissionValidator,
  managed_content_records: accessPermissionValidator,
  managed_content_record_assignments: accessPermissionValidator,
  forums: accessPermissionValidator,
  forum_posts: accessPermissionValidator,
  post_likes: accessPermissionValidator,
  comment_likes: accessPermissionValidator,
  post_comments: accessPermissionValidator,
  organizations: accessPermissionValidator,
  integrations: accessPermissionValidator,
  databases: accessPermissionValidator,
  database_records: accessPermissionValidator,
  portal_customizations: accessPermissionValidator,
  care_plans: accessPermissionValidator,
  role_based_access_permissions: accessPermissionValidator,
  appointment_booking_pages: accessPermissionValidator,
  appointment_locations: accessPermissionValidator,
  products: accessPermissionValidator,
  purchase_credits: accessPermissionValidator,
  purchases: accessPermissionValidator,
  phone_calls: accessPermissionValidator,
  background_errors: accessPermissionValidator,
  enduser_views: accessPermissionValidator,
  automation_triggers: accessPermissionValidator,
  enduser_profile_views: accessPermissionValidator,
  custom_dashboards: accessPermissionValidator,
  enduser_medications: accessPermissionValidator,
  phone_trees: accessPermissionValidator,
  table_views: accessPermissionValidator,
  email_sync_denials: accessPermissionValidator,
  ticket_thread_comments: accessPermissionValidator,
  ticket_threads: accessPermissionValidator,
  configurations: accessPermissionValidator,
  time_tracks: accessPermissionValidator,
  ticket_queues: accessPermissionValidator,
  group_mms_conversations: accessPermissionValidator,
  enduser_orders: accessPermissionValidator,
  enduser_encounters: accessPermissionValidator,
  vital_configurations: accessPermissionValidator,
  blocked_phones: accessPermissionValidator,
  prescription_routes: accessPermissionValidator,
  enduser_problems: accessPermissionValidator,
  flowchart_notes: accessPermissionValidator,
  webhook_logs: accessPermissionValidator,
  form_groups: accessPermissionValidator,
  portal_brandings: accessPermissionValidator,
  message_template_snippets: accessPermissionValidator,
  fax_logs: accessPermissionValidator,
  call_hold_queues: accessPermissionValidator,
  suggested_contacts: accessPermissionValidator,
  diagnosis_codes: accessPermissionValidator,
  allergy_codes: accessPermissionValidator,
  integration_logs: accessPermissionValidator,
  organization_payments: accessPermissionValidator,
  enduser_eligibility_results: accessPermissionValidator,
  waitlists: accessPermissionValidator,
  ai_conversations: accessPermissionValidator,
  inbox_threads: accessPermissionValidator,
  ai_documents: accessPermissionValidator,
  ai_document_versions: accessPermissionValidator,

  // deprecated but for backwards compatibility
  apiKeys: accessPermissionValidator,
})

export const organizationLimitsValidator = objectValidator<OrganizationLimits>({
  ai_conversations: accessPermissionValidator,
  suggested_contacts: accessPermissionValidator,
  message_template_snippets: accessPermissionValidator,
  webhook_logs: accessPermissionValidator,
  enduser_problems: accessPermissionValidator,
  prescription_routes: accessPermissionValidator,
  group_mms_conversations: accessPermissionValidator,
  enduser_custom_types: numberValidatorOptional,
  superbill_providers: numberValidatorOptional,
  superbills: numberValidatorOptional,
  automation_triggers: numberValidatorOptional,
  background_errors: numberValidatorOptional,
  enduser_views: numberValidatorOptional,
  availability_blocks: numberValidatorOptional,
  analytics_frames: numberValidatorOptional,
  endusers: numberValidatorOptional,
  enduser_status_updates: numberValidatorOptional,
  engagement_events: numberValidatorOptional,
  journeys: numberValidatorOptional,
  api_keys: numberValidatorOptional,
  emails: numberValidatorOptional,
  sms_messages: numberValidatorOptional,
  chat_rooms: numberValidatorOptional,
  chats: numberValidatorOptional,
  users: numberValidatorOptional,
  templates: numberValidatorOptional,
  files: numberValidatorOptional,
  tickets: numberValidatorOptional,
  ticket_templates: numberValidatorOptional,
  meetings: numberValidatorOptional, 
  notes: numberValidatorOptional, 
  forms: numberValidatorOptional,
  form_fields: numberValidatorOptional,
  form_responses: numberValidatorOptional,
  calendar_events: numberValidatorOptional,
  calendar_event_templates: numberValidatorOptional,
  calendar_event_RSVPs: numberValidatorOptional,
  automation_steps: numberValidatorOptional,
  automated_actions: numberValidatorOptional,
  webhooks: numberValidatorOptional, 
  user_logs: numberValidatorOptional,
  user_notifications: numberValidatorOptional,
  enduser_observations: numberValidatorOptional,
  managed_content_records: numberValidatorOptional,
  managed_content_record_assignments: numberValidatorOptional,
  forums: numberValidatorOptional,
  forum_posts: numberValidatorOptional,
  post_likes: numberValidatorOptional,
  comment_likes: numberValidatorOptional,
  post_comments: numberValidatorOptional,
  organizations: numberValidatorOptional,
  integrations: numberValidatorOptional,
  databases: numberValidatorOptional,
  database_records: numberValidatorOptional,
  portal_customizations: numberValidatorOptional,
  care_plans: numberValidatorOptional,
  role_based_access_permissions: numberValidatorOptional,
  appointment_booking_pages: numberValidatorOptional,
  appointment_locations: numberValidatorOptional,
  products: numberValidatorOptional,
  purchase_credits: numberValidatorOptional,
  purchases: numberValidatorOptional,
  phone_calls: numberValidatorOptional,
  enduser_profile_views: numberValidatorOptional,
  custom_dashboards: numberValidatorOptional,
  enduser_medications: numberValidatorOptional,
  phone_trees: numberValidatorOptional,
  table_views: numberValidatorOptional,
  email_sync_denials: numberValidatorOptional,
  ticket_threads: numberValidatorOptional,
  ticket_thread_comments: numberValidatorOptional,
  configurations: numberValidatorOptional,
  time_tracks: numberValidatorOptional,
  ticket_queues: numberValidatorOptional,
  enduser_orders: numberValidatorOptional,
  enduser_encounters: numberValidatorOptional,
  vital_configurations: numberValidatorOptional,
  blocked_phones: numberValidatorOptional,
  flowchart_notes: numberValidatorOptional,
  form_groups: numberValidatorOptional,
  portal_brandings: numberValidatorOptional,
  fax_logs: numberValidatorOptional,
  call_hold_queues: numberValidatorOptional,
  diagnosis_codes: numberValidatorOptional,
  allergy_codes: numberValidatorOptional,
  integration_logs: numberValidatorOptional,
  organization_payments: numberValidatorOptional,
  enduser_eligibility_results: numberValidatorOptional,
  waitlists: numberValidatorOptional,
  inbox_threads: numberValidatorOptional,
  ai_documents: numberValidatorOptional,
  ai_document_versions: numberValidatorOptional,
}, { emptyOk: true })

const _LOGIN_FLOW_RESULTS = {
  // "continue-set-password": true, // something we may turn on later / as requested
  "continue-with-password": true,
  "sent-email": true,
  "sent-sms": true,
  "requires-dob": true,
} as const
export type LoginFlowResult = keyof typeof _LOGIN_FLOW_RESULTS
export const LOGIN_FLOW_RESULTS = Object.keys(_LOGIN_FLOW_RESULTS) as LoginFlowResult[]
export const loginFlowResultValidator = exactMatchValidator<LoginFlowResult>(LOGIN_FLOW_RESULTS)

export const appointmentTermsValidator = listValidatorEmptyOk(objectValidator<AppointmentTerm>({
  link: stringValidator5000,
  title: stringValidator1000,
}))

const _CURRENCIES: { [K in Currency]: any} = {
  USD: '',
} 
export const CURRENCIES = Object.keys(_CURRENCIES) as Currency[]
export const currencyValidator = exactMatchValidator<Currency>(CURRENCIES)

const _PAYMENT_PROCESSORS: { [K in PaymentProcessor]: any} = {
  Stripe: '',
  Square: '',
  Chargebee: '',
} 
export const PAYMENT_PROCESSORS = Object.keys(_PAYMENT_PROCESSORS) as PaymentProcessor[]
export const paymentProcessorValidator = exactMatchValidator<PaymentProcessor>(PAYMENT_PROCESSORS)

// A Chargebee site URL in one canonical form: trimmed, lower case, https://, no trailing slash. The
// integration's external_id (and so Organization.chargebeeEnvironments, form field options and the
// legacy Enduser.chargebeeEnvironment) keep whatever was entered, often with a trailing slash, so every
// comparison of two environments goes through this. '' for a blank or non-string value.
export const normalize_chargebee_environment = (environment?: string | null) => {
  if (typeof environment !== 'string') return ''

  let s = environment.trim().toLowerCase().replace(/\/+$/, '')
  if (!s) return ''
  if (s.startsWith('http://')) s = 'https://' + s.slice('http://'.length)
  if (!s.startsWith('https://')) s = 'https://' + s
  return s
}

const validate_chargebee_environment = (s: any) => {
  if (typeof s !== 'string') throw new Error("Chargebee environment must be a string")

  const normalized = normalize_chargebee_environment(s)
  if (!normalized) throw new Error("Chargebee environment is required")
  if (normalized.length > 250) throw new Error("Chargebee environment is too long")
  return normalized
}

// stores the canonical form, so uniqueness checks on stored values compare like with like
export const chargebeeEnvironmentValidator: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(validate_chargebee_environment, { ...o, listOf: false }),
  getExample: () => '"https://example.chargebee.com"',
  getType: getTypeString,
}

// as chargebeeEnvironmentValidator, for an optional field that '' clears (Product.chargebeeEnvironment)
export const chargebeeEnvironmentValidatorOptional: ValidatorDefinition<string> = {
  validate: (o={}) => build_validator(
    validate_chargebee_environment, { ...o, listOf: false, isOptional: true, emptyStringOk: true }
  ),
  getExample: () => '"https://example.chargebee.com"',
  getType: getTypeString,
}

export const chargebeeCustomerIdEntryValidator = objectValidator<ChargebeeCustomerIdEntry>({
  environment: chargebeeEnvironmentValidator,
  businessEntityId: stringValidator100Optional,
  customerId: stringValidator100,
})

export const costValidator = objectValidator<Product['cost']>({
  amount: nonNegNumberValidator,
  currency: currencyValidator,
})

export const purchaseCreditValueValidator = orValidator<{ [K in PurcahseCreditType]: PurchaseCreditInfoForType[K] }>({
  Credit: objectValidator<PurchaseCreditInfoForType['Credit']>({
    type: exactMatchValidator(['Credit']),
    info: objectValidator<PurchaseCreditInfoForType['Credit']['info']>({
      amount: numberValidator,
      currency: currencyValidator,
    }),
  }), 
  // Voucher: objectValidator<PurchaseCreditInfoForType['Voucher']>({
  //   type: exactMatchValidator(['Voucher']),
  //   info: objectValidator<PurchaseCreditInfoForType['Voucher']['info']>({}),
  // }), 
})

export type IntegrationsTitleType = (
  typeof SQUARE_INTEGRATIONS_TITLE
| typeof OUTLOOK_INTEGRATIONS_TITLE
| typeof ZOOM_TITLE
| typeof ZENDESK_INTEGRATIONS_TITLE
| typeof FULLSCRIPT_INTEGRATIONS_TITLE
| typeof ZUS_TITLE
| typeof CANVAS_TITLE
| typeof CANDID_TITLE
| typeof PAGER_DUTY_TITLE
| typeof SMART_METER_TITLE
| typeof MFAX_TITLE
| typeof ATHENA_TITLE
| typeof DOSESPOT_TITLE
| typeof ACTIVE_CAMPAIGN_TITLE
| typeof STRIPE_TITLE
| typeof EMOTII_TITLE
| typeof DEVELOP_HEALTH_TITLE
| typeof BRIDGE_TITLE
| typeof STEDI_TITLE
)
export const integrationTitleValidator = exactMatchValidator<IntegrationsTitleType>([
  SQUARE_INTEGRATIONS_TITLE,
  OUTLOOK_INTEGRATIONS_TITLE,
  ZOOM_TITLE,
  ZENDESK_INTEGRATIONS_TITLE,
  FULLSCRIPT_INTEGRATIONS_TITLE,
  ZUS_TITLE,
  CANVAS_TITLE,
  CANDID_TITLE,
  PAGER_DUTY_TITLE,
  SMART_METER_TITLE,
  MFAX_TITLE,
  ATHENA_TITLE,
  DOSESPOT_TITLE,
  ACTIVE_CAMPAIGN_TITLE,
  STRIPE_TITLE,
  EMOTII_TITLE,
  DEVELOP_HEALTH_TITLE,
  BRIDGE_TITLE,
  STEDI_TITLE,
])

const _VIDEO_INTEGRATION_TYPES: { [K in VideoIntegrationType]: any} = {
  Zoom: '',
  Twilio: '',
  "No Integration": '',
} 
export const VIDEO_INTEGRATION_TYPES = Object.keys(_VIDEO_INTEGRATION_TYPES) as VideoIntegrationType[]
export const videoIntegrationTypesValidator = exactMatchValidator<VideoIntegrationType>(VIDEO_INTEGRATION_TYPES)

export const analyticsQueryResultsValidator = listValidator(objectValidator<AnalyticsQueryResultValue>({
  key: stringValidator100,
  timestamp: dateOptionalOrEmptyStringValidator,
  unit: stringValidator,
  value: numberValidator,
  numerator: numberValidatorOptional,
  denominator: numberValidatorOptional,
  userId: mongoIdStringOptional,
}))

export const scheduledJourneysValidator = listValidatorOptionalOrEmptyOk(objectValidator<ScheduledJourney>({
  journeyId: mongoIdStringRequired,
  addAt: dateValidator,
}))

export const formScoringValidator = listValidatorOptionalOrEmptyOk(objectValidator<FormScoring>({
  title: stringValidator100,
  fieldId: mongoIdStringRequired,
  response: stringValidatorOptional,
  score: orValidator({
    responseValue: stringValidator, // use the numerical response as the score
    number: numberValidator, // use the pre-defined number as the score for this response
  }, { isNumber: true }) // set to allow 0
}))

// // todo: add more restrictions
// export const basicFilterValidateFuction: EscapeBuilder<BasicFilter<string>> = o => build_validator(v => {
//   if (!v) throw new Error("Filter value must be defined")
//   if (typeof v !== 'object') throw new Error('Expecting an object')

//   return v
// }, { ...o, listOf: false })

// // todo: add more restrictions
// export const compoundFilterValidateFuction: EscapeBuilder<CompoundFilter<string>> = o => build_validator(v => {
//   if (!v) throw new Error("Filter value must be defined")
//   if (typeof v !== 'object') throw new Error('Expecting an object')

//   return v
// }, { ...o, listOf: false })


const enduserFieldsAnalyticsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
  key: stringValidator1000,
  value: stringValidator5000EmptyOkay,
  range: dateRangeOptionalValidator, 
  operator: stringValidatorOptional,
}))

export const analyticsQueryValidator = orValidator<{ [K in AnalyticsQueryType]: AnalyticsQueryForType[K] } >({
  Endusers: objectValidator<AnalyticsQueryForType['Endusers']>({
    resource: exactMatchValidator<'Endusers'>(['Endusers']),
    filter: objectValidator<AnalyticsQueryFilterForType['Endusers']>({
      activeSince: dateOptionalOrEmptyStringValidator,
      "Contacted Since": dateOptionalOrEmptyStringValidator,
      gender: tellescopeGenderOptionalValidator,
      fields: enduserFieldsAnalyticsValidator,
      "Submitted Forms": objectValidator<AnalyticsQueryFilterForType['Endusers']['Submitted Forms']>({
        qualifier: listQueryQualifiersValidator,
        formIds: listOfMongoIdStringValidator,
        formResponseCondition: orValidator({
          optional: optionalAnyObjectValidator,
          included: objectAnyFieldsAnyValuesValidator,
        }, { isOptional: true }),
      }, { isOptional: true }),
      "assignedTo": objectValidator<AnalyticsQueryFilterForType['Endusers']['assignedTo']>({
        qualifier: listQueryQualifiersValidator,
        userIds: listOfMongoIdStringValidator,
      }, { isOptional: true }),
      "born": objectValidator<AnalyticsQueryFilterForType['Endusers']['born']>({
        from: dateOptionalOrEmptyStringValidator,
        to: dateOptionalOrEmptyStringValidator,
      }, { isOptional: true }),
      tags: listOfStringsWithQualifierValidatorOptional,
      entityTypes: listOfStringsValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Endusers']]: AnalyticsQueryInfoForType['Endusers'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Endusers']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
      "Sum of Field": objectValidator<AnalyticsQueryInfoForType['Endusers']['Sum of Field']>({
        method: exactMatchValidator<"Sum of Field">(['Sum of Field']),
        parameters: objectValidator<{ field: string }>({
          field: stringValidator250,
        }),
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Endusers']>({
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Endusers']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Calendar Events": objectValidator<AnalyticsQueryForType['Calendar Events']>({
    resource: exactMatchValidator<'Calendar Events'>(['Calendar Events']),
    filter: objectValidator<AnalyticsQueryFilterForType['Calendar Events']>({
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      starts: dateRangeOptionalValidator,
      wasSelfScheduled: booleanValidatorOptional,
      wasCancelled: booleanValidatorOptional,
      wasCompleted: booleanValidatorOptional,
      wasNoShowed: booleanValidatorOptional,
      wasRescheduled: booleanValidatorOptional,
      userIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      scheduledBy: mongoIdStringOptional,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Calendar Events']]: AnalyticsQueryInfoForType['Calendar Events'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Calendar Events']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Calendar Events']>({
      Type: booleanValidatorOptional,
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
      "Scheduled By": booleanValidatorOptional,
      "Completed By": booleanValidatorOptional,
      alsoGroupByHost: booleanValidatorOptional,
      "Cancel Reason": booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Calendar Events']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Form Responses": objectValidator<AnalyticsQueryForType['Form Responses']>({
    resource: exactMatchValidator<'Form Responses'>(['Form Responses']),
    filter: objectValidator<AnalyticsQueryFilterForType['Form Responses']>({
      formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      tags: listOfStringsWithQualifierValidatorOptional,
      formResponseCondition: orValidator({
        optional: optionalAnyObjectValidator,
        included: objectAnyFieldsAnyValuesValidator,
      }, { isOptional: true }),
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Form Responses']]: AnalyticsQueryInfoForType['Form Responses'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Form Responses']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Form Responses']>({
      "Submitted By": booleanValidatorOptional,
      "Public Identifier": booleanValidatorOptional,
      "Submission Status": booleanValidatorOptional,
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Form Responses']>(['Created At', 'Updated At', 'Submitted At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Purchases": objectValidator<AnalyticsQueryForType['Purchases']>({
    resource: exactMatchValidator<'Purchases'>(['Purchases']),
    filter: objectValidator<AnalyticsQueryFilterForType['Purchases']>({ 
      titles: listOfStringsValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Purchases']]: AnalyticsQueryInfoForType['Purchases'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Purchases']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Purchases']>({
      Enduser: booleanValidatorOptional,
      Cost: booleanValidatorOptional,
      Title: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Calendar Events']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Purchase Credits": objectValidator<AnalyticsQueryForType['Purchase Credits']>({
    resource: exactMatchValidator<'Purchase Credits'>(['Purchase Credits']),
    filter: objectValidator<AnalyticsQueryFilterForType['Purchase Credits']>({ }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Purchase Credits']]: AnalyticsQueryInfoForType['Purchase Credits'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Purchase Credits']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Purchase Credits']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Purchase Credits']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Tickets": objectValidator<AnalyticsQueryForType['Tickets']>({
    resource: exactMatchValidator<'Tickets'>(['Tickets']),
    filter: objectValidator<AnalyticsQueryFilterForType['Tickets']>({ 
      closeReasons: listOfStringsValidatorOptionalOrEmptyOk,
      titles: listOfStringsValidatorOptionalOrEmptyOk,
      userTags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
      enduserFields: enduserFieldsAnalyticsValidator,
      closedAtRange: dateRangeOptionalValidator,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Tickets']]: AnalyticsQueryInfoForType['Tickets'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Tickets']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Tickets']>({
      Owner: booleanValidatorOptional,
      Outcome: booleanValidatorOptional,
      Title: booleanValidatorOptional,
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Tickets']>(['Created At', 'Updated At', 'Closed At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Emails": objectValidator<AnalyticsQueryForType['Emails']>({
    resource: exactMatchValidator<'Emails'>(['Emails']),
    filter: objectValidator<AnalyticsQueryFilterForType['Emails']>({ 
      direction: stringValidatorOptional,
      templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
      subjects: listOfStringsValidatorOptionalOrEmptyOk,
      "Email Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Emails']]: AnalyticsQueryInfoForType['Emails'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Emails']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Emails']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
      "Email Tags": booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Emails']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Phone Calls": objectValidator<AnalyticsQueryForType['Phone Calls']>({
    resource: exactMatchValidator<'Phone Calls'>(['Phone Calls']),
    filter: objectValidator<AnalyticsQueryFilterForType['Phone Calls']>({
      direction: stringValidatorOptional,
      "Phone Call Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Phone Calls']]: AnalyticsQueryInfoForType['Phone Calls'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Phone Calls']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
      "Duration": objectValidator<AnalyticsQueryInfoForType['Phone Calls']['Duration']>({
        method: exactMatchValidator<"Duration">(['Duration']),
        parameters: optionalEmptyObjectValidator,
      }),
      "Wait Time": objectValidator<AnalyticsQueryInfoForType['Phone Calls']['Wait Time']>({
        method: exactMatchValidator<"Wait Time">(['Wait Time']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Phone Calls']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
      "Phone Call Tags": booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Phone Calls']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
  "SMS Messages": objectValidator<AnalyticsQueryForType['SMS Messages']>({
    resource: exactMatchValidator<'SMS Messages'>(['SMS Messages']),
    filter: objectValidator<AnalyticsQueryFilterForType['SMS Messages']>({
      direction: stringValidatorOptional,
      messages: listOfStringsValidatorOptionalOrEmptyOk,
      "SMS Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
      deliveryStatus: exactMatchValidatorOptional(['All', 'Delivered', 'Failed']),
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['SMS Messages']]: AnalyticsQueryInfoForType['SMS Messages'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['SMS Messages']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['SMS Messages']>({
      Score: booleanValidatorOptional,
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
      "SMS Tags": booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['SMS Messages']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Medications": objectValidator<AnalyticsQueryForType['Medications']>({
    resource: exactMatchValidator<'Medications'>(['Medications']),
    filter: objectValidator<AnalyticsQueryFilterForType['Medications']>({ }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Medications']]: AnalyticsQueryInfoForType['Medications'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Medications']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Medications']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Medications']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
  "Files": objectValidator<AnalyticsQueryForType['Files']>({
    resource: exactMatchValidator<'Files'>(['Files']),
    filter: objectValidator<AnalyticsQueryFilterForType['Files']>({ 
      names: listOfStringsValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Files']]: AnalyticsQueryInfoForType['Files'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Files']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Files']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Files']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Meetings": objectValidator<AnalyticsQueryForType['Meetings']>({
    resource: exactMatchValidator<'Meetings'>(['Meetings']),
    filter: objectValidator<AnalyticsQueryFilterForType['Meetings']>({ }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Meetings']]: AnalyticsQueryInfoForType['Meetings'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Meetings']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
      "Duration": objectValidator<AnalyticsQueryInfoForType['Meetings']['Duration']>({
        method: exactMatchValidator<"Duration">(['Duration']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Meetings']>({
      Host: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Phone Calls']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }), 
  "Journey Logs": objectValidator<AnalyticsQueryForType['Journey Logs']>({
    resource: exactMatchValidator<'Journey Logs'>(['Journey Logs']),
    filter: objectValidator<AnalyticsQueryFilterForType['Journey Logs']>({ 
      automationStepIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Journey Logs']]: AnalyticsQueryInfoForType['Journey Logs'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Journey Logs']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Journey Logs']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Journey Logs']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
  "Orders": objectValidator<AnalyticsQueryForType['Orders']>({
    resource: exactMatchValidator<'Orders'>(['Orders']),
    filter: objectValidator<AnalyticsQueryFilterForType['Orders']>({ 
      automationStepIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Orders']]: AnalyticsQueryInfoForType['Orders'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Orders']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Orders']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Orders']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
  "Chat Rooms": objectValidator<AnalyticsQueryForType['Chat Rooms']>({
    resource: exactMatchValidator<'Chat Rooms'>(['Chat Rooms']),
    filter: objectValidator<AnalyticsQueryFilterForType['Chat Rooms']>({
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Chat Rooms']]: AnalyticsQueryInfoForType['Chat Rooms'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Chat Rooms']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Chat Rooms']>({
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Chat Rooms']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
  "Chats": objectValidator<AnalyticsQueryForType['Chats']>({
    resource: exactMatchValidator<'Chats'>(['Chats']),
    filter: objectValidator<AnalyticsQueryFilterForType['Chats']>({
      direction: stringValidatorOptional,
      "Chat Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
    info: orValidator<{ [K in keyof AnalyticsQueryInfoForType['Chats']]: AnalyticsQueryInfoForType['Chats'][K] }>({
      "Total": objectValidator<AnalyticsQueryInfoForType['Chats']['Total']>({
        method: exactMatchValidator<"Total">(['Total']),
        parameters: optionalEmptyObjectValidator,
      }),
    }),
    grouping: objectValidator<AnalyticsQueryGroupingForType['Chats']>({
      "Chat Tags": booleanValidatorOptional,
      Enduser: booleanValidatorOptional,
      Gender: booleanValidatorOptional,
      "Assigned To": booleanValidatorOptional,
      Field: stringValidatorOptionalEmptyOkay,
      Tags: booleanValidatorOptional,
      "Access Tags": booleanValidatorOptional,
      Age: booleanValidatorOptional,
      State: booleanValidatorOptional,
      Phone: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    range: objectValidator<AnalyticsQueryRange<any>>({
      interval: exactMatchValidator<AnalyticsQueryRangeInterval>(['Daily', 'Weekly', 'Monthly', 'Hourly']),
      key: exactMatchValidator<AnalyticsQueryRangeKeyForType['Chats']>(['Created At', 'Updated At']),
    }, { isOptional: true, emptyOk: true })
  }),
})
export const analyticsQueriesValidatorOptional = listValidatorOptionalOrEmptyOk(analyticsQueryValidator)

const _ANALYTICS_FRAME_TYPES: { [K in AnalyticsFrameType]: any } = {
  Percentage: '',
}
export const ANALYTICS_FRAME_TYPES = Object.keys(_ANALYTICS_FRAME_TYPES) as AnalyticsFrameType[]
export const analyticsFrameTypeValidator = exactMatchValidator<AnalyticsFrameType>(ANALYTICS_FRAME_TYPES)

const _ANALYTICS_QUERY_TYPES: { [K in AnalyticsQueryType]: any } = {
  Endusers: true,
  "Calendar Events": true,
  "Form Responses": true,
  Purchases: true,
  "Purchase Credits": true,
  Tickets: true,
  "Phone Calls": true,
  "SMS Messages": true,
  Emails: true,
  Medications: true,
  Files: true,
  Meetings: true,
  "Journey Logs": true,
  Orders: true,
  "Chat Rooms": true,
  "Chats": true,
}
export const ANALYTICS_QUERY_TYPES = Object.keys(_ANALYTICS_QUERY_TYPES) as AnalyticsQueryType[]
export const analyticsQueryTypeValidator = exactMatchValidator<AnalyticsQueryType>(ANALYTICS_QUERY_TYPES)

const _USER_CALL_ROUTING_BEHAVIORS: { [K in UserCallRoutingBehavior]: any } = {
  "": '',
  All: '',
  Assigned: '',
  Unassigned: '',
}
export const USER_CALL_ROUTING_BEHAVIORS = Object.keys(_USER_CALL_ROUTING_BEHAVIORS) as UserCallRoutingBehavior[]
export const userCallRoutingBehaviorValidator = exactMatchValidator<UserCallRoutingBehavior>(USER_CALL_ROUTING_BEHAVIORS)

export const userFieldRedactionsValidator = objectAnyFieldsValidator(listOfStringsValidatorEmptyOk)

export const userUIRestrictionsValidator = objectValidator<UserUIRestrictions>({
  hideDashboard: booleanValidatorOptional,
  hideInbox: booleanValidatorOptional,
  hideTeamChat: booleanValidatorOptional,
  hideEnduserChat: booleanValidatorOptional,
  disableTicketDueDate: booleanValidatorOptional,
  disableUnstructuredNotes: booleanValidatorOptional,
  hideCareplan: booleanValidatorOptional,
  hiddenFields: listValidatorOptionalOrEmptyOk(objectValidator<TypedField>({
    field: stringValidator,
    type: mongoIdStringOptional,
  })),
  disabledFields: listValidatorOptionalOrEmptyOk(objectValidator<TypedField>({
    field: stringValidator,
    type: mongoIdStringOptional,
  })),
  hideUnsubmittedForms: booleanValidatorOptional,
  hideMergeEndusers: booleanValidatorOptional,
  hideQueuedTicketsViewer: booleanValidatorOptional,
  hideIncomingFaxesIcon: booleanValidatorOptional,
  hideNotificationsIcon: booleanValidatorOptional,
  hideBulkEnduserActions: booleanValidatorOptional,
  visibleIntegrations: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
  hideViewPortalAsEnduser: booleanValidatorOptional,
  hideEnduserNote: booleanValidatorOptional,
  disableTimeTrackApproval: booleanValidatorOptional,
  hideCalendarUserSelector: booleanValidatorOptional,
  hideCalendarSavedViews: booleanValidatorOptional,
  hideCalendarFilters: booleanValidatorOptional,
}, { emptyOk: true })

export const portalSchemaRestrictionsValidator = objectValidator<PortalSchemaRestrictions>({
  disableEditContent: booleanValidatorOptional,
  disableEditTheming: booleanValidatorOptional,
  disableEditSnippets: booleanValidatorOptional,
}, { emptyOk: true })

const externalChatGPTMessageValidator = objectValidator<ExternalChatGPTMessage>({
  role: exactMatchValidator<ExternalChatGPTMessage['role']>(['assistant', 'user']),
  content: stringValidator5000,
})
export const externalChatGPTMessagesValidator = listValidator(externalChatGPTMessageValidator)

export const sharedEnduserProfileViewBlockFields = {
  width: stringValidator1000Optional,
  maxHeight: numberValidatorOptional,
}

export const enduserProfileViewBlockValidator = orValidator<{ [K in EnduserProfileViewBlockType]: EnduserProfileViewBlocks[K] } >({
  "Field Group": objectValidator<EnduserProfileViewBlocks["Field Group"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Field Group']),
    info: objectValidator<EnduserProfileViewBlocks['Field Group']['info']>({
      title: stringValidator100,
      fields: listOfStringsValidator, 
      displayFields: listValidatorOptionalOrEmptyOk(
        objectValidator<{ field: string, display: string }>({
          field: stringValidator,
          display: stringValidator,
        })
      )
    }),
  }), 
  "Form Responses": objectValidator<EnduserProfileViewBlocks["Form Responses"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Form Responses']),
    info: objectValidator<EnduserProfileViewBlocks['Form Responses']['info']>({
      title: stringValidator100,
      formId: mongoIdStringOptional,
      fieldIds: listOfMongoIdStringValidatorEmptyOk,
      showAllForms: booleanValidatorOptional,
      expandable: booleanValidatorOptional,
    }),
  }), 
  "Zus Encounters": objectValidator<EnduserProfileViewBlocks["Zus Encounters"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Zus Encounters']),
    info: objectValidator<EnduserProfileViewBlocks['Zus Encounters']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Files": objectValidator<EnduserProfileViewBlocks["Files"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Files']),
    info: objectValidator<EnduserProfileViewBlocks['Files']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Tickets": objectValidator<EnduserProfileViewBlocks["Tickets"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Tickets']),
    info: objectValidator<EnduserProfileViewBlocks['Tickets']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Events": objectValidator<EnduserProfileViewBlocks["Events"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Events']),
    info: objectValidator<EnduserProfileViewBlocks['Events']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Labs": objectValidator<EnduserProfileViewBlocks["Labs"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Labs']),
    info: objectValidator<EnduserProfileViewBlocks['Labs']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Medications": objectValidator<EnduserProfileViewBlocks["Medications"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Medications']),
    info: objectValidator<EnduserProfileViewBlocks['Medications']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Diagnoses": objectValidator<EnduserProfileViewBlocks["Diagnoses"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Diagnoses']),
    info: objectValidator<EnduserProfileViewBlocks['Diagnoses']['info']>({
      title: stringValidator100,
    }),
  }), 
  "Timeline": objectValidator<EnduserProfileViewBlocks["Timeline"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Timeline']),
    info: objectValidator<EnduserProfileViewBlocks['Timeline']['info']>({
      title: stringValidator100,
      filterTo: listOfStringsValidatorOptionalOrEmptyOk,
    }),
  }), 
  "Shared Content": objectValidator<EnduserProfileViewBlocks["Shared Content"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['Shared Content']),
    info: objectValidator<EnduserProfileViewBlocks['Shared Content']['info']>({
      title: stringValidator100,
    }),
  }),
  "iFrame": objectValidator<EnduserProfileViewBlocks["iFrame"]>({
    ...sharedEnduserProfileViewBlockFields,
    type: exactMatchValidator(['iFrame']),
    info: objectValidator<EnduserProfileViewBlocks['iFrame']['info']>({
      title: stringValidator100,
      url: stringValidator5000,
      height: positiveNumberValidator,
    }),
  }),
})
export const enduserProfileViewBlocksValidator = listValidator(enduserProfileViewBlockValidator)

export const customDashboardBlockValidator = objectValidator<CustomDashboardBlock>({
  type: stringValidator100,
  info: objectAnyFieldsAnyValuesValidator,
  colSpan: numberValidatorOptional,
  rowSpan: numberValidatorOptional,
  responsive: objectAnyFieldsAnyValuesValidator,
  style: objectAnyFieldsAnyValuesValidator,
}, { emptyOk: true })
export const customDashboardBlocksValidator = listValidatorEmptyOk(customDashboardBlockValidator)

const insuranceValidator = objectValidator<Insurance>({
  name: stringValidator100,
})
export const insurancesValidator = listValidator(insuranceValidator)

export const phoneTreeEventValidator = orValidator<{ [K in PhoneTreeEventType]: PhoneTreeEvents[K] } >({
  "Start": objectValidator<PhoneTreeEvents["Start"]>({
    type: exactMatchValidator(['Start']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }), 
  "On Gather": objectValidator<PhoneTreeEvents["On Gather"]>({
    type: exactMatchValidator(['On Gather']),
    parentId: stringValidator100,
    info: objectValidator<PhoneTreeEvents["On Gather"]['info']>({
      digits: stringValidatorOptional,
      transcription: stringValidatorOptional,
      handleNoInput: booleanValidatorOptional,
    }),
  }), 
  "If True": objectValidator<PhoneTreeEvents["If True"]>({
    type: exactMatchValidator(['If True']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }), 
  "If False": objectValidator<PhoneTreeEvents["If False"]>({
    type: exactMatchValidator(['If False']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }), 
  "If No Users Match": objectValidator<PhoneTreeEvents["If No Users Match"]>({
    type: exactMatchValidator(['If No Users Match']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }), 
  "If No Users Answer": objectValidator<PhoneTreeEvents["If No Users Answer"]>({
    type: exactMatchValidator(['If No Users Answer']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }),
  "After Action": objectValidator<PhoneTreeEvents["After Action"]>({
    type: exactMatchValidator(['After Action']),
    info: optionalEmptyObjectValidator,
    parentId: stringValidator1000Optional,
  }),
  "On Agent Outcome": objectValidator<PhoneTreeEvents["On Agent Outcome"]>({
    type: exactMatchValidator(['On Agent Outcome']),
    parentId: stringValidator100,
    info: objectValidator<PhoneTreeEvents["On Agent Outcome"]['info']>({
      outcome: stringValidator250,
    }),
  }),
  "On Condition Branch": objectValidator<PhoneTreeEvents["On Condition Branch"]>({
    type: exactMatchValidator(['On Condition Branch']),
    parentId: stringValidator100,
    info: objectValidator<PhoneTreeEvents["On Condition Branch"]['info']>({
      branch: stringValidator250,
    }),
  }),
})
export const phoneTreeEventsValidator = listValidatorEmptyOk(phoneTreeEventValidator)

export const phonePlaybackValidator = orValidator<{ [K in PhonePlaybackType]: PhonePlaybackInfo[K] }>({
  Play: objectValidator<PhonePlaybackInfo['Play']>({
    type: exactMatchValidator(['Play']),
    info: objectValidator<PhonePlaybackInfo["Play"]['info']>({
      url: stringValidator5000,
      script: stringValidatorOptional,
    }),
  }), 
  Say: objectValidator<PhonePlaybackInfo['Say']>({
    type: exactMatchValidator(['Say']),
    info: objectValidator<PhonePlaybackInfo["Say"]['info']>({
      script: stringValidator5000,
      url: stringValidatorOptional,
    }),
  }), 
})
export const phonePlaybackValidatorOptional = orValidator<{ 
  [K in PhonePlaybackType | 'optional']: K extends PhonePlaybackType ? PhonePlaybackInfo[K] : {} 
}>({
  Play: objectValidator<PhonePlaybackInfo['Play']>({
    type: exactMatchValidator(['Play']),
    info: objectValidator<PhonePlaybackInfo["Play"]['info']>({
      url: stringValidator5000,
      script: stringValidatorOptional,
    }),
  }), 
  Say: objectValidator<PhonePlaybackInfo['Say']>({
    type: exactMatchValidator(['Say']),
    info: objectValidator<PhonePlaybackInfo["Say"]['info']>({
      script: stringValidator5000,
      url: stringValidatorOptional,
    }),
  }), 
  optional: optionalEmptyObjectValidator, 
}, { isOptional: true })

export const phoneTreeActionValidator = orValidator<{ [K in PhoneTreeActionType]: PhoneTreeActions[K] }>({
  // "Play": objectValidator<PhoneTreeActions["Play"]>({
  //   type: exactMatchValidator(['Play']),
  //   info: objectValidator<PhoneTreeActions["Play"]['info']>({
  //     playback: phonePlaybackValidator,
  //   }),
  // }), 
  "Gather": objectValidator<PhoneTreeActions["Gather"]>({
    type: exactMatchValidator(['Gather']),
    info: objectValidator<PhoneTreeActions["Gather"]['info']>({
      playback: phonePlaybackValidator,
      digits: booleanValidator,
      speech: booleanValidator,
      duration: numberValidatorOptional,
    }),
  }), 
  "Voicemail": objectValidator<PhoneTreeActions["Voicemail"]>({
    type: exactMatchValidator(['Voicemail']),
    info: objectValidator<PhoneTreeActions["Voicemail"]['info']>({
      playback: phonePlaybackValidator,
      journeyId: mongoIdStringOptional,
    }),
  }),
  "Play Message": objectValidator<PhoneTreeActions["Play Message"]>({
    type: exactMatchValidator(['Play Message']),
    info: objectValidator<PhoneTreeActions["Play Message"]['info']>({
      playback: phonePlaybackValidator,
      journeyId: mongoIdStringOptional,
      cancelAppointment: booleanValidatorOptional,
      confirmAppointment: booleanValidatorOptional,
      outcome: stringValidatorOptionalEmptyOkay,
    }),
  }),
  "Dial Users": objectValidator<PhoneTreeActions["Dial Users"]>({
    type: exactMatchValidator(['Dial Users']),
    info: objectValidator<PhoneTreeActions["Dial Users"]['info']>({
      userIds: listOfMongoIdStringValidatorEmptyOk,
      playback: phonePlaybackValidatorOptional,
      duration: numberValidatorOptional,
    }),
  }),
  "Route Call": objectValidator<PhoneTreeActions["Route Call"]>({
    type: exactMatchValidator(['Route Call']),
    info: objectValidator<PhoneTreeActions["Route Call"]['info']>({
      byCareTeamPrimary: booleanValidatorOptional,
      byCareTeam: booleanValidatorOptional,
      byRole: stringValidatorOptional, 
      byTags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
      prePlayback: phonePlaybackValidatorOptional,
      playback: phonePlaybackValidatorOptional,
      duration: numberValidatorOptional,
      addToCareTeam: booleanValidatorOptional,
      dialRecentAgent: booleanValidatorOptional,
    }),
  }),
  "Forward Call": objectValidator<PhoneTreeActions["Forward Call"]>({
    type: exactMatchValidator(['Forward Call']),
    info: objectValidator<PhoneTreeActions["Forward Call"]['info']>({
      to: phoneValidatorOptional,
      sipUrl: sipUrlValidatorOptional,
      sipUsername: stringValidatorOptional,
      sipPassword: stringValidatorOptional,
      playback: phonePlaybackValidatorOptional,
    }, {
      inputModifier: (o) => {
        if (!o?.to && !o?.sipUrl) {
          throw new Error('Forward Call requires either a phone number (to) or a SIP URL (sipUrl)')
        }
        return o
      },
    }),
  }),
  "Conditional Split": objectValidator<PhoneTreeActions["Conditional Split"]>({
    type: exactMatchValidator(['Conditional Split']),
    info: objectValidator<PhoneTreeActions["Conditional Split"]['info']>({
      weeklyAvailabilities: weeklyAvailabilitiesValidator,
      timezone: timezoneValidatorOptional,
      hasCareTeam: booleanValidatorOptional,
      hasOneCareTeamMember: booleanValidatorOptional,
    }),
  }),
  "Enduser Condition Split": objectValidator<PhoneTreeActions["Enduser Condition Split"]>({
    type: exactMatchValidator(['Enduser Condition Split']),
    info: objectValidator<PhoneTreeActions["Enduser Condition Split"]['info']>({
      branches: listValidator(objectValidator({
        name: stringValidator250,
        enduserCondition: optionalAnyObjectValidator,
      })),
    }),
  }),
  "Select Care Team Member": objectValidator<PhoneTreeActions["Select Care Team Member"]>({
    type: exactMatchValidator(['Select Care Team Member']),
    info: objectValidator<PhoneTreeActions["Select Care Team Member"]['info']>({ 
      playback: phonePlaybackValidatorOptional,
      playbackVoicemail: phonePlaybackValidatorOptional,
    }, { emptyOk: true }),
  }),
  "Add to Queue": objectValidator<PhoneTreeActions["Add to Queue"]>({
    type: exactMatchValidator(['Add to Queue']),
    info: objectValidator<PhoneTreeActions["Add to Queue"]['info']>({
      queueId: mongoIdStringRequired,
      playback: phonePlaybackValidatorOptional,
      holdPromptPlayback: phonePlaybackValidatorOptional,
    }),
  }),
  "Route Extensions": objectValidator<PhoneTreeActions["Route Extensions"]>({
    type: exactMatchValidator(['Route Extensions']),
    info: objectValidator<PhoneTreeActions["Route Extensions"]['info']>({
      extensions: listValidator(objectValidator({
        userId: mongoIdStringRequired,
        input: stringValidator,
      })),
      playback: phonePlaybackValidatorOptional,
      duration: numberValidatorOptional,
    }),
  }),
  "Add to Journey": objectValidator<PhoneTreeActions["Add to Journey"]>({
    type: exactMatchValidator(['Add to Journey']),
    info: objectValidator<PhoneTreeActions["Add to Journey"]['info']>({
      journeyId: mongoIdStringRequired,
    }),
  }),
  "AI Agent": objectValidator<PhoneTreeActions["AI Agent"]>({
    type: exactMatchValidator(['AI Agent']),
    info: objectValidator<PhoneTreeActions["AI Agent"]['info']>({
      prompt: stringValidator5000,
      greeting: stringValidatorOptional,
      voice: stringValidatorOptional,
      language: stringValidatorOptional,
      interruptible: booleanValidatorOptional,
      maxTokensPerTurn: numberValidatorOptional,
      maxTurns: numberValidatorOptional,
      maxDurationSeconds: numberValidatorOptional,
      maxCreditsPerCall: numberValidatorOptional,
      model: selectableAIModelValidator,
      outcomes: listValidator(objectValidator({
        value: stringValidator250,
        description: stringValidator1000,
      })),
      tools: listValidatorOptionalOrEmptyOk(phoneTreeAgentToolValidator),
    }),
  }),
})

export const phoneTreeNodeValidator = objectValidator<PhoneTreeNode>({
  id: stringValidator100,
  action: phoneTreeActionValidator,
  events: phoneTreeEventsValidator,
  flowchartUI: flowchartUIValidator,
})
export const phoneTreeNodesValidator = listValidatorEmptyOk(phoneTreeNodeValidator)

const _PHONE_TREE_ENDUSER_CONDITIONS: { [K in PhoneTreeEnduserCondition]: any } = {
  All: '',
  Unassigned: '',
}
export const PHONE_TREE_ENDUSER_CONDITIONS = Object.keys(_PHONE_TREE_ENDUSER_CONDITIONS) as PhoneTreeEnduserCondition[]
export const phoneTreeEnduserConditionValidator = exactMatchValidator<PhoneTreeEnduserCondition>(PHONE_TREE_ENDUSER_CONDITIONS)

export const formCustomizationValidator = objectValidator<Form['customization']>({
  publicFormHTMLDescription: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
  publicFormSubmitHTMLDescription: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
  publicLabelPrefix: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
  hideProgressBar: booleanValidatorOptional,
  hideLogo: booleanValidatorOptional,
  showRestartAtEnd: booleanValidatorOptional,
  multiPagePublicQuestions: booleanValidatorOptional,
  logoURL: stringValidator5000OptionalEmptyOkay,
  logoHeight: numberValidatorOptional,
  maxWidth: numberValidatorOptional,
  hideBg: booleanValidatorOptional,
  portalShowThanksAfterSubmission: booleanValidatorOptional,
  publicFnameLabel: stringValidatorOptionalEmptyOkay,
  publicLnameLabel: stringValidatorOptionalEmptyOkay,
  publicDateOfBirthLabel: stringValidatorOptionalEmptyOkay,
  publicEmailLabel: stringValidatorOptionalEmptyOkay,
  publicGenderLabel: stringValidatorOptionalEmptyOkay,
  publicPhoneLabel: stringValidatorOptionalEmptyOkay,
  publicStateLabel: stringValidatorOptionalEmptyOkay,
  primaryColor: stringValidatorOptionalEmptyOkay, // Custom primary/accent color
  secondaryColor: stringValidatorOptionalEmptyOkay, // Custom secondary color
  showLogoOnIntakePage: booleanValidatorOptional,
  logoAlignment: exactMatchValidatorOptional(['left', 'center', 'right']),
})

export const languageValidator = objectValidator<Language>({
  displayName: stringValidator100,
  iso6391: stringValidator100,
})

export const tableViewColumnsValidator = listValidatorEmptyOk(objectValidator<TableViewColumn>({
  field: stringValidator100,
  width: numberValidatorOptional,
  type: stringValidatorOptionalEmptyOkay,
  wrap: stringValidatorOptional,
}))

export const formFieldCalloutConditionsValidator = listValidatorOptionalOrEmptyOk(objectValidator<FormFieldCalloutCondition>({
  comparison: exactMatchValidator<FormFieldCalloutConditionComparison>(['Equals']),
  value: stringValidator1000,
}))

export const endusersReportQueriesValidator = objectAnyFieldsValidator(objectValidator<EnduserReportQuery>({
  groupBy: stringValidatorOptional,
  createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
  range: dateRangeOptionalValidator,
  activeSince: dateOptionalOrEmptyStringValidator,
  fields: listValidatorOptionalOrEmptyOk(objectValidator<{ field: string, value: string }>({ field: stringValidator, value: stringValidator })),
  mmddyyyyRangeField: stringValidatorOptional,
  filter: objectAnyFieldsAnyValuesValidator,
  // hasSubmittedForms: objectValidator<EnduserReportQuery['hasSubmittedForms']>({
  //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasNotSubmittedForms: objectValidator<EnduserReportQuery['hasNotSubmittedForms']>({
  //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasAppointment: objectValidator<EnduserReportQuery['hasAppointment']>({
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasInboundCall: objectValidator<EnduserReportQuery['hasInboundCall']>({
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasInboundChat: objectValidator<EnduserReportQuery['hasInboundChat']>({
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasInboundEmail: objectValidator<EnduserReportQuery['hasInboundEmail']>({
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasInboundSMS: objectValidator<EnduserReportQuery['hasInboundSMS']>({
  //   range: dateRangeOptionalValidator,
  // }, { isOptional: true, emptyOk: true }),
  // hasEngaged: objectValidator<EnduserReportQuery['hasEngaged']>({ // when provided, the above engagement queries are ignored
  //   range: dateRangeOptionalValidator,
  //   omitFormResponses: booleanValidatorOptional,
  //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
  // }, { isOptional: true, emptyOk: true }),
}))
export const formResponsesReportQueriesValidator = objectAnyFieldsValidator(objectValidator<FormResponsesReportQuery>({
  groupBy: stringValidatorOptional,
  range: dateRangeOptionalValidator,
  submittedAtRange: dateRangeOptionalValidator,
  answers: listOfStringsValidatorOptionalOrEmptyOk,
  submittedAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
  mmddyyyyRangeField: stringValidatorOptional,
  createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
}))
export const phoneCallsReportQueriesValidator = objectAnyFieldsValidator(objectValidator<PhoneCallsReportQuery>({
  groupBy: stringValidatorOptional,
  range: dateRangeOptionalValidator,
  createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
  mmddyyyyRangeField: stringValidatorOptional,
}))

/** @deprecated Use is_valid_mm_dd_yyyy instead — it validates days-in-month and leap years */
// duped in react components, forms, hooks
export const isDateString = (_s='') => {
  const s = _s.trim()

  if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
    return false
  }

  // this seems to have inconsistent behavior in some mobile browsers, leave out for now
  // // ensure mm-dd-yyyy is actually valid
  // const [mm,dd,yyyy] = s.split('-').map(v => parseInt(v)) // don't shorthand, for radix argument of parseInt gets messed up
  // const d = Date.parse(`${yyyy}-${mm}-${dd}`) // this format should be explicitly supported by all implementations
  // if (isNaN(d)) return false

  return true
}

export const is_valid_mm_dd_yyyy = (_s='') => {
  const s = _s.trim()

  if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
    return false
  }

  const [mm, dd, yyyy] = s.split('-').map(v => parseInt(v))

  if (mm === 0 || mm > 12) return false
  if (dd === 0 || dd > 31) return false

  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (mm === 2 && (yyyy % 4 === 0 && (yyyy % 100 !== 0 || yyyy % 400 === 0))) {
    daysInMonth[1] = 29
  }
  if (dd > daysInMonth[mm - 1]) return false

  return true
}

export const imageAttachmentValidator = objectValidator<ImageAttachment>({
  type: stringValidator,
  url: stringValidator,
})

export const mmsMessageValidator = objectValidator<GroupMMSMessage>({
  message: stringValidator1000,
  sender: mongoIdStringRequired,
  timestamp: nonNegNumberValidator,
  images: listValidatorOptionalOrEmptyOk(imageAttachmentValidator),
  logOnly: booleanValidatorOptional,
})
export const mmsMessagesValidator = listValidatorEmptyOk(mmsMessageValidator)

export const groupMMSUserStateValidator = objectValidator<GroupMMSUserState>({
  numUnread: nonNegNumberValidator,
  id: stringValidator,
  markedUnread: booleanValidatorOptional,
})
export const groupMMSUserStatesValidator = listValidatorOptionalOrEmptyOk(groupMMSUserStateValidator)

const sortingFieldValidator = objectValidator<SortingField>({
  ascending: booleanValidator,
  field: stringValidator1000,
  type: exactMatchValidator<SortingField['type']>(['date', 'number', 'string'])
})
export const sortingFieldsValidator = listValidatorEmptyOk(sortingFieldValidator)

const _DIAGNOSIS_TYPES: { [K in keyof DiagnosisTypes]: any } = {
  ABF: '',
  ABJ: '',
  ABK: '',
  APR: '',
  BF: '',
  BJ: '',
  BK: '',
  DR: '',
  LOI: '',
  PR: '',
}
export const DIAGNOSIS_TYPES = Object.keys(_DIAGNOSIS_TYPES) as DiagnosisType[]
export const diagnosisTypeValidator = exactMatchValidator<DiagnosisType>(DIAGNOSIS_TYPES)

export const candidProcedureCodeValidator = objectValidator<CandidProcedureCode>({
  code: stringValidator,
  quantity: numberValidator,
  units: exactMatchValidator(["MJ", "UN"]),
})
export const diagnosisValidator = objectValidator<Diagnosis>({
  type: diagnosisTypeValidator,
  code: stringValidator,
  procedureCodes: listValidatorOptionalOrEmptyOk(candidProcedureCodeValidator),
  modifiers: listOfStringsValidatorOptionalOrEmptyOk,
})
export const diagnosesValidator = listValidator(diagnosisValidator)

const enduserProfileWebhookValidator = objectValidator<BasicWebhook>({
  label: stringValidator,
  url: stringValidator,
  method: exactMatchValidator(['Link', 'POST'], { isOptional: true })
})
export const enduserProfileWebhooksValidator = listValidatorEmptyOk(enduserProfileWebhookValidator)

export const syncDirectionValidator = exactMatchValidator<SyncDirection>(['Bidirectional', 'From Tellescope', 'To Tellescope'])
export const fieldSyncValidator = objectValidator<AthenaFieldSync>({
  field: stringValidator100,
  externalField: objectValidator<AthenaFieldSync['externalField']>({
    id: stringValidator100,
    options: listValidatorOptionalOrEmptyOk(objectValidator<{ id: string, value: string }>({
      id: stringValidator,
      value: stringValidator,
    }))
  }),
  direction: syncDirectionValidator,
  dateFormat: stringValidatorOptional,
})
export const fieldsSyncValidator = listValidatorEmptyOk(fieldSyncValidator)

export const athenaSubscriptionTypeValidator = exactMatchValidator<AthenaSubscription['type']>(['patients', 'appointments', 'orders', 'chart/healthhistory/problems', 'obepisode'])
export const athenaSubscriptionValidator = objectValidator<AthenaSubscription>({
  type: athenaSubscriptionTypeValidator,
  frequencyInMinutes: nonNegNumberValidator,
  lastSyncedAt: dateValidator,
})
export const athenaSubscriptionsValidator = listValidatorEmptyOk(athenaSubscriptionValidator)

export const fieldMappingValidator = objectValidator<FieldMapping>({
  field: stringValidator250,
  externalField: stringValidator250,
  type: stringValidator100,
})
export const fieldMappingsValidator = listValidatorEmptyOk(fieldMappingValidator)

export const analyticsFrameGroupingCategoryValidator = objectValidator<AnalyticsFrameGroupingCategory>({
  category: stringValidator250,
  keys: listOfStringsValidatorEmptyOk,
})
export const analyticsFrameGroupingCategoriesValidator = listValidatorEmptyOk(analyticsFrameGroupingCategoryValidator)

export const bookingRestrictionsByTemplateValidator = listValidatorEmptyOk(objectValidator<BookingRestrictions>({
  templateId: mongoIdStringRequired,
  restrictions: objectValidator<BookingRestrictions['restrictions']>({
    careTeam: booleanValidatorOptional,
    state: booleanValidatorOptional,
    hoursBefore: numberValidatorOptional,
    hoursAfter: numberValidatorOptional,
    tagsPortal: listOfStringsValidatorOptionalOrEmptyOk,
    shouldOpenJoinLink: booleanValidatorOptional,
  }),
}))

export const enduserDiagnosisValidator = objectValidator<EnduserDiagnosis>({
  id: stringValidatorOptional,
  active: booleanValidatorOptional,
  code: stringValidator100,
  display: stringValidatorOptionalEmptyOkay,
  end: stringValidatorOptional,
  start: stringValidatorOptional,
  externalId: stringValidatorOptional,
  source: stringValidatorOptional,
  references: relatedRecordsValidatorOptional,
  createdAt: dateValidatorOptional,
})

// program associations on a child record (observation, order, ...) — name only for now
export const recordProgramsValidator = listValidatorOptionalOrEmptyOk(
  objectValidator<RecordProgram>({
    name: stringValidator100,
  })
)
// the programs an organization offers, and the statuses each one allows. The registry the editors
// select from; it does not constrain what an API client can store on a record.
export const organizationProgramsValidator = listValidatorOptionalOrEmptyOk(
  objectValidator<OrganizationProgram>({
    name: stringValidator100,
    // 100 to match EnduserProgram.status: a longer configured status would be selectable in the drawer
    // and then rejected by the enduser save
    statuses: listValidatorOptionalOrEmptyOk(stringValidator100),
  })
)
// the enduser's own programs additionally map to the device ids that report for that program
export const enduserProgramsValidator = listValidatorOptionalOrEmptyOk(
  objectValidator<EnduserProgram>({
    name: stringValidator100,
    deviceIds: listOfStringsValidatorOptionalOrEmptyOk,
    status: stringValidator100Optional,
  })
)

// Organization.fromPhoneRules. phoneNumber is checked as a phone number only: whether it is one of
// the organization's shared numbers is decided when a rule is evaluated (a number released later
// simply stops applying), not here. The patient condition is stored as authored, but must be blank
// ({} or unset: matches any patient) or a compound filter that is well-formed at every depth, because
// evaluate_conditional_logic treats an unrecognised node anywhere in the tree as a match and first-match
// routing would then send everyone from that rule's number. resolve_from_phone_rule applies the same
// check to rules already stored.
export const MAX_FROM_PHONE_RULES = 100
const fromPhoneRuleEnduserConditionValidator: ValidatorDefinition<object> = {
  // '' (build_validator's optional-field passthrough) is stored as unset, i.e. blank: the resolver treats
  // only unset and {} as blank, and anything else that is not a well-formed filter as matching nobody
  validate: ((o={}) => {
    const validate = build_validator(
      (condition: any) => {
        if (typeof condition !== 'object' || condition === null || Array.isArray(condition)) {
          throw new Error("Patient condition must be an object")
        }
        if (object_is_empty(condition)) return condition
        if (!is_well_formed_compound_filter(condition)) {
          throw new Error("Invalid patient condition: every group must be a non-empty $and / $or list, and every condition a single field")
        }
        return condition
      },
      { ...o, isOptional: true, isObject: true, listOf: false }
    ) as (v: any) => any
    return (value: any) => value === '' ? undefined : validate(value)
  }) as ValidatorDefinition<object>['validate'],
  getExample: () => `{ "$and": [{ "condition": { "fname": "Jane" } }] }`,
  getType: () => `{ }`,
}
const fromPhoneRulesListValidator = listValidatorOptionalOrEmptyOk(
  objectValidator<FromPhoneRule>({
    phoneNumber: phoneValidator,
    userCondition: objectValidator<FromPhoneRuleUserCondition>({
      tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
    }, { isOptional: true }),
    enduserCondition: fromPhoneRuleEnduserConditionValidator,
  })
)
// every Journey / reminder SMS walks the list, and it travels with the organization record
export const fromPhoneRulesValidator: ValidatorDefinition<FromPhoneRule[]> = {
  validate: ((o?: any) => {
    const validate = fromPhoneRulesListValidator.validate(o) as (v: any) => FromPhoneRule[]
    return (value: any) => {
      if (Array.isArray(value) && value.length > MAX_FROM_PHONE_RULES) {
        throw new Error(`At most ${MAX_FROM_PHONE_RULES} phone number routing rules are allowed`)
      }
      return validate(value)
    }
  }) as ValidatorDefinition<FromPhoneRule[]>['validate'],
  getExample: fromPhoneRulesListValidator.getExample,
  getType: fromPhoneRulesListValidator.getType,
}

export const recentViewerValidator = objectValidator<RecentViewer>({
  id: stringValidator100,
  at: dateValidator,
})
export const recentViewersValidator = listValidatorOptionalOrEmptyOk(recentViewerValidator)

export const outOfOfficeBlockValidator = objectValidator<OutOfOfficeBlock>({
  from: dateValidator,
  to: dateValidator,
  autoreplyText: stringValidator5000,
})
export const outOfOfficeBlocksValidator = listValidatorEmptyOk(outOfOfficeBlockValidator)

export const userOutOfOfficeValidator = objectValidator<UserOutOfOffice>({
  userId: mongoIdStringRequired,
  startTimeInMS: nonNegNumberValidator,
  endTimeInMS: nonNegNumberValidator,
})
export const userOutOfOfficesValidator = listValidatorEmptyOk(userOutOfOfficeValidator)

export const emailCCValidator = objectValidator<{ email: string, name?: string }>({
  email: emailValidator,
  name: stringValidatorOptional,
})
export const listOfEmailCCsValidator = listValidatorOptionalOrEmptyOk(emailCCValidator)