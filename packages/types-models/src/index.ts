import { CUD, Indexable, UserIdentity } from "@tellescope/types-utilities"

export interface EnduserPortalVisibility {
  hideFromEnduserPortal?: boolean,
}

export interface SearchOptions {
  query: string,
  /**
   * Drops results whose Atlas search score is below this value. Slow on large datasets, because every
   * candidate is scored before filtering; prefer `minimumShouldMatch` to exclude non-matching results.
   */
  minSearchScore?: number,
  /**
   * Non-negative integer: the minimum number of search clauses a result must match. `1` returns only
   * results that match the query; when omitted, the query only affects ranking. Has no effect when the
   * search is not backed by Atlas Search.
   */
  minimumShouldMatch?: number,
}

export type StripeCountryCode = "US" | "GB"
export type StripeCheckoutInfo = {
  customerId: string, 
  clientSecret: string, 
  publishableKey: string, 
  stripeAccount: string, 
  businessName: string
}

export type SortBy = 'updatedAt' | 'dueDateInMS' | 'closedAt' | 'timestamp'
export const SORT_BY_OPTIONS: SortBy[] = ['updatedAt', 'dueDateInMS', 'closedAt', 'timestamp']

export type AccessType = "All" | "Default" | "Assigned" | null
export type AccessAction = "create" | "read" | "update" | "delete"
export type AccessResources = ModelName
  | 'apiKeys'
export type AccessForResource = {
  [K in AccessAction]: AccessType
} & {
  showInSidebar?: boolean,
}
export type AccessPermissions = {
  [K in AccessResources]: AccessForResource
}

export type IndexUpdate = {
  id: string,
  index: number,
}

export type Filters = { _exists: boolean, _gt: number, _gte: number, _lt: number, _lte: number, _all: any[], _in: any[], _nin: any[], _ne: any } 
export type ExistsFilter = { _exists: boolean }
export type FilterType = Filters
export type FilterKey = keyof Filters
export const FilterKeys = ['_exists', '_gt', '_gte', '_lt', '_lte', '_all', "_ne", "_nin"] as const
export type ReadFilter<T> = { [K in keyof T]?: T[K] | Partial<FilterType> }

// Reusable full-stack translations framework. A model's `translations` field maps one of its own
// field names to a map of language code -> translated text. e.g. translations.transcription.es holds
// the Spanish translation of the record's `transcription` field. The Field generic is the union of
// translatable field names on a given model, giving per-model field-name autocomplete.
export type TranslationLanguageCode =
  | 'en' | 'es' | 'fr' | 'zh' | 'de' | 'pt' | 'ru' | 'ar' | 'hi' | 'vi' | 'ko' | 'ja' | 'tl'
  | (string & {}) // allow any language code while preserving autocomplete for the common ones
export type FieldTranslations = Partial<Record<TranslationLanguageCode, string>>
export type Translations<Field extends string = string> = Partial<Record<Field, FieldTranslations>>

export type FlowchartUI = {
  x: number,
  y: number,
}

export type BasicFilter<T extends string> = {
  [K in T]: (
      string
    | number
    | null
    | {
      $exists: boolean,
    }
    | {
      $gt: number,
    }
    | {
      $lt: number,
    }
    | {
      $contains: string | number
    }
    | {
      $doesNotContain: string | number
    }
    | {
      $ne: string | number
    }
  )
}

export type CompoundFilter<T extends string> = {
  condition?: BasicFilter<T>
  $or?: (CompoundFilter<T>)[]
  $and?: (CompoundFilter<T>)[]
}

/** @deprecated */
export type OrganizationLimit = 'endusersLimit'
  | 'smsLimit'
  | 'emailsLimit'
  | 'tasksLimit'
  | 'formsLimit'
  | 'orgUsersLimit'
  | 'automationsLimit'
  | 'automationStepsLimit'
  | 'journeysLimit'
  | 'journeyStatesLimit'
  | 'templatesLimit'
  | 'apiKeysLimit'

// export type OrganizationLimits = {
//   [K in OrganizationLimit]?: number;
// }

// DEA Schedule codes for controlled substances (ScriptSure MED_REF_DEA_CD)
// "0" = Non-Controlled, "2" = Schedule II, "3" = Schedule III, "4" = Schedule IV, "5" = Schedule V
export type ControlledSubstanceCode = "0" | "2" | "3" | "4" | "5"

export type PortalSettings = {
  authentication?: {
    landingTitle?: string,
    landingLogo?: string,
    landingGraphic?: string,
    loginTitle?: string,
    loginDescription?: string,
    loginGraphic?: string,
    loginBottomHTML?: string,
    registerTitle?: string,
    registerDescription?: string,
    registerGraphic?: string,
    hideRegister?: boolean,
    dontPromptSetPassword?: boolean,
    requireOTP?: boolean,
    requireOTPAfterPassword?: boolean,
  },
  communication?: {
    allowEnduserInitiatedChat?: boolean,
    allowChatCareTeamSelection?: boolean,
    enduserInitiatedChatDefaultSubject?: string,
    sendEmailNotificationsToEnduser?: boolean,
    sendSMSNotificationsToEnduser?: boolean,
    showFloatingChatIcon?: boolean,
  },
  orders?: {
    customOrderTrackingURL?: string,
  },
  documents?: {
    hideMissingAnswers?: boolean,
    outstandingFormsTitle?: string,
    availableFormsTitle?: string,
    hidePinnedFormStartsFromOutstandingBanner?: boolean,
  },
  hideSettingsPage?: boolean,
}

export type WithLinkOpenTrackingIds = { linkOpenTrackingIds: string[] }

type BuildCustomEnduserField <T, I> = {
  type: T,
  info: I,
  field: string,
  required?: boolean,
  hiddenFromProfile?: boolean,
  requireConfirmation?: boolean,
  tags?: string[],
}
export type CustomEnduserFields = {
  "Select": BuildCustomEnduserField<'Select', { options: string[], other?: boolean }>,
  "Multiple Select": BuildCustomEnduserField<'Multiple Select', { options: string[] }>,
  "Text": BuildCustomEnduserField<'Text', { }>,
  "Number": BuildCustomEnduserField<'Number', { }>,
  "Multiple Text": BuildCustomEnduserField<'Multiple Text', { }>,
  "Date": BuildCustomEnduserField<'Date', { }>,
  "File": BuildCustomEnduserField<'File', { }>,
  'Auto Detect': BuildCustomEnduserField<'Auto Detect', { }>,
  "Table": BuildCustomEnduserField<"Table", { columns: TableInputChoice[] }>
  'Checkbox': BuildCustomEnduserField<'Checkbox', { }>,
  "Database Select": BuildCustomEnduserField<'Database Select', { databaseId: string, columns: string[] }>,
}
export type CustomEnduserFieldType = keyof CustomEnduserFields
export type CustomEnduserField = CustomEnduserFields[CustomEnduserFieldType]

export type EnduserBuiltInField = {
  field: string,
  label: string,
  required?: boolean,
  requireConfirmation?: boolean,
  hidden?: boolean,
}

export type KnownCustomDashboardViewBlockType = (
  "Inbox" | "Tickets" | "Upcoming Events" | "Team Chats" | "To-Dos" | "Database"
  | "Inbox (Optimized)" | "Tickets (Optimized)" | "Upcoming Events (Optimized)" | "Team Chats (Optimized)"
)
// (string & {}) accepts any string (unrecognized types render as empty blocks client-side)
// while preserving IDE autocomplete for the known types above
export type CustomDashboardViewBlockType = KnownCustomDashboardViewBlockType | (string & {})
export type CustomDashboardViewBlock = { type: CustomDashboardViewBlockType, info?: { databaseId?: string, [key: string]: any } }
export type CustomDashboardView = {
  blocks: CustomDashboardViewBlock[]
}

// Custom Dashboard Block for flexible dashboard layouts
export type CustomDashboardBlockResponsive = {
  colSpan?: number,
  rowSpan?: number,
  hidden?: boolean,
}

export type CustomDashboardBlock = {
  type: string,
  info?: Record<string, any>,
  colSpan?: number,
  rowSpan?: number,
  responsive?: {
    sm?: CustomDashboardBlockResponsive,
    md?: CustomDashboardBlockResponsive,
    lg?: CustomDashboardBlockResponsive,
  },
  style?: Record<string, any>,
}

export type CustomDashboardGridConfig = {
  columns?: number,
  gap?: number,
  rowHeight?: number,
}

export type OrganizationSettings = {
  dashboard?: {
    view?: CustomDashboardView, 
  },
  endusers?: {
    disableMultipleChatRooms?: boolean,
    disableCalendarEventAutoAssignment?: boolean,
    builtinFields?: EnduserBuiltInField[],
    customFields?: CustomEnduserField[],
    disableAdhocFields?: boolean,
    disableAdhocTags?: boolean, // webapp only: manual Enduser tagging is restricted to `tags` below; API/automations are unaffected
    autoReplyEnabled?: boolean,
    disableAutoreplyForCustomEntities?: boolean,
    tags?: string[],
    showFreeNote?: boolean,
    autoSaveFreeNote?: boolean,
    canDeleteFreeNote?: boolean,
    recordCalls?: boolean,
    recordCallAudioPlayback?: string,
    dontRecordCallsToPhone?: string[],
    transcribeCalls?: boolean,
    transcribeVoicemails?: boolean, // AWS Transcribe for voicemails, replacing Twilio's built-in transcription
    copyCallRecordingsToFiles?: boolean, // copy each full-call recording (not voicemails) into a Tellescope file on the enduser
    deleteTwilioRecordingsAfterCopy?: boolean, // once copyCallRecordingsToFiles has stored the file, delete the recording from Twilio
    summarizeCallRecordings?: boolean,
    summarizeCallRecordingsPrompt?: string,
    summarizeCallRecordingsMaxTokens?: number,
    transcribeCallInboundPlayback?: string, // should be 'recordCall' but too late
    showDeleteCallRecordingOnTimeline?: boolean,
    defaultPhoneNumber?: string,
    sendSMSOnZoomStart?: boolean,
    enableGroupMMS?: boolean,
    enableAccessTags?: boolean,
    flaggedFileText?: string,
    showBulkFormInput?: boolean,
    autofillSignature?: boolean,
    showFullVitalsTab?: boolean,
    canMoveCalls?: boolean,
    canMoveSMS?: boolean,
    inboxRepliesMarkRead?: boolean,
    alwaysShowInsurance?: boolean,
    defaultToOutboundConferenceCall?: boolean,
    sharedInboxReadStatus?: boolean,
    dontMarkReadForAssigned?: boolean,
    matchEmailAndNames?: boolean,
    /** Public form intake matches an existing contact even when fname/lname differ in capitalization. Off by default. */
    caseInsensitiveMatching?: boolean,
    /** Blocks enduser self-registration in the patient portal (POST /v1/register-as-enduser).
     *  Off by default for existing and new organizations. Independent of disablePublicFormStarts
     *  and disablePublicBookingStarts: an organization commonly keeps sharing booking links while
     *  closing registration. Read from the ROOT business organization, so a root admin's toggle
     *  also closes a sub-organization's portal. Login, password reset and magic links are
     *  unaffected — only the creation of a new account is blocked. */
    disablePublicRegistration?: boolean,
    /** Blocks the public (hosted-URL) form link entirely: both the page-load endpoint
     *  (GET /v1/forms/public-details) and the session-start endpoint
     *  (POST /v1/session-for-public-form). Off by default. A session minted before the flag went on
     *  can still submit — only new starts are blocked — and staff-assigned forms inside the portal
     *  are untouched. */
    disablePublicFormStarts?: boolean,
    /** Blocks the public appointment booking page entirely: both the page-load endpoint
     *  (GET /v1/details-for-appointment-booking-page) and the session-start endpoint
     *  (POST /v1/session-for-public-appointment-booking). Off by default. An AUTHENTICATED caller
     *  still loads the booking page, so in-portal booking by a signed-in patient keeps working.
     *  Accepted regression while on: a staff-generated `?token=` booking link is blocked too — the
     *  token is validated by a different endpoint and is never passed to the two gated ones. */
    disablePublicBookingStarts?: boolean,
    /** Stops a phone number being a portal sign-in identifier, and stops any login code reaching a
     *  phone. Off by default for existing and new organizations. While on, begin_login_flow refuses
     *  a phone-only identifier with 403, get_otp_methods omits 'sms' and send_otp refuses
     *  method: 'sms' — so the magic-link and requireOTPAfterPassword code steps cannot deliver to a
     *  phone either. Read from the ROOT business organization, so a root admin's toggle also closes
     *  every sub-organization's portal, and it fails CLOSED: an unresolvable organization or a
     *  database error counts as ON, because this one is a security control rather than an
     *  availability setting.
     *
     *  Consequences while on, both intended: an enduser with a phone and no email cannot sign in at
     *  all, and a portal link already carrying `?token=` still authenticates even when an automation
     *  sends it by SMS — this stops a phone being used as an identity, not every authenticating link
     *  from travelling by SMS. Staff login, staff MFA, registration, password reset and the
     *  endusers.login password endpoint are all unaffected. */
    disablePhoneLogin?: boolean,
    /** Turns off patient sign-in from the portal login page, by password and by login code, and
     *  stops password reset emails. Off by default for existing and new organizations. Read from
     *  the ROOT business organization, so a root admin's toggle also covers every
     *  sub-organization's portal.
     *
     *  Unaffected: a portal link that already carries `?token=` still authenticates, and the code
     *  step when such a link is reopened still works, so patients keep entering through the links
     *  they are sent. Sessions that already exist are not ended, staff login is untouched, and
     *  registration stays under disablePublicRegistration. */
    disablePortalLogin?: boolean,
    hideNotesFromComposeForm?: boolean,
    showSalesforceId?: boolean,
    loopQueueCallSound?: boolean,
    showOrdersInSidebar?: boolean,
    showDiagnoses?: boolean,
    showDeviceOrders?: boolean,
    /** Offers the "View Programs" link on the patient profile, for viewing and editing
     *  Enduser.programs by hand. Off by default — most organizations still use the Care Type /
     *  Care Stage custom fields. A patient who already has programs shows the link regardless, so
     *  integration-set programs are never hidden. Gates the link only, never the Programs
     *  condition key. */
    showPrograms?: boolean,
    requireObservationInvalidationReason?: boolean,
    defaultHideFilesFromPortal?: boolean,
    hideUnorderedFullscriptMeds?: boolean,
    detailField?: string,
    showDownloadCallRecordings?: boolean,
    launchDosespotWebhookURL?: string,
    reverseTimeline?: boolean,
    delayedReadingIntervalInMS?: number,
    createChatRoomWithBlankUserIds?: boolean,
    showAlternateEmailsEditor?: boolean,
    excludeCareTeamFromSearch?: boolean,
    showVideoCallsOnTimeline?: boolean,
    allowOverrideEmailUniqueness?: boolean,
    endPhoneCallWhenVideoJoined?: boolean,
  },
  tickets?: {
    defaultJourneyDueDateOffsetInMS?: number | '',
    disableSnooze?: boolean,
    showCommunications?: boolean,
    showJourneys?: boolean,
    showMedications?: boolean,
    showObservations?: boolean,
    requireDueDate?: boolean,
    allowArchival?: boolean,
    returnToTicketsList?: boolean,
    dontAddToCareTeamOnTicketAssignment?: boolean,
  },
  calendar?: {
    dayStart?: {
      hour: number,
      minute: number,
      // timezone?: Timezone,
    },
    dayEnd?: {
      hour: number,
      minute: number,
      // timezone?: Timezone,
    },
    bookingStartOffset?: {
      month?: number,
      day?: number,
      hour?: number,
    },
    bookingEndOffset?: {
      month?: number,
      day?: number,
      hour?: number,
    },
    templateRequired?: boolean,
    locationRequired?: boolean,
    cancelReasons?: string[],
    copyRemindersByDefault?: boolean,
    showMakeRecurringOnProfile?: boolean,
    hideProviderTab?: boolean, // org-wide: hide the "Provider Calendar" tab in the webapp calendar
  },
  users?: {
    sessionDurationInHours?: number,
    enableResourceAccessTags?: boolean,
  },
  integrations?: {
    vitalLabOrderPhysicianOptional?: boolean,
    syncLabResultObservations?: boolean,
    athenaAppointmentSyncJITSeconds?: number,
  },
  interface?: {
    dontPersistSearches?: boolean,
    showEndusersV2?: boolean,
    showInboxV2?: boolean,
    showDialerInTopbar?: boolean,
  },
  timeTracking?: {
    enabled?: boolean,
    setAppointmentDurationOnTimeTrackClose?: boolean,
    inactivityThresholdInSeconds?: number, // when > 0: prompts on inactivity, auto-pauses (excluding idle time), and guards tab close
  }
}

export type OrganizationLimits = {
    [K in ModelName]?: number
}

export type BasicWebhook = {
  label: string,
  url: string,
  method?: 'Link' | 'POST'
}

export type TimeTrackingBillingCode = {
  billingCode: string,
  timeInMinutes: number,
  repeatable?: boolean,
  feeCents?: number,
}
export type TimeTrackingProgramForm = {
  id: string,
}
export type TimeTrackingProgram = {
  title: string,
  billingCodes: TimeTrackingBillingCode[],
  forms?: TimeTrackingProgramForm[],
  summaryFormId?: string,
}

export type SyncDirection = "Bidirectional" | "From Tellescope" | "To Tellescope"
export type AthenaFieldSync = {
  field: string,
  externalField: {
    id: string,
    options: { id: string, value: string }[]
  },
  direction: SyncDirection, 
  dateFormat?: string,
}

export type AthenaSubscription = {
  // make sure to update validator if adding new types here
  type: 'patients' | 'appointments' | 'orders' | 'chart/healthhistory/problems' | 'obepisode',
  frequencyInMinutes: number,
  lastSyncedAt: Date,
}

export type StripeKeyDetail = {
  key: string,
  title: string,
}

// One Stripe customer id per connected Stripe Custom integration, keyed by that integration's
// publishable key (Organization.stripeKeyDetails[].key / Integration.authentication.info.external_id).
// Stripe customer ids are scoped to the account that minted them, so an organization with more than
// one connected Stripe account needs one id per account for the same patient. The legacy
// Enduser.stripeCustomerId/stripeKey pair is kept alongside this list (it freezes on the first
// account linked) so existing readers, including the patient-facing billing portal, are unchanged.
export type StripeCustomerIdEntry = {
  stripeKey: string,
  customerId: string,
}

// One Chargebee customer id per (site, business entity) — Enduser.chargebeeCustomerIds. A Chargebee
// customer exists on one site and belongs to one business entity, so a patient who buys on two sites,
// or from two entities of one Multi-Business-Entity site, needs one id for each. The legacy
// Enduser.chargebeeId/chargebeeEnvironment/chargebeeBusinessEntityId triple is kept alongside (it
// freezes on the first customer linked), so existing readers are unchanged.
export type ChargebeeCustomerIdEntry = {
  environment: string, // the Chargebee site URL, as in Organization.chargebeeEnvironments
  businessEntityId?: string, // blank for the site's default entity (or a site without entities)
  customerId: string,
}

export type MetriportIntegrationDetail = {
  title: string,
  environment?: string,
}

export type ChargebeeBusinessEntity = {
  environment: string, // the matching Chargebee site URL from chargebeeEnvironments
  businessEntityId: string, // Chargebee business-entity-id sent as the chargebee-business-entity-id header
  name?: string, // optional friendly label for the dropdown
}

// for setting holiday/out of office hours with custom reply
export type OutOfOfficeBlock = {
  from: Date,
  to: Date,
  autoreplyText: string,
}

// A resolved out-of-office window for one staff user, derived from CalendarEvents with
// outOfOffice: true. Distinct from OutOfOfficeBlock above, which is org-level holiday hours.
// Deliberately minimal — a presence signal for staff coordination rather than event data, so it
// can be read across an organization without exposing appointment detail.
export type UserOutOfOffice = {
  userId: string,
  startTimeInMS: number,
  endTimeInMS: number,
}

// for self-serve email domain verification via AWS SES
export type VerifiedEmailDomain = {
  domain: string,                              // e.g., "acme-health.com"
  status: 'pending' | 'verified' | 'failed',
  createdAt: Date,
  verifiedAt?: Date,
  dkimTokens?: string[],                       // DKIM verification tokens
  mailFromDomain?: string,                     // e.g., "tellescopemail.acme-health.com"
  mailFromStatus?: 'pending' | 'verified' | 'failed',
}

export type VerifiedEmailDomainSettings = {
  maxDomains?: number,                         // Default: 1
  maxAliasesPerDomain?: number,                // Default: 100
}

export interface Organization_readonly extends ClientRecord {
  subscriptionExpiresAt: Date;
  subscriptionPeriod: number;
  lastSync?: number;
  limits?: OrganizationLimits, 
  twilioNumber?: string;
  twilioNumbers?: string[];
  stripeAccountId?: string;
  stripeIsConnected?: boolean;
  hasCustomStripe?: boolean; // non-Connect integration
  photon?: {
    organizationId: string,
    clientId: string,
    environment: string,
  }
  fromEmails?: string[],
  twilioSID?: string,
  twilioCustomerId?: string,
  outboundSMSDisabled?: boolean, // internal kill-switch for outgoing Twilio SMS, set directly in DB only
  customPortalScriptTags?: string[],
  verifiedEmailDomains?: VerifiedEmailDomain[],
  verifiedEmailDomainSettings?: VerifiedEmailDomainSettings,
  // written server-side only, when an expensive analytics calculation completes. Deliberately has no
  // entry in schema.organizations.fields, which is what keeps clients from writing it.
  cachedAnalytics?: CachedAnalyticsResult[],
}
export interface Organization_required {
  name: string;
}
export interface Organization_updatesDisabled {
  subdomain: string;
}
export interface OrganizationPlan {
  type?: string, // unique identifier of the account's plan; future: feature-flag siblings
}
/**
 * The result of an expensive analytics calculation, recorded when it finishes.
 *
 * The active patient count can take longer to compute than the client-facing request timeout, in
 * which case the caller never sees the number even though the backend produced it. Recording it
 * here lets a super admin read the value afterward instead of re-running the calculation.
 */
export type CachedAnalyticsResult = {
  key: string, // `${metric}:${fromISO}:${toISO}` — entries are upserted by this
  metric: string, // e.g. 'activeEnduserCount'
  from?: Date,
  to?: Date,
  value: number,
  computedAt: Date,
  durationMS?: number, // how long the calculation took, to gauge how close it is to timing out
}
export interface Organization extends Organization_readonly, Organization_required, Organization_updatesDisabled {
  inboxThreadsBuiltFrom?: Date | '',
  inboxThreadsBuiltTo?: Date | '',
  bedrockAIAllowed?: boolean,
  stediAllowed?: boolean, // super-admin editable only (enforced via relationship constraint); readable by all
  // Organization-wide ceilings on Stedi eligibility checks started from patient sessions (form
  // links, public forms); unset means the default. Checks run by staff are not counted.
  stediPatientChecksPerHour?: number,
  stediPatientChecksPerDay?: number,
  plan?: OrganizationPlan, // super-admin editable only (enforced via relationship constraint); readable by all
  onboardingStatus?: { [key: string]: string | boolean },
  subdomains?: string[],
  owner?: string,
  timezone?: Timezone,
  roles?: string[];
  skills?: string[];
  // Pre-defined tags offered as a dropdown when tagging an Email / SMS / Group MMS / Chat item on
  // the contact profile timeline. Free-typed tags stay allowed; with no list configured the tag
  // input behaves exactly as it did before this field existed. Root-level rather than under
  // settings.messages because nested settings lists are easy to clobber under replaceObjectFields.
  messagingTags?: string[];
  logoVersion?: number; // missing if no logo set
  faviconVersion?: number;
  themeColor?: string;
  themeColorSecondary?: string
  customPortalURL?: string,
  customPortalURLs?: string[],
  customProviderURL?: string,
  customTermsOfService?: string,
  customPrivacyPolicy?: string,
  customPolicies?: {
    url: string,
    title: string,
  }[]
  customPoliciesVersion?: string,
  requireCustomTermsOnMagicLink?: boolean,
  settings?: OrganizationSettings,
  portalSettings?: PortalSettings,
  enduserDisplayName?: string,
  parentOrganizationId?: string,
  hasCustomBusinessSubdomain?: boolean,
  callForwardingNumber?: string,
  customAutoreplyMessage?: string,
  externalCalendarEventPlaceholderTitle?: string,
  externalCalendarEventPlaceholderDescription?: string,
  customZoomEmailTemplate?: string,
  customZoomEmailSubject?: string,
  customZoomSMSTemplate?: string,
  customVoicemailText?: string,
  hasConnectedOpenAI?: boolean,
  hasConnectedHealthie?: boolean,
  hasConnectedElation?: boolean,
  hasConnectedIterable?: boolean,
  hasConnectedZendesk?: boolean,
  hasConnectedZus?: boolean,
  hasConnectedCanvas?: boolean,
  // OpenLoop Partners API — set server-side on connect/disconnect in add_api_key_integration /
  // remove_api_key_integration. Deliberately NOT in schema.ts (like hasConnectedAthena /
  // hasConnectedZus): a schema entry would let any org admin set it through the generic
  // organizations update endpoint and surface the per-form Partners checkbox with nothing connected.
  hasConnectedOpenLoop?: boolean,
  canvasURL?: string,
  healthiePortalURL?: string,
  hasConnectedCandid?: boolean,
  hasScriptSure?: boolean,
  hasConnectedVITL?: boolean, // VITL eRx — set server-side on connect; not the tryvital.io "Vital" integration
  hasConnectedPagerDuty?: boolean,
  hasConnectedSeason?: boolean,
  hasConnectedWelle?: boolean,
  hasConnectedSmartMeter?: boolean,
  hasConnectedAthena?: boolean,
  hasConnectedActiveCampaign?: boolean,
  hasConnectedEmotii?: boolean,
  hasConnectedDevelopHealth?: boolean,
  hasConnectedCustomerIO?: boolean,
  hasConnectedSuperDial?: boolean,
  hasConnectedBeluga?: boolean,
  hasConnectedMetriport?: boolean,
  hasConnectedPaubox?: boolean,
  hasConnectedBridge?: boolean,
  hasConnectedMDIntegrations?: boolean,
  hasConfiguredZoom?: boolean,
  hasTicketQueues?: boolean,
  vitalTeamId?: string,
  altVitalTeamIds?: { teamId: string, label: string }[],
  zendeskSettings?: { priorityGroups?: string[], resolutionFieldId?: string, resolutionFieldOptions?: string[], syncTagsToZendesk?: boolean }
  replyToAllEmails?: string,
  replyToEnduserTransactionalEmails?: string,
  forwardAllIncomingEmailsTo?: string,
  numCustomTypes?: number,
  ticketThreadsEnabled?: boolean, // zendesk enabled
  _groupChatsEnabled?: boolean,
  allowCreateSuborganizations?: boolean,
  allowCallerId?: boolean, // should require manual enablement by Tellescope team after explicit carve-out in BAA with customer
  enableChimePhoneDialOut?: boolean, // enables "Dial Phone" button in video calls to dial out to phone numbers
  billingOrganizationName?: string,
  billingOrganizationNPI?: string,
  billingOrganizationTaxId?: string,
  billingOrganizationAddress?: Address,
  videoCallBackgroundImage?: string,
  sendToVoicemailOOO?: boolean
  forwardingOOONumber?: string,
  onCallUserIds?: string[],
  outOfOfficeVoicemail?: PhonePlayback
  enduserProfileWebhooks?: BasicWebhook[],
  showCommunity?: boolean,
  phoneLabels?: { number: string, label: string }[];
  faxDestinations?: { label: string, number: string }[],
  faxCoverPageEnabled?: boolean,
  faxCoverPageId?: string,
  mfaxAccountId?: string,
  athenaFieldsSync?: AthenaFieldSync[]
  athenaSubscriptions?: AthenaSubscription[],
  athenaDepartments?: { id: string, timezone: Timezone }[],
  fieldsToAdminNote?: string[],
  canvasMessageSync?: {
    id: string,
    questionId: string,
  },
  canvasSyncEmailConsent?: boolean,
  canvasSyncPhoneConsent?: boolean,
  canvasStateToLocationId?: { [state: string]: string },
  dosespotClinics?: { id: string, name: string }[],
  answersSyncToPortal?: { id: string, questions: string[] }[]
  // per Healthie form type id: the question labels whose answers are stored when a locked chart
  // note syncs in. A form type with no entry stores every answer; an entry with no questions stores none.
  healthieAnswersToSync?: { id: string, questions: string[] }[]
  externalFormIdsToSync?: string[],
  // opt-in: when a Healthie note that originated as a Tellescope form is signed + locked in Healthie,
  // import the locked version as a net-new Healthie form response (capturing answers the provider
  // added in Healthie) instead of skipping it as a duplicate
  healthieImportLockedNotesFromTellescope?: boolean,
  // opt-in: remove the per-Healthie-instance scope from inbound enduser matching, so one patient who
  // exists in two connected Healthie organizations resolves to a single enduser holding one Healthie
  // reference per instance (RelatedRecord.environment = Integration.tenantId; primary stays untagged).
  // Trade-off: Healthie patient ids are per-account, so colliding ids across accounts can cross-match.
  healthieMatchAcrossIntegrations?: boolean,
  enforceMFA?: boolean,
  accountSwitchingEnabled?: boolean, // opt-in: must be true for users in this org to participate in linked-account access (as either requester or target)
  // opt-in, root organization only: the organization asserts its Okta enforces MFA, so a session that
  // signed in through Okta (UserSession.signedInVia) is not asked to enter or set up Tellescope MFA
  oktaSatisfiesMFA?: boolean,
  analyticsIframes?: {
    title: string,
    iframeURL: string,
  }[],
  stripePublicKeys?: string[],
  stripeKeyDetails?: StripeKeyDetail[],
  metriportIntegrationDetails?: MetriportIntegrationDetail[],
  additionalIterableKeys?: string[],
  healthieIntegrationIds?: string[], // tenantIds of additional Healthie integrations; maintained by integrations create/delete side effects
  defaultDoseSpotPharmacies?: { id: string, name: string }[]
  scriptSurePractices?: { id: string, name: string }[],
  scriptSureEmail?: string,
  groups?: string[],
  observationInvalidationReasons?: string[],
  observationFlagOptions?: string[], // when non-empty, staff may flag a vital reading with one of these values
  chargebeeEnvironments?: string[],
  chargebeeBusinessEntities?: ChargebeeBusinessEntity[],
  customNotificationTypes?: string[],
  hasConnectedMedplum?: boolean,
  customPortalLoginEmailSubject?: string,
  customPortalLoginEmailHTML?: string,
  customerIOFields?: string[],
  customerIOIdField?: string,
  createEnduserForms?: string[],
  // Journey containing a "Generate Patient Summary" action; enables the Regenerate button on the
  // AI Summary panel of the patient profile. Unset automatically if the journey is deleted.
  defaultSummaryJourneyId?: string,
  creditCount?: number,
  creditTrialStartedAt?: Date,
  /* ---------------------- AI credit low-balance alerts ----------------------
   * Warns an organization BEFORE its AI steps stop, instead of letting it find out at zero.
   * Both surfaces (the nav-bar banner and the emails) read `creditCount` above; nothing here
   * reports amount SPENT, which is a separate ticket.
   */
  // Alert threshold in CREDITS — the same unit as `creditCount` ($1 = 1,000,000). Unset means
  // DEFAULT_AI_CREDIT_ALERT_THRESHOLD ($10), for existing and new organizations alike: there is
  // no migration, and the default is resolved at read time.
  aiCreditAlertThreshold?: number,
  // Who the "running low" / "run out" emails go to. An organization-configured list rather than
  // every Admin, because the billing contact is frequently not a Tellescope user at all. An
  // EMPTY list alongside a stored threshold is refused by the 'AI credit alerts require at least
  // one notification recipient' relationship constraint in schema.ts, so a threshold can never be
  // silently inert. At most MAX_AI_CREDIT_ALERT_RECIPIENTS addresses (@tellescope/utilities).
  aiCreditAlertEmails?: string[],
  // Server-only "already told them about THIS episode" markers, one per level. Written only by
  // the scheduled balance check in modules/ai_credit_alerts.ts: set by its atomic claim (so two
  // checks running at once send once, not once each), BOTH cleared when a check finds the balance
  // back above the threshold, and the zero one cleared as soon as the balance is positive again —
  // which is what re-arms the alerts for the next drawdown. Root organizations only.
  // `readonly: true` + `redactions: ['all']` in schema.ts: no session may read or write them.
  aiCreditAlertLowSentAt?: Date,
  aiCreditAlertZeroSentAt?: Date,
  hasIntegrations?: string[],
  outOfOfficeHours?: OutOfOfficeBlock[],
  incomingCallDisplayFields?: string[],
  // _AIEnabled?: boolean,
  skipActivePatientBilling?: boolean,
  portalV2SchemaURL?: string,
  timeTrackingPrograms?: TimeTrackingProgram[],
  /** the program names and per-program statuses this organization offers; see OrganizationProgram.
   *  Unrelated to timeTrackingPrograms, which are billing programs. */
  programs?: OrganizationProgram[],
  belugaAutomationMappings?: BelugaAutomationMappingEntry[],
  /** Ordered routing rules for the default From number of a new outbound SMS or call; first match
   *  wins (resolve_from_phone_rule in @tellescope/utilities). Read from the ROOT organization only. */
  fromPhoneRules?: FromPhoneRule[],
}
/** Conditions on the SENDER of a message or call. An object (not a bare tag list) so further sender
 *  conditions can be added without migrating stored rules; matched only through
 *  from_phone_rule_user_condition_matches in @tellescope/utilities. */
export type FromPhoneRuleUserCondition = {
  /** blank (unset or no values) matches any sender */
  tags?: ListOfStringsWithQualifier,
}
export type FromPhoneRule = {
  phoneNumber: string,
  userCondition?: FromPhoneRuleUserCondition,
  /** blank (unset or {}) matches any patient */
  enduserCondition?: CompoundFilter<string>,
}
export type OrganizationTheme = {
  name: string,
  businessId: string,
  organizationIds?: string[],
  subdomain: string,
  themeColor?: string
  themeColorSecondary?: string
  logoURL?: string,
  customPortalURL?: string,
  faviconURL?: string,
  portalSettings?: PortalSettings & {
    html: { // must be manually set in database as security measure against injections
      scripts?: string[],
    }
  },
  customTermsOfService?: string,
  customPrivacyPolicy?: string,
  customPolicies?: Organization['customPolicies'],
  customPoliciesVersion?: string,
  requireCustomTermsOnMagicLink?: boolean,
  hasConnectedVital?: boolean,
  brandId?: string,
  portalV2SchemaURL?: string,
  /** Mirrors organization.settings.endusers.disablePublicRegistration, so the portal can hide the
   *  Register surface instead of only failing the API call. Reports the MATCHED organization, which
   *  on a sub-organization portal may differ from the root the server gate reads — accepted: the
   *  Register option stays visible there and the API answers 403. */
  disablePublicRegistration?: boolean,
  /** Mirrors organization.settings.endusers.disablePhoneLogin, so the portal's login field can read
   *  "Email" instead of "Email or Phone Number". Reports the MATCHED organization, which on a
   *  sub-organization portal may differ from the root the server gate reads — accepted: the label is
   *  cosmetic and the API still answers 403. */
  disablePhoneLogin?: boolean,
}


// Standard database models
export interface RecordInfo {
  businessId: string;
  updatedAt: Date;
  creator: string; // can technically be null in some cases (e.g. enduser creates self), todo: allow as part of type
  organizationIds?: string[];
  sharedWithOrganizations?: string[][],
  originalId?: string,
}

export interface ClientRecord extends RecordInfo { id: string }

// Ids a session scope pins itself to, substituted into the scope's route shapes server-side, or
// compared against a request's validated input where the id is not a path segment.
export interface SessionScopeContext {
  calendarEventId?: string,
  fileSecureName?: string,
  visitId?: string, // server-made, one per public form or booking visit; kept across its re-mints
}

export interface WithSessionConfinement {
  sessionScopes?: SessionScope[], // named scopes, resolved to routes server-side
  scopeContext?: SessionScopeContext,
  allowedPaths?: string[], // LEGACY — superseded by sessionScopes, honored until old tokens expire
}

export interface WithAllowedPaths extends WithSessionConfinement {}

export interface Session extends WithSessionConfinement {
  type: "user" | "enduser",
  businessId: string,
  iat: number,
  exp: number,
  requiresMFA?: boolean,
}
  
export type SessionType = "user" | "enduser"
export interface EnduserSession extends Session, Enduser {
  type: "enduser",
  passwordIsUnset?: boolean,
  denySocket?: boolean,
  fromPublicSession?: boolean,
  requiresOTP?: boolean,
}

// potentially large fields, like 'fields' and 'availability' should be left out to prevent large JWT
export interface UserSession extends Session, OrganizationLimits { // User joined with organization, access, and other details
  type: "user";
  source?: "api_key",
  id: string,
  email: string,
  businessId: string,
  organizationIds: string[],
  organization: string, // shouldn't be used anymore after migrating fully to /v1 api
  phone?: string,
  username?: string,
  orgEmail?: string,
  fname?: string,
  roles?: string[],
  lname?: string,
  displayName?: string,
  avatar?: string,
  twilioNumber?: string,
  enduserDisplayName?: string,
  subscriptionExpiresAt: Date;
  subscriptionPeriod: number;
  access: AccessPermissions;
  orgName: string;
  orgTwilioNumber: string;
  defaultTwilioNumber?: string;
  ticketThreadsEnabled?: boolean, // zendesk enabled
  fromEmail?: string,
  verifiedEmail: boolean;
  wasAutomated: boolean;
  limits?: OrganizationLimits,
  uiRestrictions?: UserUIRestrictions,
  fieldRedactions?: UserFieldRedactions,
  portalSchemaRestrictions?: PortalSchemaRestrictions,
  dashboardView?: CustomDashboardView,
  hasTicketQueues?: boolean,
  eat?: boolean, // enableAccessTags
  erat?: boolean, // enableResourceAccessTags
  lockedOutUntil?: number,
  duration?: number,
  doseSpotUserId?: string,
  availablePhoneNumbers: string[],
  availableFromEmails: string[],
  isa?: boolean,
  // When set, this session was created via account-switching. actorUserId is the user
  // who initiated the switch (e.g. A switching into B → session.id = B, session.actorUserId = A).
  actorUserId?: string,
  actorEmail?: string,
  actorBusinessId?: string,
  allowedMFAMethods?: MFAMethod[],
  // Mirrors User.switchOnly, which rides into the JWT because it is not in login_user's
  // deny-list spread. Declared here so login_user can read it back off the session shape under
  // the type checker — deciding whether to stamp requiresMFAConfiguration — instead of through
  // an `as any`, which would also accept a misspelled field name.
  switchOnly?: boolean,
  // Set only by the Okta OIDC callback, then carried by every account switch (switch-back included)
  // and every re-mint that spreads the session. Never a User field: refresh and the MFA endpoints
  // spread { ...session, ...userInDB }, so a stored value would override the claim.
  signedInVia?: 'Okta',
}

export type StateCredentialInfo = {
  state: string,
  licenseId?: string,
  expiresAt?: Date,
}

export type MonthlyRestriction = {
  // Which occurrences of this day within the month (1st, 2nd, 3rd, 4th, 5th)
  // For example: [1, 3] means "only on the 1st and 3rd occurrence of this day in the month"
  occurrences: (1 | 2 | 3 | 4 | 5)[]
}

export type CalendarEventLimit = {
  templateId: string, // calendareventtemplate.id
  otherTemplateIds?: string[], // additional template IDs that share this limit (OR logic)
  period: number, // number of days (e.g. 1 for daily, 7 for weekly)
  limit: number, // maximum number of occurrences of this template in the period
}

export type WeeklyAvailability = {
  dayOfWeekStartingSundayIndexedByZero: number,
  startTimeInMinutes: number,
  endTimeInMinutes: number,
  intervalInMinutes?: number,
  bufferStartMinutes?: number,
  active?: DateRange,
  locationId?: string, // deprecated
  locationIds?: string[],
  validTemplateIds?: string[],
  priority?: number,
  monthlyRestriction?: MonthlyRestriction,
}
export type NotificationPreference = {
  email?: boolean,
  browser?: boolean,
}
export type AccountType = string

export type UserCallRoutingBehavior = (
  ''
| 'Assigned'
| 'Unassigned'
| 'All'
)

export type MFASettings = { email?: boolean, authenticator?: boolean }

export type MFAMethod = 'email' | 'authenticator'
export const MFA_METHODS: MFAMethod[] = ['email', 'authenticator']

export interface LinkedAccount {
  id: string,
  email: string,
  orgName: string,
  fname?: string,
  lname?: string,
  requiresMFA: boolean,
}

export type LinkedAccountAccessStatus = 'pending' | 'accepted'

export interface LinkedAccountAccessEntry {
  userId: string,
  email: string,
  fname?: string,
  lname?: string,
  orgName?: string,
  status: LinkedAccountAccessStatus,
  createdAt: Date,
  // Governs only the pending-request TTL. Once status flips to 'accepted',
  // this field is preserved for audit but no longer gates anything; switching
  // is permitted indefinitely until the owner revokes.
  // Optional: entries pre-granted by an admin at user creation (invite_user's
  // linkedAccountAccessFor) are written straight to 'accepted' and never pend, so they
  // carry no expiry at all. Every entry created by request_linked_account_access still
  // sets it.
  requestExpiresAt?: Date,
}

export type LabeledField = { field: string, value: string }

export interface User_readonly extends ClientRecord {
  organization?: string 
  username?: string;
  orgEmail?: string;
  pauboxEmail?: string;
  lastActive?: Date;
  lastLogout?: Date;
  isa?: boolean,
  passwordLastChangedAt?: Date,
}
export interface User_required {  
  email: string;
}
export interface User_updatesDisabled { 
  verifiedEmail: boolean,
}
export interface User extends User_required, User_readonly, User_updatesDisabled {
  billingTags?: LabeledField[],
  defaultLocationId?: string,
  termsSigned?: Date,
  termsVersion?: string,
  externalId?: string,
  phone?: string;
  fname?: string;
  lname?: string;
  displayName?: string; // enduser-facing
  internalDisplayName?: string,
  suffixes?: string[],
  accountType?: AccountType;
  hashedInviteCode?: string,
  roles?: string[];
  avatar?: string,
  fields?: CustomFields;
  unredactedFields? : CustomFields;
  acknowledgedIntegrations?: Date,
  notificationPreferences?: {
    [index: string]: NotificationPreference,
  },
  portalSettings?: { [key: string]: string | boolean },
  // Generic bag for frontend-only per-user settings (e.g. silenceNotificationPopups).
  // Prefer adding a key here over a new typed User field. Redacted from endusers,
  // and deny-listed out of the JWT, so it is never present on req.session.
  preferences?: { [key: string]: string | boolean },
  // Per-user AI credit balance, in the SAME unit as Organization.creditCount
  // (1,000 credits = $0.001 — see TELLESCOPE_COST_PER_1000_CREDITS). When set, the two Bedrock
  // chat paths (send_message and agent_message) spend it BEFORE the organization's balance; a
  // charge larger than the remaining balance drains it and bills the remainder to the
  // organization. Super-admin-only to write (users relationship constraint in schema.ts), never
  // included in the JWT (it changes on every call — always read it from the database).
  // Other spend paths (voice/SMS agent, transcription) ignore it entirely.
  creditCount?: number,
  // Forbids the organization fallback above: when true, a charge this user's own `creditCount`
  // cannot cover is rejected (or, mid-charge, absorbed) rather than billed to the organization.
  // Auto-set, with a one-time $25 grant, on the first login of a VERIFIED sub-addressed
  // @tellescope.com account (`sebass+customername@tellescope.com`; the bare address is excluded)
  // INTO AN ORGANIZATION THAT HAS AI ENABLED (`bedrockAIAllowed`) — see
  // grantTellescopeStaffCredits in api/modules/authentication.ts. That way support staff
  // debugging inside an AI-enabled customer tenant do not spend the customer's paid balance.
  // (In a tenant with AI switched OFF nothing is granted, and the chat paths do not check that
  // flag, so a staff call there still bills the customer — carve-out documented in
  // api/modules/ai_credits.ts.)
  disableOrganizationCreditFallback?: boolean,
  notificationEmailsDisabled?: boolean,
  disableIncomingPhoneCalls?: boolean,
  disableTicketAutoAssignment?: boolean,
  ticketAssignmentPriority?: number,
  callRouting?: UserCallRoutingBehavior,
  credentialedStates?: StateCredentialInfo[],
  timezone?: Timezone,
  weeklyAvailabilities?: WeeklyAvailability[],
  calendarEventLimits?: CalendarEventLimit[],
  autoReplyEnabled?: boolean,
  twilioNumber?: string;
  availableFromNumbers?: string[],
  availableFromEmails?: string[],
  hashedPass?: string,
  pushNotificationIosTokens?: string[],
  pushNotificationFirebaseTokens?: string[],
  pushNotificationDestinations?: string[],
  drChronoId?: string,
  canvasId?: string,
  medplumId?: string,
  athenaId?: string,
  zoomId?: string,
  zendeskId?: number,
  tags?: string[],
  emailSignature?: string,
  specialties?: string[],
  bio?: string,
  fromEmail?: string,
  TIN?: string,
  NPI?: string,
  DEA?: string,
  voicemailPlayback?: PhonePlayback | {},
  mfa?: MFASettings,
  skills?: string[];
  careTeamRole?: string, // Role displayed in care team (e.g., Canvas), falls back to roles[0]
  lockedOutUntil?: number, // -1 => not locked out, 0 => locked out indefinitely, > 0 => locked out until unix time in MS
  invalidateSessionsBefore?: Date, // user JWTs issued at or before this time are rejected by is_logged_in (mirrors Enduser.invalidateSessionsBefore)
  failedLoginAttempts?: number, // track failed login attempts for automatic lockout
  failedMFAAttempts?: number, // wrong second-factor codes in a row; ten apply the failedLoginAttempts lock
  elationUserId?: number,
  iOSBadgeCount?: number,
  doseSpotUserId?: string,
  scriptSurePrescriberId?: string,
  isScriptsureProvider?: boolean,
  url?: string,
  requiresMFAConfiguration?: boolean,
  templateFields?: LabeledField[]
  dashboardView?: CustomDashboardView,
  hideFromCalendarView?: boolean,
  requireSSO?: string[],
  // Account is reachable only by account-switching from a linked account: password login,
  // registration and password reset are all refused for it. Set by invite_user when an admin
  // provisions a user with no invite email; adminOnly to update thereafter (like requireSSO).
  switchOnly?: boolean,
  allowedMFAMethods?: MFAMethod[],
  linkedAccountAccess?: LinkedAccountAccessEntry[],
}

export type Preference = 'email' | 'sms' | 'call' | 'chat'
export type CustomField  = string | number | object | {
  value: string | object;
  title?: string;
  description?: string;
}
export type CustomFields = Indexable<boolean | null | string | CustomField>;

export type GenericQuantityWithUnit = {
  value: number | string,
  unit: string,
}

export interface EnduserEngagementTimestamps{
  // important convenention that these fields start with "recent", as that ensures new fields are automatically copied to records of deleted endusers for billing purposes
  recentFormSubmittedAt?: Date,
  recentEventBookedAt?: Date, // should cover video calling
  recentOutboundCallAt?: Date,
  recentInboundCallAt?: Date,
  recentOutboundChatAt?: Date,
  recentInboundChatAt?: Date,
  recentOutboundSMSAt?: Date,
  recentInboundSMSAt?: Date,
  recentOutboundEmailAt?: Date,
  recentInboundEmailAt?: Date,
  recentOutboundGroupMMSAt?: Date,
  recentInboundGroupMMSAt?: Date,
  recentActivityAt?: Date,
}

export type StripeSubscriptionStatus = 'active' | 'trialing' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'canceled' | 'unpaid'
export type StripeSubscription = {
  status: StripeSubscriptionStatus,
}

export type ScheduledJourney = {
  journeyId: string,
  addAt: Date,
}

export type EnduserRelationship = {
  type: (
    'Parent' | 'Child' | 'Spouse' | 'Partner' | 'Sibling' | 'Grandparent' | 'Grandchild'
    | 'Caregiver' | 'Caretaker' | 'Care Recipient'
    | 'Power of Attorney' | 'Power of Attorney For'
    | "Emergency Contact"  | "Emergency Contact For"
    | "Care Partner"
    | 'Relates To' 
    | "Referring Provider"
    | "Referred Patient"
  )
  id: string,
}
export type Language = {
  displayName: string,
  iso6391: string,
}


export type InsuranceRelationship = (
  "Spouse" |
  "Grandfather or Grandmother" |
  "Grandson or Grandaughter" |
  "Nephew or Niece" |
  "Foster Child" |
  "Ward of the Court" |
  "Stepson or Stepdaughter" |
  "Self" |
  "Child" |
  "Employee" |
  "Unknown" |
  "Handicapped/Dependent" |
  "Sponsored Dependent" |
  "Dependent of Minor Dependent" |
  "Significant Other" |
  "Mother" |
  "Father" |
  "Emancipated Minor" |
  "Organ Donor" |
  "Cadaver Donor" |
  "Injured Plaintiff" |
  "Child Where Insured Has No Financial Responsibility" |
  "Life Partner" |
  "Other Relationship"
)

export type EnduserInsurance = {
  memberId?: string,
  payerId?: string,
  payerName?: string,
  cardFront?: string,
  cardBack?: string,
  // eligible?: boolean,
  eligibility?: string,
  status?: string,
  eligibilityRanAt?: Date,
  coverageId?: string,
  requestId?: string,
  relationship?: InsuranceRelationship,
  relationshipDetails?: {
    fname?: string,
    lname?: string,
    gender?: TellescopeGender,
    dateOfBirth?: string,
    // address?: Partial<Address>, // optional for candid
    // phone?: string, // not needed yet
    // email?: string, // not needed yet
  },
  payerType?: string, // for Healthie
  groupNumber?: string,
  planName?: string,
  startDate?: string,
  // Insurance authorization fields
  authorizationStartDate?: string,     // Healthie InsuranceAuthorization.start_on
  authorizationEndDate?: string,        // Healthie InsuranceAuthorization.end_on
  track?: string,                       // Healthie InsuranceAuthorization.unit_type (units/visits/hours)
  visitsAuthorized?: number,            // Healthie InsuranceAuthorization.visits_authorized
  visitsUsed?: number,                  // Healthie InsuranceAuthorization.visits_used
  procedureCodes?: string[],            // Healthie Policy.cpt_codes_policies[].code
  diagnosisCodes?: string[],            // Healthie Policy.icd_codes_policies[].code
  // Internal Healthie sync fields
  healthieAuthorizationId?: string,     // Healthie InsuranceAuthorization ID
  healthiePolicyId?: string,            // Healthie Policy ID (links auth + codes to policy)
}

export type Pharmacy = {
  npi?: string,
  ncpdpId: string,
  businessName: string,
  primaryTelephone: string,
  addressLine1?: string,
  city?: string,
  stateProvince?: string,
  postalCode?: string,
}

export type EnduserDevice = {
  title: string,
  id: string,
  gatewayId?: string,
  disabled?: boolean,
  archivedAt?: Date | '',
}

// a program association on a child record (observation, order, ...). An object rather than a bare
// string so per-record program detail can be added later without a breaking type change
export type RecordProgram = {
  name: string,
}
export type EnduserProgram = {
  name: string,
  deviceIds?: string[], // ids matching Enduser.devices[].id
  status?: string, // one of the statuses Organization.programs configures for this program name
}
/** A program an organization offers, and the statuses a patient's enrollment in it may be in.
 *
 *  This is the registry the Programs editor and the Programs condition key select from — neither offers
 *  free text. It is NOT a constraint on what is stored: Enduser.programs, EnduserObservation.programs
 *  and EnduserOrder.programs stay writable by any API client, so a name or status that is not listed
 *  here can still reach the database, and the UI surfaces those as unconfigured rather than hiding them.
 *
 *  Names are matched EXACTLY (case-sensitive, never trimmed) by the Programs condition key, the saved V2
 *  Mongo filters, and the Vital Update / Order Status Equals triggers. Renaming a program here does not
 *  migrate any of them. */
export type OrganizationProgram = {
  name: string,
  statuses?: string[],
}

export type EnduserDiagnosis = {
  id?: string, // if created in Tellescope
  createdAt?: Date,
  externalId?: string,
  active?: boolean,
  start?: string,
  end?: string,
  code?: string,
  display?: string,
  source?: string,
  references?: RelatedRecord[],
}

export type RecentViewer = {
  id: string,
  at: Date,
}
export type TellescopeGender = "Male" | "Female" | "Other" | "Unknown"
export interface Enduser_readonly extends UserActivityInfo, ClientRecord, EnduserEngagementTimestamps {
  lastCommunication?: Date;
  recentMessagePreview?: string;
  hashedPassword: string;
  stripeCustomerId?: string,
  customStripeCustomerId?: string,
  stripeSubscription?: StripeSubscription,
  _dateOfBirth?: Date,
  _age?: number,
  // _ageDecade?: number,
  mergedIds?: string[],
  _updateKey?: string,
  passwordLastChangedAt?: Date,
}
export interface Enduser_required {}
export interface Enduser_updatesDisabled {
}
export interface Enduser extends Enduser_readonly, Enduser_required, Enduser_updatesDisabled {
  invalidateSessionsBefore?: Date,
  references?: RelatedRecord[],
  recentViewers?: RecentViewer[],
  healthie_dietitian_id?: string,
  healthieIntegrationId?: string, // matches Integration.tenantId of an additional Healthie integration; unset/'' resolves to the primary (untagged) integration
  unsubscribePhone?: boolean; // on AWS STOP reply
  externalId?: string;
  humanReadableId?: string;
  displayName?: string,
  lockId?: string;
  email? : string;
  alternateEmails?: string[],
  emailConsent? : boolean;
  phone? : string; // cell phone
  alternatePhones?: string[],
  landline?: string;
  phoneConsent? : boolean;
  fname? : string;
  mname? : string;
  lname? : string;
  suffix?: string;
  journeys?: Indexable<string>;
  scheduledJourneys?: ScheduledJourney[],
  tags? : string[];
  unredactedTags? : string[];
  fields? : CustomFields;
  unredactedFields? : CustomFields;
  preference? : Preference;
  assignedTo? : string[];
  primaryAssignee?: string, // defaults to assignedTo[0]
  avatar?: string,
  unread?: boolean,
  termsSigned?: Date,
  termsVersion?: string,
  timezone?: Timezone,
  dateOfBirth?: string;
  gender?: TellescopeGender; // really used for sex assigned at birth
  genderIdentity?: string; // gender identity (not sex)
  pronouns?: string,
  height?: GenericQuantityWithUnit,
  weight?: GenericQuantityWithUnit;
  dailyCalorieTarget?: number,
  dailyProteinTarget?: number,
  dailyCarbTarget?: number,
  dailyFatTarget?: number,
  dailyFiberTarget?: number,
  dailyWaterTarget?: number,
  source?: string,
  usingV1SMS?: boolean, // this was never used in practice, don't use
  addressLineOne?: string,
  addressLineTwo?: string,
  city?: string,
  state?: string,
  zipCode?: string,
  zipPlusFour?: string,
  lastAutoreplySentAt?: Date,
  unsubscribedFromPortalChatNotifications?: boolean,
  triggeredEvents?: Record<string, number>
  relationships?: EnduserRelationship[]
  customTypeId?: string,
  language?: Language,
  triggerIds?: string[],
  markedReadAt?: Date | '',
  markedUnreadAt?: Date | '',
  note?: string,
  noteIsFlagged?: boolean,
  mfa?: MFASettings,
  lastZendeskSyncAt?: Date,
  accessTags?: string[],
  unsubscribedFromMarketing?: boolean,
  unsubscribedFromPhones?: string[],
  insurance?: EnduserInsurance,
  insuranceSecondary?: EnduserInsurance,
  bookingNotes?: { bookingPageId: string, note: string }[]
  devices?: EnduserDevice[],
  programs?: EnduserProgram[],
  salesforceId?: string,
  athenaPracticeId?: string,
  athenaDepartmentId?: string,
  vitalTriggersDisabled?: boolean,
  defaultFromPhone?: string,
  defaultFromEmail?: string,
  useDefaultFromEmailInAutomations?: boolean,
  useDefaultFromPhoneInAutomations?: boolean,
  stripeCustomerId?: string,
  stripeKey?: string,
  stripeCustomerIds?: StripeCustomerIdEntry[],
  lastDoseSpotSyncAt?: Date,
  lastVITLSyncAt?: Date, // last successful push of this enduser to VITL (server-written only)
  diagnoses?: EnduserDiagnosis[]
  lockedFromPortal?: boolean,
  chargebeeEnvironment?: string,
  chargebeeId?: string,
  chargebeeBusinessEntityId?: string,
  chargebeeCustomerIds?: ChargebeeCustomerIdEntry[],
  healthieSyncError?: string,
  lastSuperdialEligibilityCheckAt?: Date,
  superdialEligibilityResponse?: string,
  eligibleForAutoMerge?: boolean,
  preferredPharmacy?: Pharmacy,
  aiSummary?: string, // AI-generated patient profile summary (e.g. from the Generate Patient Summary journey action)
  aiSummaryUpdatedAt?: Date,
  // AI agent conversations (Start AI Conversation journey action). One entry per
  // (channel, source, destination) pairing, updated in place — an active entry means inbound
  // messages on that pairing are answered by the AI instead of the out-of-office autoreply.
  aiConversations?: EnduserAIConversation[],
  // unsubscribedFromEmail?: boolean,
  // unsubscribedFromSMS?: boolean,
}

export type EnduserAIConversation = {
  channel: 'SMS', // v1: SMS only
  aiConversationId: string, // the ai_conversations transcript/billing record
  source: string, // our number (inbound body.To)
  destination: string, // the enduser number in the conversation (inbound body.From)
  active: boolean,
  startedAt: Date,
  endedAt?: Date,
  endedReason?: string, // 'outcome' | 'staff-takeover' | 'unsubscribed' | 'expired' | 'max-turns' | 'credit-cap' | 'superseded' | 'error'
  journeyId?: string,
  automationStepId?: string, // the startAIConversation step — outcome events reference it
}

export interface EnduserCustomType_readonly extends ClientRecord {}
export interface EnduserCustomType_required {
  title: string,
}
export interface EnduserCustomType_updatesDisabled {}
export interface EnduserCustomType extends EnduserCustomType_readonly, EnduserCustomType_required, EnduserCustomType_updatesDisabled {
  builtinFields?: EnduserBuiltInField[];
  customFields?: CustomEnduserField[];
  createEnduserForms?: string[];
}

export interface EnduserStatusUpdate_readonly extends ClientRecord {} 
export interface EnduserStatusUpdate_required {
  enduserId: string,
  journeyId: string,
  status: string,
}
export interface EnduserStatusUpdate_updatesDisabled {}
export interface EnduserStatusUpdate extends EnduserStatusUpdate_readonly, EnduserStatusUpdate_required, EnduserStatusUpdate_updatesDisabled {}

export interface EnduserMedication_readonly extends ClientRecord {} 
export interface EnduserMedication_required {
  enduserId: string,
  title: string,
}
export interface EnduserMedication_updatesDisabled {}
export interface EnduserMedication extends EnduserMedication_readonly, EnduserMedication_required, EnduserMedication_updatesDisabled {
  source?: string,
  externalId?: string,
  references?: RelatedRecord[],
  calendarEventId?: string,
  prescribedBy?: string,
  prescribedAt?: Date | '',
  prescriberName?: string,
  startedTakingAt?: Date | '',
  stoppedTakingAt?: Date | '',
  rxNormCode?: string,
  ndc?: string, // National Drug Code
  fdbCode?: string,
  dispensing?: {
    quantity: number,
    unit?: string,
  },
  dosage?: {
    value: string,
    unit: string,
    description?: string,
    quantity?: string,
    frequency?: string,
    frequencyDescriptor?: string,
  },
  notes?: string,
  pharmacyName?: string,
  pharmacyId?: string,
  orderStatus?: string,
  externalOrderId?: string,  // Customer's external order reference (e.g., Shopify order ID, Salesforce case ID)
  reasonForTaking?: string,
  directions?: string,
  allergyNote?: string,

  // Medication status (e.g., 'draft', 'pending', 'active', 'Prescribed')
  status?: string,
  protocol?: string,
  category?: string, // sourced from upstream prescribing integrations (e.g. Beluga RX_WRITTEN)
  scriptSureDraft?: {
    prescriptionRouteId?: string,    // Optional reference to PrescriptionRoute used
    drugId?: string,                  // ScriptSure drug ID
    orderId?: string,                 // ScriptSure pending order ID
    refills?: number,
    duration?: number,
    quantity?: number,                // For drugs
    sig?: string,                     // Dosing instructions
    // Compound-specific fields
    compoundQuantity?: number,
    compoundQuantityQualifier?: string,
    pharmacyNote?: string,            // Note to pharmacy
    controlledSubstance?: ControlledSubstanceCode, // DEA schedule (MED_REF_DEA_CD)
  },
}

export const FORM_INGESTION_API_KEY_SCOPE = 'form-ingestion' as const
export const API_KEY_SCOPES = [FORM_INGESTION_API_KEY_SCOPE] as const
export type APIKeyScope = typeof API_KEY_SCOPES[number]

/**
 * Confinement scopes for limited-purpose SESSIONS (video links, public forms, booking pages, ics
 * links). Each name resolves server-side to a fixed set of method+path grants.
 *
 * Distinct from APIKeyScope above, and NOT interchangeable — note the inverted empty-array
 * semantics: `scopes: []` on an API key means unrestricted, whereas a session confined to no scopes
 * reaches nothing. The route table is intentionally backend-only; only the names are public.
 */
export const SESSION_SCOPES = [
  'video-join-link',
  'video-start-link',
  'public-form',
  'appointment-booking',
  'ics-download',
  'embeddables-token',
  'portal-preview',
  'file-download-link',
  'file-download-shared-link',
] as const
export type SessionScope = typeof SESSION_SCOPES[number]

export interface APIKey_readonly extends ClientRecord {
  hashedKey: string, // stored as hash
  key?: string, // deprecated
  approvedBusinessIds?: string[], // org IDs this key can target via header
  scopes?: APIKeyScope[], // non-empty ⇒ key ONLY authenticates its scoped endpoints (currently just the form-ingestion webhook)
}
export interface APIKey_required {
  // Optional, user-supplied label describing what the key is for (e.g. "Billing export script").
  // Non-PHI free text. Lives in the _required bucket because it is the only mutable field bucket —
  // _readonly and _updatesDisabled both block writes, and description is the one editable field on
  // this model. Set after creation via the api_keys update action (or update_organization_api_key
  // for an admin editing another user's key); the create action deliberately does not accept it.
  description?: string,
}
export interface APIKey_updatesDisabled {}
export interface APIKey extends APIKey_readonly, APIKey_required, APIKey_updatesDisabled {}

export interface EngagementEvent_readonly extends ClientRecord {}
export interface EngagementEvent_required {
  enduserId: string,
  type: string,
  significance: number,
}
export interface EngagementEvent_updatesDisabled {
  enduserId: string,  
}
export interface EngagementEvent extends EngagementEvent_readonly, EngagementEvent_required, EngagementEvent_updatesDisabled {  
  timestamp: Date,
  fields? : CustomFields;
}

export type TicketsReports = {
  'default': { 
    type: 'default',
    data: {
      open: {
        title: string,
        count: number,
        unassignedCount: number,
        overdueCount: number,
      }[],
      closed: {
        title: string,
        count: number,
        unassignedCount: number,
        overdueCount: number,
        averageTimeToCloseInMS: number,
      }[],
    }
  },
  'by-user': { 
    type: 'by-user',
    data: {
      open: {
        userId: string,
        count: number,
        unassignedCount: number,
        overdueCount: number,
      }[],
      closed: {
        userId: string,
        count: number,
        unassignedCount: number,
        overdueCount: number,
        averageTimeToCloseInMS: number,
      }[],
      closedForReason: {
        userId: string,
        reason: string,
        count: number,
        averageTimeToCloseInMS: number,
      }[],
    }
  },
}
export type TicketsReportType = keyof TicketsReports
export type TicketsReport = TicketsReports[TicketsReportType]

export type ReportQuery = {
  range?: DateRange,
  groupBy?: string,
  createdAtBuckets?: Date[],
  mmddyyyyRangeField?: string,
}
export type ReportQueries = Record<string, ReportQuery>
export type Report = Record<string, { count: number, _id: null | string | string[], ids?: string[] }[]>

export type FormResponsesReportQuery = ReportQuery & {
  submittedAtRange?: DateRange,
  submittedAtBuckets?: Date[],
  answers?: string[],
}
export type FormResponsesReportQueries = Record<string, FormResponsesReportQuery>
export type FormResponsesReport = Report

export type PhoneCallsReportQuery = ReportQuery & {}
export type PhoneCallsReportQueries = Record<string, PhoneCallsReportQuery>
export type PhoneCallsReport = Record<string, { count: number, callDurationInSeconds: number, waitTimeInSeconds: number, _id: null | string | string[] }[]>

export type EnduserReportQuery = ReportQuery & {
  activeSince?: Date,
  fields?: { field: string, value: string }[]
  filter?: any,
  // hasSubmittedForms?: {
  //   formIds?: string[],
  //   range?: DateRange,
  // },
  // hasNotSubmittedForms?: {
  //   formIds?: string[],
  //   range?: DateRange,
  // },
  // hasAppointment?: {
  //   range?: DateRange,
  // },
  // hasInboundSMS?: {
  //   range?: DateRange,
  // },
  // hasInboundEmail?: {
  //   range?: DateRange,
  // },
  // hasInboundChat?: {
  //   range?: DateRange,
  // },
  // hasInboundCall?: {
  //   range?: DateRange,
  // },
  // hasEngaged?: {
  //   range?: DateRange,
  //   omitFormResponses?: boolean,
  //   formIds?: string[],
  // },
}
export type EndusersReportQueries = Record<string, EnduserReportQuery>
export type EndusersReport = Report

export type JourneyStatistics = {
  steps: Record<string, { count: number, activeCount: number, finishedCount: number, errorCount: number, cancelledCount: number, opens?: number, clicked?: number }>,
}
// 'steps' returns per-step counts only, skipping the expensive email/sms engagement aggregations
export type JourneyStatisticsMetric = 'steps' | 'engagement'

export type FormStatistics = {
  fields: Record<string, { count: number }>,
}

export type JourneyStatePriority = "Disengaged" | "N/A" | "Engaged"

export interface JourneyState { // info needed to create a state
  name: string;
  priority: JourneyStatePriority; // may still include High/Medium/Low as old states
  requiresFollowup?: boolean; // missing => false
  description?: string;
}

export interface Journey_readonly extends ClientRecord {}
export interface Journey_updatesDisabled {}
export interface Journey_required {
  title: string;
}
export interface Journey extends Journey_readonly, Journey_required, Journey_updatesDisabled {
  accessTags?: string[],
  defaultState: string;
  states: JourneyState[];
  description?: string;
  onIncomingEnduserCommunication?: 'Remove' | ''
  tags?: string[]
  archivedAt?: Date | '',
}

export interface TextCommunication extends WithLinkOpenTrackingIds {
  automationStepId?: string, 
  templateId?: string,
  calendarEventId?: string,
}

export type EmailEncoding = '' | 'base64'

export interface Email_readonly extends ClientRecord {
  delivered: boolean; 
  threadId: string; 
  source: string; // email address of sender
  linkOpens?: { [index: number]: Date };
  openedAt?: Date;
  textEncoding?: EmailEncoding,
  htmlEncoding?: EmailEncoding,
  numForms?: number,
  s3id: string | null,
  error?: string,
}
export interface Email_required {
  enduserId: string | null;
  subject: string; 
  textContent: string; 
}
export interface Email_updatesDisabled {
  HTMLContent?: string;
  messageId?: string;
  inbound?: boolean;
  logOnly?: boolean,
  timestamp?: Date,
  journeyId?: string,
}
export interface Email extends Email_required, Email_readonly, Email_updatesDisabled, TextCommunication {
  replyToTemplateId?: string,
  userId: string; // not actually required on create
  hiddenFromTimeline?: boolean,
  isAutoreply?: boolean,
  replyTo?: string | null;  
  isBounce?: boolean,
  via?: string,
  readBy?: { [index: string] : Date | '' };
  journeyContext?: JourneyContext,
  sendAt?: Date | '',
  pinnedAt?: Date | '',
  isDraft?: boolean,
  attachments?: ChatAttachment[]
  syncedAt?: Date, // helps to indicate whether an outbound email was sent via Tellescope or Synced back from external source
  cc?: string[],
  fromEmailOverride?: string,
  scheduledFromEmail?: string,
  ticketIds?: string[],
  alternateToAddress?: string,
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
  suggestedReply?: string,
  // set when suggestedReply was AI-drafted (e.g. the generateSuggestedReply journey action), so the
  // composer can label it. suggestedReply alone can't imply AI — any API caller may set it.
  suggestedReplyIsAIGenerated?: boolean,
  tags?: string[],
  batchId?: string,
  isMarketing?: boolean,
  destination?: string[],
  assignedTo?: string[],
  canvasId?: string,
  discussionRoomId?: string,
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
  relatedContactId?: string,
  copyOf?: string,
  archivedAt?: Date | '',
  trashedAt?: Date | '',
  // sentAt: string, // only outgoing
}

export interface SMSMessage_readonly extends ClientRecord {
  delivered: boolean, 
  internalMessageId?: string,
  linkOpens?: { [index: number]: Date };
  price?: string,
  priceUnit?: string,
  numForms?: number,
  error?: string,
  images?: {
    url: string,
    type: string,
  }[]
}
export interface SMSMessage_required {
  enduserId: string, 
  message: string, 
}
export interface SMSMessage_updatesDisabled {
  inbound: boolean, 
  newThread: boolean, 
  logOnly?: boolean,
  journeyId?: string,
}
export interface SMSMessage extends SMSMessage_readonly, SMSMessage_required, SMSMessage_updatesDisabled, TextCommunication, WithLinkOpenTrackingIds {
  hiddenFromTimeline?: boolean,
  autoResolveToFrom?: boolean,
  isAutoreply?: boolean,
  userId?: string, // defaults to self, but should allow future options to send as other user
  readBy?: { [index: string] : Date | '' };
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
  error?: string,
  journeyContext?: JourneyContext,
  sendAt?: Date | '',
  pinnedAt?: Date | '',
  isDraft?: boolean,
  timestamp?: Date,
  ticketIds?: string[],
  suggestedReply?: string,
  suggestedReplyIsAIGenerated?: boolean, // see Email.suggestedReplyIsAIGenerated
  phoneNumber?: string,
  enduserPhoneNumber?: string,
  tags?: string[],
  batchId?: string,
  replyToTemplateId?: string,
  assignedTo?: string[],
  templatedMessage?: string,
  // AI translations of the message body, keyed by language code (inbound messages, Timeline)
  translations?: Translations<'message'>,
  canvasId?: string,
  discussionRoomId?: string,
  mediaURLs?: string[],
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
  relatedContactId?: string,
  copyOf?: string,
  archivedAt?: Date | '',
  trashedAt?: Date | '',
  // usingPublicNumber?: boolean, // flagged on outgoing messages from public number
  // sentAt: string, // only outgoing
}
export type ChatRoomType = 'internal' | 'external' | 'Group Chat'

export interface ChatRoom_readonly extends ClientRecord {
  recentMessage?: string,
  recentEnduserMessage?: string,
  recentSender?: string,
  numMessages: number,
}
export type ChatRoomUserInfo = {
  unreadCount: number
  markedUnread?: boolean,
}
export interface ChatRoom_required {}
export interface ChatRoom_updatesDisabled {}
export interface ChatRoom extends ChatRoom_readonly, ChatRoom_required, ChatRoom_updatesDisabled {
  recentMessageSentAt?: number,
  recentEnduserMessageSentAt?: number,
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
  description?: string;
  type?: ChatRoomType; 
  userIds?: string[];
  title?: string
  topic?: string;
  topicId?: string;
  enduserIds?: string[];
  ticketId?: string; // for connecting with a related ticket
  endedAt?: Date | '';
  tags?: string[];
  infoForUser?: {
    [index: string]: ChatRoomUserInfo,
  },
  aboutEnduserId: string,
  pinnedAt?: Date | '',
  /**
   * Per-user mute state for team chats, keyed by the muting user's id: a Date when muted, '' when
   * un-muted (an un-mute writes '' rather than deleting the key, so a per-key $set can never
   * clobber another member's concurrent mute). A user may only write their own key.
   */
  mutedBy?: Indexable<Date | ''>,
  fields?: Indexable<string | CustomField>,
  suggestedReply?: string,
  suggestedReplyIsAIGenerated?: boolean, // see Email.suggestedReplyIsAIGenerated
  assignedTo?: string[],
  discussionRoomId?: string,
  identifier?: string,
  source?: string,
  externalId?: string,
  emoji?: string,
  references?: RelatedRecord[] // internal, for storing built-in integrations info
  journeyId?: string,
  archivedAt?: Date | '',
  trashedAt?: Date | '',
  groupMentions?: string[],
}

export type ChatAttachmentType = 'image' | 'video' | 'file' | string 
export type ChatAttachment = {
  type: ChatAttachmentType,
  name?: string,
  secureName: string,
}

export type GenericAttachment = {
  type: string,
  fileId: string,
  displayName: string,
  secureName: string,
}

export interface ChatMessage_readonly extends ClientRecord {
  linkOpens?: { [index: number]: Date };
}
export interface ChatMessage_required {
  roomId: string; 
  message: string;
}
export interface ChatMessage_updatesDisabled {
  roomId: string; 
  replyId?: string | null; // to support threaded replies to a specific root message
}
export interface ChatMessage extends ChatMessage_readonly, ChatMessage_required, ChatMessage_updatesDisabled, TextCommunication {
  senderId: string | null;
  html?: string,
  readBy?: { [index: string] : Date | '' };
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
  attachments?: ChatAttachment[]
  timestamp?: Date,
  ticketIds?: string[],
  tags?: string[],
  mentions?: string[],
  userId?: string,
  enduserId?: string,
  canvasId?: string,
  isAutoreply?: boolean,
  quote?: string[],
  references?: RelatedRecord[] // internal, for storing built-in integrations info
  sendAt?: Date | '',
  isDraft?: boolean,
  journeyId?: string,
  source?: string,
}

export type MessageTemplateType = 'enduser' | 'Reply' | 'team'  // default to 'enduser'
export type MessageTemplateMode = 'html' | 'richtext'
export interface MessageTemplate_readonly extends ClientRecord {}
export interface MessageTemplate_required {
  title: string;
  subject: string;
  message: string;
}
export interface MessageTemplate_updatesDisabled {}
export interface MessageTemplate extends MessageTemplate_readonly, MessageTemplate_required, MessageTemplate_updatesDisabled {
  accessTags?: string[],
  html: string;
  type?: MessageTemplateType;
  editorState?: string
  mode?: MessageTemplateMode,
  embeddingHash?: string,
  isMarketing?: boolean,
  forChannels?: string[],
  forRoles?: string[],
  forEntityTypes?: string[],
  forUserTags?: ListOfStringsWithQualifier,
  hideFromCompose?: boolean,
  tags?: string[],
  archivedAt?: Date | '',
  mmsAttachmentURLs?: string[],
}

export interface MessageTemplateSnippet_readonly extends ClientRecord {}
export interface MessageTemplateSnippet_required {
  key: string,
  value: string
}
export interface MessageTemplateSnippet_updatesDisabled {}
export interface MessageTemplateSnippet extends MessageTemplateSnippet_readonly, MessageTemplateSnippet_required, MessageTemplateSnippet_updatesDisabled {
  // when set, this snippet is the override used for recipients matching the given PortalBranding.
  // falsy (absent or '') means the snippet applies to all brands
  brandId?: string,
}

export interface File_readonly extends ClientRecord {
  secureName: string,
  publicRead?: boolean, // NOT FOR ENDUSER-wide ACCESS. in portal set on prepare_file_upload and cannot be changed without messing up assumptions in access
  viewsById?: Record<string, {
    recentlyViewedAt: Date,
    type: 'user' | 'enduser'
  }>,
  externalId?: string,
  timestamp?: Date,
  confirmedAt?: Date,
  fromPublicSession?: boolean, // uploaded by a public (not signed-in) patient session, e.g. a public form; set by the server
}
export interface File_required {
  name: string;
  type?: string; // optional to account for integrations that may not sync this field
  size: number;
}
export interface File_updatesDisabled {}
export interface File extends File_readonly, File_required, File_updatesDisabled, EnduserPortalVisibility {
  accessTags?: string[],
  enduserId?: string;
  formResponseId?: string,
  pushedToClientPortal?: boolean,
  hiddenFromEnduser?: boolean,
  source?: string,
  isCalledOut?: boolean,
  // ocrResult?: string,
  ocrType?: string,
  references?: RelatedRecord[] // internal, for storing built-in integrations info
  tags?: string[],
}


export type TicketActionBuilder <T, I> = { type: T, info: I, optional?: boolean, completedAt?: Date | '' }
export type TicketActions = {
  "Complete Form": TicketActionBuilder<'Complete Form', { formId: string, formResponseId?: string, bulkForEvent?: boolean, }>,
  "Create Prescription": TicketActionBuilder<'Create Prescription', { }>,
  "Send SMS": TicketActionBuilder<'Send SMS', { templateId: string, smsId?: string, bulkForEvent?: boolean }>,
  "Send Email": TicketActionBuilder<'Send Email', { templateId: string, emailId?: string }>,
  "Send Chat": TicketActionBuilder<'Send Chat', { templateId: string, chatId?: string, chatRoomId?: string, enableChatReply?: boolean }>,
}
export type TicketActionType = keyof TicketActions
export type TicketAction = TicketActions[TicketActionType]

export type TicketSnooze = {
  at: Date,
  until: Date,
  reason?: string,
}

export type RoundRobinAssignmentInfo = {
  id: string,
  key: string,
  timestamp: number,
  userId: string,
}

export type TicketReminder = { 
  msBeforeDueDate: number,
  queueId?: string,
  didRemind?: boolean,
}
export interface Ticket_readonly extends ClientRecord {
  source?: string,
  externalId?: string,
  references?: RelatedRecord[] // internal, for storing built-in integrations info
  nextReminderInMS?: number,
}
export interface Ticket_required {
  title: string;
}
export interface Ticket_updatesDisabled {}
export interface Ticket extends Ticket_readonly, Ticket_required, Ticket_updatesDisabled {
  disableEditTitle?: boolean,
  queueId?: string,
  dequeuedAt?: Date | '',
  dequeuedFrom?: string, // for reporting later without affecting access permissions
  enduserId?: string;
  closedAt?: Date | '';
  closedBy?: string,
  closedForReason?: string;
  closeReasons?: string[];
  automationStepId?: string;
  dueDateInMS?: number | null;
  message?: string;
  type?: string;
  owner?: string;
  skipCareTeamAssignment?: boolean,
  skillsRequired?: string[];
  chatRoomId?: string;
  priority?: number;
  stage?: string,
  blockerDescription?: string,
  index?: number,
  carePlanId?: string,
  journeyId?: string,
  hiddenFromTickets?: boolean,
  htmlDescription?: string,
  formResponseIds?: string[],
  purchaseId?: string,
  actions?: TicketAction[]
  closeOnFinishedActions?: boolean,
  remindAt?: Date | '',
  reminderSilencedAt?: Date | '',
  reminderLockId?: string,
  relatedRecords?: RelatedRecord[],
  attachments?: ChatAttachment[],
  rootTicketId?: string,
  parentTicketId?: string,
  timeToCloseInMS?: number,
  snoozes?: TicketSnooze[],
  requireConfirmation?: boolean,
  reminders?: TicketReminder[],
  preserveContext?: boolean,
  phoneCallId?: string,
  smsId?: string,
  emailId?: string,
  calendarEventId?: string,
  calendarEventTitle?: string,
  calendarEventStartTimeInMS?: number,
  observationId?: string,
  tags?: string[],
  restrictByState?: string,
  restrictByTags?: string[],
  restrictByTagsQualifier?: ListQueryQualifier,
  archiveReason?: string,
  contextFormIds?: string[],
  contextContentIds?: string[],
  triggerFileId?: string,
  orderId?: string,
  contextEnduserFields?: string[],
  isTodo?: boolean,
  databaseRecordId?: string,
  databaseRecordCreator?: string,
  faxLogId?: string,
  templateId?: string,
}

export interface TicketTemplate_readonly extends ClientRecord {}
export interface TicketTemplate_required {
  title: string;
}
export interface TicketTemplate_updatesDisabled {}
export interface TicketTemplate extends TicketTemplate_readonly, TicketTemplate_required, TicketTemplate_updatesDisabled {
  title: string;
  type?: string;
  stage?: string;
  priority?: number;
  tags?: string[];
  archivedAt?: Date | '';
  actions?: TicketAction[];
  closeOnFinishedActions?: boolean;
  contextFormIds?: string[];
  contextEnduserFields?: string[];
  contextContentIds?: string[];
}

export type AttendeeInfo = {
  ExternalUserId: string,
  AttendeeId: string,
  JoinToken: string,
}
export type Attendee = UserIdentity & { info: AttendeeInfo }
export type MeetingStatus = 'scheduled' | 'live' | 'ended'
export type MeetingInfo = {
  MeetingId: string,
  ExternalMeetingId: string,
  MediaPlacement?: object,  // Chime-specific
  TwilioRoomSid?: string,   // Twilio-specific
  provider?: 'chime' | 'twilio',
}
export type TwilioRoomInfo = {
  RoomSid: string,
  RoomName: string,
  Status: 'in-progress' | 'completed',
}
export type TwilioVideoRecording = {
  recordingSid: string,
  roomSid: string,
  status: 'processing' | 'completed' | 'failed',
  duration?: number,       // seconds
  size?: number,           // bytes
  mediaUri?: string,       // download URL (temporary, needs auth)
  codec?: string,
  type?: 'audio' | 'video',
  participantSid?: string,
  createdAt?: Date,
  completedAt?: Date,
  failureReason?: string,
}
export interface Meeting_readonly extends ClientRecord {
  calendarEventId?: string,
}
export interface Meeting_required {}
export interface Meeting_updatesDisabled {}
export interface Meeting extends Meeting_readonly, Meeting_required, Meeting_updatesDisabled {
  attendees: Attendee[],
  meetingInfo: { Meeting: MeetingInfo },
  status: MeetingStatus,
  publicRead?: boolean,
  endedAt?: Date,
  recordings?: TwilioVideoRecording[],
}

export interface Note_readonly extends ClientRecord {}
export interface Note_required {
  enduserId: string,
}
export interface Note_updatesDisabled {}
export interface Note extends Note_readonly, Note_required, Note_updatesDisabled {
  text?: string,
  title?: string,
  type?: string,
  ticketId?: string,
  fields?: Indexable<string | CustomField>,
  pinnedAt?: Date | '',
  tags?: string[],
  discussionRoomId?: string,
  source?: string,
  externalId?: string,
  hiddenFromTimeline?: boolean,
  copiedFrom?: string,
  copiedFromEnduserId?: string,
  aiGenerated?: boolean, // set when the note text was AI-generated (e.g. createNote journey action)
}

export type FormFieldLiteralType = 'Rich Text' | 'description' | 'string' | 'stringLong' | 'number' | 'email' | 'phone' | 'date' /* date + time */ | 'dateString' | 'rating' | 'Time' | "Timezone"
export type FormFieldComplexType = "Conditions" | "Allergies" | "Emotii" | "Hidden Value" | "Redirect" | "Height" | "Appointment Booking" | "multiple_choice" | "file" | 'files' | "signature" | 'ranking' | 'Question Group' | 'Table Input' | "Address" | "Chargebee" | "Stripe" | "Dropdown" | "Database Select" | "Medications" | "Related Contacts" | "Insurance" | "Bridge Eligibility" | "Candid Eligibility" | "Stedi Eligibility" | "Beluga Patient Preference" | "Pharmacy Search"
export type FormFieldType = FormFieldLiteralType | FormFieldComplexType

export type PreviousFormFieldType = 'root' | 'after' | 'previousEquals' | 'compoundLogic'
export type PreviousFormFieldBuilder <T extends PreviousFormFieldType, V> = { type: T, info: V }

export type PreviousFormFieldAfterInfo = { fieldId: string }
export type PreviousFormFieldEqualsInfo = { fieldId: string, equals: string }
export type PreviousFormFieldAfter = PreviousFormFieldBuilder<'after', PreviousFormFieldAfterInfo>
export type PreviousFormFieldEquals = PreviousFormFieldBuilder<'previousEquals', PreviousFormFieldEqualsInfo>
export type PreviousFormCompoundLogic = PreviousFormFieldBuilder<'compoundLogic', {
  fieldId: string,
  priority: number,
  label: string,
  condition: any,
}>
export type PreviousFormFieldRoot = PreviousFormFieldBuilder<'root', {}>
export type PreviousFormField = (
    PreviousFormFieldRoot
  | PreviousFormFieldAfter
  | PreviousFormFieldEquals
  | PreviousFormCompoundLogic
)

export type FormSubField = { id: string }

export type TableChoiceBuilder <T, I> = { type: T, info: I, label: string}
export type TableInputChoices = {
  Text: TableChoiceBuilder<'Text', {}>
  Select: TableChoiceBuilder<'Select', { choices: string[] }>
  Date: TableChoiceBuilder<'Date', { }> // dateString not datetime
  Database: TableChoiceBuilder<'Database', { databaseId: string, databaseLabel: string }>
}

export type TableInputChoiceType = keyof TableInputChoices
export type TableInputChoice = TableInputChoices[TableInputChoiceType]

export type FormFieldValidation = {
  min?: number,
  max?: number,
  minLength?: number,
  maxLength?: number,
  repeat?: boolean,
  minDateOffsetMs?: number,
  maxDateOffsetMs?: number,
}
export type CanvasCoding = {
  system: string,
  code: string,
  display: string,
}
export type FormFieldFeedback = {
  ifEquals: string,
  display: string,
}
export type FormFieldOptionDetails = {
  option: string,
  description?: string,
  showCondition?: CompoundFilter<string>,
}
export interface CanvasConsentCategory extends CanvasCoding {}

export type HistoricalDataSourceType = 'Observations' | 'Medications'
export type HistoricalDataSource = {
  type: HistoricalDataSourceType,
  limit?: number,
  filter?: Record<string, any>,
}

export type FormFieldOptions = FormFieldValidation & {
  default?: string,
  tableChoices?: TableInputChoice[],
  choices?: string[];
  optionDetails?: FormFieldOptionDetails[];
  canvasCodings?: CanvasCoding[],
  // OpenLoop Partners API only: how a Number answer is sent (value_integer / value_decimal). Unset = integer.
  openLoopValueType?: 'integer' | 'decimal',
  from?: number,
  to?: number,
  radio?: boolean; // absent indicates not radio
  other?: boolean; // include an 'other' option
  pdfAttachment?: string,
  canvasConsentCategory?: CanvasConsentCategory,
  subFields?: FormSubField[],
  validFileTypes?: string[], // should be human readable files where the lower-case version is included in a filetype, e.g. Image, Video, PDF
  maxFileSize?: number, // in bytes
  hideFromPortal?: boolean, // hide uploaded files from patient portal
  signatureUrl?: string,
  productIds?: string[],
  chargeImmediately?: boolean,
  saveCardOnFile?: boolean,
  databaseId?: string,
  databaseLabel?: string,
  databaseLabels?: string[],
  filterByEnduserState?: boolean,
  databaseFilter?: {
    fieldId?: string,
    databaseLabel?: string,
  },
  allowAddToDatabase?: boolean,
  useDatePicker?: boolean,
  sharedIntakeFields?: string[],
  hiddenDefaultFields?: string[],
  customTypeId?: string,
  copyResponse?: boolean, // copy to related contacts when created
  disableGoBack?: boolean,
  disableNext?: boolean,
  customPriceMessage?: string,
  billingProvider?: 'Canvas' | "Candid" | string,
  bookingPageId?: string,
  userTags?: string[], // for user(s) selection by tags
  userFilterTags?: string[], 

  requirePredefinedInsurer?: boolean,
  bridgeServiceTypeIds?: string[], // Bridge service type IDs for eligibility checks (runs parallel checks and combines results)
  bridgeEligibilityType?: 'Soft' | 'Hard', // Type of Bridge eligibility check (defaults to 'Soft')
  useBridgeEligibilityResult?: boolean, // Use provider list from most recent Bridge eligibility check
  candidServiceCode?: string, // Candid service code for eligibility checks (e.g., "30", "47", "98")
  candidNPI?: string, // Rendering provider NPI for Candid eligibility checks
  stediServiceCode?: string, // Stedi service type code for eligibility checks (e.g., "30", "47", "98")
  stediNPI?: string, // Rendering provider NPI for Stedi eligibility checks
  addressFields?: string[], // supports specifying just 'state', for now
  validStates?: string[],
  autoAdvance?: boolean,
  autoSubmit?: boolean,
  prefillSignature?: boolean,
  prefillCurrentDate?: boolean,
  includeGroupNumber?: boolean,
  holdAppointmentMinutes?: number,
  rangeStepSize?: number,
  redirectFormId?: string,
  // Redirect question: hand the patient into a whole Form Group instead of a single form.
  // Precedence is redirectExternalUrl > redirectFormGroupId > redirectFormId.
  redirectFormGroupId?: string,
  redirectExternalUrl?: string,
  groupPadding?: number,
  saveIntakeOnPartial?: boolean,
  stripeKey?: string, // publishable key of custom stripe API keys
  stripeProductSelectionMode?: boolean, // enable product selection step for Stripe questions
  productConditions?: { productId: string, showCondition: CompoundFilter<string> }[], // conditional logic for product visibility in Stripe selection
  stripeCouponCodes?: string[], // list of Stripe coupon codes to apply when chargeImmediately is enabled
  // For a Stripe question with >1 productIds and product selection OFF: create an embedded Checkout
  // Session instead of a bare PaymentIntent, so Stripe renders its own "Add promotion code" input.
  // Opt-in rather than default because Checkout resolves line-item amounts from Stripe prices instead of
  // Product.cost, and switches to mode: 'subscription' whenever any product has a stripeSubscriptionId -
  // so enabling it on an existing form can change both what is charged and how often.
  useStripeEmbeddedCheckout?: boolean,
  dataSource?: string, // e.g. Canvas for Allergies
  canvasDocumentCoding?: Pick<CanvasCoding, 'system' | 'code'> // for category
  canvasDocumentType?: CanvasCoding, // for type
  canvasDocumentComment?: string,
  canvasReviewMode?: string,
  esignatureTermsCompanyName?: string,
  observationCode?: string,
  observationDisplay?: string,
  observationUnit?: string,
  // Opt-in, per question: when set to a VITAL_UNITS value, a final submission of this form turns the
  // field's numeric answer into an enduser_observations vital reading in that unit. Absent or empty
  // is off. Independent of observationUnit (Canvas LOINC/units) and of intakeField.
  vitalUnit?: string,
  autoUploadFiles?: boolean,
  chargebeeEnvironment?: string,
  chargebeeBusinessEntityId?: string,
  chargebeePlanId?: string,
  chargebeeItemId?: string,
  chargebeeCollectPaymentMethodOnly?: boolean,
  chargebeeCouponIds?: string[],
  relatedContactTypes?: string[],
  radioChoices?: string[],
  elationHistoryType?: string,
  elationIsAllergy?: boolean,
  elationAppendToNote?: boolean,
  elationAppendToNotePrefix?: string,
  historicalDataSources?: HistoricalDataSource[],
}
export type MultipleChoiceOptions = Pick<FormFieldOptions, 'choices' | 'radio' | 'other' | 'optionDetails' | 'radioChoices'>

export type FormFieldCalloutConditionComparison = 'Equals'
export type FormFieldCalloutCondition = {
  comparison: FormFieldCalloutConditionComparison, 
  value: string,
}

export interface FormField_readonly extends ClientRecord {}
export interface FormField_required {
  formId: string,
  title: string,
  type: FormFieldType,
  previousFields: PreviousFormField[], // previous will always be known on create, rather than next 
}
export interface FormField_updatesDisabled {}
export interface FormField extends FormField_readonly, FormField_required, FormField_updatesDisabled {
  internalNote?: string,
  placeholder ?: string,
  isOptional  ?: boolean,
  fullZIP     ?: boolean,
  description ?: string,
  htmlDescription?: string,
  headerText  ?: string,
  options     ?: FormFieldOptions,
  // Open, string-keyed bag of per-field settings, validated generically with no per-key rules, so a
  // form frontend can add its own keys without a schema, SDK or webapp release. `options` stays
  // closed and typed; put anything the backend reads there instead.
  // First key: `insuranceRelationships` — the subset of INSURANCE_RELATIONSHIPS an Insurance
  // question offers for "Relationship to Policy Owner". Display only: a submitted relationship is
  // still validated against the full enum, so an excluded value can still arrive.
  settings    ?: { [key: string]: string | number | boolean | string[] },
  intakeField ?: string | null,
  flowchartUI?: FlowchartUI,
  isInGroup?: boolean,
  externalId?: string,
  sharedWithEnduser?: boolean,
  prepopulateFromFields?: boolean,
  disabledWhenPrepopulated?: boolean,
  calloutConditions?: FormFieldCalloutCondition[],
  mdiImportantValues?: string[],  // answer values that flag the MDI case question as important (MDI_FLAG_ALL_ANSWERS sentinel => any answer)
  mdiCriticalValues?: string[],   // answer values that flag the MDI case question as is_critical (MDI_FLAG_ALL_ANSWERS sentinel => any answer)
  mdiIgnore?: boolean,            // omit this field's answer (case question and file uploads) from MDI cases; patient-mapped fields are unaffected
  feedback?: FormFieldFeedback[],
  highlightOnTimeline?: boolean,
  prepopulateFromDatabase?: {
    databaseId?: string,
    field?: string,
    overwrite?: boolean,
  },
  titleFontSize?: number,
  groupShowCondition: Record<string, any>,
}

export type FormScoring = {
  title: string,
  fieldId: string,
  response?: string,
  score: (
    string // to represent using the numerical value of the response
  | number // use an explicit value
  ),
}

export type FormType = 'note' | 'enduserFacing'

// Each value is also the collection / SDK api key name, which is what lets the loader stay generic.
// The last two are org-wide *reference* collections (no enduserId link) — see enduserScoped in
// DATA_SOURCE_MAP. They ground the AI in approved material rather than describing the patient.
export type AISummaryDataSource =
  | 'enduser_observations'
  | 'form_responses'
  | 'chats'
  | 'phone_calls'
  | 'calendar_events'
  | 'tickets'
  | 'sms_messages'
  | 'group_mms_conversations' // Group MMS threads; one record is one thread, rendered message by message
  | 'emails'
  | 'enduser_orders'
  | 'enduser_medications'
  | 'purchases'
  | 'managed_content_records' // Articles only — PDF/Video file contents can't be read
  | 'templates'              // Message Templates; {{merge}} fields are resolved before the prompt

export type AISummaryDataSourceConfig = {
  type: AISummaryDataSource,
  limit?: number,
  lookbackMS?: number,
  filter?: object,
  // Restrict to specific records. Valid for every type, and the only selection mode for the
  // org-wide reference collections (which have no recency window worth filtering on). A reference
  // source with an empty selection loads nothing (never "all recent records org-wide").
  ids?: string[],
  // Optional heading for this source's block in the AI context, defaulting to the type name.
  // Lets two sources of the same type be labeled distinctly (e.g. two curated content sets).
  label?: string,
}

export type AISummaryConfiguration = {
  enabled?: boolean,
  prompt?: string,
  dataSources?: AISummaryDataSourceConfig[],
  maxOutputTokens?: number,
  includeProfileFields?: boolean, // include the enduser profile block (name/DOB/fields/custom fields/Notes box) in the AI context
  model?: string, // friendly AI model name, see SELECTABLE_AI_MODELS (constants); defaults to DEFAULT_AI_MODEL
}

export type FormCustomization = {
  publicFormHTMLDescription?: string,
  publicFormSubmitHTMLDescription?: string,
  logoURL?: string, // Custom logo URL to override organization logo on this form
  logoHeight?: number,
  logoAlignment?: 'left' | 'center' | 'right', // V2 forms: logo horizontal alignment, default left
  publicLabelPrefix?: string,
  publicFnameLabel?: string,
  publicLnameLabel?: string,
  publicEmailLabel?: string,
  publicPhoneLabel?: string,
  publicStateLabel?: string,
  publicDateOfBirthLabel?: string,
  publicGenderLabel?: string,
  hideProgressBar?: boolean,
  showRestartAtEnd?: boolean,
  hideLogo?: boolean,
  multiPagePublicQuestions?: boolean,
  hideBg?: boolean,
  portalShowThanksAfterSubmission?: boolean,
  maxWidth?: number,
  primaryColor?: string, // Custom primary/accent color for buttons, progress bar, etc.
  secondaryColor?: string, // Custom secondary color for outlined buttons, etc.
  showLogoOnIntakePage?: boolean, // Show logo on V2 public form intake page (off by default)
}
export interface Form_readonly extends ClientRecord {
  numFields: number,
}
export interface Form_required {
  title: string,
  // fields: FormField[], 
}
export interface Form_updatesDisabled {}
export interface Form extends Form_readonly, Form_required, Form_updatesDisabled {
  accessTags?: string[],
  gtmTag?: string, // for Google Tag Manager
  // opt-in: include product/medication titles (as `gtmPurchaseName`) in the GTM form_purchase event.
  // Off by default — those titles are PHI-adjacent and go to Google, which won't sign a BAA for GA/Ads.
  sendProductNamesToGTM?: boolean,
  ipAddressCustomField: string,
  archivedAt?: Date | '',
  displayTitle?: string, // for displaying in portal / timeline, but not internally
  description?: string,
  customSubject?: string,
  customGreeting?: string,
  customSignature?: string,
  allowPublicURL?: boolean,
  intakeEmailRequired?: boolean,
  intakeEmailHidden?: boolean,
  intakePhone?: 'required' | 'optional' | 'hidden',
  intakeDateOfBirth?: 'required' | 'optional' | 'hidden',
  intakeState?: 'required' | 'optional' | 'hidden',
  intakeGender?: 'required' | 'optional' | 'hidden',
  intakeGenderIsSex?: boolean,
  thanksMessage?: string,
  htmlThanksMessage?: string,
  type?: FormType,
  scoring?: FormScoring[]
  realTimeScoring?: boolean,
  externalId?: string,
  ga4measurementId?: string,
  backgroundColor?: string,
  productIds?: string[],
  redirectToBookedAppointmentOnSubmit?: boolean,
  submitRedirectURL?: string,
  publicFormIdRedirect?: string,
  publicShowLanguage?: boolean,
  publicShowDownload?: boolean,
  customization?: FormCustomization,
  disabled?: boolean,
  disableAutomaticIntegrationPush?: boolean,
  customTypeIds?: string[],
  lockResponsesOnSubmission?: boolean,
  tags?: string[]
  language?: string,
  // AI form translations: maps a TranslationLanguageCode (never 'en') to the Configuration record whose
  // value is the encoded English-display-text -> translated-text map for this form (display-only;
  // stored response values always remain the English source strings)
  translationConfigurations?: { language: string, configurationId: string }[],
  isNonVisitElationNote?: boolean,
  elationVisitNotePractitionerIds?: string[],
  elationVisitNoteType?: string,
  elationSkipBlankResponses?: boolean,
  canvasId?: string,
  canvasQuestionId?: string,
  syncToOLH?: boolean,
  // Opt-in, per form: send this form's submissions to OpenLoop's Partners API
  // (POST /v0.1/questionnaire-responses) instead of the legacy unauthenticated create-form
  // endpoint. Only read inside the syncToOLH branch of Healthie.push_chart_note; forms that
  // leave it false keep the legacy push exactly as before.
  syncToOLHPartnersAPI?: boolean,
  syncWithResponsesFromFormIds?: string[],
  scoresSync?: {
    score: string,
    externalId: string,
  }[]
  // EHR-agnostic: the externalId on each row is the question id in whichever EHR this form
  // syncs to (Form.externalId). Only the Healthie push reads these today.
  syncEnduserFieldsToEHR?: boolean,
  enduserFieldsSync?: { field: string, externalId: string }[],
  syncAnswersAsHtml?: boolean,
  syncAddressAsPlainText?: boolean,
  hideAfterUnsubmittedInMS?: number,
  hideUnsubmittedCreatedAtRange?: DateRange,
  hideFromCompose?: boolean,
  hideFromBulkSubmission?: boolean,
  enduserFieldsToAppendForSync?: string[],
  allowPortalSubmission?: boolean,
  allowPortalSubmissionEnduserCondition?: Record<string, any>,
  canvasNoteCoding?: Partial<CanvasCoding>,
  syncToCanvasAsDataImport?: boolean,
  matchCareTeamTagsForCanvasPractitionerResolution?: ListOfStringsWithQualifier,
  dontSyncToCanvasOnSubmission?: boolean,
  dontAssociateCanvasResponsesWithAppointments?: boolean,
  belugaVisitType?: string,
  belugaVerificationId?: string,
  belugaPharmacyMappings?: BelugaPharmacyMapping[],
  belugaCombineMatchingPharmacyMappings?: boolean,
  showByUserTags?: string[],
  version?: 'v1' | 'v2',
  mdiCaseOfferings?: { offering_id: string, conditions?: CompoundFilter<string> }[],
  autoMergeOnSubmission?: boolean,
  aiSummaryConfiguration?: AISummaryConfiguration,
  // summarizes the submitted answers. The response's own answers are always the input;
  // dataSources, if set, only supplement them with chart context.
  responseAISummaryConfiguration?: AISummaryConfiguration,
  procedureCodes?: FormResponseProcedureCode[],
  diagnosisCodes?: FormResponseDiagnosisCode[],
}

export interface FormGroup_readonly extends ClientRecord {}
export interface FormGroup_required {}
export interface FormGroup_updatesDisabled {}
export interface FormGroup extends FormGroup_readonly, FormGroup_required, FormGroup_updatesDisabled {
  title: string,
  formIds: string[],
}

export type OAuth2AuthenticationFields = {
  access_token: string,
  refresh_token: string,
  scope: string,
  token_type: 'Bearer',
  expiry_date: number,
  external_id?: string,
  state?: string,
  email?: string,
}
export type IntegrationAuthentication = (
  {
    type: 'oauth2',
    info: OAuth2AuthenticationFields,
  }
| {
    type: 'apiKey',
    info: OAuth2AuthenticationFields,
  }
)

export type FieldMapping = {
  field: string,
  externalField: string,
  type: string,
}

export interface Integration_readonly extends ClientRecord {
  lastSync?: number,
  lastSyncId?: string,
  historyId?: string,
  // set on load_redacted / update_settings responses in place of webhooksSecret, which is never returned
  hasWebhooksSecret?: boolean,
  // set on load_redacted / update_settings responses for integrations whose authentication is never
  // returned to any session: whether a live connection is stored, and the vendor account it is bound to
  isConnected?: boolean,
  connectedAccountId?: string,
}
export interface Integration_required {}
export interface Integration_updatesDisabled {}
/**
 * IMPORTANT: When adding new non-sensitive, user-configurable fields to this interface,
 * also add them to INTEGRATION_SETTINGS_ALLOWLIST in packages/private/api/api/v1/api.ts
 * so they can be updated via the update_settings endpoint.
 * Do NOT add sensitive fields (credentials, tokens, secrets) to the allowlist. The one sensitive
 * field update_settings accepts, webhooksSecret, is handled outside the allowlist (Healthie only,
 * Admins only) and is never returned: responses carry hasWebhooksSecret instead.
 */
export interface Integration extends Integration_readonly, Integration_required, Integration_updatesDisabled {
  title: string,
  tenantId?: string, // e.g. for athena health practice id which doesn't fit in authentication
  authentication: IntegrationAuthentication,
  emailDisabled?: boolean, 
  syncUnrecognizedSenders?: boolean,
  createEndusersForUnrecognizedSenders?: boolean,
  calendars?: string[],
  environment?: string,
  webhooksSecret?: string,
  calendarOnly?: boolean, // for specifying separate calendar-only gmail integration
  shouldCreateNotifications?: boolean, // for indicating users should receive email notifications
  disableEnduserAutoSync?: boolean,
  disableTicketAutoSync?: boolean,
  syncEnduserFiles?: boolean,
  pushCalendarDetails?: boolean,
  redactExternalEvents?: boolean,
  fhirClientId?: string,
  fhirClientSecret?: string,
  fhirAccessToken?: string,
  fhirExpiryDate?: number,
  defaultAttendeeId?: string,
  sendEmailOnSync?: boolean,
  enduserFieldMapping?: FieldMapping[],
  default_dietitian_id?: string,
  dontPushCalendarEvent?: boolean,
  dontPullCalendarEvent?: boolean,
  pushAddedTags?: boolean,
  pushRemovedTags?: boolean,
  overwriteAddress?: boolean,
  requirePhoneToPushEnduser?: boolean,
  syncAsActive?: boolean,
  syncEnduserId?: boolean,
  syncCareTeam?: boolean,
  shardId?: string,
  pushHistoricalEvents?: boolean,
  pushHistoricalFiles?: boolean,
}

export type BuildDatabaseRecordField <K extends string, V, O> = { type: K, value: V, options: O & { width?: string } }
export type DatabaseRecordFieldsInfo = {
  Text: BuildDatabaseRecordField<'Text', string, { }>
  Email: BuildDatabaseRecordField<'Email', string, { }>
  Phone: BuildDatabaseRecordField<'Phone', string, { }>
  'Text Long': BuildDatabaseRecordField<'Text Long', string, { }>,
  'Text List': BuildDatabaseRecordField<'Text List', string[], { }>,
  'Number': BuildDatabaseRecordField<'Number', number | '', { }>,
  Address: BuildDatabaseRecordField<'Address', Address | undefined, { }>
  'Multiple Select': BuildDatabaseRecordField<'Multiple Select', string[], { options: string[] }>,
  'Dropdown': BuildDatabaseRecordField<'Dropdown', string, { options: string[] }>,
  'Timestamp': BuildDatabaseRecordField<'Timestamp', string, { }>,
  'Date': BuildDatabaseRecordField<'Date', string, { }>,
}
export type DatabaseRecordFieldType = keyof DatabaseRecordFieldsInfo

export type DatabaseRecordValues = {
  [K in DatabaseRecordFieldType] : {
    type: K,
    value: DatabaseRecordFieldsInfo[K]['value'],
    label: string,
  }
}
export type DatabaseRecordValue = DatabaseRecordValues[DatabaseRecordFieldType]

export type DatabaseRecordFields = {
  [K in DatabaseRecordFieldType] : {
    type: K,
    label: string,
    showConditions?: Record<any, any>, 
    required?: boolean,
    hideFromTable?: boolean,
    wrap?: string,
    trimStrings?: boolean,
    options?: DatabaseRecordFieldsInfo[K]['options']
  }
}
export type DatabaseRecordField = DatabaseRecordFields[DatabaseRecordFieldType]

export type OrganizationAccess = {
  create: boolean,
  read: boolean,
  update: boolean,
  delete: boolean,
}

export interface Database_readonly extends ClientRecord {
  numRecords: number,
}
export interface Database_required {
  title: string,
  fields: DatabaseRecordField[],
}
export interface Database_updatesDisabled {}
export interface Database extends Database_readonly, Database_required, Database_updatesDisabled {
  // organizationRead?: boolean,
  visibleForRoles?: string[],
  isReferralDatabase?: boolean,
}

export interface DatabaseRecord_readonly extends ClientRecord {}
export interface DatabaseRecord_required {
  databaseId: string,
  values: DatabaseRecordValue[],
}
export interface DatabaseRecord_updatesDisabled {}
export interface DatabaseRecord extends DatabaseRecord_readonly, DatabaseRecord_required, DatabaseRecord_updatesDisabled {
  
}

export type FormResponseValueAnswerBuilder <TYPE extends FormFieldType, VALUE extends number | object | string> = {
  type: TYPE,
  value?: VALUE,
}

export type TableInputCell = {
  label: string,
  entry: string,
}

export type FormResponseAnswerAddress = FormResponseValueAnswerBuilder<'Address', {
  addressLineOne: string,
  addressLineTwo?: string,
  city: string,
  zipCode: string,
  zipPlusFour?: string,
  state: string,
}>
export type DatabaseSelectResponse = {
  text: string,
  databaseId?: string,
  recordId?: string,
}
export type MedicationResponse = {
  displayTerm: string,
  drugName: string,
  otherDrug?: string,
  drugSynonym?: string,
  rxNormCode?: string,
  fdbCode?: string,
  dosage?: {
    value: string,
    unit: string,
    description?: string,
    quantity?: string, // how many per frequency
    frequency?: string,
    frequencyDescriptor?: string,
  },
  NDCs?: string[],
  reasonForTaking?: string,
}

export type BaseResponse = {
  display: string,
  code: string,
  system?: string,
}
export type AllergyResponse = BaseResponse & {
  severity?: string,
  note?: string,
}
export type ConditionResponse = BaseResponse

export type BelugaPatientPreferenceResponse = {
  name: string,
  strength: string,
  quantity: string,
  refills: string,
  daysSupply: string,
  sig: string,
  dispenseUnit: string,
  medId: string,
}

export type BelugaPharmacyMapping = {
  title?: string,
  pharmacyId: string,
  patientPreference: string, // stringified JSON — resilient to field changes
  conditions: CompoundFilter<string>,
}

export type FormResponseAnswerTable = FormResponseValueAnswerBuilder<'Table Input', TableInputCell[][]>
export type FormResponseAnswerGroup = FormResponseValueAnswerBuilder<'Question Group', FormSubField[]>
export type FormResponseAnswerDescription  = FormResponseValueAnswerBuilder<'description', string>
export type FormResponseAnswerEmail = FormResponseValueAnswerBuilder<'email', string>
export type FormResponseAnswerNumber = FormResponseValueAnswerBuilder<'number', number>
export type FormResponseAnswerPhone = FormResponseValueAnswerBuilder<'phone', string>
export type FormResponseAnswerString = FormResponseValueAnswerBuilder<'string', string>
export type FormResponseAnswerStringLong = FormResponseValueAnswerBuilder<'stringLong', string>
export type FormResponseAnswerRichText = FormResponseValueAnswerBuilder<'Rich Text', string>
export type FormResponseAnswerDate = FormResponseValueAnswerBuilder<'date', Date>
export type FormResponseAnswerDateString = FormResponseValueAnswerBuilder<'dateString', string>
export type FormResponseAnswerRating = FormResponseValueAnswerBuilder<'rating', number>
export type FormResponseAnswerTime = FormResponseValueAnswerBuilder<'Time', string>
export type FormResponseAnswerStripe = FormResponseValueAnswerBuilder<'Stripe', string>
export type FormResponseAnswerDatabaseSelect = FormResponseValueAnswerBuilder<'Database Select', DatabaseSelectResponse[]>
export type FormResponseAnswerMedications = FormResponseValueAnswerBuilder<'Medications', MedicationResponse[]>
export type FormResponseAnswerRelatedContacts = FormResponseValueAnswerBuilder<'Related Contacts', Partial<Enduser>[]>
export type FormResponseAnswerAppointmentBooking = FormResponseValueAnswerBuilder<'Appointment Booking', string>
export type FormResponseAnswerInsurance = FormResponseValueAnswerBuilder<'Insurance', Partial<EnduserInsurance>>
export type FormResponseAnswerBridgeEligibility = FormResponseValueAnswerBuilder<'Bridge Eligibility', {
  payerId?: string, // Payer ID used for this eligibility check (for caching)
  status?: string, // Aggregated eligibility status
  userIds?: string[], // Aggregated user IDs who cover the patient
}>
export type FormResponseAnswerCandidEligibility = FormResponseValueAnswerBuilder<'Candid Eligibility', {
  payerId?: string, // Payer ID used for this eligibility check
  status?: string, // Candid eligibility_status: ACTIVE | INACTIVE | UNKNOWN
  eligibilityStatus?: string, // explicit alias for clarity (optional, can fold into status)
  benefits?: object, // Benefits data from eligibility check
  planMetadata?: object, // Plan metadata from eligibility check
}>
export type FormResponseAnswerStediEligibility = FormResponseValueAnswerBuilder<'Stedi Eligibility', {
  payerId?: string, // payer ID used for this eligibility check
  status?: string, // derived eligibility status: ACTIVE | INACTIVE | UNKNOWN
  eligibilityStatus?: string, // explicit alias for clarity (optional, can fold into status)
  benefits?: object, // plans from the eligibility check
  planMetadata?: object, // Plan metadata from eligibility check
}>
export type FormResponseAnswerHeight = FormResponseValueAnswerBuilder<'Height', { feet: number, inches: number }>
export type FormResponseAnswerRedirect = FormResponseValueAnswerBuilder<'Redirect', string>
export type FormResponseAnswerAllergies = FormResponseValueAnswerBuilder<'Allergies', AllergyResponse[]>
export type FormResponseAnswerConditions = FormResponseValueAnswerBuilder<'Conditions', ConditionResponse[]>
export type FormResponseAnswerChargebee = FormResponseValueAnswerBuilder<'Chargebee', { url: string }>
export type FormResponseAnswerBelugaPatientPreference = FormResponseValueAnswerBuilder<'Beluga Patient Preference', BelugaPatientPreferenceResponse[]>
export type FormResponseAnswerPharmacySearch = FormResponseValueAnswerBuilder<'Pharmacy Search', Pharmacy>

export type FormResponseAnswerSignatureValue = {
  fullName: string,
  signed: boolean,
  pdfAttachment?: string,
  signedPdfSecureName?: string,
  url?: string,
}
export type FormResponseAnswerSignature = FormResponseValueAnswerBuilder<'signature', FormResponseAnswerSignatureValue>

export type FormResponseAnswerMultipleChoiceValue = string[]
export type FormResponseAnswerMultipleChoice = FormResponseValueAnswerBuilder<'multiple_choice', FormResponseAnswerMultipleChoiceValue>
export type FormResponseAnswerDropdown = FormResponseValueAnswerBuilder<'Dropdown', FormResponseAnswerMultipleChoiceValue>
export type FormResponseAnswerRanking = FormResponseValueAnswerBuilder<'ranking', FormResponseAnswerMultipleChoiceValue>
export type FormResponseAnswerHiddenValue = FormResponseValueAnswerBuilder<'Hidden Value', string>
export type FormResponseAnswerEmotii = FormResponseValueAnswerBuilder<'Emotii', string>

export type FormResponseAnswerFileValue = {
  secureName: string,
  name: string,
  type?: string,
}
export type FormResponseAnswerFile = FormResponseValueAnswerBuilder<'file', FormResponseAnswerFileValue>
export type FormResponseAnswerFiles = FormResponseValueAnswerBuilder<'files', FormResponseAnswerFileValue[]>
export type FormResponseAnswerTimezone = FormResponseValueAnswerBuilder<'Timezone', string>

export type FormResponseValueAnswer = (
    FormResponseAnswerGroup
  | FormResponseAnswerTimezone
  | FormResponseAnswerTable
  | FormResponseAnswerDescription
  | FormResponseAnswerEmail
  | FormResponseAnswerNumber
  | FormResponseAnswerPhone
  | FormResponseAnswerString
  | FormResponseAnswerStringLong
  | FormResponseAnswerRichText
  | FormResponseAnswerSignature
  | FormResponseAnswerMultipleChoice
  | FormResponseAnswerFile
  | FormResponseAnswerFiles
  | FormResponseAnswerDate
  | FormResponseAnswerRating
  | FormResponseAnswerRanking
  | FormResponseAnswerDateString
  | FormResponseAnswerAddress
  | FormResponseAnswerTime
  | FormResponseAnswerStripe
  | FormResponseAnswerDropdown
  | FormResponseAnswerDatabaseSelect
  | FormResponseAnswerMedications
  | FormResponseAnswerRelatedContacts
  | FormResponseAnswerInsurance
  | FormResponseAnswerAppointmentBooking
  | FormResponseAnswerHeight
  | FormResponseAnswerRedirect
  | FormResponseAnswerHiddenValue
  | FormResponseAnswerEmotii
  | FormResponseAnswerAllergies
  | FormResponseAnswerConditions
  | FormResponseAnswerChargebee
  | FormResponseAnswerBelugaPatientPreference
  | FormResponseAnswerBridgeEligibility
  | FormResponseAnswerCandidEligibility
  | FormResponseAnswerStediEligibility
  | FormResponseAnswerPharmacySearch
)

export type FormResponseValue = {
  fieldId: string,
  fieldTitle: string,
  fieldDescription?: string,
  fieldHtmlDescription?: string,
  answer: FormResponseValueAnswer,
  answerIsHTML?: boolean,
  externalId?: string,
  sharedWithEnduser?: boolean,
  isCalledOut?: boolean,
  disabled?: boolean,
  isHighlightedOnTimeline?: boolean,
  computedValueKey?: 'Height' | 'Weight' | 'Date of Birth' | "Gender" | "State",
  intakeField?: string,
  // OpenLoop Partners API, answer-level mapping. Deliberately the same shapes as
  // FormFieldOptions.canvasCodings / FormFieldOptions.openLoopValueType. They are here for answers
  // INGESTED from an external form builder (the /webhooks/formsort and /webhooks/form-ingestion
  // endpoints), whose form usually has no Tellescope form fields at all, so there is nothing else to
  // carry the mapping: such answers arrive with fieldId: '' and only the OpenLoop link_id in externalId.
  // HONOURED ONLY on an answer with no fieldId, on a response written by those endpoints
  // (FormResponse.source), and only there do they take precedence over a form field matched by link_id -
  // they are patient-writable anywhere else, and they choose what is sent to OpenLoop. See
  // answer_level_mapping_applies in api/integrations/openloop.ts. A webapp/portal answer carries a real
  // fieldId and takes its mapping from its own field, as before.
  openLoopCodings?: CanvasCoding[],
  openLoopValueType?: 'integer' | 'decimal',
}

export type AnswerForType = {
  'email': FormResponseAnswerEmail['value'],
  'number': FormResponseAnswerNumber['value'],
  'phone': FormResponseAnswerPhone['value'],
  'string': FormResponseAnswerString['value'],
  'stringLong': FormResponseAnswerStringLong['value'],
  'Rich Text': FormResponseAnswerRichText['value'],
  'signature': FormResponseAnswerSignature['value'],
  'multiple_choice': FormResponseAnswerMultipleChoice['value'],
  'Dropdown': FormResponseAnswerMultipleChoice['value'],
  'file': FormResponseAnswerFile['value'],
  'files': FormResponseAnswerFiles['value'],
  'date': FormResponseAnswerDate['value'],
  'rating': FormResponseAnswerRating['value'],
  'ranking': FormResponseAnswerRanking['value'],
  'dateString': FormResponseAnswerDateString['value'],
  'Input Table': FormResponseAnswerTable['value'],
  'Address': FormResponseAnswerAddress['value'],
  'Time': FormResponseAnswerTime['value']
  'Stripe': FormResponseAnswerStripe['value']
  'Database Select': FormResponseAnswerDatabaseSelect['value']
  'Medications': FormResponseAnswerMedications['value']
  'Related Contacts': FormResponseAnswerRelatedContacts['value']
  'Insurance': FormResponseAnswerInsurance['value']
  'Bridge Eligibility': FormResponseAnswerBridgeEligibility['value']
  'Candid Eligibility': FormResponseAnswerCandidEligibility['value']
  'Stedi Eligibility': FormResponseAnswerStediEligibility['value']
  'Appointment Booking': FormResponseAnswerAppointmentBooking['value']
  'Chargebee': FormResponseAnswerChargebee['value']
  'Height': FormResponseAnswerHeight['value']
  'Redirect': FormResponseAnswerRedirect['value']
  'Hidden Value': FormResponseAnswerHiddenValue['value']
  'Emotii': FormResponseAnswerEmotii['value']
  'Allergies': FormResponseAnswerAllergies['value']
  'Conditions': FormResponseAnswerConditions['value']
  'Timezone': FormResponseAnswerTimezone['value']
  'Beluga Patient Preference': FormResponseAnswerBelugaPatientPreference['value']
  'Pharmacy Search': FormResponseAnswerPharmacySearch['value']
}

export type Addendum = {
  timestamp: Date,
  userId: string,
  text: string,
}
export type FormResponseFollowup = {
  formId: string,
  formResponseId?: string,
  completedAt?: Date,
}
export type MDISyncError = {
  message: string, // e.g. "Patient is missing required fields for MD Integrations: dateOfBirth", or MDI's (truncated) error
  missingFields?: string[], // set when the patient could not be created for missing required Enduser fields
  at: Date,
}

export interface FormResponse_readonly extends ClientRecord {
  openedAt?: Date,
  references?: RelatedRecord[]
  triggerIds?: string[],
  // set by the Stripe Custom webhook when a paid shop checkout releases this response to Healthie /
  // OpenLoop; doubles as the claim that keeps a redelivered webhook from pushing it twice
  releasedAfterPaymentAt?: Date,
  // set by submit_form_response: the submitter's IP and the server's submission time, one entry per
  // signed signature answer (keyed by fieldId); printed under the signature in generated PDFs
  signatureAudits?: FormResponseSignatureAudit[],
  // Backend-managed: the Chargebee hosted checkouts paying for this response (see
  // ChargebeeCheckoutMarker). Intentionally absent from schema.ts, so the API can't set it.
  chargebeeCheckouts?: ChargebeeCheckoutMarker[],
}
export type FormResponseSignatureAudit = {
  fieldId: string,
  fullName: string, // the name typed when signing; the PDFs print the audit only while the answer still carries it
  ipAddress: string, // '' when the request's address was not an IP literal
  signedAt: Date,
}
export interface FormResponse_required {
  formId: string,
  enduserId: string,
  formTitle: string,
  responses?: FormResponseValue[], // some cases where undefined (not intended but now need to handle)
  publicSubmit?: boolean,
  // Backend-managed. When set, `email` and `phone` are not written from this response's intake
  // answers; all other intake fields are unaffected. Set when the response is attached to a contact
  // that already existed, and left unset when the response created the contact. Once set it stays
  // set for the life of the response. Intentionally absent from schema.ts, so it cannot be set or
  // cleared through the API.
  authFieldIntakeDisabled?: boolean,
  submittedBy?: string,
  submittedByIsPlaceholder?: boolean,
  markedAsSubmitted?: boolean,
  submittedAt?: Date,
  accessCode?: string,
  userEmail?: string,
  // as of May 8,2024, also store other intake information as part of form
  phone?: string,
  fname?: string,
  lname?: string,
  state?: string,
  dateOfBirth?: string,
  gender?: TellescopeGender,
  customTypeId?: string,
  followups?: FormResponseFollowup[],
}
export interface FormResponse_updatesDisabled {
  submissionExpiresAt?: number,
  automationStepId?: string, 
}
export interface FormResponse extends FormResponse_readonly, FormResponse_required, FormResponse_updatesDisabled, EnduserPortalVisibility {
  hiddenFromTimeline?: boolean,
  draftSavedAt?: Date,
  draftSavedBy?: string,
  sharedVia?: CommunicationsChannel,
  isInternalNote?: boolean,
  scores?: {
    title: string,
    value: number
  }[],
  source?: string,
  externalId?: string,
  pinnedAt?: Date | '',
  publicIdentifier?: string,
  rootResponseId?: string,
  parentResponseId?: string,
  tags?: string[],
  lockedAt?: Date | '',
  carePlanId?: string,
  context?: string,
  logoURL?: string,
  logoHeight?: number,
  calendarEventId?: string,
  copiedFrom?: string,
  copiedFromEnduserId?: string,
  groupId?: string, // may be an automationStepId when created from Journey in push forms action — intentional, so Canvas sibling lookup (canvas.ts) and the per-push completion detector can find the batch. The API resolves the real formGroupId from the automation step at trigger-detection time for "Form Group Completed" triggers.
  groupInstance?: string,
  groupPosition?: number,
  utm?: LabeledField[],
  emotii?: {
    id: string,
    scores: {
      total: {
        score: number,
        relative: number,
        percentile: number,
      },
      byAnswer: {
        label: string,
        score: number,
        relative: number,
        percentile: number,
      }[]
    },
  }[],
  discussionRoomId?: string,
  formsort?: string,
  hideAfterUnsubmittedInMS?: number,
  hideUnsubmittedCreatedAtRange?: DateRange,
  addenda?: Addendum[],
  canvasEncounterId?: string,
  pushedToPortalAt?: Date,
  belugaStatus?: string,
  belugaScheduleLink?: string,
  mdiStatus?: string, // MD Integrations case lifecycle status (e.g. "Approved", "Completed"), set by inbound MDI webhooks
  mdiSyncError?: MDISyncError, // last failed MD Integrations case sync (server-written only; cleared on a successful sync)
  fieldViews?: {
    fieldId: string,
    fieldTitle: string,
    timestamp: Date,
  }[],
  startedViaPinnedForm?: boolean,
  enduserAISummary?: string,
  // AI summary of the answers submitted on this response (opt-in via Form.responseAISummaryConfiguration)
  responsesAISummary?: string,
  responsesAISummaryGeneratedAt?: Date,
  procedureCodes?: FormResponseProcedureCode[],
  diagnosisCodes?: FormResponseDiagnosisCode[],
  viewedInLanguage?: string, // TranslationLanguageCode the form was displayed in at submission; stored answers remain English
}

export interface WebHook_readonly extends ClientRecord {}
export interface WebHook_required {}
export interface WebHook_updatesDisabled {}
export interface WebHook extends WebHook_readonly, WebHook_required, WebHook_updatesDisabled {
  url: string,
  secret: string,
  subscriptions: WebhookSubscriptionsType,
  deliveryFailureCount?: number, // server-managed: incremented on each failed delivery attempt
}

export type BaseAvailabilityBlock = {
  userId: string,
  startTimeInMS: number,
  durationInMinutes: number,
  externalId?: string, // e.g. athena slot id
  priority?: number,
}

export interface AvailabilityBlock_readonly extends ClientRecord {
}
export interface AvailabilityBlock_required extends Pick<WeeklyAvailability, 'startTimeInMinutes' | 'endTimeInMinutes' | 'dayOfWeekStartingSundayIndexedByZero'> {
  entity: 'organization' | 'user',
  entityId: string,
}
export interface AvailabilityBlock_updatesDisabled {
  index: number, // updates done via different endpoint
}
export interface AvailabilityBlock extends WeeklyAvailability, AvailabilityBlock_readonly, AvailabilityBlock_required, AvailabilityBlock_updatesDisabled {
  typeId?: string, // for athenahealth appointment type id
  athenaDepartmentId?: string, // for athenahealth department id
  externalId?: string, // e.g. athena slot id
  source?: string, // e.g. athena
}


export type CalendarEventReminderNotificationInfo = { 
  templateId?: string,
  channel?: 'Email' | 'SMS',
  useTemplateForSMS?: boolean,
}
type BuildCalendarEventReminderInfo <T, I> = { type: T, info: I, msBeforeStartTime: number, dontSendIfPassed?: boolean, didRemind?: boolean, dontSendIfJoined?: boolean, skipEnduserIds?: string[] }
export type CalendarEventReminderInfoForType = {
  "webhook": BuildCalendarEventReminderInfo<'webhook', {}>,
  "add-to-journey": BuildCalendarEventReminderInfo<'add-to-journey', { journeyId: string, firstAttendeeOnly?: boolean }>,
  "Remove From Journey": BuildCalendarEventReminderInfo<'Remove From Journey', { journeyId: string }>,
  "user-notification": BuildCalendarEventReminderInfo<'user-notification', CalendarEventReminderNotificationInfo>,
  "enduser-notification": BuildCalendarEventReminderInfo<'enduser-notification', CalendarEventReminderNotificationInfo>,
  "create-ticket": BuildCalendarEventReminderInfo<'create-ticket', { title: string }>,
}
export type CalendarEventReminderType = keyof CalendarEventReminderInfoForType
export type CalendarEventReminder = CalendarEventReminderInfoForType[CalendarEventReminderType]

export type EnduserFormResponseForEvent = {
  formId: string,
  enduserId: string,
  accessCode: string,
}

export type GroupCancellation = { at: Date, id: string }
export type AttendeeStatus = {
  at: Date,
  id: string,
  status: 'Confirmed' | "Completed" | 'Cancelled' | 'No-showed' | 'Rescheduled',
}

export interface CalendarEventPortalSettings {
  hideUsers?: boolean,
}

export type VideoCallParticipantEvent = {
  id: string,                 // attendee id (Twilio ParticipantIdentity); '' if unmatched
  type: 'connected' | 'disconnected',
  timestamp: Date,            // from Twilio Timestamp, fallback new Date()
  meetingId: string,          // the Meeting this event belongs to (combined-history tag)
  participantSid?: string,    // Twilio ParticipantSid
  durationSeconds?: number,   // Twilio ParticipantDuration, present on 'disconnected'
}

export interface CalendarEvent_readonly extends ClientRecord {
  meetingId?: string
  meetingStatus?: MeetingStatus,
  videoCallAttendance?: VideoCallParticipantEvent[], // server-written join/leave log for video calls
}
export interface CalendarEvent_required {
  title: string,
  startTimeInMS: number,
  durationInMinutes: number,
}
export interface CalendarEvent_updatesDisabled {}
export interface CalendarEvent extends CalendarEvent_readonly, CalendarEvent_required, CalendarEvent_updatesDisabled {
  updateKey?: string,
  references?: RelatedRecord[],
  dontSyncToElation?: boolean,
  createAndBookAthenaSlot?: boolean,
  athenaDepartmentId?: string,
  generateAthenaTelehealthLink?: boolean,
  athenaTypeId?: string, // for searching slots (default booking type)
  athenaBookingTypeId?: string, // for booking a different type than the slot
  actualDuration?: number,
  dontSyncToCanvas?: boolean,
  reason?: string, // reason for booking, patient-entered
  cancelReason?: string,
  attendees: (UserIdentity & { joinLinkToken?: string })[],
  color?: string,
  enableVideoCall?: boolean,
  type?: string,
  publicRead?: boolean,
  chatRoomId?: string,
  description?: string,
  fields?: Indexable<string | CustomField>,
  reminders?: CalendarEventReminder[],
  image?: string,
  numRSVPs?: number,
  source?: string,
  externalId?: string,
  templateId?: string,
  carePlanId?: string,
  carePlanNote?: string,
  enduserFormResponses?: EnduserFormResponseForEvent[],
  sharedContentIds?: string[],
  attachments?: GenericAttachment[]
  bookingPageId?: string,
  locationId?: string,
  locationIds?: string[],
  location?: string,
  locationNotes?: string,
  locationURL?: string,
  phone?: string,
  wasSelfScheduled?: boolean,
  agreedToTerms?: AppointmentTerm[],
  cancelledAt?: Date | '',
  rescheduledAt?: Date | '',
  rescheduledTo?: string,
  noShowedAt?: Date | '',
  portalSettings?: CalendarEventPortalSettings,
  isEphemeral?: boolean,
  videoIntegration?: VideoIntegrationType,
  videoURL?: string, // for storing built-in video links (e.g. join link for our built-in Zoom integration)
  videoStartURL?: string, // for storing built-in video links (e.g. join link for our built-in Zoom integration)
  externalVideoURL?: string, // for join links provided by integrations like Healthie
  videoHostUserId?: string, // so we know which integration to use for updating / deleting the event
  timezone?: Timezone
  copiedFrom?: string,
  sequence?: number,
  internalNotes?: string,
  hiddenFromPortal?: boolean,
  nextReminderInMS?: number | null,
  enduserAttendeeLimit?: number,
  bufferStartMinutes?: number,
  bufferEndMinutes?: number,
  canvasCoding?: CanvasCoding,
  canvasReasonCoding?: CanvasCoding,
  canvasLocationId?: string,
  completedAt?: Date | '',
  completedBy?: string, // user ID when manually completed, or integration title when completed via integration
  holdUntil?: Date,
  holdFormResponseId?: string,
  tags?: string[],
  cancelledGroupAttendees?: GroupCancellation[], // prevents reminders from processing
  attendeeStatuses?: AttendeeStatus[], // managed by user and includes broader scope than just cancellations
  useUserURL?: boolean,
  healthieZoomStartURL?: string,
  healthieZoomJoinURL?: string,
  instructions?: string,
  scheduledBy?: string,
  statusChangeSource?: {
    source: string,
    identifier: string,
    byEnduserExternal?: boolean, // e.g. if cancelled in Healthie, source is healthie, so this indicates patient vs not
  },
  dontAutoSyncPatientToHealthie?: boolean,
  displayTitle?: string,
  displayDescription?: string,
  dontBlockAvailability?: boolean,
  // Declares the event's user attendees explicitly out of office for its window. Unlike the
  // weeklyAvailabilities-derived notion of out-of-office, this works for users who never configure
  // working hours at all. Blocks appointment availability like any other event.
  outOfOffice?: boolean,
  previousStartTimes?: (number | string)[],
  requirePortalCancelReason?: boolean,
  startLinkToken?: string,
  canvasEncounterId?: string,
  allowGroupReschedule?: boolean, // allows a patient to reschedule even if there are multiple attendees (e.g. 1 + care giver)
  joinedVideoCall?: { id: string, at: Date }[],
  confirmedAt?: Date | '',
  preventRescheduleMinutesInAdvance?: number,
  preventCancelMinutesInAdvance?: number,
  preventRescheduleInPortal?: boolean,
  preventCancelInPortal?: boolean,
  sendIcsEmail?: boolean,
  healthieInsuranceBillingEnabled?: boolean,
  resendRemindersOnAttendeeAdd?: boolean,
  // isAllDay?: boolean,
}

export type PaymentProcessor = 'Square' | 'Stripe' | 'Chargebee'
export interface Product_readonly extends ClientRecord { }
export interface Product_required {
  title: string,
  cost: {
    amount: number, // following Stripe convention of smallest currency unit (e.g. cents for usd)
    currency: Currency // supported currencies
  },
  processor: PaymentProcessor,
}
export interface Product_updatesDisabled {}
export interface Product extends Product_readonly, Product_required, Product_updatesDisabled {
  description?: string,
  htmlDescription?: string,
  cptCode?: BillingCode,
  image?: string,
  showInPortal?: boolean,
  categories?: string[],
  maxCheckoutCount?: number | '',
  stripeSubscriptionId?: string,
  stripeProductId?: string,
  stripePriceId?: string,
  additionalStripePriceIds?: string[],
  chargebeeItemPriceId?: string,
  // the Chargebee site (as in Organization.chargebeeEnvironments) chargebeeItemPriceId belongs to. Blank:
  // the product matches that item price on every site, so set it when sites reuse an item price id
  chargebeeEnvironment?: string,
}

// One line of a products/prepare-stripe-checkout cart, naming either a Tellescope Product or a raw
// Stripe price that has no Product behind it. Exactly one of the three id fields must be set;
// subscriptionPriceId is what declares a raw item recurring (nothing infers it from Stripe).
// Raw price ids are rejected for enduser sessions - see the handler in api/v1/api.ts.
export type StripeCheckoutItem = {
  productId?: string,
  stripePriceId?: string,
  subscriptionPriceId?: string,
  quantity: number,
}

// One line of a products/prepare-chargebee-checkout cart. Products only: a patient can't name a raw
// Chargebee item price, so every line is priced from a Product's chargebeeItemPriceId.
export type ChargebeeCheckoutItem = {
  productId: string,
  quantity: number,
}

// A Chargebee hosted checkout page as products/prepare-chargebee-checkout returns it, for Chargebee.js.
// Times are Chargebee's, in seconds.
export type ChargebeeHostedPageSummary = {
  id: string,
  type: string,
  url: string,
  state: string,
  embed: boolean,
  created_at?: number,
  expires_at?: number,
}

// Backend-managed, on FormResponse.chargebeeCheckouts: a Chargebee hosted checkout that pays for this
// intake response. products/prepare-chargebee-checkout adds one per hosted page (up to 20 are kept,
// since a patient may open several and pay any of them); once the page has succeeded, checkout
// completion, the webhooks and the sweep release the response, set the invoice and subscription ids,
// and set finalizedAt last. Ids only.
export type ChargebeeCheckoutMarker = {
  environment: string, // the Chargebee site URL, as in Organization.chargebeeEnvironments
  businessEntityId?: string,
  hostedPageId: string,
  createdAt: Date,
  expiresAt: Date,
  finalizedAt?: Date,
  invoiceId?: string,
  subscriptionId?: string,
}

export interface Purchase_readonly extends ClientRecord {
  // intake responses the shop checkout behind this purchase was paid for (set by the Stripe Custom webhook)
  formResponseIds?: string[],
  // publishable key of the Stripe Custom account that was charged (set by the Stripe Custom webhook) —
  // the same key as Enduser.stripeCustomerIds[].stripeKey, so staff know which Stripe dashboard to use
  stripeKey?: string,
  // the Chargebee site (as in Organization.chargebeeEnvironments) and business entity charged, set by
  // the Chargebee webhook — the equivalent of stripeKey, so staff know which site to look in
  chargebeeEnvironment?: string,
  chargebeeBusinessEntityId?: string,
  // the Chargebee payment (transaction) a payment_succeeded Purchase records, so a resent event records it once
  chargebeeTransactionId?: string,
}
export interface Purchase_required {
  title: string,
  cost: {
    amount: number,
    currency: Currency
  },
  processor: PaymentProcessor,
  source?: string,
  enduserId: string,
}
export interface Purchase_updatesDisabled {}
export interface Purchase extends Purchase_readonly, Purchase_required, Purchase_updatesDisabled {
  description?: string,
  refundedAmount?: number,
  processedAt?: Date | '',
  productId?: string,
  productIds?: string[],
  externalId?: string,
  cptCode?: BillingCode,
  notes?: string,
  references?: RelatedRecord[],
  stripeProductName?: string,
  couponCodes?: string[],
}

type BuildPurchaseCreditInfo <T, I> = { type: T, info: I }
export type PurchaseCreditInfoForType = {
  "Credit": BuildPurchaseCreditInfo<"Credit", {
    amount: number,
    currency: Currency,
  }>,
  // "Voucher": BuildPurchaseCreditInfo<"Voucher", {}>,
}
export type PurcahseCreditType = keyof PurchaseCreditInfoForType
export type PurchaseCreditInfo = PurchaseCreditInfoForType[PurcahseCreditType]

export interface PurchaseCredit_readonly extends ClientRecord { }
export interface PurchaseCredit_required {
  title: string,
  enduserId: string,
  value: PurchaseCreditInfo,
}
export interface PurchaseCredit_updatesDisabled {}
export interface PurchaseCredit extends PurchaseCredit_readonly, PurchaseCredit_required, PurchaseCredit_updatesDisabled {
  usedAt?: Date | string,
  description?: string,
}
export type VideoIntegrationType = "Zoom" | "Twilio" | 'No Integration'
export interface CalendarEventTemplate_readonly extends ClientRecord { }
export interface CalendarEventTemplate_required {
  title: string,
  durationInMinutes: number,
}
export interface CalendarEventTemplate_updatesDisabled {}
export interface CalendarEventTemplate extends CalendarEventTemplate_readonly, CalendarEventTemplate_required, CalendarEventTemplate_updatesDisabled {
  accessTags?: string[],
  dontSyncToElation?: boolean,
  sendIcsEmail?: boolean,
  createAndBookAthenaSlot?: boolean,
  dontSyncToCanvas?: boolean,
  archivedAt?: Date | '',
  type?: string,
  enableVideoCall?: boolean,
  videoIntegration?: VideoIntegrationType,
  generateZoomLinkWhenBooked?: boolean,
  enableSelfScheduling?: boolean, // deprecated in favor of appointment booking pages modelss
  restrictedByState?: boolean,
  publicRead?: boolean, // not for enduser-wide access (until copied to a created calendar event)
  description?: string,
  reminders?: CalendarEventReminder[],
  image?: string,
  productIds?: string[],
  portalSettings?: CalendarEventPortalSettings,
  confirmationEmailDisabled?: boolean,
  confirmationSMSDisabled?: boolean,
  color?: string,

  carePlanForms?: string[],
  carePlanContent?: string[],
  carePlanFiles?: string[]

  enduserAttendeeLimit?: number,

  apiOnly?: boolean,
  bufferStartMinutes?: number,
  bufferEndMinutes?: number,
  // copied onto events created by portal / voice-agent booking and webapp template selection;
  // changing it never alters existing events
  dontBlockAvailability?: boolean,

  canvasCoding?: CanvasCoding,
  canvasReasonCoding?: CanvasCoding,
  tags?: string[],
  matchToHealthieTemplate?: boolean,
  healthieTemplateId?: string,
  useUserURL?: boolean,
  instructions?: string,
  dontAutoSyncPatientToHealthie?: boolean,
  displayTitle?: string,
  displayDescription?: string,
  requiresEnduser?: boolean,
  requirePortalCancelReason?: boolean,
  allowGroupReschedule?: boolean, // allows a patient to reschedule even if there are multiple attendees (e.g. 1 + care giver)
  preventRescheduleMinutesInAdvance?: number,
  preventCancelMinutesInAdvance?: number,
  preventRescheduleInPortal?: boolean,
  preventCancelInPortal?: boolean,
  // When enabled, an enduser cannot book this template while they already have an unresolved
  // upcoming event of the same template (any host). Absent/false means unrestricted, which is the
  // behavior for every template that predates this setting. Staff booking is not blocked; the
  // webapp shows an overridable warning instead.
  preventBookingWhenUpcomingExists?: boolean,
  athenaDepartmentId?: string,
  generateAthenaTelehealthLink?: boolean,
  athenaTypeId?: string, // for searching slots (default booking type)
  athenaBookingTypeId?: string, // for booking a different type than the slot
  healthieInsuranceBillingEnabled?: boolean,
  replaceHostOnReschedule?: boolean, // when enabled, replaces previous host(s) with the new host during reschedule
  resendRemindersOnAttendeeAdd?: boolean,
}

export interface AppointmentLocation_readonly extends ClientRecord {}
export interface AppointmentLocation_required {
  title: string,
}
export interface AppointmentLocation_updatesDisabled {}
export interface AppointmentLocation extends AppointmentLocation_readonly, AppointmentLocation_required, AppointmentLocation_updatesDisabled {
  address?: string,
  city?: string,
  zipCode?: string,
  state?: string,
  phone?: string,
  timezone?: Timezone,
  canvasLocationId?: string,
  canvasUseHostDefaultLocation?: boolean,
  healthieContactType?: string,
  healthieLocationId?: string,
  healthieUseZoom?: boolean,
  instructions?: string,
  tags?: string[],
  // Archived locations are left out of calendar_events.details_for_appointment_booking_page, so booking
  // pages stop offering them. Absent and '' both mean active (un-archiving writes ''), so filter on
  // truthiness rather than { $exists: false }.
  archivedAt?: Date | '',
}

// also includes per-template customizations, but naming is based on original purpose
export interface BookingRestrictions {
  templateId: string,
  restrictions: {
    state?: boolean,
    careTeam?: boolean,
    tagsPortal?: string[],
    hoursBefore?: number | '',
    hoursAfter?: number | '',
    shouldOpenJoinLink?: boolean,
  },
}
export type AppointmentTerm = {
  title: string,
  link: string,
}
export type Currency = 'USD' // subset of ISO 4217 Currency codes
export interface AppointmentBookingPage_readonly extends ClientRecord {}
export interface AppointmentBookingPage_required {
  title: string,
  locationIds: string[], // ids of AppointmentLocations
  calendarEventTemplateIds: string[],
}
export interface AppointmentBookingPage_updatesDisabled {}
export interface AppointmentBookingPage extends AppointmentBookingPage_readonly, AppointmentBookingPage_required, AppointmentBookingPage_updatesDisabled {
  accessTags?: string[],
  startDate?: Date,
  endDate?: Date,
  primaryColor?: string,
  secondaryColor?: string,
  backgroundColor?: string,
  fontFamily?: string,
  fontFace?: string,
  fontURL?: string,
  terms?: AppointmentTerm[],
  topLogo?: string,
  intakeTitle?: string,
  intakeDescription?: string,
  portalDescription?: string,
  thankYouRedirectURL?: string,
  thankYouTitle?: string,
  thankYouDescription?: string, 
  thankYouHeaderImageURL?: string,
  thankYouMainImageURL?: string,
  ga4measurementId?: string,
  hiddenFromPortal?: boolean,
  hoursBeforeBookingAllowed?: number | '',
  limitedToCareTeam?: boolean,
  limitedByState?: boolean,
  limitedByTagsPortal?: string[],
  enableUserSelection?: boolean,
  requireLocationSelection?: boolean,
  collectReason?: "Do Not Collect" | 'Optional' | 'Required',
  restrictionsByTemplate?: BookingRestrictions[],
  publicMulti?: boolean,
  publicUserTags?: string[],
  publicUserFilterTags?: string[],
  appointmentSlotsMaxHeight?: number,
  includeRelatedContactTypes?: string[],
  archivedAt?: Date | '',
  gtmTag?: string,
  dontRestrictRescheduleToOriginalHost?: boolean,
  calendarTitleText?: string, // Custom text for "Pick a date and time for your visit" - can be empty to hide
  emailFieldBehavior?: "required" | "optional" | "hidden",
  language?: string,
  publicShowLanguage?: boolean,
  // productIds?: string[], // defer to specific template
}

export interface CalendarEventRSVP_readonly extends ClientRecord {
  creatorType: SessionType;
}
export interface CalendarEventRSVP_required {
  eventId: string,
}
export interface CalendarEventRSVP_updatesDisabled {}
export interface CalendarEventRSVP extends CalendarEventRSVP_readonly, CalendarEventRSVP_required, CalendarEventRSVP_updatesDisabled {
  displayName: string,
  avatar?: string,
  status?: string,
}

export type WebhookRecord = {
  id: string,
  [index: string]: any,
}
export type WebhookUpdates = {
  recordBeforeUpdate: WebhookRecord, 
  update: Partial<WebhookRecord>,
}[]
export interface WebhookCall {  
  model: WebhookSupportedModel,
  message: string,
  type: CUD,
  event?: CalendarEvent & { id: string },
  records: WebhookRecord[],
  updates?: WebhookUpdates,
  relatedRecords: { [index: string]: WebhookRecord },
  timestamp: string,
  integrity: string,
  description?: string,
}

export type AutomationEventType =
    'onJourneyStart'
  | 'afterAction'
  | "formResponse"
  | "formResponses" // multiple forms submitted
  | "formUnsubmitted"
  | "formsUnsubmitted"
  | "ticketCompleted"
  | 'waitForTrigger'
  | "onCallOutcome"
  | "onAIDecision"
  | "onAIConversationOutcome"
  | "onError"

interface AutomationEventBuilder <T extends AutomationEventType, V extends object> {
  type: T,
  info: V,
}

export type CommunicationsChannel = "Email" | "SMS" | "Chat"

export interface AutomationForJourney { journeyId: string }
export interface WithJourneyId { journeyId: string }
export interface AutomationForJourneyState { state: string }
export interface AutomationForJourneyAndState extends AutomationForJourney, AutomationForJourneyState {}
export interface AutomationForAutomation { automationId: string }

export interface AutomationForForm { formId: string }
export interface WithFormId { formId: string }
export interface WithAutomationStepId { automationStepId: string }
export interface AutomationForTemplate { templateId: string }

export type SenderAssignmentStrategies = {
  'Care Team Primary': {
    type: 'Care Team Primary',
    info: {},
  },
  'Default': {
    type: 'Default',
    info: {},
  },
  'Care Team': {
    type: 'Care Team',
    info: {
      tags?: ListOfStringsWithQualifier,
    },
  },
}
export type SenderAssignmentStrategyType = keyof SenderAssignmentStrategies
export type SenderAssignmentStrategy = SenderAssignmentStrategies[SenderAssignmentStrategyType]

export interface AutomationForSender { 
  assignment?: SenderAssignmentStrategy,
  senderId: string // default sender
}
export interface AutomationForFormRequest extends AutomationForForm, AutomationForSender { channel?: CommunicationsChannel }
export interface AutomationForMessage extends AutomationForTemplate, AutomationForSender {
  sendToDestinationOfRelatedContactTypes?: string[],
  hiddenFromTimeline?: boolean,
}
export interface AutomationForWebhook { 
  message: string,
  url?: string,
  secret?: string,
  fields?: LabeledField[],
  headers?: LabeledField[],
  method?: 'get' | 'patch' | 'post' | 'put' | 'delete',
  rawJSONBody?: string,
}

export type FormResponseAutomationEvent = AutomationEventBuilder<'formResponse', {
  automationStepId: string, 
}> 
export type FormResponsesAutomationEvent = AutomationEventBuilder<'formResponses', {
  automationStepId: string, 
}> 
export type UnitOfTime = "Seconds" | "Minutes" | "Hours" | "Days"

export type FormSubmitCancellationConditionInfo = { automationStepId: string }
export type CancelConditions = {
  formResponse: { type: 'formResponse', info: FormSubmitCancellationConditionInfo },
  formResponses: { type: 'formResponses', info: FormSubmitCancellationConditionInfo & { unsubmittedFormCount: number } }
}
export type CancelConditionType = keyof CancelConditions
export type CancelCondition = CancelConditions[CancelConditionType]

export type AfterActionEventInfo = {
  automationStepId: string,
  delayInMS: number, // the real delay (much easier for DB queries)
  delay: number, // for displaying in editor
  unit: UnitOfTime, // for displaying in editor
  officeHoursOnly?: boolean,
  useEnduserTimezone?: boolean,
  cancelConditions?: CancelCondition[]
  abTestCondition?: string,
}
export type TicketCompletedEventInfo = {
  automationStepId: string,
  closedForReason?: string, // null for default option
}
export interface FormUnsubmittedEventInfo extends AfterActionEventInfo {}

export type AfterActionAutomationEvent = AutomationEventBuilder<'afterAction', AfterActionEventInfo & {
  formCondition?: {
    formId: string,
    formFieldId: string,
    before?: boolean,
  }
  fieldCondition?: {
    field: string,
    before?: boolean,
  }
  eventCondition?: {
    before?: boolean,
  },
  dayOfMonthCondition?: {
    dayOfMonth: number, // 1-31
    hour?: number, // 0-23, defaults to 9 AM
    minute?: number, // 0-59, defaults to 0
  },
  skipIfDelayPassed?: boolean,
}> 
export type FormUnsubmittedEvent = AutomationEventBuilder<'formUnsubmitted', FormUnsubmittedEventInfo> 
export type FormsUnsubmittedEvent = AutomationEventBuilder<'formsUnsubmitted', FormUnsubmittedEventInfo> 
export type OnJourneyStartAutomationEvent = AutomationEventBuilder<'onJourneyStart', {}> 
export type TicketCompletedAutomationEvent = AutomationEventBuilder<'ticketCompleted', TicketCompletedEventInfo>
export type WaitForTriggerAutomationEvent = AutomationEventBuilder<'waitForTrigger', { automationStepId: string, triggerId: string }> 
export type OnCallOutcomeAutomationEvent = AutomationEventBuilder<'onCallOutcome', { automationStepId: string, outcome: string }>
export type OnAIDecisionAutomationEvent = AutomationEventBuilder<'onAIDecision', { automationStepId: string, outcomes: string[] }>
// branches from a 'startAIConversation' step when the AI conversation ends with this outcome (the SMS sibling of 'onCallOutcome')
export type OnAIConversationOutcomeAutomationEvent = AutomationEventBuilder<'onAIConversationOutcome', { automationStepId: string, outcome: string }>

export type OnErrorEventInfo = {
  automationStepId: string,
}
export type OnErrorAutomationEvent = AutomationEventBuilder<'onError', OnErrorEventInfo>

export type AutomationEventForType = {
  'onJourneyStart': OnJourneyStartAutomationEvent
  'afterAction': AfterActionAutomationEvent
  "formResponse":  FormResponseAutomationEvent
  "formResponses": FormResponsesAutomationEvent
  'formUnsubmitted': FormUnsubmittedEvent
  'formsUnsubmitted': FormsUnsubmittedEvent
  'ticketCompleted': TicketCompletedAutomationEvent
  'waitForTrigger': WaitForTriggerAutomationEvent
  'onCallOutcome': OnCallOutcomeAutomationEvent,
  'onAIDecision': OnAIDecisionAutomationEvent
  'onAIConversationOutcome': OnAIConversationOutcomeAutomationEvent
  'onError': OnErrorAutomationEvent
}
export type AutomationEvent = AutomationEventForType[keyof AutomationEventForType]

export type SetEnduserStatusInfo = { status: string }

interface AutomationActionBuilder <T extends string, V extends object> {
  type: T,
  info: V,
  continueOnError?: boolean,
  isBrandedWebhook?: boolean,
}

export type AssignToQueueInfo = {
  queueId: string,
  tags?: ListOfStringsWithQualifier,
}

export type CreateTicketAssignmentStrategies = {
  'care-team-random': {
    type: 'care-team-random',
    info: {}, 
  },
  'care-team-primary': {
    type: 'care-team-primary',
    info: {}, 
  },
  'by-tags': {
    type: 'by-tags',
    info: ListOfStringsWithQualifier, 
  },
  'previous-owner': {
    type: 'previous-owner',
    info: {}, 
  },
  'queue': {
    type: 'queue',
    info: AssignToQueueInfo, 
  },
  'Recently-Booked Appointment Host': {
    type: 'Recently-Booked Appointment Host',
    info: {}, 
  },
  'Form Submitter for Journey Trigger': {
    type: 'Form Submitter for Journey Trigger',
    info: {}, 
  },
  'default': {
    type: 'default',
    info: {}, 
  },
}
export type CreateTicketAssignmentStrategyType = keyof CreateTicketAssignmentStrategies
export type CreateTicketAssignmentStrategy = CreateTicketAssignmentStrategies[CreateTicketAssignmentStrategyType]
export type CreateTicketActionInfo = {
  title: string,
  assignmentStrategy: CreateTicketAssignmentStrategy, // add or options with new types for CreateTicketAssignmentStrategy
  defaultAssignee: string,
  restrictByState?: boolean,
  restrictByCareTeam?: boolean,
  closeReasons?: string[],
  forCarePlan?: boolean,
  hiddenFromTickets?: boolean,
  description?: string,
  htmlDescription?: string,
  actions?: TicketAction[],
  closeOnFinishedActions?: boolean,
  dueDateOffsetInMS?: number,
  skipDaysOfWeekForDueDate?: number[], // following JS convention of Sunday = 0 
  requireConfirmation?: boolean,
  reminders?: TicketReminder[],
  priority?: number,
  preserveContext?: boolean,
  tags?: string[],
  contextFormIds?: string[],
  contextEnduserFields?: string[],
  contextContentIds?: string[],
  disableEditTitle?: boolean,
  skipCareTeamAssignment?: boolean,
}

export type SendEmailAutomationAction = AutomationActionBuilder<'sendEmail', AutomationForMessage & { fromEmailOverride?: string, ccRelatedContactTypes?: string[], customEmailField?: string, }>
export type NotifyTeamAutomationAction = AutomationActionBuilder<'notifyTeam', {
  templateId: string,
  forAssigned: boolean,
  roles?: string[],
  tags?: ListOfStringsWithQualifier,
  dontSendEmail?: boolean,
  sendSMS?: boolean,
  smsTemplateId?: string,
}>
export type SendSMSAutomationAction = AutomationActionBuilder<'sendSMS', AutomationForMessage & { phoneNumberOverride?: string }>
export type SendFormAutomationAction = AutomationActionBuilder<'sendForm', AutomationForFormRequest>
export type PushFormsAutomationAction = AutomationActionBuilder<'pushFormsToPortal', { formIds?: string[], formGroupIds?: string[] }>
export type SetEnduserStatusAutomationAction = AutomationActionBuilder<'setEnduserStatus', SetEnduserStatusInfo>
export type CreateTicketAutomationAction = AutomationActionBuilder<'createTicket', CreateTicketActionInfo>
export type SendWebhookAutomationAction = AutomationActionBuilder<'sendWebhook', AutomationForWebhook>
export type ShareContentAutomationAction = AutomationActionBuilder<'shareContent', {
  managedContentRecordIds: string[],
}>
export type AddEnduserTagsAutomationAction = AutomationActionBuilder<'addEnduserTags', { tags: string[], replaceExisting?: boolean }>
export type RemoveEnduserTagsAutomationAction = AutomationActionBuilder<'removeEnduserTags', { tags: string[] }>

/**
 * The journey-step halves of the `Add / Remove / Update List Item` TRIGGER actions, carrying the same
 * `ListItemMutation` info and applied by the same helper (apply_list_item_mutation, api/modules/
 * automation_triggers.ts) — so a list field added to ENDUSER_LIST_FIELD_CONFIG reaches journeys and
 * triggers together.
 *
 * They differ from the trigger actions in exactly two ways, both deliberate: the resulting write DOES
 * fire enduser automations (journey -> trigger chaining is the point of having them in a journey), and
 * it writes a user_log so the change appears in the patient's Logs tab.
 */
export type AddListItemAutomationAction = AutomationActionBuilder<'addListItem', ListItemMutation>
// no `values`: the action removes EVERY entry matching `match`, whatever else those entries carry
export type RemoveListItemAutomationAction = AutomationActionBuilder<'removeListItem', Omit<ListItemMutation, 'values'>>
export type UpdateListItemAutomationAction = AutomationActionBuilder<'updateListItem', ListItemMutation>
export type AddToJourneyAutomationAction = AutomationActionBuilder<'addToJourney', { journeyId: string }>
export type RemoveFromJourneyAutomationAction = AutomationActionBuilder<'removeFromJourney', { journeyId: string }>
export type RemoveFromAllJourneysAutomationAction = AutomationActionBuilder<'removeFromAllJourneys', { }>
export type IterableSendEmailAutomationAction = AutomationActionBuilder<'iterableSendEmail', { campaignId: string }>
export type ZendeskCreateTicketAutomationAction = AutomationActionBuilder<'zendeskCreateTicket', {
  templateId: string,
  defaultSenderId: string,
  isInternalNote?: boolean,
}>
export type CreateCarePlanAutomationAction = AutomationActionBuilder<'createCarePlan', { 
  title: string, 
  htmlDescription?: string, 
  hideRemainingTicketsProgress?: boolean 
  highlightedEnduserFields?: string[],
  closeAutomaticallyByTicket?: boolean,
}>
export type CompleteCarePlanAutomationAction = AutomationActionBuilder<'completeCarePlan', {}>
export type ZusSyncAutomationAction = AutomationActionBuilder<'zusSync', {}>
export type ZusPullAutomationAction = AutomationActionBuilder<'zusPull', {}>
export type MetriportSyncAutomationAction = AutomationActionBuilder<'metriportSync', { facilityId: string, integrationTitle?: string }>
export type MetriportPushFormResponseAutomationAction = AutomationActionBuilder<'metriportPushFormResponse', {
  formId?: string,
  integrationTitle?: string,
}>
export type ZusSubscribeAutomationAction = AutomationActionBuilder<'zusSubscribe', { practitionerId: string, packageIds: string[] }>
export type PagerDutyCreateIncidentAutomationAction = AutomationActionBuilder<'pagerDutyCreateIncident', { type: string, title: string, serviceId: string }>
export type SmartMeterOrderLineItem = { quantity: number, sku: string }
export type SmartMeterPlaceOrderAutomationAction = AutomationActionBuilder<'smartMeterPlaceOrder', {
  lines: SmartMeterOrderLineItem[],
  shipping?: string,
}>

export type BelugaAutoRxPatientPreferenceItem = {
  name: string,
  strength: string,
  refills: string,
  quantity: string,
  medId: string,
}
export type BelugaAutoRxAutomationAction = AutomationActionBuilder<'belugaAutoRx', {
  formId: string,
  patientPreference?: BelugaAutoRxPatientPreferenceItem,
  pharmacyId?: string,
  useOrganizationMapping?: boolean,
  customFieldName?: string,
}>
export type BelugaUpdateVisitPatientPreferenceItem = {
  name: string,
  strength: string,
  refills: string,
  quantity: string,
  daysSupply: string,
  medId: string,
}
export type BelugaUpdateVisitAutomationAction = AutomationActionBuilder<'belugaUpdateVisit', {
  formId: string,
  patientPreferences?: BelugaUpdateVisitPatientPreferenceItem[],
  pharmacyId?: string,
  useOrganizationMapping?: boolean,
  customFieldName?: string,
}>
export type BelugaAutomationMappingEntry = {
  title?: string,
  enduserCondition: Record<string, any>,
  patientPreferences: BelugaUpdateVisitPatientPreferenceItem[],
  pharmacyId: string,
}
export type BelugaTriggerRefillPatientPreferenceItem = {
  medId: string,
}
export type BelugaTriggerRefillAutomationAction = AutomationActionBuilder<'belugaTriggerRefill', {
  formId: string,
  patientPreferences?: BelugaTriggerRefillPatientPreferenceItem[],
  useOrganizationMapping?: boolean,
  customFieldName?: string,
}>
export type MdiTriggerRefillAutomationAction = AutomationActionBuilder<'mdiTriggerRefill', {
  onlySubmitWhenDue?: boolean, // only submit orders whose scheduled date has arrived
  // MDI offering IDs this step releases. When set, only orders that contain nothing but these offerings
  // are approved, so a journey per medication releases only its own medication. Empty or absent: the
  // next order of every refill sequence is released (the original behavior).
  offeringIds?: string[],
}>
export type SendChatAutomationAction = AutomationActionBuilder<'sendChat', { 
  templateId: string, 
  identifier: string, 
  includeCareTeam?: boolean,
  careTeamTags?: ListOfStringsWithQualifier,
  userIds?: string[], // for when not includeCareTeam
  sendToDestinationOfRelatedContactTypes?: string[],
}>
export type HealthieSyncAutomationAction = AutomationActionBuilder<'healthieSync', {}>
export type HealthieAddToCourseAutomationAction = AutomationActionBuilder<'healthieAddToCourse', { courseId: string }>
export type HealthieSendChatAutomationAction = AutomationActionBuilder<'healthieSendChat', { templateId: string, identifier: string, includeCareTeam?: boolean }>
export type HealthiePushFormsAutomationAction = AutomationActionBuilder<'healthiePushForms', { formIds: string[] }>
export type CompleteTicketsAutomationAction = AutomationActionBuilder<'completeTickets', { journeyIds?: string[] }>
export type ChangeContactTypeAutomationAction = AutomationActionBuilder<'changeContactType', { type: string }>
export type ActiveCampaignSyncAutomationAction = AutomationActionBuilder<'activeCampaignSync', { }>
export type ActiveCampaignAddToListsAutomationAction = AutomationActionBuilder<'activeCampaignAddToLists', { listIds: string[] }>
export type SwitchToRelatedContactAutomationAction = AutomationActionBuilder<'switchToRelatedContact', { type: string, otherTypes?: string[] }>
export type ElationSyncAutomationAction = AutomationActionBuilder<'elationSync', { }>
export type AthenaSyncAutomationAction = AutomationActionBuilder<'athenaSync', { departmentid: string }>
export type CanvasSyncAutomationAction = AutomationActionBuilder<'canvasSync', {}>
export type CanvasCreateNoteAutomationAction = AutomationActionBuilder<'canvasCreateNote', {
  formIds: string[],
  matchCareTeamTagsForCanvasPractitionerResolution: ListOfStringsWithQualifier,
  noteCoding: CanvasCoding,
  syncAllFormResponses?: boolean,
}>
export type CanvasAddToGroupAutomationAction = AutomationActionBuilder<'canvasAddToGroup', {
  groupId: string,
}>
export type CancelFutureAppointmentsAutomationAction = AutomationActionBuilder<'cancelFutureAppointments', {}>
export type DevelopHealthMedicationEligibilityAutomationAction = AutomationActionBuilder<'developHealthMedEligibility', {
  drugs: DevelopHealthDrug[],
  diagnoses: DevelopHealthDiagnosis[],
  providerUserId: string,
  mock_result?: DevelopHealthMockResult,
}>

export type IterableFieldsMapping = {
  iterable: string,
  tellescope: string,
}
export type IterableCustomEventAutomationAction = AutomationActionBuilder<'iterableCustomEvent', { 
  eventName: string,
  description: string, // for logging in timeline 
  dataFieldsMapping?: IterableFieldsMapping[]
  environment?: string, // for additional API keys
  customEmailField?: string, // for using custom field as built-in iterable email field
}>
export type AddAccessTagsAutomationAction = AutomationActionBuilder<'addAccessTags', { tags: string[], replaceExisting?: boolean }>
export type RemoveAccessTagsAutomationAction = AutomationActionBuilder<'removeAccessTags', { tags: string[] }>

export type EnduserFieldSetterType = 'Custom Value' | 'Current Timestamp' | 'Current Date' | "Increment Number" | "Date Difference"
export type EnduserFieldSetter = {
  name: string,
  type: EnduserFieldSetterType,
  value: string,
  increment?: number, // MS increment for timestamp/date fields, numeric increment for number fields
  dateDifferenceOptions?: {
    date1: string, // field name, ISO string, MM-DD-YYYY string, or "$now"
    date2: string, // field name, ISO string, MM-DD-YYYY string, or "$now"
  }
}
export type SetEnduserFieldsAutomationAction = AutomationActionBuilder<'setEnduserFields', {
  fields: EnduserFieldSetter[]
}>
export type CustomerIOIdentifyAction = AutomationActionBuilder<'customerIOIdentify', {}>
export type CustomerIOTrackAction = AutomationActionBuilder<'customerIOTrack', {
  event: string,
  trackProperties?: string[]
}>
export type CancelCurrentEventAction = AutomationActionBuilder<'cancelCurrentEvent', {}>
export type ConfirmCurrentEventAction = AutomationActionBuilder<'confirmCurrentEvent', {}>

export type AutomationConditionType = 'atJourneyState' // deprecated
export type AutomationConditionBuilder <T extends AutomationConditionType, V extends object>  = {
  type: T,
  info: V,
}
export type AtJourneyStateAutomationCondition = AutomationConditionBuilder<'atJourneyState', AutomationForJourneyAndState>
export type AutomationCondition = AtJourneyStateAutomationCondition
export type OutboundCallAutomationAction = AutomationActionBuilder<'outboundCall', {
  treeId: string, // id of the call tree to use
}>
export type RemoveCareTeamAutomationAction = AutomationActionBuilder<
  'removeCareTeam', 
  AutomationTriggerActions['Remove Care Team']['info']
>
export type AssignCareTeamAutomationAction = AutomationActionBuilder<
  'assignCareTeam', 
  AutomationTriggerActions['Assign Care Team']['info']
>
export type CallUserAutomationAction = AutomationActionBuilder<
  'callUser',
  {
    message: string,
    routeBy: "Appointment Host" | "Match Users",
    restrictToCareTeam?: boolean,
    tags?: ListOfStringsWithQualifier,
    limit?: number,
  }
>
export type StripeChargeCardOnFileAutomationAction = AutomationActionBuilder<'stripeChargeCardOnFile', {
  stripeKey?: string, // indicating custom vs. stripe connect
  priceIds: string[], // Stripe price ids to charge
  productIds?: string[], // Tellescope product IDs to extract price IDs from
  subscriptionPriceId?: string
}>
export type StripeCancelSubscriptionAutomationAction = AutomationActionBuilder<'stripeCancelSubscription', {
  stripeKey?: string,           // Custom stripe account (required for now)
  metadataKey: string,          // Metadata key to search by
  metadataValue: string,        // Value to match (supports {{field}} template syntax)
  cancelImmediately?: boolean,  // true = immediate, false = end of billing period
}>
export type ChargebeeChargeCardOnFileAutomationAction = AutomationActionBuilder<'chargebeeChargeCardOnFile', {
  chargebeeEnvironment: string,  // Which Chargebee environment to use
  // Which business entity's customer to charge. Optional: without it the patient's only customer on
  // the site is charged, and a patient with customers in several entities is refused.
  chargebeeBusinessEntityId?: string,
  chargeType: 'One-Time' | 'Subscription',  // Branching between one-time invoice vs subscription
  itemPriceId: string,           // Chargebee item_price_id
  quantity?: number,             // Quantity (default 1)
  couponIds?: string[],          // Chargebee coupon IDs to apply
}>

export type AIContextSource = {
  type: "Email" | "SMS" | "PhoneCall"
  limit: number,
}
// Reserved outcome for onAIDecision events: a child step listing this in its outcomes acts as the
// fallback branch when the AI's answer matches no configured outcome. Never shown to users — the
// Journey Editor renders it as a first-class "Fallback" option ("No Matching Outcome").
export const AI_DECISION_NO_MATCH_OUTCOME = '____NO_MATCH____'
export type AIDecisionAutomationAction = AutomationActionBuilder<'aiDecision', {
  outcomes: string[],
  prompt?: string,                                    // legacy, optional
  sources?: AIContextSource[],                        // legacy, optional
  aiSummaryConfiguration?: AISummaryConfiguration,    // new shared config
}>
export type GenerateEnduserSummaryAutomationAction = AutomationActionBuilder<'generateEnduserSummary', {
  aiSummaryConfiguration?: AISummaryConfiguration, // includeProfileFields defaults to true for this action
}>
// Drafts a reply to the message that started the journey and saves it to that record's
// suggestedReply field for staff review — it never sends anything. Requires a message in
// journeyContext (smsId / emailId / chatRoomId); it no-ops with a logged error otherwise.
export type GenerateSuggestedReplyAutomationAction = AutomationActionBuilder<'generateSuggestedReply', {
  aiSummaryConfiguration?: AISummaryConfiguration,
}>
export type CreateNoteAutomationAction = AutomationActionBuilder<'createNote', {
  title: string, // supports merge fields like {{enduser.fname}}; capped at note title limit (250)
  text?: string, // deterministic note text; supports merge fields like {{enduser.fname}}
  tags?: string[],
  hiddenFromTimeline?: boolean,
  aiSummaryConfiguration?: AISummaryConfiguration, // when .enabled, note text is AI-generated and `text` is ignored
}>
export type AssignInboxItemAutomationAction = AutomationActionBuilder<'assignInboxItem', {
  tags: ListOfStringsWithQualifier,
  limit: number,
}>
export type CreateScriptSureDraftAutomationAction = AutomationActionBuilder<'createScriptSureDraft', {
  prescriptionRouteId: string,            // fallback when dynamic matching is enabled
  matchMedicationTitle?: string,          // when set, restrict to routes with this exact title
  matchEnduserState?: boolean,            // when true, restrict to routes whose state === enduser.state
}>
// Pushes the enduser to VITL as a create-or-update, keyed on the Tellescope enduser id (uid).
// Takes no configuration — the webhook URL and shared secret come from the org's VITL integration record.
export type PushVITLPatientAutomationAction = AutomationActionBuilder<'pushVITLPatient', {}>
// Starts an AI agent conversation with the enduser over a messaging channel (SMS v1) — the
// messaging sibling of the phone tree 'AI Agent' step. The step's automated_action completes
// immediately; the journey branches later via 'onAIConversationOutcome' events when the agent
// ends the conversation with an outcome.
export type StartAIConversationActionInfo = AIAgentBaseConfig & {
  channel: 'SMS', // v1: SMS only; conversations are scoped per (channel, source, destination)
  senderId: string, // user the AI's messages are attributed to (message userId + merge-field context)
  fromNumber?: string, // source number — must be one of the organization's numbers; defaults to organization.twilioNumber
  initialMessage: string, // opening SMS, sent immediately; supports merge fields like {{enduser.fname}}
  inactivityTimeoutHours?: number, // conversation auto-ends after this idle window (default 72)
}
export type StartAIConversationAutomationAction = AutomationActionBuilder<'startAIConversation', StartAIConversationActionInfo>

export type AutomationActionForType = {
  'aiDecision': AIDecisionAutomationAction,
  'generateEnduserSummary': GenerateEnduserSummaryAutomationAction,
  'generateSuggestedReply': GenerateSuggestedReplyAutomationAction,
  'createNote': CreateNoteAutomationAction,
  'startAIConversation': StartAIConversationAutomationAction,
  'assignInboxItem': AssignInboxItemAutomationAction,
  'stripeChargeCardOnFile': StripeChargeCardOnFileAutomationAction,
  'stripeCancelSubscription': StripeCancelSubscriptionAutomationAction,
  'chargebeeChargeCardOnFile': ChargebeeChargeCardOnFileAutomationAction,
  'outboundCall': OutboundCallAutomationAction,
  "sendEmail" : SendEmailAutomationAction,
  "sendSMS": SendSMSAutomationAction,
  "sendChat": SendChatAutomationAction,
  "sendForm": SendFormAutomationAction,
  "createTicket": CreateTicketAutomationAction,
  'sendWebhook': SendWebhookAutomationAction,
  'setEnduserStatus': SetEnduserStatusAutomationAction,
  'setEnduserFields': SetEnduserFieldsAutomationAction,
  'shareContent': ShareContentAutomationAction,
  'notifyTeam': NotifyTeamAutomationAction,
  'addEnduserTags': AddEnduserTagsAutomationAction,
  'removeEnduserTags': RemoveEnduserTagsAutomationAction,
  addListItem: AddListItemAutomationAction,
  removeListItem: RemoveListItemAutomationAction,
  updateListItem: UpdateListItemAutomationAction,
  'addAccessTags': AddAccessTagsAutomationAction,
  'removeAccessTags': RemoveAccessTagsAutomationAction,
  'addToJourney': AddToJourneyAutomationAction,
  'removeFromJourney': RemoveFromJourneyAutomationAction,
  removeFromAllJourneys: RemoveFromAllJourneysAutomationAction,
  'iterableSendEmail': IterableSendEmailAutomationAction,
  'iterableCustomEvent': IterableCustomEventAutomationAction,
  'zendeskCreateTicket': ZendeskCreateTicketAutomationAction,
  'createCarePlan': CreateCarePlanAutomationAction,
  'completeCarePlan': CompleteCarePlanAutomationAction,
  'zusSync': ZusSyncAutomationAction,
  'zusPull': ZusPullAutomationAction,
  'metriportSync': MetriportSyncAutomationAction,
  'metriportPushFormResponse': MetriportPushFormResponseAutomationAction,
  'zusSubscribe': ZusSubscribeAutomationAction,
  'pagerDutyCreateIncident': PagerDutyCreateIncidentAutomationAction,
  'smartMeterPlaceOrder': SmartMeterPlaceOrderAutomationAction,
  'belugaAutoRx': BelugaAutoRxAutomationAction,
  'belugaUpdateVisit': BelugaUpdateVisitAutomationAction,
  'belugaTriggerRefill': BelugaTriggerRefillAutomationAction,
  'mdiTriggerRefill': MdiTriggerRefillAutomationAction,
  'healthieSync': HealthieSyncAutomationAction,
  healthieAddToCourse: HealthieAddToCourseAutomationAction,
  healthieSendChat: HealthieSendChatAutomationAction,
  healthiePushForms: HealthiePushFormsAutomationAction,
  'completeTickets': CompleteTicketsAutomationAction,
  'changeContactType': ChangeContactTypeAutomationAction,
  activeCampaignSync: ActiveCampaignSyncAutomationAction,
  activeCampaignAddToLists: ActiveCampaignAddToListsAutomationAction,
  switchToRelatedContact: SwitchToRelatedContactAutomationAction,
  'elationSync': ElationSyncAutomationAction,
  'athenaSync': AthenaSyncAutomationAction,
  canvasSync: CanvasSyncAutomationAction,
  canvasCreateNote: CanvasCreateNoteAutomationAction,
  canvasAddToGroup: CanvasAddToGroupAutomationAction,
  pushFormsToPortal: PushFormsAutomationAction,
  developHealthMedEligibility: DevelopHealthMedicationEligibilityAutomationAction,
  cancelFutureAppointments: CancelFutureAppointmentsAutomationAction,
  customerIOIdentify: CustomerIOIdentifyAction,
  customerIOTrack: CustomerIOTrackAction,
  cancelCurrentEvent: CancelCurrentEventAction,
  confirmCurrentEvent: ConfirmCurrentEventAction,
  removeCareTeam: RemoveCareTeamAutomationAction,
  assignCareTeam: AssignCareTeamAutomationAction,
  callUser: CallUserAutomationAction,
  createScriptSureDraft: CreateScriptSureDraftAutomationAction,
  pushVITLPatient: PushVITLPatientAutomationAction,
}
export type AutomationActionType = keyof AutomationActionForType
export type AutomationAction = AutomationActionForType[AutomationActionType]
export type BrandedWebhookActions = "Puppeteer: Start Agent"

export interface AutomationStep_readonly extends ClientRecord {}
export interface AutomationStep_required {
  events: AutomationEvent[],
  conditions?: AutomationCondition[],
  enduserConditions?: Record<any, any>,
  action: AutomationAction,
}
export interface AutomationStep_updatesDisabled {}
export interface AutomationStep extends AutomationStep_readonly, AutomationStep_required, AutomationStep_updatesDisabled {
  journeyId: string,
  flowchartUI?: FlowchartUI,
  continueOnError?: boolean,
  tags?: string[],
}

export type RelatedRecord = { type: string, id: string, creator?: string, environment?: string }
export interface UserNotification_readonly extends ClientRecord {}
export interface UserNotification_required {
  userId: string,
  type: string,
  message: string,
}
export interface UserNotification_updatesDisabled {}
export interface UserNotification extends UserNotification_readonly, UserNotification_required, UserNotification_updatesDisabled {
  read?: boolean,
  relatedRecords?: RelatedRecord[],
}

export type ObservationValue = {
  value: number,
  unit: string,
}
export type ObservationComponentCoding = {
  system: string,
  code: string,
  display?: string,
}
export type ObservationComponent = {
  code: { text: string, coding?: ObservationComponentCoding[] },
  valueQuantity: ObservationValue,
}
// see https://build.fhir.org/valueset-observation-status.html
export type ObservationStatusCode = (
    'registered'  
  | 'preliminary' 
  | 'final' // recording is done
  | 'amended' 
  | 'corrected' 
  | 'cancelled' 
  | 'entered-in-error' 
  | 'unknown'
)
export type ObservationCategory = 'vital-signs' | 'laboratory'

export interface EnduserObservation_readonly extends ClientRecord {}
export interface EnduserObservation_required {
  status: ObservationStatusCode,
  category: ObservationCategory,
  enduserId: string,
  measurement: ObservationValue,
}
export interface EnduserObservation_updatesDisabled {}
export interface EnduserObservation extends EnduserObservation_readonly, EnduserObservation_required, EnduserObservation_updatesDisabled {
  recordedAt?: Date,
  timestamp: Date,
  code?: string,
  type?: string,
  source?: string, // who generated this (e.g. self-reported vs lab work)
  notes?: string,
  qualitativeResult?: string, // For non-numeric results like "positive", "negative", "normal"
  refRange?: string, // Reference range for lab results (e.g. "0-100", "< 5.0")
  statusIndicator?: string, // Lab result status indicator (e.g. "Normal", "High", "Low")
  externalId?: string,
  deviceId?: string,
  references?: RelatedRecord[],
  reviewedAt?: Date,
  reviewedBy?: string,
  statusChangedBy?: string, // when updating code (e.g. to cancelled or entered-in-error), track who made that change
  classifications?: { configurationId: string, classification: string }[]
  beforeMeal?: boolean,
  medStatus?: string,
  flags?: string[], // org-configurable classification values, from Organization.observationFlagOptions
  timestampIsEstimated?: boolean,
  irregularHeartbeat?: boolean,
  dontTrigger?: boolean,
  showWithPlotsByUnit?: string[],
  invalidationReason?: string,
  excludeFromVitalCountLookback?: boolean,
  components?: ObservationComponent[],
  programs?: RecordProgram[],
}

export type BlockType = 'h1' | 'h2' | 'html' | 'raw-html' | 'image' | 'youtube' | 'pdf' | 'iframe' | 'content-link'

export type BlockStyle = {
  width?: number,
  height?: number,
  backgroundColor?: string,
  borderColor?: string,
  borderWidth?: number,
  textColor?: string,
}

export type ContentBlockBuilder <BLOCK extends BlockType, INFO extends object> = {
  type: BLOCK,
  info: INFO,
  style?: BlockStyle,
}

export type BlockContentText = { text: string }
export type BlockContentMedia = {
  link: string,
  name?: string,
  alt?: string,
  height?: number,
  maxHeight?: number,
  width?: number,
  maxWidth?: number
}
export type BlockContentH1 = ContentBlockBuilder<'h1', BlockContentText>
export type BlockContentH2 = ContentBlockBuilder<'h2', BlockContentText>
export type BlockContentHTML = ContentBlockBuilder<'html', { html: string }>
export type BlockContentRawHTML = ContentBlockBuilder<'raw-html', { html: string }>
export type BlockContentImage = ContentBlockBuilder<'image', BlockContentMedia>
export type BlockContentPDF = ContentBlockBuilder<'pdf', BlockContentMedia>
export type BlockContentYoutube = ContentBlockBuilder<'youtube', BlockContentMedia>
export type BlockContentIFrame = ContentBlockBuilder<'iframe', BlockContentMedia>
export type BlockContentLink = ContentBlockBuilder<'content-link', { recordId: string }>

export type Block = (
    BlockContentYoutube
  | BlockContentPDF
  | BlockContentImage
  | BlockContentHTML
  | BlockContentRawHTML
  | BlockContentH1
  | BlockContentH2
  | BlockContentIFrame
  | BlockContentLink
)

export const TEXT_EMBEDDING_ADA_002 = "text-embedding-ada-002"
export const EmbeddingInfo = {
  [TEXT_EMBEDDING_ADA_002]: {
    maxTokens: 8191,
  }
}
export type EmbeddingType = keyof typeof EmbeddingInfo

export type ManagedContentRecordType = 'Article' | 'PDF' | 'Video'
export type ManagedContentRecordAssignmentType = 'All' | "By Tags" | 'Manual' | 'Individual'
export interface ManagedContentRecord_readonly extends ClientRecord {}
export interface ManagedContentRecord_required {
  title: string,
  textContent: string,
  htmlContent: string,
}
export interface ManagedContentRecord_updatesDisabled {
  type?: ManagedContentRecordType,
}
export interface ManagedContentRecord extends ManagedContentRecord_readonly, ManagedContentRecord_required, ManagedContentRecord_updatesDisabled {
  accessTags?: string[],
  index?: number,
  headerPhoto?: string,
  publicRead?: boolean,
  allowUnauthenticatedAccess?: boolean,
  slug?: string,
  description?: string,
  blocks?: Block[],
  tags?: string[],
  files?: string[],
  category?: string,
  editorState?: string,
  enduserId?: string,
  mode?: MessageTemplateMode,
  attachments?: ChatAttachment[]
  assignmentType?: ManagedContentRecordAssignmentType,
  embedding?: number[],
  embeddingHash?: string,
  embeddingType?: EmbeddingType,
  forInternalUse?: boolean,
  portalIndex?: number,
}

export interface ManagedContentRecordAssignment_readonly extends ClientRecord {}
export interface ManagedContentRecordAssignment_required {
  contentId: string,
  enduserId: string,
}
export interface ManagedContentRecordAssignment_updatesDisabled {}
export interface ManagedContentRecordAssignment extends ManagedContentRecordAssignment_readonly, ManagedContentRecordAssignment_required, ManagedContentRecordAssignment_updatesDisabled {}

export type PortalPage = "Home" | "Care Plan" | "Documents" | "Education" | "My Events" |  "Community" | "Communications" | "Appointment Booking" | "Orders" | "Vitals"

type BuildPortalBlockInfo <T, I> = { type: T, info: I }

export type CareTeamMemberPortalCustomizationInfo = {
  title: string, 
  role?: string, // for matching to care team role for a specific team member
}
export type PortalBlockForType = {
  careTeam: BuildPortalBlockInfo<'careTeam', {
    title: string,
    roles?: string[],
    showAll?: boolean,
    hideContactButton?: boolean,
    // members: CareTeamMemberPortalCustomizationInfo[],
  }>,
  carePlan: BuildPortalBlockInfo<'carePlan', {}>,
  education: BuildPortalBlockInfo<'education', {}>,
  Events: BuildPortalBlockInfo<'Events', {}>,
  text: BuildPortalBlockInfo<'text', { text: string }>
  chat: BuildPortalBlockInfo<'chat', { }>
  "Orders": BuildPortalBlockInfo<'Orders', { }>
  "Manage Subscription Button": BuildPortalBlockInfo<'Manage Subscription Button', { }>
  HTML: BuildPortalBlockInfo<'HTML', { html: string }>
  pinnedForms: BuildPortalBlockInfo<'pinnedForms', {
    title?: string,
    formIds?: string[],
  }>
  "Appointment Booking Pages": BuildPortalBlockInfo<'Appointment Booking Pages', {}>
}
export type PortalBlockType = keyof PortalBlockForType
export type PortalBlock = PortalBlockForType[PortalBlockType]

export interface PortalCustomization_readonly extends ClientRecord { }
export interface PortalCustomization_required {
  page: PortalPage | string,
}
export interface PortalCustomization_updatesDisabled {}
export interface PortalCustomization extends PortalCustomization_readonly, PortalCustomization_required, PortalCustomization_updatesDisabled {
  blocks: PortalBlock[],
  title?: string,
  disabled?: boolean,
  mobileBottomNavigationPosition?: number,
  headerImageURL?: string,
  iframeURL?: string,
  iconURL?: string,
  activeIconURL?: string,
  showStripePortalLink?: boolean,
  hideCancellatation?: boolean,
  hideReschedule?: boolean,
  hiddenEventTitles?: string[],
  hiddenFormIds?: string[],
  brandId?: string,
}
export const MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION = 1000
export const DEFAULT_PATIENT_PORTAL_BOTTOM_NAVIGATION_POSITIONS: { [K in PortalPage]: number } = {
  'Home': 0,
  Communications: 1,
  Documents: 2,
  Education: 3,
  Community: MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION, // ensure community is disabled by default
  "Care Plan": MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION,
  "Appointment Booking": MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION,
  "My Events": MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION,
  "Orders": MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION,
  "Vitals": MOBILE_BOTTOM_NAVIGATION_DISABLED_POSITION,
}

export interface Forum_readonly extends ClientRecord {}
export interface Forum_required {
  title: string,
}
export interface Forum_updatesDisabled {}
export interface Forum extends Forum_readonly, Forum_required, Forum_updatesDisabled {
  slug?: string,
  description?: string,
  publicRead?: boolean,
}

export interface ForumPost_readonly extends ClientRecord {
}
export interface ForumPost_required {
  forumId: string,
  title: string,
  textContent: string,
  htmlContent: string,
  editorState?: string
}
export interface ForumPost_updatesDisabled { // allow setting on create
  numLikes: number,
  numComments: number,
}
export interface ForumPost extends ForumPost_readonly, ForumPost_required, ForumPost_updatesDisabled {
  postedBy: UserIdentity,
  slug?: string,
  description?: string,
  attachments?: ChatAttachment[],
}

export interface PostLike_readonly extends ClientRecord {}
export interface PostLike_required {
  forumId: string,
  postId: string,
}
export interface PostLike_updatesDisabled {}
export interface PostLike extends PostLike_readonly, PostLike_required, PostLike_updatesDisabled {}

export interface PostComment_readonly extends ClientRecord {}
export interface PostComment_required {
  forumId: string,
  postId: string,
  textContent: string,
  htmlContent: string,
  editorState?: string
}
export interface PostComment_updatesDisabled { // allow setting on create
  numLikes?: number,
  numReplies?: number,
}
export interface PostComment extends PostComment_readonly, PostComment_required, PostComment_updatesDisabled {
  postedBy: UserIdentity,
  threadId?: string,
  replyTo?: string,
  attachments?: string[],
}

export interface CommentLike_readonly extends ClientRecord {}
export interface CommentLike_required {
  forumId: string,
  postId: string,
  commentId: string,
}
export interface CommentLike_updatesDisabled {}
export interface CommentLike extends CommentLike_readonly, CommentLike_required, CommentLike_updatesDisabled {}

export type AutomatedActionStatus = 'active' | 'finished' | 'cancelled' | 'error'
export interface AutomatedAction_readonly extends ClientRecord {
  source?: string,
  triggerId?: string,
  lockedAt?: number,
  lockId?: string,
  lockCount?: number,
  processedAt?: Date,
}
export interface AutomatedAction_required {
  enduserId: string,
  automationStepId: string,
  journeyId: string,
  event: AutomationEvent,
  action: AutomationAction,
  status: AutomatedActionStatus,
  cancelReason?: number,
  cancelConditions?: CancelCondition[] // only currently in use as part of the event
  processAfter: number,
  didDelayForOutOfOffice?: boolean,
  errorMessage?: string,
  enduserConditions?: Record<any, any>,
}
export interface AutomatedAction_updatesDisabled {}
export interface AutomatedAction extends AutomatedAction_readonly, AutomatedAction_required, AutomatedAction_updatesDisabled {
  isNOP?: boolean,
  cancelledBy?: string,
  journeyContext?: JourneyContext,
  externalId?: string,
}

export interface UserLog_readonly extends ClientRecord {
  userId: string,
  resource: string,
  resourceId: string,
  action: CUD,
}
export interface UserLog_required {}
export interface UserLog_updatesDisabled {}
export interface UserLog extends UserLog_readonly, UserLog_required, UserLog_updatesDisabled {
  info?: Indexable,
  enduserId?: string,
  note?: string,
  // Set on logs emitted during a switched-in session; reflects the user who initiated the switch.
  // userId on the same row is the acted-as user (target). See UserSession.actorUserId.
  actorUserId?: string,
}

export interface FaxLog_readonly extends ClientRecord {}
export interface FaxLog_required {
  externalId: string,
  source: string,
  from: string,
  to: string,
  fileId: string,
  inbound: boolean,
  title: string,
}
export interface FaxLog_updatesDisabled {}
export interface FaxLog extends FaxLog_readonly, FaxLog_required, FaxLog_updatesDisabled {
  userId?: string,
  enduserId?: string,
  status?: string,
  errorMessage?: string,
  pageCount?: string,
  tags?: string[],
}

export interface CarePlan_readonly extends ClientRecord {}
export interface CarePlan_required {
  title: string,
}
export interface CarePlan_updatesDisabled {}
export interface CarePlan extends CarePlan_readonly, CarePlan_required, CarePlan_updatesDisabled {
  enduserId: string,
  description?: string,
  htmlDescription?: string,
  eventIds?: string[],
  journeyId?: string,
  completedAt?: Date | '',
  hideRemainingTicketsProgress?: boolean,
  highlightedEnduserFields?: string[],
  closeAutomaticallyByTicket?: boolean,
}

export type TypedField = { type?: string, field?: string, }
export type UserFieldRedactions = { [modelName: string]: string[] }

export type PortalSchemaRestrictions = {
  disableEditContent?: boolean,
  disableEditTheming?: boolean,
  disableEditSnippets?: boolean,
}

export type UserUIRestrictions = {
  hideDashboard?: boolean,
  hideInbox?: boolean,
  hideTeamChat?: boolean,
  hideEnduserChat?: boolean,
  disableTicketDueDate?: boolean,
  disableUnstructuredNotes?: boolean,
  hiddenFields?: TypedField[],
  disabledFields?: TypedField[],
  hideCareplan?: boolean,
  hideUnsubmittedForms?: boolean,
  hideMergeEndusers?: boolean,
  hideQueuedTicketsViewer?: boolean,
  hideIncomingFaxesIcon?: boolean,
  hideNotificationsIcon?: boolean,
  hideBulkEnduserActions?: boolean,
  visibleIntegrations?: string[],
  hideViewPortalAsEnduser?: boolean,
  hideEnduserNote?: boolean,
  disableTimeTrackApproval?: boolean,
  hideCalendarUserSelector?: boolean,
  hideCalendarSavedViews?: boolean,
  hideCalendarFilters?: boolean,
}

export interface RoleBasedAccessPermission_readonly extends ClientRecord {}
export interface RoleBasedAccessPermission_required {
  role: string,
  permissions: Partial<AccessPermissions>,
  uiRestrictions?: UserUIRestrictions,
  fieldRedactions?: UserFieldRedactions,
  portalSchemaRestrictions?: PortalSchemaRestrictions,
  color?: string,
  description?: string,
}
export interface RoleBasedAccessPermission_updatesDisabled {}
export interface RoleBasedAccessPermission extends RoleBasedAccessPermission_readonly, RoleBasedAccessPermission_required, RoleBasedAccessPermission_updatesDisabled {}

export interface PhoneCall_readonly extends ClientRecord {
}
export interface PhoneCall_required {}
export interface PhoneCall_updatesDisabled {}
export interface PhoneCall extends PhoneCall_readonly, PhoneCall_required, PhoneCall_updatesDisabled {
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
  enduserId: string,
  externalId: string,
  from: string,
  to: string,
  inbound: boolean,
  isVoicemail?: boolean,
  callDurationInSeconds?: number,
  recordingURI?: string,
  recordingId?: string,
  recordingDurationInSeconds?: number,
  recordingFileId?: string, // the files record a full-call recording was copied into; set without recordingURI once Twilio's copy is deleted
  deletedRecordingId?: string, // server-only: the RecordingSid phone_calls.delete_recordings removed, so a copy still in progress does not link its file afterwards
  transcriptionId?: string,
  conferenceId?: string,
  externalConferenceId?: string,
  // CallSid of the enduser's leg on an outbound conference. It's a REST participant with no <Dial>
  // action to fall through to, so this is the only handle for canceling it if the user hangs up first
  conferenceEnduserCallSid?: string,
  conferenceAttendees?: (string[]) | (string[][]), // old code caused multiple lists to be pushed by mistake
  unread?: boolean,
  transcription?: string, // Twilio voicemail transcription
  translations?: Translations<'transcription'>, // AI translations keyed by source field name -> language code
  recordingTranscriptionData?: string, // Full AWS Transcribe JSON response (stringified) with metadata
  aiSummary?: string,
  note?: string,
  userId?: string,
  pinnedAt?: Date | '',
  readBy?: { [index: string] : Date | '' };
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
  ticketIds?: string[],
  tags?: string[],
  inputs?: string[],
  queueGatherDigit?: string, // placeholder for digit pressed during call queue gather
  answeredAt?: Date,
  recordingCancelledAt?: Date,
  assignedTo?: string[],
  timestamp?: Date,
  dialedUserIds?: string[][],  // might ring multiple stages, so use list of users dialed at each step
  ignoredUserIds?: string[][], // might ring multiple stages, so use list of users dialed at each step
  lastDialedUserIds?: string[], // flat copy of the final dialedUserIds stage, for indexed "dialed me" queries
  coldTransfers?: { transferredAt: Date, userId: string }[], // audit log of cold transfers; non-empty indicates the call was answered then transferred (may roll to voicemail despite answeredAt)
  ticketId?: string,
  hungUpByCaller?: boolean,
  archivedAt?: Date | '',
  trashedAt?: Date | '',
}

// AWS Transcribe response types
export type AWSTranscribeAlternative = {
  confidence?: string,
  content: string,
}

export type AWSTranscribeItem = {
  id: number,
  type: 'pronunciation' | 'punctuation',
  alternatives: AWSTranscribeAlternative[],
  start_time?: string,
  end_time?: string,
  speaker_label?: string,
}

export type AWSTranscribeSpeakerLabelItem = {
  speaker_label: string,
  start_time: string,
  end_time?: string,
}

export type AWSTranscribeSpeakerLabelSegment = {
  start_time: string,
  end_time: string,
  speaker_label: string,
  items: AWSTranscribeSpeakerLabelItem[],
}

export type AWSTranscribeSpeakerLabels = {
  segments: AWSTranscribeSpeakerLabelSegment[],
  channel_label: string,
  speakers: number,
}

export type AWSTranscribeAudioSegment = {
  id: number,
  transcript: string,
  start_time: string,
  end_time: string,
  speaker_label: string,
  items: number[],
}

export type AWSTranscribeTranscript = {
  transcript: string,
}

export type AWSTranscribeResults = {
  transcripts: AWSTranscribeTranscript[],
  speaker_labels?: AWSTranscribeSpeakerLabels,
  items: AWSTranscribeItem[],
  audio_segments?: AWSTranscribeAudioSegment[],
}

export type AWSTranscribeResponse = {
  jobName: string,
  accountId: string,
  status: 'COMPLETED' | 'IN_PROGRESS' | 'FAILED',
  results: AWSTranscribeResults,
}

export type AnalyticsQueryResultValue = {
  key?: string,
  timestamp?: Date,
  unit?: string,
  value: number,
  numerator?: number,
  denominator?: number,
  userId?: string,
}
export type AnalyticsQueryResult = { 
  count?: number, // for simple queries
  percentage?: string,
  values?: AnalyticsQueryResultValue[] // for group or longitudinal queries
}
export type DateRange = { from?: Date | '', to?: Date | '' }


type AnalyticsQueryInfoBuilder <M extends string, P extends object | undefined> = { method: M, parameters: P }
export type AnalyticsQueryInfoForType = {
  "Endusers": { 
    Total:  AnalyticsQueryInfoBuilder<'Total', undefined>,
    "Sum of Field": AnalyticsQueryInfoBuilder<"Sum of Field", { field: string }>,
  },
  "Calendar Events": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Form Responses": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Purchases": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },  
  "Purchase Credits": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },  
  "Tickets": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },  
  "Emails": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },  
  "Files": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },  
  "SMS Messages": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Medications": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Phone Calls": {
    Total:  AnalyticsQueryInfoBuilder<'Total', undefined>,
    Duration:  AnalyticsQueryInfoBuilder<'Duration', undefined>,
    "Wait Time": AnalyticsQueryInfoBuilder<'Wait Time', undefined>,
  },
  "Meetings": { 
    Total: AnalyticsQueryInfoBuilder<'Total', undefined>,
    Duration: AnalyticsQueryInfoBuilder<'Duration', undefined>,
  },
  "Journey Logs": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Orders": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Chat Rooms": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
  "Chats": { Total:  AnalyticsQueryInfoBuilder<'Total', undefined> },
}
export type AnalyticsQueryInfoType = keyof AnalyticsQueryInfoForType
export type AnalyticsQueryInfo = AnalyticsQueryInfoForType[AnalyticsQueryInfoType]

export type ListQueryQualifier = 'All Of' | 'One Of'

export type AnalyticsEnduserFilterField = { key: string, value: string, operator?: string, range?: DateRange | '' }

export type AnalyticsQueryFilterForType = {
  "Endusers": {
    activeSince?: Date | '',
    "Contacted Since"? : Date | '',
    "Submitted Forms"?: {
      qualifier: ListQueryQualifier,
      formIds: string[],
      formResponseCondition?: CompoundFilter<string>,
    }, 
    fields?: AnalyticsEnduserFilterField[],
    gender?: TellescopeGender,
    assignedTo?: {
      qualifier: ListQueryQualifier,
      userIds: string[],
    }, 
    born?: DateRange,
    tags?: ListOfStringsWithQualifier,
    entityTypes?: string[],
  },  
  "Calendar Events": {
    userIds?: string[],
    templateIds?: string[],
    starts?: DateRange,
    wasSelfScheduled?: boolean,
    wasCancelled?: boolean,
    wasCompleted?: boolean,
    wasRescheduled?: boolean,
    wasNoShowed?: boolean,
    scheduledBy?: string,
  },  
  "Form Responses": {
    formIds?: string[],
    formResponseCondition?: CompoundFilter<string>,
    tags?: ListOfStringsWithQualifier,
  }
  "Purchases": { 
    titles?: string[],
  },
  "Purchase Credits": { },
  "Tickets": { 
    titles?: string[],
    closeReasons?: string[],
    userTags?: ListOfStringsWithQualifier,
    enduserFields?: AnalyticsEnduserFilterField[],
    closedAtRange?: DateRange,
  },
  "Phone Calls": {
    direction?: string,
    "Phone Call Tags"?: ListOfStringsWithQualifier,
  },
  "Meetings": { },
  "SMS Messages": {
    direction?: string,
    messages?: string[],
    "SMS Tags"?: ListOfStringsWithQualifier,
    deliveryStatus?: 'All' | 'Delivered' | 'Failed',
  },
  Emails: { 
    direction?: "Inbound" | "Outbound" | "Both",
    templateIds?: string[],
    subjects?: string[],
    "Email Tags"?: ListOfStringsWithQualifier,
  },
  Medications: { },
  Files: { 
    names?: string[],
  },
  "Journey Logs": {
    automationStepIds?: string[],
  },
  Orders: { },
  "Chat Rooms": { },
  "Chats": {
    direction?: string,
    "Chat Tags"?: ListOfStringsWithQualifier,
  },
}

export type EnduserGrouping = {
  Field?: string,
  Gender?: boolean,
  "Assigned To"?: boolean,
  Tags?: boolean,
  "Access Tags"?: boolean,
  Age?: boolean,
  Phone?: boolean,
  State?: string,
}

export type AnalyticsQueryGroupingForType = {
  "Endusers": EnduserGrouping,  
  "Calendar Events": {
    Type: boolean,
    "Scheduled By"?: boolean,
    "Completed By"?: boolean,
    alsoGroupByHost?: boolean, // for further breaking down a grouping by host
    "Cancel Reason"?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Form Responses": {
    "Submitted By"?: boolean,
    "Submission Status"?: boolean,
    "Public Identifier"?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Purchases": { 
    Title?: boolean,
    Cost?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Purchase Credits": {} & EnduserGrouping & { Enduser: string },
  "Tickets": { 
    Owner?: boolean,
    Title?: boolean,
    Outcome?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Phone Calls": {
    "Phone Call Tags"?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "SMS Messages": { 
    "SMS Tags"?: boolean,
    Score?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Emails": {
    "Email Tags"?: boolean,
  } & EnduserGrouping & { Enduser: string },
  "Medications": {} & EnduserGrouping & { Enduser: string },
  "Files": {} & EnduserGrouping & { Enduser: string },
  "Journey Logs": {} & EnduserGrouping & { Enduser: string },
  "Meetings": { Host?: boolean },
  "Orders": {} & EnduserGrouping & { Enduser: string },
  "Chat Rooms": {} & EnduserGrouping & { Enduser: string },
  "Chats": {
    "Chat Tags"?: boolean,
  } & EnduserGrouping & { Enduser: string },
}

type DefaultRangeKey = 'Created At' | 'Updated At'
export type AnalyticsQueryRangeKeyForType = {
  "Endusers": DefaultRangeKey,// | 'Last Active At',
  "Calendar Events": DefaultRangeKey,
  "Form Responses": DefaultRangeKey | "Submitted At",
  "Purchases": DefaultRangeKey,
  "Purchase Credits": DefaultRangeKey,
  "Tickets": DefaultRangeKey | "Closed At",
  "Phone Calls": DefaultRangeKey,
  "SMS Messages": DefaultRangeKey,
  "Emails": DefaultRangeKey,
  "Medications": DefaultRangeKey,
  "Files": DefaultRangeKey,
  "Meetings": DefaultRangeKey,
  "Journey Logs": DefaultRangeKey,
  "Orders": DefaultRangeKey,
  "Chat Rooms": DefaultRangeKey,
  "Chats": DefaultRangeKey,
}
export type RangeKey = DefaultRangeKey | 'Submitted At' | "Closed At"

export type AnalyticsQueryRangeInterval = 'Hourly' | 'Daily' | 'Weekly' | 'Monthly'
export type AnalyticsQueryRange <R> = {
  interval: AnalyticsQueryRangeInterval,
  key: R, 
}

type AnalyticsQueryBuilder <T extends keyof AnalyticsQueryInfoForType, M, F, G, R> = { 
  resource: T, 
  info: M, 
  filter?: F,
  grouping?: G, 
  range?: AnalyticsQueryRange<R>,
}
export type AnalyticsQueryForType = {
  "Endusers": AnalyticsQueryBuilder<
    "Endusers", 
    AnalyticsQueryInfoForType['Endusers'][keyof AnalyticsQueryInfoForType['Endusers']],
    AnalyticsQueryFilterForType['Endusers'],
    AnalyticsQueryGroupingForType['Endusers'],
    AnalyticsQueryRangeKeyForType['Endusers']
  >,
  "Calendar Events": AnalyticsQueryBuilder<
    "Calendar Events", 
    AnalyticsQueryInfoForType['Calendar Events'][keyof AnalyticsQueryInfoForType['Calendar Events']],
    AnalyticsQueryFilterForType['Calendar Events'],
    AnalyticsQueryGroupingForType['Calendar Events'],
    AnalyticsQueryRangeKeyForType['Calendar Events']
  >,
  "Form Responses": AnalyticsQueryBuilder<
    "Form Responses", 
    AnalyticsQueryInfoForType['Form Responses'][keyof AnalyticsQueryInfoForType['Form Responses']],
    AnalyticsQueryFilterForType['Form Responses'],
    AnalyticsQueryGroupingForType['Form Responses'],
    AnalyticsQueryRangeKeyForType['Form Responses']
  >,
  "Purchases": AnalyticsQueryBuilder<
    "Purchases", 
    AnalyticsQueryInfoForType['Purchases'][keyof AnalyticsQueryInfoForType['Purchases']],
    AnalyticsQueryFilterForType['Purchases'],
    AnalyticsQueryGroupingForType['Purchases'],
    AnalyticsQueryRangeKeyForType['Purchases']
  >,
  "Purchase Credits": AnalyticsQueryBuilder<
    "Purchase Credits", 
    AnalyticsQueryInfoForType['Purchase Credits'][keyof AnalyticsQueryInfoForType['Purchase Credits']],
    AnalyticsQueryFilterForType['Purchase Credits'],
    AnalyticsQueryGroupingForType['Purchase Credits'],
    AnalyticsQueryRangeKeyForType['Purchase Credits']
  >,
  "Tickets": AnalyticsQueryBuilder<
    "Tickets", 
    AnalyticsQueryInfoForType['Tickets'][keyof AnalyticsQueryInfoForType['Tickets']],
    AnalyticsQueryFilterForType['Tickets'],
    AnalyticsQueryGroupingForType['Tickets'],
    AnalyticsQueryRangeKeyForType['Tickets']
  >,
  "Phone Calls": AnalyticsQueryBuilder<
    "Phone Calls", 
    AnalyticsQueryInfoForType['Phone Calls'][keyof AnalyticsQueryInfoForType['Phone Calls']],
    AnalyticsQueryFilterForType['Phone Calls'],
    AnalyticsQueryGroupingForType['Phone Calls'],
    AnalyticsQueryRangeKeyForType['Phone Calls']
  >,
  "Emails": AnalyticsQueryBuilder<
    "Emails", 
    AnalyticsQueryInfoForType['Emails'][keyof AnalyticsQueryInfoForType['Emails']],
    AnalyticsQueryFilterForType['Emails'],
    AnalyticsQueryGroupingForType['Emails'],
    AnalyticsQueryRangeKeyForType['Emails']
  >,
  "SMS Messages": AnalyticsQueryBuilder<
    "SMS Messages", 
    AnalyticsQueryInfoForType['SMS Messages'][keyof AnalyticsQueryInfoForType['SMS Messages']],
    AnalyticsQueryFilterForType['SMS Messages'],
    AnalyticsQueryGroupingForType['SMS Messages'],
    AnalyticsQueryRangeKeyForType['SMS Messages']
  >,
  "Medications": AnalyticsQueryBuilder<
    "Medications", 
    AnalyticsQueryInfoForType['Medications'][keyof AnalyticsQueryInfoForType['Medications']],
    AnalyticsQueryFilterForType['Medications'],
    AnalyticsQueryGroupingForType['Medications'],
    AnalyticsQueryRangeKeyForType['Medications']
  >,
  "Files": AnalyticsQueryBuilder<
    "Files", 
    AnalyticsQueryInfoForType['Files'][keyof AnalyticsQueryInfoForType['Files']],
    AnalyticsQueryFilterForType['Files'],
    AnalyticsQueryGroupingForType['Files'],
    AnalyticsQueryRangeKeyForType['Files']
  >,
  "Meetings": AnalyticsQueryBuilder<
    "Meetings", 
    AnalyticsQueryInfoForType['Meetings'][keyof AnalyticsQueryInfoForType['Meetings']],
    AnalyticsQueryFilterForType['Meetings'],
    AnalyticsQueryGroupingForType['Meetings'],
    AnalyticsQueryRangeKeyForType['Meetings']
  >,
  "Journey Logs": AnalyticsQueryBuilder<
    "Journey Logs", 
    AnalyticsQueryInfoForType['Journey Logs'][keyof AnalyticsQueryInfoForType['Journey Logs']],
    AnalyticsQueryFilterForType['Journey Logs'],
    AnalyticsQueryGroupingForType['Journey Logs'],
    AnalyticsQueryRangeKeyForType['Journey Logs']
  >,
  "Orders": AnalyticsQueryBuilder<
    "Orders",
    AnalyticsQueryInfoForType['Orders'][keyof AnalyticsQueryInfoForType['Orders']],
    AnalyticsQueryFilterForType['Orders'],
    AnalyticsQueryGroupingForType['Orders'],
    AnalyticsQueryRangeKeyForType['Orders']
  >,
  "Chat Rooms": AnalyticsQueryBuilder<
    "Chat Rooms",
    AnalyticsQueryInfoForType['Chat Rooms'][keyof AnalyticsQueryInfoForType['Chat Rooms']],
    AnalyticsQueryFilterForType['Chat Rooms'],
    AnalyticsQueryGroupingForType['Chat Rooms'],
    AnalyticsQueryRangeKeyForType['Chat Rooms']
  >,
  "Chats": AnalyticsQueryBuilder<
    "Chats",
    AnalyticsQueryInfoForType['Chats'][keyof AnalyticsQueryInfoForType['Chats']],
    AnalyticsQueryFilterForType['Chats'],
    AnalyticsQueryGroupingForType['Chats'],
    AnalyticsQueryRangeKeyForType['Chats']
  >,
}
export type AnalyticsQueryType = keyof AnalyticsQueryForType
export type AnalyticsQuery = AnalyticsQueryForType[AnalyticsQueryType]

export const resource_to_modelName: { [K in AnalyticsQueryType] : ModelName } = {
  Endusers: 'endusers',
  "Calendar Events": 'calendar_events',
  "Form Responses": 'form_responses',
  Purchases: 'purchases',
  "Purchase Credits": 'purchase_credits',
  Tickets: 'tickets',
  "Phone Calls": 'phone_calls',
  "SMS Messages": 'sms_messages',
  Emails: "emails",
  Medications: "enduser_medications",
  Files: "files",
  Meetings: "meetings",
  "Journey Logs": "automated_actions",
  Orders: "enduser_orders",
  "Chat Rooms": "chat_rooms",
  "Chats": "chats",
}

export type AnalyticsQueryOptions = {
  createdRange?: DateRange,
  createdAvailabilities?: WeeklyAvailability[],
  updatedRange?: DateRange,
  overrideGlobalRange?: boolean,
  groupByCareTeam?: boolean, // supports multi-grouping for both care team and a normal field
}

export type AnalyticsAggregationRequest = {
  modelName: string,
  aggregation: any[],
}

export type AnalyticsFrameGroupingCategory = {
  category: string,
  keys: string[],
}

export type AnalyticsFrameType = 'Percentage'
export interface AnalyticsFrame_readonly extends ClientRecord {}
export interface AnalyticsFrame_required {
  title: string,
  query: AnalyticsQuery,
  groupByCareTeam?: boolean, // supports multi-grouping for both care team and a normal field
}
export interface AnalyticsFrame_updatesDisabled {}
export interface AnalyticsFrame extends
  AnalyticsFrame_readonly, AnalyticsFrame_required, AnalyticsFrame_updatesDisabled, AnalyticsQueryOptions
{
  parentFrame?: string,
  type?: AnalyticsFrameType,
  groupMin?: number | '',
  groupMax?: number | '',
  displayType?: string,
  analyticsFrameGroupingCategory?: AnalyticsFrameGroupingCategory[],
  truncationLength?: number,
  showEllipsis?: boolean,
  orderedLabels?: string[],
  visibleForRoles?: string[],
  visibleForUserIds?: string[],
  index?: number,
  tags?: string[],
}


export interface BackgroundError_readonly extends ClientRecord {}
export interface BackgroundError_required {
  title: string,
  message: string,
}
export interface BackgroundError_updatesDisabled {}
export interface BackgroundError extends BackgroundError_readonly, BackgroundError_required, BackgroundError_updatesDisabled {
  acknowledgedAt?: Date | '',
  journeyId?: string,
  enduserId?: string,
  userId?: string,
}

export type SortingField = {
  field: string,
  ascending: boolean,
  type: 'date' | 'number' | 'string',
}

export interface EnduserView_readonly extends ClientRecord {}
export interface EnduserView_required {
  title: string,
  fields: string[],
}
export interface EnduserView_updatesDisabled {}
export interface EnduserView extends EnduserView_readonly, EnduserView_required, EnduserView_updatesDisabled {
  defaultForRole?: string,
  hideFromRoles?: string[],
  defaultForUserIds?: string[],
  hideProfileLink?: boolean,
  customTypeId?: string,
  filter?: Indexable,
  sort?: SortingField[]
  style?: {
    [index: string]: {
      width?: number,
      wrap?: string,
    }
  },
}

export type EnduserProfileViewBlockBuilder <T, I> = { type: T, info: I, width?: string, maxHeight?: number }
export type EnduserProfileViewBlocks = {
  "Field Group": EnduserProfileViewBlockBuilder<"Field Group", { 
    title: string, 
    fields: string[],
    displayFields?: { field: string, display: string }[],
  }>,
  "Form Responses": EnduserProfileViewBlockBuilder<"Form Responses", { 
    title: string, 
    formId?: string,
    fieldIds?: string[],
    showAllForms?: boolean,
    expandable?: boolean,
  }>,
  "Zus Encounters": EnduserProfileViewBlockBuilder<"Zus Encounters", { 
    title: string, 
  }>,
  "Files": EnduserProfileViewBlockBuilder<"Files", { title: string }>,
  "Tickets": EnduserProfileViewBlockBuilder<"Tickets", { title: string }>,
  "Events": EnduserProfileViewBlockBuilder<"Events", { title: string }>,
  "Labs": EnduserProfileViewBlockBuilder<"Labs", { title: string }>,
  "Medications": EnduserProfileViewBlockBuilder<"Medications", { title: string }>,
  "Diagnoses": EnduserProfileViewBlockBuilder<"Diagnoses", { title: string }>,
  "Timeline": EnduserProfileViewBlockBuilder<"Timeline", { title: string, filterTo?: string[] }>,
  "Shared Content": EnduserProfileViewBlockBuilder<"Shared Content", { title: string }>,
  "iFrame": EnduserProfileViewBlockBuilder<"iFrame", {
    title: string,
    url: string,
    height: number,
  }>,
}
export type EnduserProfileViewBlockType = keyof EnduserProfileViewBlocks
export type EnduserProfileViewBlock = EnduserProfileViewBlocks[EnduserProfileViewBlockType]

export interface EnduserProfileView_readonly extends ClientRecord {}
export interface EnduserProfileView_required {
  title: string,
  blocks: EnduserProfileViewBlock[],
}
export interface EnduserProfileView_updatesDisabled {}
export interface EnduserProfileView extends EnduserProfileView_readonly, EnduserProfileView_required, EnduserProfileView_updatesDisabled {
  showCompose?: boolean,
  defaultForUserIds?: string[],
  defaultForRoles?: string[],
  hiddenFromRoles?: string[],
}

export interface CustomDashboard_readonly extends ClientRecord {}
export interface CustomDashboard_required {
  title: string,
  blocks: CustomDashboardBlock[],
}
export interface CustomDashboard_updatesDisabled {}
export interface CustomDashboard extends CustomDashboard_readonly, CustomDashboard_required, CustomDashboard_updatesDisabled {
  type?: string,
  description?: string,
  userIds?: string[],
  visibleToAllUsers?: boolean,
  defaultForUserIds?: string[],
  defaultForRoles?: string[],
  hiddenFromRoles?: string[],
  gridConfig?: CustomDashboardGridConfig,
}

export type ListOfStringsWithQualifier = {
  qualifier: ListQueryQualifier,
  values: string[],
}

/**
 * The enduser list-of-objects fields automations may read and write.
 *
 * The runtime description of each — which of its sub-fields identify an entry, which may be written,
 * and what to call it — is ENDUSER_LIST_FIELD_CONFIG (validation.ts). Nothing outside that registry
 * names a particular sub-field: adding a list field is a registry entry, not a code change in the
 * trigger actions, the field-change handler or the editors.
 */
export type EnduserListField = 'programs'
/**
 * The common half of all three list-item mutations: which list field, which entry within it, and
 * (for Add / Update) what to write on that entry.
 *
 * Both maps are keyed by SUB-FIELD name, and both are constrained to the sub-fields
 * ENDUSER_LIST_FIELD_CONFIG declares for `field` — enforced when the trigger is SAVED, rather than
 * skipped silently at fire time, and re-applied when it fires so no stored key can reach a Mongo path.
 */
export type ListItemMutation = {
  field: EnduserListField,
  /** sub-field -> value, compared EXACTLY (case-sensitive, never trimmed). An entry is acted on when
   *  it matches every pair. These are match keys, never settable: renaming an entry would migrate no
   *  condition, saved filter or trigger that matches the old value. */
  match: { [subField: string]: string },
  /** sub-field -> value written on the entry (Add: on the new entry; Update: on every matched entry).
   *  An empty string CLEARS the sub-field. Values are strings today; widening the value type is a
   *  change to the registry and its validator, not to this shape. */
  values?: { [subField: string]: string },
}
export type AutomationTriggerActionBuilder <T, I> = { type: T, info: I }
export type AutomationTriggerActions = {
  "Add To Journey": AutomationTriggerActionBuilder<'Add To Journey', { journeyId: string, doNotRestart?: boolean }>,
  "Remove From Journey": AutomationTriggerActionBuilder<'Remove From Journey', { journeyId: string }>,
  "Remove From All Journeys": AutomationTriggerActionBuilder<'Remove From All Journeys', { }>,
  "Add Tags": AutomationTriggerActionBuilder<'Add Tags', { tags: string[], replaceExisting?: boolean }>,
  "Remove Tags": AutomationTriggerActionBuilder<'Remove Tags', { tags: string[] }>,
  /** Mutations of a list-of-objects field on the enduser, matched by sub-field. See EnduserListField. */
  "Add List Item": AutomationTriggerActionBuilder<'Add List Item', ListItemMutation>,
  // no `values`: the action removes EVERY entry matching `match`, whatever else those entries carry
  "Remove List Item": AutomationTriggerActionBuilder<'Remove List Item', Omit<ListItemMutation, 'values'>>,
  "Update List Item": AutomationTriggerActionBuilder<'Update List Item', ListItemMutation>,
  "Add Access Tags": AutomationTriggerActionBuilder<'Add Access Tags', { tags: string[] }>,
  "Set Fields": AutomationTriggerActionBuilder<'Set Fields', { fields: EnduserFieldSetter[] }>,
  "Move To Step": AutomationTriggerActionBuilder<'Move To Step', { }>, // journeyId and automationStepId stored as part of trigger for better dependency deletion
  "Assign Care Team": AutomationTriggerActionBuilder<'Assign Care Team', {
    tags: ListOfStringsWithQualifier,
    limitToOneUser?: boolean,
    setAsPrimary?: boolean,
    restrictByState?: boolean,
  }>,
  "Canvas: Add Patient": AutomationTriggerActionBuilder<'Canvas: Add Patient', { }>, 
  "Zus: Delete Enrollment": AutomationTriggerActionBuilder<'Zus: Delete Enrollment', { packageId: string }>, 
  "Remove Care Team": AutomationTriggerActionBuilder<'Remove Care Team', { 
    tags: ListOfStringsWithQualifier,
  }>, 
  "Require Form Followups": AutomationTriggerActionBuilder<'Require Form Followups', { 
    formIds: string[],
  }>,
  "Add to Waitlist": AutomationTriggerActionBuilder<'Add to Waitlist', { 
    waitlistId: string,
  }>,
  "Grant Access From Waitlist": AutomationTriggerActionBuilder<'Grant Access From Waitlist', { 
    waitlistId: string,
    count: number,
  }>,
  "Reply to Chat": AutomationTriggerActionBuilder<'Reply to Chat', { 
    message: string,
  }>,
  "Create User Notifications": AutomationTriggerActionBuilder<'Create User Notifications', {
    message: string,
    notificationType: string,
    careTeamOnly?: boolean,
    tags?: ListOfStringsWithQualifier,
    maxUsers?: number,
  }>,
  "Assign to Incoming Message": AutomationTriggerActionBuilder<'Assign to Incoming Message', {
    careTeamOnly?: boolean,
    tags?: ListOfStringsWithQualifier,
    maxUsers?: number,
  }>,
  "Zendesk: Update Ticket Assignee": AutomationTriggerActionBuilder<'Zendesk: Update Ticket Assignee', {
  }>,
  // marks the reading in journeyContext.observationId as reviewed. Only events that identify a single
  // reading can supply that, so this is restricted to 'Vital Update' by
  // AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS in @tellescope/validation
  "Review Vital Reading": AutomationTriggerActionBuilder<'Review Vital Reading', { }>,
}
export type AutomationTriggerActionType = keyof AutomationTriggerActions
export type AutomationTriggerAction = AutomationTriggerActions[AutomationTriggerActionType]

export type AutomationTriggerEventBuilder <T, I, C> = { type: T, info: I, conditions?: C }

export type AutomationTriggerEvents = {
  'Form Submitted': AutomationTriggerEventBuilder<"Form Submitted", {
    formId: string,
    otherFormIds?: string[],
    submitterType?: SessionType | 'Anyone',
    publicIdentifier?: string,
    hasExpiredEvent?: boolean,
    conditionsByFormId?: Record<string, any>,
  }, {}>,
  'Form Unsubmitted': AutomationTriggerEventBuilder<"Form Unsubmitted", { formId: string, intervalInMS: number }, {}>,
  'Purchase Made': AutomationTriggerEventBuilder<"Purchase Made", { titles?: string[], productIds?: string[], titlePartialMatches?: string[], couponCodes?: string[] }, {}>,
  'Refund Issued': AutomationTriggerEventBuilder<"Refund Issued", { }, {}>,
  'Subscription Ended': AutomationTriggerEventBuilder<"Subscription Ended", { productIds?: string[] }, {}>,
  'Subscription Payment Failed': AutomationTriggerEventBuilder<"Subscription Payment Failed", { productIds?: string[] }, {}>,
  'Subscription Paused': AutomationTriggerEventBuilder<"Subscription Paused", { productIds?: string[] }, {}>,
  'Subscription Resumed': AutomationTriggerEventBuilder<"Subscription Resumed", { productIds?: string[] }, {}>,
  'Subscription Cancellation Scheduled': AutomationTriggerEventBuilder<"Subscription Cancellation Scheduled", { productIds?: string[] }, {}>,
  'Stripe: Payment Intent Failed': AutomationTriggerEventBuilder<"Stripe: Payment Intent Failed", { }, {}>,
  'Appointment No-Showed': AutomationTriggerEventBuilder<"Appointment No-Showed", { titles?: string[], templateIds?: string[] }, { }>,
  'Field Equals': AutomationTriggerEventBuilder<"Field Equals", { field: string, value: string }, { }>,
  'Fields Changed': AutomationTriggerEventBuilder<"Fields Changed", { fields: string[] }, { }>,
  'Tag Added': AutomationTriggerEventBuilder<"Tag Added", { tag: string }, { }>,
  'Contact Created': AutomationTriggerEventBuilder<"Contact Created", { entityTypes?: string[] }, { }>,
  'Appointment Created': AutomationTriggerEventBuilder<"Appointment Created", { titles?: string[], templateIds?: string[], excludeTemplateIds?: string[] }, {}>,
  'Appointment Completed': AutomationTriggerEventBuilder<"Appointment Completed", { titles?: string[], templateIds?: string[] }, {}>,
  'Appointment Cancelled': AutomationTriggerEventBuilder<"Appointment Cancelled", {
    titles?: string[],
    templateIds?: string[],
    excludeTemplateIds?: string[],
    excludeCancelUpcomingEventsJourney?: boolean, // if true, will not trigger from cancelUpcomingEvents Journey action
    by?: '' | 'enduser' | 'user', // only implemented for enduser for now
    cancelReasons?: string[], // filter by specific cancel reasons
  }, {}>,
  'Appointment Rescheduled': AutomationTriggerEventBuilder<"Appointment Rescheduled", { titles?: string[], detectManualReschedules?: boolean }, {}>,
  'Medication Added': AutomationTriggerEventBuilder<"Medication Added", {
    titles: string[],
    protocols: string[],
    titleCondition?: CompoundFilter<'title'>,
  }, {}>,
  'No Recent Appointment': AutomationTriggerEventBuilder<"No Recent Appointment", { 
    intervalInMS: number, 
    templateIds?: string[],
    titles?: string[],
  }, {}>,
  'On Birthday': AutomationTriggerEventBuilder<"On Birthday", { minutes: number }, {}>,
  'Has Not Engaged': AutomationTriggerEventBuilder<"Has Not Engaged", { intervalInMS: number }, {}>,
  'Vital Count': AutomationTriggerEventBuilder<"Vital Count", {
    units?: string[], minutes: number,
    comparison: VitalComparison,
    periodInMS: number,
    programs?: string[], // program names, matched against EnduserObservation.programs[].name
  }, {}>,
  'Vital Update': AutomationTriggerEventBuilder<"Vital Update", {
    configurationIds: string[],
    classifications:  string[],
    ignoreDelayedReadings?: boolean,
    programs?: string[], // program names, matched against EnduserObservation.programs[].name
  }, {}>,
  'SMS Reply': AutomationTriggerEventBuilder<"SMS Reply", { templateIds: string[], replyKeywords?: string[] }, {}>,
  'Order Status Equals': AutomationTriggerEventBuilder<"Order Status Equals", {
    source: string,
    status?: string,
    fills?: string[],
    skus?: string[],
    skuPartials?: string[],
    titlePartials?: string[],
    titlePartialsAnd?: string[],
    protocols?: string[],
    frequencies?: string[],
    programs?: string[], // program names, matched against EnduserOrder.programs[].name
  }, { }>,
  'Missed Call': AutomationTriggerEventBuilder<"Missed Call", { 
    phoneNumbers?: string[], 
    inputs?: string[], 
  }, {}>,
  'Left Voicemail': AutomationTriggerEventBuilder<"Left Voicemail", { 
    phoneNumbers?: string[], 
    inputs?: string[], 
  }, {}>,
  'Order Created': AutomationTriggerEventBuilder<"Order Created", { titles?: string[], titlePartials?: string[], titlePartialsIgnoreCase?: string[], fills?: string[], partialFrequency?: string, }, {}>,
  'Problem Created': AutomationTriggerEventBuilder<"Problem Created", { titles?: string[], titlePartials?: string[], titlePartialsIgnoreCase?: string[] }, {}>,
  'Message Delivery Failure': AutomationTriggerEventBuilder<"Message Delivery Failure", { }, {}>,
  'Incoming Message': AutomationTriggerEventBuilder<"Incoming Message", { noCareTeam?: boolean, destinations?: string[], channels?: string[], keywords?: string[] }, {}>,
  'Outbound Chat Sent': AutomationTriggerEventBuilder<"Outbound Chat Sent", { }, {}>,
  'Pregnancy Ended': AutomationTriggerEventBuilder<"Pregnancy Ended", { reason?: string }, {}>,
  'Form Group Completed': AutomationTriggerEventBuilder<"Form Group Completed", { groupId: string }, {}>,
  'Form Group Incomplete': AutomationTriggerEventBuilder<"Form Group Incomplete", { groupId: string, intervalInMS: number }, {}>,
  'Message Opened': AutomationTriggerEventBuilder<"Message Opened", { templateIds?: string[] }, {}>,
  'Message Link Clicked': AutomationTriggerEventBuilder<"Message Link Clicked", { templateIds?: string[] }, {}>,
  'Healthie Note Locked': AutomationTriggerEventBuilder<"Healthie Note Locked", {
    healthieFormIds?: string[],
    answersCondition?: Record<string, any>,
  }, {}>,
  'Healthie Form Answer Group Created': AutomationTriggerEventBuilder<"Healthie Form Answer Group Created", {
    healthieFormIds?: string[],
    answersCondition?: Record<string, any>,
  }, {}>,
  'Database Entry Added': AutomationTriggerEventBuilder<"Database Entry Added", { databaseId: string }, {}>,
  'Form Started': AutomationTriggerEventBuilder<"Form Started", {
    formIds?: string[],
    sources?: ('Public Form' | 'Formsort')[],
  }, {}>,
  "Eligibility Result Received": AutomationTriggerEventBuilder<'Eligibility Result Received', { 
    source: string,
  }, {}>,
  'File Added': AutomationTriggerEventBuilder<"File Added", { source: string }, { }>,
  'Incoming Fax': AutomationTriggerEventBuilder<"Incoming Fax", {
    senderFaxNumbers?: string[],
  }, {}>,
  'Beluga Visit Sync Failed': AutomationTriggerEventBuilder<"Beluga Visit Sync Failed", {
    formIds?: string[],
  }, {}>,
}
export type AutomationTriggerEventType = keyof AutomationTriggerEvents
export type AutomationTriggerEvent = AutomationTriggerEvents[AutomationTriggerEventType]

export type AutomationTriggerStatus = "Active" | "Inactive"
export interface AutomationTrigger_readonly extends ClientRecord {}
export interface AutomationTrigger_required {
  title: string,
  event: AutomationTriggerEvent,
  action: AutomationTriggerAction,
  status: AutomationTriggerStatus,
}
export interface AutomationTrigger_updatesDisabled {}
export interface AutomationTrigger extends AutomationTrigger_readonly, AutomationTrigger_required, AutomationTrigger_updatesDisabled {
  accessTags?: string[],
  enduserCondition?: Record<string, any>,
  journeyId?: string,
  oncePerEnduser?: boolean,
  triggerNextAt?: Date,
  tags?: string[]
  availabilityTimezone?: Timezone,
  weeklyAvailabilities?: WeeklyAvailability[],
  archivedAt?: Date | '',
}

export type Address = {
  lineOne: string,
  lineTwo?: string,
  city: string,
  state: string,
  zipCode: string,
  zipPlusFour?: string,
  title?: string,
}

type SuperbillProviderInfoRequired = {
  phone: string,
  email: string,
  officeName: string,
  taxId: string,
  placeOfServiceCode?: string,
  providerName: string,
  providerNPI: string,
  providerLicense: string,
  address: Address,
}
export type SuperbillProviderInfo = SuperbillProviderInfoRequired & {} // all required for now

export interface SuperbillProvider_readonly extends ClientRecord {}
export interface SuperbillProvider_required extends SuperbillProviderInfoRequired {}
export interface SuperbillProvider_updatesDisabled {}
export interface SuperbillProvider extends SuperbillProviderInfo, SuperbillProvider_readonly, SuperbillProvider_required, SuperbillProvider_updatesDisabled {}

export type Insurance = { name: string }

export type BillingCode = {
  code: number | string,
  label: string,
}

export type SuperbillLineItem = {
  billingCode: BillingCode,
  quantity: number,
  cost: {
    amount: number, // following Stripe convention of smallest currency unit (e.g. cents for usd)
    currency: Currency // supported currencies
  },
  discount?: number, // following Stripe convention of smallest currency unit (e.g. cents for usd)
  diagnosisCodes?: string[],
}

export type FormResponseProcedureCode = {
  code: string,
  units: number, // CMS1500 Box 24G — number of units billed for this code (matches Healthie's `units` field)
  feeCents?: number, // CMS1500 Box 24F — line-item charge in cents
  modifiers?: string[],
}

export type FormResponseDiagnosisCode = {
  code: string,
  description?: string,
}

export type SuperbillPatientInfo = {
  name: string
  dateOfBirth: string,
  phone: string,
}

export interface Superbill_readonly extends ClientRecord {}
export interface Superbill_required {
  enduserId: string,
  appointmentDate: Date,
  provider: SuperbillProviderInfo,
  patient: SuperbillPatientInfo,
  lineItems: SuperbillLineItem[]
}
export interface Superbill_updatesDisabled {}
export interface Superbill extends Superbill_readonly, Superbill_required, Superbill_updatesDisabled {}

export type PhoneTreeEventBuilder <T, V> = { parentId: string, type: T, info: V }
export type PhoneTreeEvents = {
  'Start': PhoneTreeEventBuilder<'Start', {}>,
  'On Gather': PhoneTreeEventBuilder<'On Gather', { digits?: string, transcription?: string, handleNoInput?: boolean }>,
  'If True': PhoneTreeEventBuilder<'If True', { }>,
  'If False': PhoneTreeEventBuilder<'If False', { }>,
  'If No Users Match': PhoneTreeEventBuilder<'If No Users Match', { }>,
  'If No Users Answer': PhoneTreeEventBuilder<'If No Users Answer', { }>,
  'After Action': PhoneTreeEventBuilder<'After Action', { }>,
  // branches from an 'AI Agent' node when the agent ends with this outcome (the AI sibling of 'On Gather')
  'On Agent Outcome': PhoneTreeEventBuilder<'On Agent Outcome', { outcome: string }>,
  // branches from an 'Enduser Condition Split' node when the caller matches the branch with this name
  'On Condition Branch': PhoneTreeEventBuilder<'On Condition Branch', { branch: string }>,
}
export type PhoneTreeEventType = keyof PhoneTreeEvents
export type PhoneTreeEvent = PhoneTreeEvents[PhoneTreeEventType]

export type PhonePlaybackInfo = { 
  Say: { type: 'Say', info: { script: string, url?: string, } }
  Play: { type: "Play", info: { url: string, script?: string, } }
}
export type PhonePlaybackType = keyof PhonePlaybackInfo
export type PhonePlayback = PhonePlaybackInfo[PhonePlaybackType]

// Capabilities granted to an 'AI Agent' node — each entry enables tool(s) the agent may use
// mid-call (e.g. collecting and submitting a form). Extensible the same way PhoneTreeActions is:
// future capabilities (e.g. appointment booking) are new entries in PhoneTreeAgentTools.
export type PhoneTreeAgentToolBuilder <T extends string, V> = { type: T, info: V }
export type PhoneTreeAgentTools = {
  'Submit Form': PhoneTreeAgentToolBuilder<'Submit Form', {
    formId: string,
    useWhen?: string, // guidance for when the agent should collect this form (disambiguates when several forms are configured)
  }>,
  'Book Appointment': PhoneTreeAgentToolBuilder<'Book Appointment', {
    appointmentBookingPageId: string,
    useWhen?: string, // guidance for when the agent should offer booking
  }>,
}
export type PhoneTreeAgentToolType = keyof PhoneTreeAgentTools
export type PhoneTreeAgentTool = PhoneTreeAgentTools[PhoneTreeAgentToolType]

// The channel-agnostic AI agent configuration — shared by the phone tree 'AI Agent' step (voice)
// and the 'startAIConversation' journey action (SMS). Channel-specific settings extend this.
export type AIAgentBaseConfig = {
  prompt: string, // org-authored additions to the channel's base system prompt
  outcomes: { value: string, description: string }[], // the agent must end with one of these
  tools?: PhoneTreeAgentTool[], // capabilities the agent may use mid-conversation (e.g. 'Submit Form', 'Book Appointment')
  model?: string, // friendly AI model name, see SELECTABLE_AI_MODELS (constants); defaults to DEFAULT_AI_MODEL
  maxTokensPerTurn?: number,
  maxTurns?: number,
  maxCreditsPerCall?: number, // per-call/per-conversation spend circuit breaker, default from constants
}

export type PhoneTreeActionBuilder <T, V> = { type: T, info: V }
export type PhoneTreeActions = {
  // 'Play': PhoneTreeActionBuilder<"Play", { playback: PhonePlayback }>
  'Gather': PhoneTreeActionBuilder<"Gather", { digits: boolean, speech: boolean, playback: PhonePlayback, duration?: number }>
  'Voicemail': PhoneTreeActionBuilder<"Voicemail", { playback: PhonePlayback, journeyId?: string }>
  'Play Message': PhoneTreeActionBuilder<"Play Message", { playback: PhonePlayback, journeyId?: string, outcome?: string, cancelAppointment?: boolean, confirmAppointment?: boolean }>
  'Dial Users': PhoneTreeActionBuilder<"Dial Users", { userIds: string[], playback?: Partial<PhonePlayback>, duration?: number }>
  'Route Call': PhoneTreeActionBuilder<"Route Call", { 
    prePlayback?: Partial<PhonePlayback>,
    byCareTeamPrimary?: boolean,
    byCareTeam?: boolean, 
    byRole?: string, 
    byTags?: ListOfStringsWithQualifier, 
    playback?: Partial<PhonePlayback>,
    duration?: number,
    addToCareTeam?: boolean,
    dialRecentAgent?: boolean,
  }>
  "Select Care Team Member": PhoneTreeActionBuilder<"Select Care Team Member", { 
    playback?: Partial<PhonePlayback>,
    playbackVoicemail?: Partial<PhonePlayback>,
  }>,
  'Forward Call': PhoneTreeActionBuilder<"Forward Call", {
    to?: string,                // phone number (now optional — one of two modes)
    sipUrl?: string,            // when set, forward via SIP instead of phone number
    sipUsername?: string,       // optional SIP auth
    sipPassword?: string,       // optional SIP auth
    playback?: Partial<PhonePlayback>,
  }>
  'Conditional Split': PhoneTreeActionBuilder<"Conditional Split", {
    timezone?: Timezone,
    weeklyAvailabilities?: WeeklyAvailability[],
    hasCareTeam?: boolean,
    hasOneCareTeamMember?: boolean,
  }>
  // N-ary branching on enduser fields/tags — ordered branches, first match wins, wired via 'On Condition Branch' edges
  'Enduser Condition Split': PhoneTreeActionBuilder<"Enduser Condition Split", {
    branches: {
      name: string,
      enduserCondition?: Record<string, any>, // CompoundFilter on enduser fields/tags (same shape as AutomationTrigger.enduserCondition); empty/omitted = always matches (catch-all)
    }[],
  }>
  'Add to Queue': PhoneTreeActionBuilder<"Add to Queue", {
    queueId: string,
    playback?: Partial<PhonePlayback>,
    holdPromptPlayback?: Partial<PhonePlayback>,  // If set, enables periodic prompts while on hold
  }>
  'Route Extensions': PhoneTreeActionBuilder<"Route Extensions", {
    extensions: { input: string, userId: string }[],
    playback?: Partial<PhonePlayback>,
    duration?: number, // seconds to ring the dialed extension before the no-answer branch, default 30
  }>
  'Add to Journey': PhoneTreeActionBuilder<"Add to Journey", { journeyId: string }>
  // Conversational AI agent (Twilio ConversationRelay + Bedrock). A generic "end call with outcome"
  // step: the agent converses, then ends with one of the configured outcomes; the tree branches on
  // the outcome via 'On Agent Outcome' events, like 'On Gather' branches on input.
  // The field set is AIAgentBaseConfig + voice-only settings — structurally identical to the
  // pre-split inline shape, so validators, editors, and stored trees are unaffected.
  'AI Agent': PhoneTreeActionBuilder<"AI Agent", AIAgentBaseConfig & {
    greeting?: string, // ConversationRelay welcomeGreeting
    voice?: string,
    language?: string,
    interruptible?: boolean, // barge-in, default true
    maxDurationSeconds?: number,
  }>
}
export type PhoneTreeActionType = keyof PhoneTreeActions
export type PhoneTreeAction = PhoneTreeActions[PhoneTreeActionType]

export type PhoneTreeNode = {
  id: string,
  action: PhoneTreeAction,
  events: PhoneTreeEvent[],
  flowchartUI: FlowchartUI,
}

export type PhoneTreeEnduserCondition = (
  'All' 
| 'Unassigned'
)
export interface PhoneTree_readonly extends ClientRecord {}
export interface PhoneTree_required {
  number: string, // blank for outbound phone trees
  nodes: PhoneTreeNode[],
  isActive: boolean,
}
export interface PhoneTree_updatesDisabled {}
export interface PhoneTree extends PhoneTree_readonly, PhoneTree_required, PhoneTree_updatesDisabled {
  testEnduserIds?: string[],
  enduserCondition?: PhoneTreeEnduserCondition,
  bypassOOO?: boolean,
  defaultEntityType?: string,
  tags?: string[],
  title?: string, // set for outbound phone trees
  outboundNumber?: string, // set for outbound phone trees
}

export type TableViewColumn = {
  field: string,
  type?: string,
  width?: number | '',
  wrap?: string,
}

export interface TableView_readonly extends ClientRecord {}
export interface TableView_required {
  title: string,
  page: string,
  columns: TableViewColumn[],
}
export interface TableView_updatesDisabled {}
export interface TableView extends TableView_readonly, TableView_required, TableView_updatesDisabled {
  accessTags?: string[],
  defaultForRoles?: string[],
  defaultForUserIds?: string[],
  filter?: Indexable,
}

export interface EmailSyncDenial_readonly extends ClientRecord {}
export interface EmailSyncDenial_required {}
export interface EmailSyncDenial_updatesDisabled {}
export interface EmailSyncDenial extends EmailSyncDenial_readonly, EmailSyncDenial_required, EmailSyncDenial_updatesDisabled {
  email: string,
}

export interface TicketThread_readonly extends ClientRecord {
  lockId?: string,
  externalId?: string,
  lockUntil?: number,
  cursor?: string,
  source: string,
  references?: RelatedRecord[]
  timestamp?: Date,
  group?: string,
  status?: string,
}
export interface TicketThread_required {}
export interface TicketThread_updatesDisabled {
}
export interface TicketThread extends TicketThread_readonly, TicketThread_required, TicketThread_updatesDisabled {
  enduserId: string,
  subject: string,
  closedAt?: Date | '',
  pinnedAt?: Date | '',
  assignedTo?: string[], // moved to TicketThreadComment in inbox redesign
  tags?: string[],
}

export interface TicketThreadComment_readonly extends ClientRecord {
  externalThreadId?: string,
  externalId?: string,
  source?: string,
  references?: RelatedRecord[]
  readBy?: { [index: string] : Date | '' };
  timestamp?: Date,
  group?: string,
}
export interface TicketThreadComment_required {
  ticketThreadId: string,
  plaintext: string,
  html: string,
  enduserId: string,
  public: boolean
  inbound: boolean,
  assignedTo?: string[],
}
export interface TicketThreadComment_updatesDisabled {}
export interface TicketThreadComment extends TicketThreadComment_readonly, TicketThreadComment_required, TicketThreadComment_updatesDisabled {
  userId?: string,
  userDisplayName?: string,
  type?: string,
  attachments?: ChatAttachment[]
  voice?: {
    "from": string, // + formatted phone number
    "to": string, // + formatted phone number
    "recording_url": string,
    "started_at": string,
    durationInSeconds: number, // seconds
    transcription?: string,
  },
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
  ticketIds?: string[], 
  tags?: string[],
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
}

export interface Configuration_readonly extends ClientRecord {}
export interface Configuration_updatesDisabled {}
export interface Configuration_required {
  type: string,
  value: string,
}
export interface Configuration extends Configuration_readonly, Configuration_required, Configuration_updatesDisabled {
  publicRead?: boolean, // opt-in enduser read access (e.g. form translation maps); never set on integration configs
}

export type TimeTrackTimestamp = {
  type: 'start' | 'pause' | 'resume',
  timestamp: Date,
}

export type TimeTrackReviewHistoryItem = {
  reviewedAt: Date,
  reviewedByUserId?: string,
  reviewApproved?: boolean,
  reviewNote?: string,
  resubmittedAt?: Date,
  resubmittedByUserId?: string,
}

export interface TimeTrack_readonly extends ClientRecord {}
export interface TimeTrack_updatesDisabled {
  isHistorical?: boolean,
}
export interface TimeTrack_required {
  title: string,
  userId: string,
}
export interface TimeTrack extends TimeTrack_readonly, TimeTrack_required, TimeTrack_updatesDisabled {
  enduserId?: string,
  timestamps?: TimeTrackTimestamp[],
  closedAt?: Date | '',
  totalDurationInMS?: number,
  programTitle?: string,
  activity?: {
    type: string,
    id: string,
  },
  correctedAt?: Date | '',
  correctedByUserId?: string,
  correctionNote?: string,
  originalTotalDurationInMS?: number,
  reviewedAt?: Date | '',
  reviewedByUserId?: string,
  reviewApproved?: boolean,
  reviewNote?: string,
  lockedAt?: Date | '',
  lockedByUserId?: string,
  reviewHistory?: TimeTrackReviewHistoryItem[],
}

export interface TicketQueue_readonly extends ClientRecord {
  count?: number,
}
export interface TicketQueue_updatesDisabled {}
export interface TicketQueue_required {
  title: string,
  userIds: string[]
}
export interface TicketQueue extends TicketQueue_readonly, TicketQueue_required, TicketQueue_updatesDisabled {
  type?: string,
  defaultFromNumber?: string,
  enduserFields?: string[],
  lastRefreshedCountAt?: Date,
  preventPull?: string[],
  index?: number,
  overdueReminderUserId?: string,
}

export interface EnduserOrder_readonly extends ClientRecord {}
export interface EnduserOrder_updatesDisabled {}
export interface EnduserOrder_required {
  externalId: string,
  source: string,
  title: string,
  status: string,
  enduserId: string,
}
export interface EnduserOrder extends EnduserOrder_readonly, EnduserOrder_required, EnduserOrder_updatesDisabled {
  description?: string,
  userId?: string,
  error?: string,
  items?: {
    title: string,
    tracking?: string,
  }[],
  tracking?: string,
  carrier?: string,
  instructions?: string,
  shippedDate?: string,
  deliveredDate?: string,
  frequency?: string,
  activateBy?: string,
  fill?: string,
  sku?: string,
  bookingLink?: string,
  pharmacy?: string,
  pharmacyOrderId?: string,
  cancelledDate?: string,
  cancellationReason?: string,
  medication?: string,
  medicationSku?: string,
  protocol?: string,
  programs?: RecordProgram[],
  references?: RelatedRecord[],
  transactionId?: string, // Junction (Vital) order transaction id, shared by an order and its redraws
}

export interface EnduserProblem_readonly extends ClientRecord {}
export interface EnduserProblem_updatesDisabled {}
export interface EnduserProblem_required {}
export interface EnduserProblem extends EnduserProblem_readonly, EnduserProblem_required, EnduserProblem_updatesDisabled {
  externalId?: string,
  source?: string,
  title: string,
  enduserId: string,
  code?: string,
  codeset?: string,
  references?: RelatedRecord[],
}

export type CandidProcedureCode = {
  code: string,
  quantity: number,
  units: 'MJ' | 'UN',
}
export const DIAGNOSIS_TYPE_MAPPING = {
  "ABF": "ICD-10",
  "ABJ": "ICD-10 Admitting Diagnosis",
  "ABK": "ICD-10 Principal Diagnosis",
  "APR": "ICD-10 Patient Reason for Visit",
  "BF": "ICD-9 Diagnosis",
  "BJ": "ICD-9 Admitting Diagnosis",
  "BK": "ICD-9 Principal Diagnosis",
  "PR": "ICD-9 Patient Reason for Visit",
  "DR": "Diagnosis Related Group (DRG)",
  "LOI": "LOINC<190>",
}
export type DiagnosisTypes = typeof DIAGNOSIS_TYPE_MAPPING
export type DiagnosisType = keyof DiagnosisTypes
export type Diagnosis = {
  type: keyof DiagnosisTypes,
  code: string,
  modifiers?: string[],
  procedureCodes?: CandidProcedureCode[],
}
export interface EnduserEncounter_readonly extends ClientRecord {
  externalId?: string,
  source?: string,
  integration?: 'Candid',
}
export interface EnduserEncounter_updatesDisabled {}
export interface EnduserEncounter_required {}
export interface EnduserEncounter extends EnduserEncounter_readonly, EnduserEncounter_required, EnduserEncounter_updatesDisabled {
  title: string,
  enduserId: string,
  providerUserId: string,
  dateOfService: string,
  diagnoses: Diagnosis[],
  authorizedRelease: boolean, // Whether this patient has authorized the release of medical information for billing purpose.
  placeOfServiceCode: string,
  billingProviderAddress?: Address,
  serviceFacilityAddress?: Address, // could also collect rendering provider address, but it's typically the same as service facility address
  modifiers?: string[],
  error?: string, // e.g. for errors with push to Candid
  class?: string, // for Zus, e.g. Emergency or Ambulator
  status?: string, // for Zus, e.g. "finished" or "in-progress" in zus as "Finished" or "In Progress"
  location?: string, // for Zus, name of location
  providerNames?: string[], // for Zus, display name of provider
  diagnosisDisplays?: string[], // for Zus, display name of diagnoses
}

export interface TicketQueue_readonly extends ClientRecord {
  count?: number,
}
export interface TicketQueue_updatesDisabled {}
export interface TicketQueue_required {
  title: string,
  userIds: string[]
}
export interface TicketQueue extends TicketQueue_readonly, TicketQueue_required, TicketQueue_updatesDisabled {}

export interface CallHoldQueue_readonly extends ClientRecord {}
export interface CallHoldQueue_updatesDisabled {}
export interface CallHoldQueue_required {
  title: string,
  userIds: string[],
  twilioQueueId?: string,
}
export interface CallHoldQueue extends CallHoldQueue_readonly, CallHoldQueue_required, CallHoldQueue_updatesDisabled {}

export type ImageAttachment = {
  url: string,
  type: string,
}
export type GroupMMSMessage = {
  message: string,
  sender: string,
  timestamp: number,
  images?: ImageAttachment[]
  logOnly?: boolean,
}

export type GroupMMSUserState = {
  id: string,
  numUnread: number,
  markedUnread?: boolean,
}

// lots of readonly as we use custom endpoint to create and send messages
export interface GroupMMSConversation_readonly extends ClientRecord {
  externalId: string,
  destinations: string[],
  phoneNumber: string,
  title: string,
  pinnedAt?: Date | '',
  tags?: string[]
  suggestedReply?: string,
  hiddenBy?: { [index: string] : Date | '' };
  hiddenForAll?: boolean,
}
export interface GroupMMSConversation_updatesDisabled {
  messages: GroupMMSMessage[],
}
export interface GroupMMSConversation_required {
  userIds: string[],
  userStates: GroupMMSUserState[],
  enduserIds: string[],
}
export interface GroupMMSConversation extends GroupMMSConversation_readonly, GroupMMSConversation_required, GroupMMSConversation_updatesDisabled {
  markedUnreadForAll?: boolean,
  inboxStatus?: string,
  assignedTo?: string[],
  archivedAt?: Date | '',
  trashedAt?: Date | '',
}

export type VitalComparisons = {
  'Less Than': { type: "Less Than", value: number },
  'Greater Than': { type: "Greater Than", value: number },
  'Between': { type: "Between", value: { lower: number, upper: number, } }, // BOTH INCLUSIVE
}
export type VitalComparisonType = keyof VitalComparisons
export type VitalComparison = VitalComparisons[VitalComparisonType]

export type VitalConfigurationRange = {
  classification: string, 
  comparison: VitalComparison,
  trendIntervalInMS?: number, // negative numbers or 0 indicate no trend
  deviationFromProfileWeight?: boolean, // trend from enduser.weight
  autoReview?: boolean, // mark matching readings as reviewed automatically
  autoReviewConditions?: CompoundFilter<string>, // when set, only auto-review for endusers matching these conditions
}

export interface VitalConfiguration_readonly extends ClientRecord { }
export interface VitalConfiguration_required {}
export interface VitalConfiguration_updatesDisabled {}
export interface VitalConfiguration extends VitalConfiguration_readonly, VitalConfiguration_required, VitalConfiguration_updatesDisabled {
  title: string,
  unit: string,
  ranges: VitalConfigurationRange[],
  mealStatus?: "Before" | "After" | "Any",
  originalConfigurationId?: string, // for linking to another configuration
  enduserId?: string, // for specifying an enduser for a new configuration
}

export interface BlockedPhone_readonly extends ClientRecord { }
export interface BlockedPhone_required {}
export interface BlockedPhone_updatesDisabled {}
export interface BlockedPhone extends BlockedPhone_readonly, BlockedPhone_required, BlockedPhone_updatesDisabled {
  phone: string,
}

export interface PrescriptionRoute_readonly extends ClientRecord { }
export interface PrescriptionRoute_required {}
export interface PrescriptionRoute_updatesDisabled {}
export interface PrescriptionRoute extends PrescriptionRoute_readonly, PrescriptionRoute_required, PrescriptionRoute_updatesDisabled {
  title: string,
  state: string,
  templateIds?: string[],
  pharmacyId?: string,
  pharmacyLabel?: string,
  tags?: string[],
  source?: string, // 'Photon' | 'ScriptSure',
  drugId?: string,
  ndc?: string, // National Drug Code (for non-compound ScriptSure orders)
  quantity?: number, // Quantity for non-compound medications (defaults to 30 if not specified)
  refills?: number, // Number of refills (defaults to 0 if not specified)
  duration?: number, // Days supply (defaults to 30 if not specified)
  // Compound-specific fields (for ScriptSure compound orders)
  compoundQuantity?: number,          // e.g., 10
  compoundQuantityQualifier?: string, // NCPDP code e.g., "C64933" for Each
  sig?: string, // Directions/instructions for the prescription (e.g., "Take 1 tablet by mouth daily")
  pharmacyNote?: string, // Note to send to pharmacy
  controlledSubstance?: ControlledSubstanceCode, // DEA schedule code (maps to MED_REF_DEA_CD)
}

export interface FlowchartNote_readonly extends ClientRecord { }
export interface FlowchartNote_required {}
export interface FlowchartNote_updatesDisabled {}
export interface FlowchartNote extends FlowchartNote_readonly, FlowchartNote_required, FlowchartNote_updatesDisabled {
  flowchartId: string,
  note: string,
  flowchartUI?: FlowchartUI,
}

export interface PortalBranding_readonly extends ClientRecord { }
export interface PortalBranding_required {
  title: string,
  enduserField: string,
  enduserValue: string,
}
export interface PortalBranding_updatesDisabled {}
export interface PortalBranding extends PortalBranding_readonly, PortalBranding_required, PortalBranding_updatesDisabled {
  primary?: string,
  secondary?: string,
  logoURL?: string,
  subdomain?: string,
  customPortalURL?: string,
  portalSettings?: PortalSettings,
  portalV2SchemaURL?: string,
}

export interface WebhookLog_readonly extends ClientRecord { 
  url: string,
  payload: object,
  responseCode: string | number,
  response: string | object,
}
export interface WebhookLog_required {}
export interface WebhookLog_updatesDisabled {}
export interface WebhookLog extends WebhookLog_readonly, WebhookLog_required, WebhookLog_updatesDisabled {}

export interface SuggestedContact_readonly extends ClientRecord {}
export interface SuggestedContact_required {
  title: string,
  phone?: string,
  email?: string,
}
export interface SuggestedContact_updatesDisabled {}
export interface SuggestedContact extends SuggestedContact_readonly, SuggestedContact_required, SuggestedContact_updatesDisabled {}

export interface DiagnosisCode_readonly extends ClientRecord {}
export interface DiagnosisCode_required {
  code: string,
  display: string,
  system: string,
}
export interface DiagnosisCode_updatesDisabled {}
export interface DiagnosisCode extends DiagnosisCode_readonly, DiagnosisCode_required, DiagnosisCode_updatesDisabled {}

export interface AllergyCode_readonly extends ClientRecord {}
export interface AllergyCode_required {
  code: string,
  display: string,
  system: string,
}
export interface AllergyCode_updatesDisabled {}
export interface AllergyCode extends AllergyCode_readonly, AllergyCode_required, AllergyCode_updatesDisabled {}

export interface IntegrationLog_readonly extends ClientRecord {
  integration: string,
  status: "Success" | "Error" | "Info",
  type: string, // e.g. Create Patient
  url?: string, // for logging endpoint
  payload?: string, // for logging payload sent (if not too space-intensive)
  response?: string, // for logging response (particularly for errors)
  enduserId?: string,
}
export interface IntegrationLog_required {}
export interface IntegrationLog_updatesDisabled {}
export interface IntegrationLog extends IntegrationLog_readonly, IntegrationLog_required, IntegrationLog_updatesDisabled {}

export type OrganizationPaymentStatus = "pending" | "completed" | "failed" | "refunded"
export interface OrganizationPayment_readonly extends ClientRecord {
  amountInCents: number,
  type: string, // e.g. "ai_credits", "subscription"
  status: OrganizationPaymentStatus,
  stripePaymentIntentId: string,
  stripeCheckoutSessionId?: string,
  userId: string,
  title: string,
  data?: Indexable, // type-specific data, e.g. { creditsAdded: number } for ai_credits
}
export interface OrganizationPayment_required {}
export interface OrganizationPayment_updatesDisabled {}
export interface OrganizationPayment extends OrganizationPayment_readonly, OrganizationPayment_required, OrganizationPayment_updatesDisabled {}


export interface EnduserEligibilityResult_readonly extends ClientRecord {}
export interface EnduserEligibilityResult_updatesDisabled {}
export interface EnduserEligibilityResult_required {
  title: string,
  type: string,
  status: string,
  externalId: string,
  source: string,
  enduserId: string,
}
export interface EnduserEligibilityResult extends EnduserEligibilityResult_readonly, EnduserEligibilityResult_required, EnduserEligibilityResult_updatesDisabled {
  statusText?: string,
  results?: {
    title: string,
    is_covered: boolean,
    requires_prior_authorization: boolean,
    copay: string,
    copayDescription: string,
  }[]
}

export interface Waitlist_readonly extends ClientRecord {}
export interface Waitlist_required {
  title: string,
  journeyId: string,
}
export interface Waitlist_updatesDisabled {}
export interface Waitlist extends Waitlist_readonly, Waitlist_required, Waitlist_updatesDisabled {
  enduserIds: string[],
  tags?: string[],
}

export type AICOnversationMessageContent = {
  // 'text' | 'image' | 'file' are the pre-existing chat shapes; 'tool_use' / 'tool_result' are
  // written by ai_conversations.agent_message so a native tool loop is auditable from the ledger,
  // and 'document' / 'image' additionally carry an attachment the caller referenced by file id.
  type: 'text' | 'image' | 'file' | 'tool_use' | 'tool_result' | 'document',
  text?: string,
  // agent_message (tool_use): the model-minted call id, the tool it chose, and the arguments it
  // produced. `thinking` blocks are deliberately NEVER stored here — the reply returned to the
  // client keeps them (the next turn must echo them back with their signatures), but the ledger
  // entry is the audit record of what was asked and done, not of the model's internal reasoning.
  id?: string,
  name?: string,
  input?: Indexable,
  // agent_message (tool_result): the call this answers, and the client's result rendered as text
  tool_use_id?: string,
  content?: string,
  is_error?: boolean,
  // agent_message (document / image attachment): the files record the caller referenced. The
  // ledger stores the REFERENCE only — never the base64 bytes the server substituted for the
  // model call, which would bloat the record and duplicate PHI that already lives in S3.
  fileId?: string,
}

/***************************************************************************************************
 * ai_conversations.agent_message — Anthropic Messages API request/response shapes.
 *
 * These mirror the Messages API rather than Tellescope's own chat shapes on purpose: the endpoint
 * is a thin proxy, so the caller sends (and receives) what Anthropic documents, and the server
 * never builds a prompt or executes a tool. Only the block types below are proxied; anything else
 * (server_tool_use, web_search_tool_result, …) is rejected with a 400 rather than forwarded
 * blindly. `document` / `image` are the one deliberate divergence from Anthropic's wire shape: the
 * caller sends a Tellescope file id and the server substitutes the base64 source — see
 * AgentAttachmentBlock.
 ***************************************************************************************************/

/** A client-placed prompt-caching breakpoint. At most AGENT_MAX_CACHE_CONTROL_MARKERS per request. */
export type AgentCacheControl = { type: 'ephemeral' }

export type AgentTextBlock = { type: 'text', text: string, cache_control?: AgentCacheControl }
/** Returned by adaptive-thinking models; must be echoed back VERBATIM (signature included). */
export type AgentThinkingBlock = { type: 'thinking', thinking: string, signature: string }
export type AgentRedactedThinkingBlock = { type: 'redacted_thinking', data: string }
export type AgentToolUseBlock = {
  type: 'tool_use', id: string, name: string, input: Indexable, cache_control?: AgentCacheControl,
}
export type AgentToolResultBlock = {
  type: 'tool_result',
  tool_use_id: string,
  content?: string | AgentTextBlock[],
  is_error?: boolean,
  cache_control?: AgentCacheControl,
}
/**
 * An attachment the CALLER sends: a reference to a Tellescope `files` record, never inline bytes.
 *
 * The server resolves the record through the session-scoped queries (so tenancy and access tags
 * apply unchanged), reads the object from S3 and substitutes AgentResolvedAttachmentBlock
 * immediately before the model call. Referencing by id rather than accepting base64 keeps file
 * bytes out of the request-size ceilings and out of the ai_conversations ledger.
 *
 * Allowed in `user` messages only — never in an assistant message, and never inside a
 * tool_result's content, which stays text-only.
 */
export type AgentAttachmentBlock = {
  type: 'document' | 'image',
  fileId: string,
  cache_control?: AgentCacheControl,
}

/**
 * What the server substitutes for an AgentAttachmentBlock immediately before InvokeModel. Never
 * client-supplied and never stored: on Bedrock's Messages API (`bedrock-2023-05-31`) base64 is the
 * only source type, so this is the shape the model actually receives.
 */
export type AgentResolvedAttachmentBlock = {
  type: 'document' | 'image',
  source: { type: 'base64', media_type: string, data: string },
  cache_control?: AgentCacheControl,
}

export type AgentContentBlock = (
  AgentTextBlock | AgentThinkingBlock | AgentRedactedThinkingBlock | AgentToolUseBlock
  | AgentToolResultBlock | AgentAttachmentBlock
)

export type AgentMessageInput = { role: 'user' | 'assistant', content: AgentContentBlock[] }

/** The transcript as it is handed to Bedrock: every attachment reference already substituted. */
export type AgentInvokeContentBlock = AgentContentBlock | AgentResolvedAttachmentBlock
export type AgentInvokeMessageInput = { role: 'user' | 'assistant', content: AgentInvokeContentBlock[] }

export type AgentToolInput = {
  name: string,
  description?: string,
  input_schema: Indexable, // a JSON Schema object, passed to the model verbatim
  cache_control?: AgentCacheControl,
}

export type AgentToolChoice = {
  type: 'auto' | 'any' | 'tool' | 'none',
  name?: string, // required when type is 'tool'
  disable_parallel_tool_use?: boolean,
}

/** The usage block returned to the caller — Anthropic's, plus what the turn actually cost. */
export type AgentReplyUsage = {
  input_tokens: number,
  output_tokens: number,
  cache_creation_input_tokens: number,
  cache_read_input_tokens: number,
  credits_charged: number,
}

/** The model's reply, returned verbatim apart from Bedrock-specific noise being stripped. */
export type AgentReply = {
  id: string,
  type: 'message',
  role: 'assistant',
  model: string,
  content: AgentContentBlock[],
  stop_reason: string | null,
  stop_sequence: string | null,
  usage: AgentReplyUsage,
}
// Status of a metered (voice agent) Bedrock invocation. A pair of messages that stays
// 'pending' permanently is the durable record of a crashed invocation (never rated/charged).
export type AIConversationMessageStatus =
  'pending' | 'completed' | 'errored_pre_stream' | 'errored_mid_stream' | 'rejected_pre_request'
export type AIConversationMessage = {
  role: 'user' | 'assistant',
  text: string,
  timestamp: Date,
  tokens: number,
  content?: AICOnversationMessageContent[],
  userId?: string, // for user messages
  systemPrompt?: string, // system prompt used for this API call (typically on last input message)
  // metering fields (voice agent) — all optional; existing chat messages are unaffected.
  // Voice-agent entries carry the real transcript `text` (like the chat path) plus these billing
  // fields. `ai_conversations` is provider-only (no enduserActions), same as chat transcripts.
  invocationId?: string, // UUID minted before the Bedrock call; shared by the user/assistant pair — idempotency key
  turnId?: string, // shared by all invocations of one tool-loop turn
  toolRound?: number, // 0 for the first invocation of a turn; increments per tool-loop round
  status?: AIConversationMessageStatus,
  estimated?: boolean, // true when usage metadata never arrived and tokens are a conservative estimate
  stopReason?: string,
  interrupted?: boolean, // barge-in / hangup mid-stream (usage still authoritative via drain)
  latencyMs?: number,
  cacheReadInputTokens?: number, // captured from day one, default 0 (assistant entry)
  cacheWriteInputTokens?: number,
  ratedAt?: Date, // set once when credits were deducted for this pair (assistant entry)
  creditsCharged?: number, // credits actually deducted (assistant entry) — raw tokens above are never rewritten
}
// A score (and optional comment) the conversation's creator left on one assistant message.
// Entries are append-only, so an entry's position in `feedback` is a stable index.
export type AIConversationFeedback = {
  messageIndex: number, // index into `messages`; must be an assistant message
  score: number, // integer in [-1, 1]: -1 bad, 1 good (0 reserved)
  text?: string, // optional written feedback
  userId: string, // the user who left the feedback (the conversation's creator)
  timestamp: Date, // when the feedback was given (client-supplied, may be in the past)
}
export interface AIConversation_readonly extends ClientRecord {}
export interface AIConversation_required {
  type: string,
  modelName: string,
  messages: AIConversationMessage[],
}
export interface AIConversation_updatesDisabled {}
export interface AIConversation extends AIConversation_readonly, AIConversation_required, AIConversation_updatesDisabled {
  orchestrationId?: string, // optional ID to group multiple conversations as part of the same workflow/orchestration
  enduserId?: string, // optional patient this conversation is about (e.g. AI patient summaries / decisions)
  journeyId?: string, // optional journey that produced this conversation (audit trail)
  automationStepId?: string, // optional automation step that produced this conversation (audit trail)
  callSid?: string, // voice agent: the Twilio call this usage-only conversation belongs to
  phoneTreeId?: string, // voice agent: tree containing the AI Agent node
  nodeId?: string, // voice agent: the AI Agent node id
  feedback?: AIConversationFeedback[], // append-only; added through an update by the conversation's creator
}

export type AIConversationRunPhase = 'idle' | 'running' | 'awaiting_approval' | 'awaiting_answer' | 'error'
/**
 * The resumable run state of a server-side agent loop over one ai_conversation, returned by the
 * claim_run / save_run / get_run / cancel_run custom actions. It is NOT a field of the
 * ai_conversation record and never appears on one. A conversation with no saved run reads as
 * phase 'idle', seq 0.
 */
export type AIConversationRun = {
  conversationId: string,
  phase: AIConversationRunPhase,
  seq: number, // bumped by every write
  leaseId?: string, // only in the claim_run and save_run responses, i.e. only to the holder
  leaseExpiresAt?: Date, // present while a lease is held (it may have lapsed)
  cancelRequestedAt?: Date, // set by cancel_run, cleared by the next claim_run
  pause?: string, // opaque JSON string (<= 100,000 chars)
  state?: string, // opaque JSON string (<= 2,000,000 chars); only from claim_run, or get_run with includeState
  updatedAt?: Date,
}

export interface InboxThread_readonly extends ClientRecord {
  searchKeywords?: string[], // Cached searchable text for Atlas Search indexing
}
export interface InboxThread_required {
  type: "Email" | "SMS" | "Chat" | "GroupMMS" | "Phone" | "Zendesk",
  title: string,
  preview: string,
  timestamp: Date,
  assignedTo: string[],
  userIds: string[], // supporting Default access
  enduserIds: string[], // supporting Assigned access and filtering by enduserId, finding care team(s) when assignedTo is empty
  inboxStatus: string,
  threadId: string, // unique identifier for thread
}
export interface InboxThread_updatesDisabled {}
export interface InboxThread extends InboxThread_readonly, InboxThread_required, InboxThread_updatesDisabled {
  tags?: string[],
  phoneNumber?: string,
  enduserPhoneNumber?: string,
  emailMessageId?: string | null,
  readBy?: { [index: string] : Date | '' };
  outboundTimestamp?: Date | '',
  outboundPreview?: string,
  archivedAt?: Date | '',
  trashedAt?: Date | '',
  recentOutboundUserId?: string,
  recentInboundEnduserId?: string,
  draftMessageIds?: string[],
  scheduledMessageIds?: string[],
  isDraftOnlyThread?: boolean, // Marker for threads created with only draft/scheduled messages, no sent messages yet
}

/**
 * ai_documents / ai_document_versions — version-pinned AI Apps (and, later, Agents), PRIVATE BY
 * DEFAULT: the creator and admins see a document. Sharing is opt-in and read-only — to the whole
 * organization (`visibleToAllUsers`) or to named users (`sharedWithUserIds`); only the creator or an
 * admin can change a document, its sharing, or save a version onto it. A version is readable iff its
 * head is.
 *
 * Split into a MUTABLE HEAD (`ai_documents`) and an IMMUTABLE BODY (`ai_document_versions`) rather
 * than an inline `versions: []` array: a single `definition` routinely exceeds 100 KB, so an array
 * of them walks straight into Mongo's 16 MB per-document cap. The head carries the metadata a list
 * view needs (title, card, which version is current); the body carries the payload.
 *
 * `kind` is a free slug, not an enum, so the front end can introduce a new kind without a backend
 * deploy. The server branches on exactly one value — `'agent'` — which is what gates the governance
 * fields below.
 */
export type AIDocumentKind = 'app' | 'agent' | string // free slug: ^[a-z][a-z0-9-]{0,49}$
export interface AIDocument_readonly extends ClientRecord {
  // Only ai_documents.save_version moves these. They are schema `readonly`, so a generic
  // create/update silently drops them rather than letting a caller re-point the head.
  // A PUBLISHED pointer, not a counter: 0 until the first version is saved, and these two always
  // describe the same version, because save_version writes them in one update once that version
  // exists. That is what makes `currentVersion` safe to read as the body's revision and send back
  // as `expectedVersion`. They can LAG — a save whose version row landed but whose publish did not
  // leaves the head on the previous version until the next save heals it — but never lead.
  currentVersion: number,
  currentVersionId?: string,
}
export interface AIDocument_required {
  kind: AIDocumentKind,
  title: string,
}
export interface AIDocument_updatesDisabled {
  // A document's kind decides which governance fields are legal on it, so letting it change would
  // let an 'app' become an 'agent' (or the reverse) and strand fields that were validated under the
  // old value. Create a new document instead.
  kind: AIDocumentKind,
}
export interface AIDocument extends AIDocument_readonly, AIDocument_required, AIDocument_updatesDisabled {
  description?: string,
  /** Opaque JSON string (<= 2,000 chars) the front end renders as a list/launcher card. Never parsed
   *  by the server — see `jsonStringValidator`. */
  card?: string,
  archivedAt?: Date | '', // soft delete; there is no delete action, since conversations cite documents for audit
  tags?: string[],

  // ---- sharing: valid on every kind; read access only, never copied onto versions ----
  /** true = every staff user in the organization can read the head and its versions */
  visibleToAllUsers?: boolean,
  /** named users who can read the head and its versions */
  sharedWithUserIds?: string[],

  // ---- governance: legal ONLY when kind === 'agent'; a 400 otherwise ----
  /** The user a background/autopilot run acts as. Admin-only to set, since it is an impersonation grant. */
  runAsUserId?: string,
  approverUserIds?: string[],
  maxCredits?: number,
  autopilotEnabled?: boolean,
  scheduleCron?: string,
}

export interface AIDocumentVersion_readonly extends ClientRecord {}
export interface AIDocumentVersion_required {
  documentId: string,
  // 1-based and contiguous; assigned by save_version, never by a caller. The unique index on
  // (businessId, documentId, version) is what guarantees no two rows share a number, and no row is
  // ever deleted or renumbered, so this is a complete history.
  version: number,
  /** Opaque JSON string (<= 2,000,000 chars). The server never parses it: the front end owns the
   *  shape, and a typed object would break on dotted `namespace.tool` keys, which Mongo `$set`
   *  reads as paths. */
  definition: string,
}
export interface AIDocumentVersion_updatesDisabled {}
export interface AIDocumentVersion extends AIDocumentVersion_readonly, AIDocumentVersion_required, AIDocumentVersion_updatesDisabled {
  // Copied from the head at save time so a pinned version renders without its head — a conversation
  // cites a version id for audit, and the head's title/card may have moved on since.
  title?: string,
  description?: string,
  card?: string,
  // Written by the client, read by nothing on the server today. Here now so the P4 background-run
  // tool policy does not need a second schema round.
  allowedTools?: string[],
  autopilotTools?: string[],
}

export type ModelForName_required = {
  inbox_threads: InboxThread_required,
  ai_documents: AIDocument_required,
  ai_document_versions: AIDocumentVersion_required,
  ai_conversations: AIConversation_required,
  waitlists: Waitlist_required,
  enduser_eligibility_results: EnduserEligibilityResult_required,
  integration_logs: IntegrationLog_required,
  organization_payments: OrganizationPayment_required,
  allergy_codes: AllergyCode_required,
  diagnosis_codes: DiagnosisCode_required,
  suggested_contacts: SuggestedContact_required,
  call_hold_queues: CallHoldQueue_required,
  fax_logs: FaxLog_required,
  message_template_snippets: MessageTemplateSnippet_required
  portal_brandings: PortalBranding_required
  form_groups: FormGroup_required,
  webhook_logs: WebhookLog_required,
  flowchart_notes: FlowchartNote_required,
  enduser_problems: EnduserProblem_required,
  prescription_routes: PrescriptionRoute_required,
  vital_configurations: VitalConfiguration_required,
  blocked_phones: BlockedPhone_required,
  enduser_encounters: EnduserEncounter_required,
  enduser_orders: EnduserOrder_required,
  group_mms_conversations: GroupMMSConversation_required,
  ticket_queues: TicketQueue_required,
  ticket_threads: TicketThread_required,
  ticket_thread_comments: TicketThreadComment_required,
  enduser_custom_types: EnduserCustomType_required,
  phone_trees: PhoneTree_required,
  superbill_providers: SuperbillProvider_required,
  superbills: Superbill_required,
  automation_triggers: AutomationTrigger_required,
  background_errors: BackgroundError_required,
  enduser_views: EnduserView_required,
  availability_blocks: AvailabilityBlock_required,
  analytics_frames: AnalyticsFrame_required,
  endusers: Enduser_required;
  enduser_profile_views: EnduserProfileView_required,
  custom_dashboards: CustomDashboard_required,
  engagement_events: EngagementEvent_required;
  journeys: Journey_required;
  api_keys: APIKey_required;
  emails: Email_required;
  sms_messages: SMSMessage_required;
  chat_rooms: ChatRoom_required;
  chats: ChatMessage_required;
  users: User_required;
  templates: MessageTemplate_required;
  files: File_required;
  tickets: Ticket_required;
  ticket_templates: TicketTemplate_required;
  meetings: Meeting_required;
  notes: Note_required;
  forms: Form_required,
  form_fields: FormField_required;
  form_responses: FormResponse_required,
  calendar_events: CalendarEvent_required,
  calendar_event_templates: CalendarEventTemplate_required,
  calendar_event_RSVPs: CalendarEventRSVP_required,
  automation_steps: AutomationStep_required,
  automated_actions: AutomatedAction_required,
  webhooks: WebHook_required;
  user_logs: UserLog_required;
  user_notifications: UserNotification_required;
  enduser_status_updates: EnduserStatusUpdate_required;
  enduser_observations: EnduserObservation_required;
  managed_content_records: ManagedContentRecord_required;
  managed_content_record_assignments: ManagedContentRecordAssignment_required;
  forums: Forum_required;
  forum_posts: ForumPost_required;
  post_likes: PostLike_required;
  comment_likes: CommentLike_required;
  post_comments: PostComment_required;
  organizations: Organization_required;
  integrations: Integration_required;
  databases: Database_required;
  database_records: DatabaseRecord_required;
  portal_customizations: PortalCustomization_required;
  care_plans: CarePlan_required;
  role_based_access_permissions: RoleBasedAccessPermission_required;
  appointment_booking_pages: AppointmentBookingPage_required;
  appointment_locations: AppointmentLocation_required;
  products: Product_required,
  purchases: Purchase_required,
  purchase_credits: PurchaseCredit_required,
  phone_calls: PhoneCall_required,
  enduser_medications: EnduserMedication_required,
  table_views: TableView_required,
  email_sync_denials: EmailSyncDenial_required,
  configurations: Configuration_required,
  time_tracks: TimeTrack_required,
}
export type ClientModel_required = ModelForName_required[keyof ModelForName_required]

export interface ModelForName_readonly {
  inbox_threads: InboxThread_readonly,
  ai_documents: AIDocument_readonly,
  ai_document_versions: AIDocumentVersion_readonly,
  ai_conversations: AIConversation_readonly,
  waitlists: Waitlist_readonly,
  enduser_eligibility_results: EnduserEligibilityResult_readonly,
  integration_logs: IntegrationLog_readonly,
  organization_payments: OrganizationPayment_readonly,
  allergy_codes: AllergyCode_readonly,
  diagnosis_codes: DiagnosisCode_readonly,
  suggested_contacts: SuggestedContact_readonly,
  call_hold_queues: CallHoldQueue_readonly,
  fax_logs: FaxLog_readonly,
  message_template_snippets: MessageTemplateSnippet_readonly,
  portal_brandings: PortalBranding_readonly,
  form_groups: FormGroup_readonly,
  webhook_logs: WebhookLog_readonly,
  flowchart_notes: FlowchartNote_readonly,
  enduser_problems: EnduserProblem_readonly,
  prescription_routes: PrescriptionRoute_readonly,
  blocked_phones: BlockedPhone_readonly,
  vital_configurations: VitalConfiguration_readonly,
  enduser_encounters: EnduserEncounter_readonly,
  enduser_orders: EnduserOrder_readonly,
  group_mms_conversations: GroupMMSConversation_readonly,
  ticket_queues: TicketQueue_readonly,
  configurations: Configuration_readonly,
  ticket_threads: TicketThread_readonly,
  ticket_thread_comments: TicketThreadComment_readonly,
  enduser_custom_types: EnduserCustomType_readonly,
  phone_trees: PhoneTree_readonly,
  enduser_medications: EnduserMedication_readonly,
  superbill_providers: SuperbillProvider_readonly,
  superbills: Superbill_readonly,
  automation_triggers: AutomationTrigger_readonly,
  background_errors: BackgroundError_readonly,
  enduser_views: EnduserView_readonly,
  availability_blocks: AvailabilityBlock_readonly,
  analytics_frames: AnalyticsFrame_readonly,
  endusers: Enduser_readonly;
  engagement_events: EngagementEvent_readonly;
  journeys: Journey_readonly;
  api_keys: APIKey_readonly;
  emails: Email_readonly;
  sms_messages: SMSMessage_readonly;
  chat_rooms: ChatRoom_readonly;
  chats: ChatMessage_readonly;
  users: User_readonly;
  templates: MessageTemplate_readonly;
  files: File_readonly;
  tickets: Ticket_readonly;
  ticket_templates: TicketTemplate_readonly;
  meetings: Meeting_readonly;
  notes: Note_readonly;
  forms: Form_readonly;
  form_fields: FormField_readonly;
  form_responses: FormResponse_readonly;
  calendar_events: CalendarEvent_readonly,
  calendar_event_templates: CalendarEventTemplate_readonly,
  calendar_event_RSVPs: CalendarEventRSVP_readonly,
  automation_steps: AutomationStep_readonly,
  automated_actions: AutomatedAction_readonly,
  webhooks: WebHook_readonly;
  user_logs: UserLog_readonly;
  user_notifications: UserNotification_readonly;
  enduser_status_updates: EnduserStatusUpdate_readonly;
  enduser_observations: EnduserObservation_readonly;
  managed_content_records: ManagedContentRecord_readonly;
  managed_content_record_assignments: ManagedContentRecordAssignment_readonly;
  forums: Forum_readonly;
  forum_posts: ForumPost_readonly;
  post_likes: PostLike_readonly;
  comment_likes: CommentLike_readonly;
  post_comments: PostComment_readonly;
  organizations: Organization_readonly;
  integrations: Integration_readonly;
  databases: Database_readonly;
  database_records: DatabaseRecord_readonly;
  portal_customizations: PortalCustomization_readonly;
  care_plans: CarePlan_readonly;
  role_based_access_permissions: RoleBasedAccessPermission_readonly;
  appointment_booking_pages: AppointmentBookingPage_readonly;
  appointment_locations: AppointmentLocation_readonly;
  products: Product_readonly,
  purchases: Purchase_readonly,
  purchase_credits: PurchaseCredit_readonly,
  phone_calls: PhoneCall_readonly,
  enduser_profile_views: EnduserProfileView_readonly,
  custom_dashboards: CustomDashboard_readonly,
  table_views: TableView_readonly,
  email_sync_denials: EmailSyncDenial_readonly,
  time_tracks: TimeTrack_readonly,
}
export type ClientModel_readonly = ModelForName_readonly[keyof ModelForName_readonly]

export interface ModelForName_updatesDisabled {
  inbox_threads: InboxThread_updatesDisabled,
  ai_documents: AIDocument_updatesDisabled,
  ai_document_versions: AIDocumentVersion_updatesDisabled,
  ai_conversations: AIConversation_updatesDisabled,
  waitlists: Waitlist_updatesDisabled,
  enduser_eligibility_results: EnduserEligibilityResult_updatesDisabled,
  integration_logs: IntegrationLog_updatesDisabled,
  organization_payments: OrganizationPayment_updatesDisabled,
  allergy_codes: AllergyCode_updatesDisabled,
  diagnosis_codes: DiagnosisCode_updatesDisabled,
  suggested_contacts: SuggestedContact_updatesDisabled,
  call_hold_queues: CallHoldQueue_updatesDisabled,
  fax_logs: FaxLog_updatesDisabled,
  message_template_snippets: MessageTemplateSnippet_updatesDisabled,
  portal_brandings: PortalBranding_updatesDisabled,
  form_groups: FormGroup_updatesDisabled,
  webhook_logs: WebhookLog_updatesDisabled,
  flowchart_notes: FlowchartNote_updatesDisabled,
  enduser_problems: EnduserProblem_updatesDisabled,
  prescription_routes: PrescriptionRoute_updatesDisabled,
  blocked_phones: BlockedPhone_updatesDisabled,
  vital_configurations: VitalConfiguration_updatesDisabled,
  enduser_encounters: EnduserEncounter_updatesDisabled,
  enduser_orders: EnduserOrder_updatesDisabled,
  group_mms_conversations: GroupMMSConversation_updatesDisabled,
  ticket_queues: TicketQueue_updatesDisabled,
  configurations: Configuration_updatesDisabled,
  ticket_threads: TicketThread_updatesDisabled,
  ticket_thread_comments: TicketThreadComment_updatesDisabled,
  enduser_custom_types: EnduserCustomType_updatesDisabled,
  phone_trees: PhoneTree_updatesDisabled,
  enduser_medications: EnduserMedication_updatesDisabled,
  superbill_providers: SuperbillProvider_updatesDisabled,
  superbills: Superbill_updatesDisabled,
  automation_triggers: AutomationTrigger_updatesDisabled,
  background_errors: BackgroundError_updatesDisabled,
  enduser_views: EnduserView_updatesDisabled,
  availability_blocks: AvailabilityBlock_updatesDisabled,
  analytics_frames: AnalyticsFrame_updatesDisabled,
  endusers: Enduser_updatesDisabled;
  engagement_events: EngagementEvent_updatesDisabled;
  journeys: Journey_updatesDisabled;
  api_keys: APIKey_updatesDisabled;
  emails: Email_updatesDisabled;
  sms_messages: SMSMessage_updatesDisabled;
  chat_rooms: ChatRoom_updatesDisabled;
  chats: ChatMessage_updatesDisabled;
  users: User_updatesDisabled;
  templates: MessageTemplate_updatesDisabled;
  files: File_updatesDisabled;
  tickets: Ticket_updatesDisabled;
  ticket_templates: TicketTemplate_updatesDisabled;
  meetings: Meeting_updatesDisabled;
  notes: Note_updatesDisabled;
  forms: Form_updatesDisabled;
  form_fields: FormField_updatesDisabled;
  form_responses: FormResponse_updatesDisabled;
  calendar_events: CalendarEvent_updatesDisabled,
  calendar_event_templates: CalendarEventTemplate_updatesDisabled,
  calendar_event_RSVPs: CalendarEventRSVP_updatesDisabled,
  automation_steps: AutomationStep_updatesDisabled,
  automated_actions: AutomatedAction_updatesDisabled, 
  webhooks: WebHook_updatesDisabled;
  user_logs: UserLog_updatesDisabled;
  user_notifications: UserNotification_updatesDisabled;
  enduser_status_updates: EnduserStatusUpdate_updatesDisabled;
  enduser_observations: EnduserObservation_updatesDisabled;
  managed_content_records: ManagedContentRecord_updatesDisabled;
  managed_content_record_assignments: ManagedContentRecordAssignment_updatesDisabled;
  forums: Forum_updatesDisabled;
  forum_posts: ForumPost_updatesDisabled;
  post_likes: PostLike_updatesDisabled;
  comment_likes: CommentLike_updatesDisabled;
  post_comments: PostComment_updatesDisabled;
  organizations: Organization_updatesDisabled;
  integrations: Integration_updatesDisabled;
  databases: Database_updatesDisabled;
  database_records: DatabaseRecord_updatesDisabled;
  portal_customizations: PortalCustomization_updatesDisabled;
  care_plans: CarePlan_updatesDisabled;
  role_based_access_permissions: RoleBasedAccessPermission_updatesDisabled;
  appointment_booking_pages: AppointmentBookingPage_updatesDisabled;
  appointment_locations: AppointmentLocation_updatesDisabled;
  products: Product_updatesDisabled,
  purchases: Purchase_updatesDisabled,
  purchase_credits: PurchaseCredit_updatesDisabled,
  phone_calls: PhoneCall_updatesDisabled,
  enduser_profile_views: EnduserProfileView_updatesDisabled,
  custom_dashboards: CustomDashboard_updatesDisabled,
  table_views: TableView_updatesDisabled,
  email_sync_denials: EmailSyncDenial_updatesDisabled,
  time_tracks: TimeTrack_updatesDisabled,
}
export type ClientModel_updatesDisabled = ModelForName_updatesDisabled[keyof ModelForName_updatesDisabled]

export interface ModelForName extends ModelForName_required, ModelForName_readonly { 
  inbox_threads: InboxThread,
  ai_documents: AIDocument,
  ai_document_versions: AIDocumentVersion,
  ai_conversations: AIConversation,
  waitlists: Waitlist,
  enduser_eligibility_results: EnduserEligibilityResult,
  integration_logs: IntegrationLog,
  organization_payments: OrganizationPayment,
  allergy_codes: AllergyCode,
  diagnosis_codes: DiagnosisCode,
  suggested_contacts: SuggestedContact,
  call_hold_queues: CallHoldQueue,
  fax_logs: FaxLog,
  message_template_snippets: MessageTemplateSnippet,
  portal_brandings: PortalBranding,
  form_groups: FormGroup,
  webhook_logs: WebhookLog,
  flowchart_notes: FlowchartNote,
  enduser_problems: EnduserProblem,
  prescription_routes: PrescriptionRoute,
  blocked_phones: BlockedPhone,
  vital_configurations: VitalConfiguration,
  enduser_encounters: EnduserEncounter,
  enduser_orders: EnduserOrder,
  group_mms_conversations: GroupMMSConversation,
  ticket_queues: TicketQueue,
  configurations: Configuration,
  ticket_threads: TicketThread,
  ticket_thread_comments: TicketThreadComment,
  enduser_custom_types: EnduserCustomType,
  phone_trees: PhoneTree,
  enduser_medications: EnduserMedication,
  superbill_providers: SuperbillProvider,
  superbills: Superbill,
  automation_triggers: AutomationTrigger,
  background_errors: BackgroundError,
  enduser_views: EnduserView,
  availability_blocks: AvailabilityBlock,
  analytics_frames: AnalyticsFrame,
  endusers: Enduser;
  engagement_events: EngagementEvent;
  journeys: Journey;
  api_keys: APIKey;
  emails: Email;
  sms_messages: SMSMessage;
  chat_rooms: ChatRoom;
  chats: ChatMessage;
  users: User;
  templates: MessageTemplate;
  files: File;
  tickets: Ticket;
  ticket_templates: TicketTemplate;
  meetings: Meeting;
  notes: Note;
  forms: Form;
  form_fields: FormField;
  form_responses: FormResponse;
  calendar_events: CalendarEvent,
  calendar_event_templates: CalendarEventTemplate,
  calendar_event_RSVPs: CalendarEventRSVP,
  automation_steps: AutomationStep,
  automated_actions: AutomatedAction,
  webhooks: WebHook;
  user_logs: UserLog;
  user_notifications: UserNotification;
  enduser_status_updates: EnduserStatusUpdate;
  enduser_observations: EnduserObservation;
  managed_content_records: ManagedContentRecord;
  managed_content_record_assignments: ManagedContentRecordAssignment;
  forums: Forum;
  forum_posts: ForumPost;
  post_likes: PostLike;
  comment_likes: CommentLike;
  post_comments: PostComment;
  organizations: Organization;
  integrations: Integration;
  databases: Database;
  database_records: DatabaseRecord;
  portal_customizations: PortalCustomization;
  care_plans: CarePlan;
  role_based_access_permissions: RoleBasedAccessPermission;
  appointment_booking_pages: AppointmentBookingPage;
  appointment_locations: AppointmentLocation;
  products: Product,
  purchases: Purchase,
  purchase_credits: PurchaseCredit,
  phone_calls: PhoneCall,
  enduser_profile_views: EnduserProfileView,
  custom_dashboards: CustomDashboard,
  table_views: TableView,
  email_sync_denials: EmailSyncDenial,
  time_tracks: TimeTrack,
}
export type ModelName = keyof ModelForName
export type Model = ModelForName[keyof ModelForName]

export type ConfiguredSessionInfo = { username: string, orgEmail: string, fname?: string, lname?: string }
export type ConfiguredSession = UserSession & ConfiguredSessionInfo

export interface UserActivityInfo {
  lastActive: string | Date, 
  lastLogout: string | Date,
}
export type UserActivityStatus = 'Active' | 'Away' | 'Unavailable'

export const modelNameChecker: { [K in ModelName] : true } = {
  inbox_threads: true,
  ai_documents: true,
  ai_document_versions: true,
  ai_conversations: true,
  waitlists: true,
  enduser_eligibility_results: true,
  integration_logs: true,
  organization_payments: true,
  allergy_codes: true,
  diagnosis_codes: true,
  suggested_contacts: true,
  call_hold_queues: true,
  fax_logs: true,
  message_template_snippets: true,
  portal_brandings: true,
  form_groups: true,
  webhook_logs: true,
  flowchart_notes: true,
  enduser_problems: true,
  prescription_routes: true,
  blocked_phones: true,
  vital_configurations: true,
  enduser_encounters: true,
  enduser_orders: true,
  group_mms_conversations: true,
  ticket_queues: true,
  configurations: true,
  ticket_thread_comments: true,
  ticket_threads: true,
  enduser_custom_types: true,
  phone_trees: true,
  enduser_medications: true,
  superbill_providers: true,
  superbills: true,
  automation_triggers: true,
  background_errors: true,
  enduser_views: true,
  availability_blocks: true,
  analytics_frames: true,
  endusers: true,
  enduser_status_updates: true,
  engagement_events: true,
  journeys: true,
  api_keys: true,
  emails: true,
  sms_messages: true,
  chat_rooms: true,
  chats: true,
  users: true,
  templates: true,
  files: true,
  tickets: true,
  ticket_templates: true,
  meetings: true, 
  notes: true, 
  forms: true,
  form_fields: true,
  form_responses: true,
  calendar_events: true,
  calendar_event_templates: true,
  calendar_event_RSVPs: true,
  automation_steps: true,
  automated_actions: true,
  webhooks: true, 
  user_logs: true,
  user_notifications: true,
  enduser_observations: true,
  managed_content_records: true,
  managed_content_record_assignments: true,
  forums: true,
  forum_posts: true,
  post_likes: true,
  comment_likes: true,
  post_comments: true,
  organizations: true,
  integrations: true,
  databases: true,
  database_records: true,
  portal_customizations: true,
  care_plans: true,
  role_based_access_permissions: true,
  appointment_booking_pages: true,
  appointment_locations: true,
  products: true,
  purchases: true,
  purchase_credits: true,
  phone_calls: true,
  enduser_profile_views: true,
  custom_dashboards: true,
  table_views: true,
  email_sync_denials: true,
  time_tracks: true,
}


const WEBHOOK_MODELS: Partial<typeof modelNameChecker> = { ...modelNameChecker,  }
delete WEBHOOK_MODELS['api_keys']
delete WEBHOOK_MODELS['integrations']

export { WEBHOOK_MODELS }

export type WebhookSupportedModel = keyof typeof WEBHOOK_MODELS
export type CUDSubscription = {
  [K in CUD]?: boolean
}
export type WebhookSubscriptionsType = { [K in WebhookSupportedModel]?: CUDSubscription }
export const is_webhook_supported_model = (m: ModelName): m is WebhookSupportedModel => (
  WEBHOOK_MODELS[m] !== undefined
)

export const isModelName = (s: string): s is ModelName => modelNameChecker[s as ModelName]

export type JourneyContext = {
  calendarEventId?: string,
  formResponseId?: string,
  purchaseId?: string,
  templateId?: string,
  orderId?: string,
  observationId?: string,
  phoneCallId?: string,
  smsId?: string,
  formGroupId?: string,
  publicIdentifier?: string,
  chatId?: string,
  emailId?: string,
  databaseRecordId?: string,
  databaseRecordCreator?: string,
  eligibilityResultId?: string,
  fileId?: string,
  chatRoomId?: string,
  twilioNumber?: string,
  ticketThreadId?: string,
  ticketThreadCommentId?: string,
  medicationId?: string,
  faxLogId?: string,
  // Snapshot of a subscription cancellation, taken at webhook time by the custom Stripe integration
  // (and, despite the names, the Chargebee webhook, with a Chargebee subscription id) for the
  // Subscription Cancellation Scheduled trigger. Rendered by the {{subscription.*}} message-template
  // tokens, which are the only readers.
  stripeSubscriptionId?: string,
  // the effective cancellation date in MS (Stripe sends seconds): cancel_at when set, otherwise the
  // end of the current billing period, which is what a "cancel at period end" cancellation means
  stripeSubscriptionCancelAt?: number,
  stripeSubscriptionCancelAtPeriodEnd?: boolean,
}

// https://gist.github.com/aviflax/a4093965be1cd008f172/ 
export const TIMEZONE_MAP = {
  "Africa/Abidjan": "+00:00",
  "Africa/Accra": "+00:00",
  "Africa/Addis_Ababa": "+03:00",
  "Africa/Algiers": "+01:00",
  "Africa/Asmara": "+03:00",
  "Africa/Asmera": "+03:00",
  "Africa/Bamako": "+00:00",
  "Africa/Bangui": "+01:00",
  "Africa/Banjul": "+00:00",
  "Africa/Blantyre": "+02:00",
  "Africa/Brazzaville": "+01:00",
  "Africa/Bujumbura": "+02:00",
  "Africa/Cairo": "+02:00",
  "Africa/Casablanca": "+00:00",
  "Africa/Ceuta": "+01:00",
  "Africa/Conakry": "+00:00",
  "Africa/Dakar": "+00:00",
  "Africa/Dar_es_Salaam": "+03:00",
  "Africa/Djibouti": "+03:00",
  "Africa/Douala": "+01:00",
  "Africa/El_Aaiun": "+00:00",
  "Africa/Freetown": "+00:00",
  "Africa/Gaborone": "+02:00",
  "Africa/Harare": "+02:00",
  "Africa/Johannesburg": "+02:00",
  "Africa/Juba": "+03:00",
  "Africa/Kampala": "+03:00",
  "Africa/Khartoum": "+03:00",
  "Africa/Kigali": "+02:00",
  "Africa/Kinshasa": "+01:00",
  "Africa/Lagos": "+01:00",
  "Africa/Libreville": "+01:00",
  "Africa/Lome": "+00:00",
  "Africa/Luanda": "+01:00",
  "Africa/Lubumbashi": "+02:00",
  "Africa/Lusaka": "+02:00",
  "Africa/Malabo": "+01:00",
  "Africa/Maputo": "+02:00",
  "Africa/Maseru": "+02:00",
  "Africa/Mbabane": "+02:00",
  "Africa/Mogadishu": "+03:00",
  "Africa/Monrovia": "+00:00",
  "Africa/Nairobi": "+03:00",
  "Africa/Ndjamena": "+01:00",
  "Africa/Niamey": "+01:00",
  "Africa/Nouakchott": "+00:00",
  "Africa/Ouagadougou": "+00:00",
  "Africa/Porto-Novo": "+01:00",
  "Africa/Sao_Tome": "+00:00",
  "Africa/Timbuktu": "+00:00",
  "Africa/Tripoli": "+02:00",
  "Africa/Tunis": "+01:00",
  "Africa/Windhoek": "+01:00",
  "America/Adak": "-10:00",
  "America/Anchorage": "-09:00",
  "America/Anguilla": "-04:00",
  "America/Antigua": "-04:00",
  "America/Araguaina": "-03:00",
  "America/Argentina/Buenos_Aires": "-03:00",
  "America/Argentina/Catamarca": "-03:00",
  "America/Argentina/ComodRivadavia": "-03:00",
  "America/Argentina/Cordoba": "-03:00",
  "America/Argentina/Jujuy": "-03:00",
  "America/Argentina/La_Rioja": "-03:00",
  "America/Argentina/Mendoza": "-03:00",
  "America/Argentina/Rio_Gallegos": "-03:00",
  "America/Argentina/Salta": "-03:00",
  "America/Argentina/San_Juan": "-03:00",
  "America/Argentina/San_Luis": "-03:00",
  "America/Argentina/Tucuman": "-03:00",
  "America/Argentina/Ushuaia": "-03:00",
  "America/Aruba": "-04:00",
  "America/Asuncion": "-04:00",
  "America/Atikokan": "-05:00",
  "America/Atka": "-10:00",
  "America/Bahia": "-03:00",
  "America/Bahia_Banderas": "-06:00",
  "America/Barbados": "-04:00",
  "America/Belem": "-03:00",
  "America/Belize": "-06:00",
  "America/Blanc-Sablon": "-04:00",
  "America/Boa_Vista": "-04:00",
  "America/Bogota": "-05:00",
  "America/Boise": "-07:00",
  "America/Buenos_Aires": "-03:00",
  "America/Cambridge_Bay": "-07:00",
  "America/Campo_Grande": "-04:00",
  "America/Cancun": "-06:00",
  "America/Caracas": "-04:30",
  "America/Catamarca": "-03:00",
  "America/Cayenne": "-03:00",
  "America/Cayman": "-05:00",
  "America/Chicago": "-06:00",
  "America/Chihuahua": "-07:00",
  "America/Coral_Harbour": "-05:00",
  "America/Cordoba": "-03:00",
  "America/Costa_Rica": "-06:00",
  "America/Creston": "-07:00",
  "America/Cuiaba": "-04:00",
  "America/Curacao": "-04:00",
  "America/Danmarkshavn": "+00:00",
  "America/Dawson": "-08:00",
  "America/Dawson_Creek": "-07:00",
  "America/Denver": "-07:00",
  "America/Detroit": "-05:00",
  "America/Dominica": "-04:00",
  "America/Edmonton": "-07:00",
  "America/Eirunepe": "-05:00",
  "America/El_Salvador": "-06:00",
  "America/Ensenada": "-08:00",
  "America/Fort_Wayne": "-05:00",
  "America/Fortaleza": "-03:00",
  "America/Glace_Bay": "-04:00",
  "America/Godthab": "-03:00",
  "America/Goose_Bay": "-04:00",
  "America/Grand_Turk": "-05:00",
  "America/Grenada": "-04:00",
  "America/Guadeloupe": "-04:00",
  "America/Guatemala": "-06:00",
  "America/Guayaquil": "-05:00",
  "America/Guyana": "-04:00",
  "America/Halifax": "-04:00",
  "America/Havana": "-05:00",
  "America/Hermosillo": "-07:00",
  "America/Indiana/Indianapolis": "-05:00",
  "America/Indiana/Knox": "-06:00",
  "America/Indiana/Marengo": "-05:00",
  "America/Indiana/Petersburg": "-05:00",
  "America/Indiana/Tell_City": "-06:00",
  "America/Indiana/Valparaiso": "-06:00",
  "America/Indiana/Vevay": "-05:00",
  "America/Indiana/Vincennes": "-05:00",
  "America/Indiana/Winamac": "-05:00",
  "America/Indianapolis": "-05:00",
  "America/Inuvik": "-07:00",
  "America/Iqaluit": "-05:00",
  "America/Jamaica": "-05:00",
  "America/Jujuy": "-03:00",
  "America/Juneau": "-09:00",
  "America/Kentucky/Louisville": "-05:00",
  "America/Kentucky/Monticello": "-05:00",
  "America/Knox_IN": "-06:00",
  "America/Kralendijk": "-04:00",
  "America/La_Paz": "-04:00",
  "America/Lima": "-05:00",
  "America/Los_Angeles": "-08:00",
  "America/Louisville": "-05:00",
  "America/Lower_Princes": "-04:00",
  "America/Maceio": "-03:00",
  "America/Managua": "-06:00",
  "America/Manaus": "-04:00",
  "America/Marigot": "-04:00",
  "America/Martinique": "-04:00",
  "America/Matamoros": "-06:00",
  "America/Mazatlan": "-07:00",
  "America/Mendoza": "-03:00",
  "America/Menominee": "-06:00",
  "America/Merida": "-06:00",
  "America/Metlakatla": "-08:00",
  "America/Mexico_City": "-06:00",
  "America/Miquelon": "-03:00",
  "America/Moncton": "-04:00",
  "America/Monterrey": "-06:00",
  "America/Montevideo": "-03:00",
  "America/Montreal": "-05:00",
  "America/Montserrat": "-04:00",
  "America/Nassau": "-05:00",
  "America/New_York": "-05:00",
  "America/Nipigon": "-05:00",
  "America/Nome": "-09:00",
  "America/Noronha": "-02:00",
  "America/North_Dakota/Beulah": "-06:00",
  "America/North_Dakota/Center": "-06:00",
  "America/North_Dakota/New_Salem": "-06:00",
  "America/Ojinaga": "-07:00",
  "America/Panama": "-05:00",
  "America/Pangnirtung": "-05:00",
  "America/Paramaribo": "-03:00",
  "America/Phoenix": "-07:00",
  "America/Port_of_Spain": "-04:00",
  "America/Port-au-Prince": "-05:00",
  "America/Porto_Acre": "-05:00",
  "America/Porto_Velho": "-04:00",
  "America/Puerto_Rico": "-04:00",
  "America/Rainy_River": "-06:00",
  "America/Rankin_Inlet": "-06:00",
  "America/Recife": "-03:00",
  "America/Regina": "-06:00",
  "America/Resolute": "-06:00",
  "America/Rio_Branco": "-05:00",
  "America/Rosario": "-03:00",
  "America/Santa_Isabel": "-08:00",
  "America/Santarem": "-03:00",
  "America/Santiago": "-03:00",
  "America/Santo_Domingo": "-04:00",
  "America/Sao_Paulo": "-03:00",
  "America/Scoresbysund": "-01:00",
  "America/Shiprock": "-07:00",
  "America/Sitka": "-09:00",
  "America/St_Barthelemy": "-04:00",
  "America/St_Johns": "-03:30",
  "America/St_Kitts": "-04:00",
  "America/St_Lucia": "-04:00",
  "America/St_Thomas": "-04:00",
  "America/St_Vincent": "-04:00",
  "America/Swift_Current": "-06:00",
  "America/Tegucigalpa": "-06:00",
  "America/Thule": "-04:00",
  "America/Thunder_Bay": "-05:00",
  "America/Tijuana": "-08:00",
  "America/Toronto": "-05:00",
  "America/Tortola": "-04:00",
  "America/Vancouver": "-08:00",
  "America/Virgin": "-04:00",
  "America/Whitehorse": "-08:00",
  "America/Winnipeg": "-06:00",
  "America/Yakutat": "-09:00",
  "America/Yellowknife": "-07:00",
  "Antarctica/Casey": "+11:00",
  "Antarctica/Davis": "+05:00",
  "Antarctica/DumontDUrville": "+10:00",
  "Antarctica/Macquarie": "+11:00",
  "Antarctica/Mawson": "+05:00",
  "Antarctica/McMurdo": "+12:00",
  "Antarctica/Palmer": "-04:00",
  "Antarctica/Rothera": "-03:00",
  "Antarctica/South_Pole": "+12:00",
  "Antarctica/Syowa": "+03:00",
  "Antarctica/Troll": "+00:00",
  "Antarctica/Vostok": "+06:00",
  "Arctic/Longyearbyen": "+01:00",
  "Asia/Aden": "+03:00",
  "Asia/Almaty": "+06:00",
  "Asia/Amman": "+02:00",
  "Asia/Anadyr": "+12:00",
  "Asia/Aqtau": "+05:00",
  "Asia/Aqtobe": "+05:00",
  "Asia/Ashgabat": "+05:00",
  "Asia/Ashkhabad": "+05:00",
  "Asia/Baghdad": "+03:00",
  "Asia/Bahrain": "+03:00",
  "Asia/Baku": "+04:00",
  "Asia/Bangkok": "+07:00",
  "Asia/Beirut": "+02:00",
  "Asia/Bishkek": "+06:00",
  "Asia/Brunei": "+08:00",
  "Asia/Calcutta": "+05:30",
  "Asia/Choibalsan": "+08:00",
  "Asia/Chongqing": "+08:00",
  "Asia/Chungking": "+08:00",
  "Asia/Colombo": "+05:30",
  "Asia/Dacca": "+06:00",
  "Asia/Damascus": "+02:00",
  "Asia/Dhaka": "+06:00",
  "Asia/Dili": "+09:00",
  "Asia/Dubai": "+04:00",
  "Asia/Dushanbe": "+05:00",
  "Asia/Gaza": "+02:00",
  "Asia/Harbin": "+08:00",
  "Asia/Hebron": "+02:00",
  "Asia/Ho_Chi_Minh": "+07:00",
  "Asia/Hong_Kong": "+08:00",
  "Asia/Hovd": "+07:00",
  "Asia/Irkutsk": "+08:00",
  "Asia/Istanbul": "+02:00",
  "Asia/Jakarta": "+07:00",
  "Asia/Jayapura": "+09:00",
  "Asia/Jerusalem": "+02:00",
  "Asia/Kabul": "+04:30",
  "Asia/Kamchatka": "+12:00",
  "Asia/Karachi": "+05:00",
  "Asia/Kashgar": "+08:00",
  "Asia/Kathmandu": "+05:45",
  "Asia/Katmandu": "+05:45",
  "Asia/Khandyga": "+09:00",
  "Asia/Kolkata": "+05:30",
  "Asia/Krasnoyarsk": "+07:00",
  "Asia/Kuala_Lumpur": "+08:00",
  "Asia/Kuching": "+08:00",
  "Asia/Kuwait": "+03:00",
  "Asia/Macao": "+08:00",
  "Asia/Macau": "+08:00",
  "Asia/Magadan": "+10:00",
  "Asia/Makassar": "+08:00",
  "Asia/Manila": "+08:00",
  "Asia/Muscat": "+04:00",
  "Asia/Nicosia": "+02:00",
  "Asia/Novokuznetsk": "+07:00",
  "Asia/Novosibirsk": "+06:00",
  "Asia/Omsk": "+06:00",
  "Asia/Oral": "+05:00",
  "Asia/Phnom_Penh": "+07:00",
  "Asia/Pontianak": "+07:00",
  "Asia/Pyongyang": "+09:00",
  "Asia/Qatar": "+03:00",
  "Asia/Qyzylorda": "+06:00",
  "Asia/Rangoon": "+06:30",
  "Asia/Riyadh": "+03:00",
  "Asia/Saigon": "+07:00",
  "Asia/Sakhalin": "+11:00",
  "Asia/Samarkand": "+05:00",
  "Asia/Seoul": "+09:00",
  "Asia/Shanghai": "+08:00",
  "Asia/Singapore": "+08:00",
  "Asia/Taipei": "+08:00",
  "Asia/Tashkent": "+05:00",
  "Asia/Tbilisi": "+04:00",
  "Asia/Tehran": "+03:30",
  "Asia/Tel_Aviv": "+02:00",
  "Asia/Thimbu": "+06:00",
  "Asia/Thimphu": "+06:00",
  "Asia/Tokyo": "+09:00",
  "Asia/Ujung_Pandang": "+08:00",
  "Asia/Ulaanbaatar": "+08:00",
  "Asia/Ulan_Bator": "+08:00",
  "Asia/Urumqi": "+08:00",
  "Asia/Ust-Nera": "+10:00",
  "Asia/Vientiane": "+07:00",
  "Asia/Vladivostok": "+10:00",
  "Asia/Yakutsk": "+09:00",
  "Asia/Yekaterinburg": "+05:00",
  "Asia/Yerevan": "+04:00",
  "Atlantic/Azores": "-01:00",
  "Atlantic/Bermuda": "-04:00",
  "Atlantic/Canary": "+00:00",
  "Atlantic/Cape_Verde": "-01:00",
  "Atlantic/Faeroe": "+00:00",
  "Atlantic/Faroe": "+00:00",
  "Atlantic/Jan_Mayen": "+01:00",
  "Atlantic/Madeira": "+00:00",
  "Atlantic/Reykjavik": "+00:00",
  "Atlantic/South_Georgia": "-02:00",
  "Atlantic/St_Helena": "+00:00",
  "Atlantic/Stanley": "-03:00",
  "Australia/ACT": "+10:00",
  "Australia/Adelaide": "+09:30",
  "Australia/Brisbane": "+10:00",
  "Australia/Broken_Hill": "+09:30",
  "Australia/Canberra": "+10:00",
  "Australia/Currie": "+10:00",
  "Australia/Darwin": "+09:30",
  "Australia/Eucla": "+08:45",
  "Australia/Hobart": "+10:00",
  "Australia/LHI": "+10:30",
  "Australia/Lindeman": "+10:00",
  "Australia/Lord_Howe": "+10:30",
  "Australia/Melbourne": "+10:00",
  "Australia/North": "+09:30",
  "Australia/NSW": "+10:00",
  "Australia/Perth": "+08:00",
  "Australia/Queensland": "+10:00",
  "Australia/South": "+09:30",
  "Australia/Sydney": "+10:00",
  "Australia/Tasmania": "+10:00",
  "Australia/Victoria": "+10:00",
  "Australia/West": "+08:00",
  "Australia/Yancowinna": "+09:30",
  "Brazil/Acre": "-05:00",
  "Brazil/DeNoronha": "-02:00",
  "Brazil/East": "-03:00",
  "Brazil/West": "-04:00",
  "Canada/Atlantic": "-04:00",
  "Canada/Central": "-06:00",
  "Canada/Eastern": "-05:00",
  "Canada/East-Saskatchewan": "-06:00",
  "Canada/Mountain": "-07:00",
  "Canada/Newfoundland": "-03:30",
  "Canada/Pacific": "-08:00",
  "Canada/Saskatchewan": "-06:00",
  "Canada/Yukon": "-08:00",
  "Chile/Continental": "-03:00",
  "Chile/EasterIsland": "-05:00",
  "Cuba": "-05:00",
  "Egypt": "+02:00",
  "Eire": "+00:00",
  "Etc/GMT": "+00:00",
  "Etc/GMT+0": "+00:00",
  "Etc/UCT": "+00:00",
  "Etc/Universal": "+00:00",
  "Etc/UTC": "+00:00",
  "Etc/Zulu": "+00:00",
  "Europe/Amsterdam": "+01:00",
  "Europe/Andorra": "+01:00",
  "Europe/Athens": "+02:00",
  "Europe/Belfast": "+00:00",
  "Europe/Belgrade": "+01:00",
  "Europe/Berlin": "+01:00",
  "Europe/Bratislava": "+01:00",
  "Europe/Brussels": "+01:00",
  "Europe/Bucharest": "+02:00",
  "Europe/Budapest": "+01:00",
  "Europe/Busingen": "+01:00",
  "Europe/Chisinau": "+02:00",
  "Europe/Copenhagen": "+01:00",
  "Europe/Dublin": "+00:00",
  "Europe/Gibraltar": "+01:00",
  "Europe/Guernsey": "+00:00",
  "Europe/Helsinki": "+02:00",
  "Europe/Isle_of_Man": "+00:00",
  "Europe/Istanbul": "+02:00",
  "Europe/Jersey": "+00:00",
  "Europe/Kaliningrad": "+02:00",
  "Europe/Kiev": "+02:00",
  "Europe/Lisbon": "+00:00",
  "Europe/Ljubljana": "+01:00",
  "Europe/London": "+00:00",
  "Europe/Luxembourg": "+01:00",
  "Europe/Madrid": "+01:00",
  "Europe/Malta": "+01:00",
  "Europe/Mariehamn": "+02:00",
  "Europe/Minsk": "+03:00",
  "Europe/Monaco": "+01:00",
  "Europe/Moscow": "+03:00",
  "Europe/Nicosia": "+02:00",
  "Europe/Oslo": "+01:00",
  "Europe/Paris": "+01:00",
  "Europe/Podgorica": "+01:00",
  "Europe/Prague": "+01:00",
  "Europe/Riga": "+02:00",
  "Europe/Rome": "+01:00",
  "Europe/Samara": "+04:00",
  "Europe/San_Marino": "+01:00",
  "Europe/Sarajevo": "+01:00",
  "Europe/Simferopol": "+03:00",
  "Europe/Skopje": "+01:00",
  "Europe/Sofia": "+02:00",
  "Europe/Stockholm": "+01:00",
  "Europe/Tallinn": "+02:00",
  "Europe/Tirane": "+01:00",
  "Europe/Tiraspol": "+02:00",
  "Europe/Uzhgorod": "+02:00",
  "Europe/Vaduz": "+01:00",
  "Europe/Vatican": "+01:00",
  "Europe/Vienna": "+01:00",
  "Europe/Vilnius": "+02:00",
  "Europe/Volgograd": "+03:00",
  "Europe/Warsaw": "+01:00",
  "Europe/Zagreb": "+01:00",
  "Europe/Zaporozhye": "+02:00",
  "Europe/Zurich": "+01:00",
  "GB": "+00:00",
  "GB-Eire": "+00:00",
  "GMT": "+00:00",
  "GMT+0": "+00:00",
  "GMT0": "+00:00",
  "GMT-0": "+00:00",
  "Greenwich": "+00:00",
  "Hongkong": "+08:00",
  "Iceland": "+00:00",
  "Indian/Antananarivo": "+03:00",
  "Indian/Chagos": "+06:00",
  "Indian/Christmas": "+07:00",
  "Indian/Cocos": "+06:30",
  "Indian/Comoro": "+03:00",
  "Indian/Kerguelen": "+05:00",
  "Indian/Mahe": "+04:00",
  "Indian/Maldives": "+05:00",
  "Indian/Mauritius": "+04:00",
  "Indian/Mayotte": "+03:00",
  "Indian/Reunion": "+04:00",
  "Iran": "+03:30",
  "Israel": "+02:00",
  "Jamaica": "-05:00",
  "Japan": "+09:00",
  "Kwajalein": "+12:00",
  "Libya": "+02:00",
  "Mexico/BajaNorte": "-08:00",
  "Mexico/BajaSur": "-07:00",
  "Mexico/General": "-06:00",
  "Navajo": "-07:00",
  "NZ": "+12:00",
  "NZ-CHAT": "+12:45",
  "Pacific/Apia": "+13:00",
  "Pacific/Auckland": "+12:00",
  "Pacific/Chatham": "+12:45",
  "Pacific/Chuuk": "+10:00",
  "Pacific/Easter": "-06:00",
  "Pacific/Efate": "+11:00",
  "Pacific/Enderbury": "+13:00",
  "Pacific/Fakaofo": "+13:00",
  "Pacific/Fiji": "+12:00",
  "Pacific/Funafuti": "+12:00",
  "Pacific/Galapagos": "-06:00",
  "Pacific/Gambier": "-09:00",
  "Pacific/Guadalcanal": "+11:00",
  "Pacific/Guam": "+10:00",
  "Pacific/Honolulu": "-10:00",
  "Pacific/Johnston": "-10:00",
  "Pacific/Kiritimati": "+14:00",
  "Pacific/Kosrae": "+11:00",
  "Pacific/Kwajalein": "+12:00",
  "Pacific/Majuro": "+12:00",
  "Pacific/Marquesas": "-09:30",
  "Pacific/Midway": "-11:00",
  "Pacific/Nauru": "+12:00",
  "Pacific/Niue": "-11:00",
  "Pacific/Norfolk": "+11:30",
  "Pacific/Noumea": "+11:00",
  "Pacific/Pago_Pago": "-11:00",
  "Pacific/Palau": "+09:00",
  "Pacific/Pitcairn": "-08:00",
  "Pacific/Pohnpei": "+11:00",
  "Pacific/Ponape": "+11:00",
  "Pacific/Port_Moresby": "+10:00",
  "Pacific/Rarotonga": "-10:00",
  "Pacific/Saipan": "+10:00",
  "Pacific/Samoa": "-11:00",
  "Pacific/Tahiti": "-10:00",
  "Pacific/Tarawa": "+12:00",
  "Pacific/Tongatapu": "+13:00",
  "Pacific/Truk": "+10:00",
  "Pacific/Wake": "+12:00",
  "Pacific/Wallis": "+12:00",
  "Pacific/Yap": "+10:00",
  "Poland": "+01:00",
  "Portugal": "+00:00",
  "PRC": "+08:00",
  "ROC": "+08:00",
  "ROK": "+09:00",
  "Singapore": "+08:00",
  "Turkey": "+02:00",
  "UCT": "+00:00",
  "Universal": "+00:00",
  "US/Alaska": "-09:00",
  "US/Aleutian": "-10:00",
  "US/Arizona": "-07:00",
  "US/Central": "-06:00",
  "US/Eastern": "-05:00",
  "US/East-Indiana": "-05:00",
  "US/Hawaii": "-10:00",
  "US/Indiana-Starke": "-06:00",
  "US/Michigan": "-05:00",
  "US/Mountain": "-07:00",
  "US/Pacific": "-08:00",
  "US/Samoa": "-11:00",
  "UTC": "+00:00",
  "W-SU": "+03:00",
  "Zulu": "+00:00"
} as const
export type Timezone = keyof typeof TIMEZONE_MAP

export const TIMEZONES = Object.keys(TIMEZONE_MAP) as Timezone[]

export const TIMEZONES_USA: Timezone[] = [
  "US/Hawaii",
  "US/Alaska",
  "US/Pacific",
  "US/Arizona",
  "US/Mountain",
  "US/Central",
  "US/Eastern",
  "US/Samoa",
]

export const VALID_STATES: string[] = [
  "AK", 
  "AL", 
  "AR", 
  "AS", 
  "AZ", 
  "CA", 
  "CO", 
  "CT", 
  "DC", 
  "DE", 
  "FL", 
  "GA", 
  "GU", 
  "HI", 
  "IA", 
  "ID", 
  "IL", 
  "IN", 
  "KS", 
  "KY", 
  "LA", 
  "MA", 
  "MD", 
  "ME", 
  "MI", 
  "MN", 
  "MO", 
  "MP", 
  "MS", 
  "MT", 
  "NC", 
  "ND", 
  "NE", 
  "NH", 
  "NJ", 
  "NM", 
  "NV", 
  "NY", 
  "OH", 
  "OK", 
  "OR", 
  "PA", 
  "PR", 
  "RI", 
  "SC", 
  "SD", 
  "TN", 
  "TX", 
  "UM", 
  "UT", 
  "VA", 
  "VI", 
  "VT", 
  "WA", 
  "WI", 
  "WV",
  "WY",
]

export const USA_STATE_TO_TIMEZONE: { [index: string]: Timezone } = {
  "AK": 'US/Alaska', 
  "AL": 'US/Central', 
  "AR": 'US/Central', 
  "AS": 'US/Samoa', 
  "AZ": 'US/Arizona', 
  "CA": 'US/Pacific', 
  "CO": 'US/Mountain', 
  "CT": 'US/Eastern', 
  "DC": 'US/Eastern', 
  "DE": 'US/Eastern', 
  "FL": 'US/Eastern', 
  "GA": 'US/Eastern', 
  "GU": 'Pacific/Guam', 
  "HI": 'US/Hawaii', 
  "IA": 'US/Central', 
  "ID": 'US/Mountain', 
  "IL": 'US/Central', 
  "IN": 'US/Eastern', 
  "KS": 'US/Central', 
  "KY": 'US/Eastern', 
  "LA": 'US/Central', 
  "MA": 'US/Eastern', 
  "MD": 'US/Eastern', 
  "ME": 'US/Eastern', 
  "MI": 'US/Eastern', 
  "MN": 'US/Central', 
  "MO": 'US/Central', 
  "MP": 'Pacific/Port_Moresby',  // northern mariana islands, not exact, but same +10 UTC offset
  "MS": 'US/Central', 
  "MT": 'US/Mountain', 
  "NC": 'US/Eastern', 
  "ND": 'US/Central', 
  "NE": 'US/Central', 
  "NH": 'US/Eastern', 
  "NJ": 'US/Eastern', 
  "NM": 'US/Mountain', 
  "NV": 'US/Pacific', 
  "NY": 'US/Eastern', 
  "OH": 'US/Eastern', 
  "OK": 'US/Central', 
  "OR": 'US/Pacific', 
  "PA": 'US/Eastern', 
  "PR": 'Atlantic/Bermuda', 
  "RI": 'US/Eastern', 
  "SC": 'US/Eastern', 
  "SD": 'US/Central', 
  "TN": 'US/Central', 
  "TX": 'US/Central', 
  "UM": 'US/Samoa', 
  "UT": 'US/Mountain', 
  "VA": 'US/Eastern', 
  "VI": 'Atlantic/Bermuda', 
  "VT": 'US/Eastern', 
  "WA": 'US/Pacific', 
  "WI": 'US/Central', 
  "WV": 'US/Eastern',
  "WY": 'US/Mountain',
}

export type ExternalChatGPTMessage = {
  role: 'user' | 'assistant',
  content: string,
}
export type ChatGPTMessage = ExternalChatGPTMessage | {
  role: 'system',
  content: string,
}
export type ChatGPTModel ='gpt-3.5-turbo' | 'gpt4'

export type CanvasBenefit = {
  type: { text: string },
  allowedMoney?: { value: number }, // for Co-Payment type
  allowedString?: { value: `${string}%` }, // for Co-Insurance type
  usedMoney?: { value: number }, // for Out of Pocket (Stop Loss)
}

export type CanvasEligibility = {
  coverage: { reference: string, type: "Coverage" },
  item?: {
    name?: string,
    network?: {
      coding: { system: string, code: string, display: string }[],
      text: string,
    },
    unit?: {
      coding: { system: string, code: string, display: string }[],
      text: string,
    },
    benefit: CanvasBenefit[],
  }[]
}

export type DataSyncRecord = {
  businessId: string,
  organizationIds: string[],
  timestamp: Date,
  modelName: ModelName,
  recordId: string,
  data: 'deleted' | string, // when not deleted, stringified JSON
  userIds: string[], // Default access
  enduserIds: string[], // Assigned access
  visibleToAllUsers?: boolean, // 'visibleToAllUsers' schema access constraint (staff users only)
  // chats only: the room the message belongs to. userIds above is a snapshot of the room's members
  // as of the write, so the reader re-checks this room's CURRENT membership instead of trusting it.
  roomId?: string,
}

export type InsuranceType = "Primary" | "Secondary"

export type TwilioQueue = {
  currentSize: number,
  friendlyName: string,
  averageWaitTime: number,
}

export type DevelopHealthDrug = {
  name: string, 
  dosage: string,
  quantity: number,
}
export type DevelopHealthMockResult = {
  status: string, // e.g. "completed",
  case: string, // e.g. "drugs_covered__prior_auth_required__has_copay"
}
export type DevelopHealthDiagnosis = {
  code: string, // ICD-10
}

export type DevelopHealthRunBenefitVerificationBaseArguments = {
  drugs: DevelopHealthDrug[],
  drug_history: {
    currently_taking_drugs: {
      name: string,
    }[],
    previously_taken_drugs: {
      name: string,
    }[],
  },
  diagnoses: DevelopHealthDiagnosis[],
  mock_result?: DevelopHealthMockResult,
  use_patient_plan_fund_source_check?: boolean,
}

export type ZendeskArticle = {
  id: number,
  html_url: string,
  title: string, 
  body: string,
}
export type KendraSearchResult = {
  ResultItems: {
    Content: string,
    DocumentAttributes: ({
      Key: "_source_uri",
      Value: { StringValue: string },
    })[]
    DocumentId: string,
    DocumentTitle: string,
    DocumentURI: string,
    ScoreAttributes: {
      ScoreConfidence: "VERY_HIGH" | "HIGH" | "MEDIUM" | "LOW" | "NOT_AVAILABLE",
    }
  }[]
}

export type HealthieWebhookEvent = { event_type: string }
export type HealthieWebhook = {
  id: string,
  url: string,
  is_enabled: boolean,
  webhook_events: HealthieWebhookEvent[]
}