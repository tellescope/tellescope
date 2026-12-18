"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeAggregationJoinsForModel = exports.getAggregationJoin = exports.getAggregationJoinsForModel = exports.schema = exports.build_schema = exports.MAX_CHARGEBEE_CUSTOMER_IDS = exports.MAX_STRIPE_CUSTOMER_IDS = exports.UNIQUE_LIST_FIELDS = exports.get_next_reminder_timestamp_for_ticket = void 0;
const Utilities = __importStar(require("@tellescope/utilities")); // suppresses error on BuiltInFields
const types_models_1 = require("@tellescope/types-models");
const validation_1 = require("@tellescope/validation");
const constants_1 = require("@tellescope/constants");
const get_next_reminder_timestamp_for_ticket = ({ dueDateInMS, reminders, closedAt }) => {
    if (!dueDateInMS)
        return -1;
    if (closedAt)
        return -1;
    const pending = reminders === null || reminders === void 0 ? void 0 : reminders.filter(r => !r.didRemind);
    if (!(pending === null || pending === void 0 ? void 0 : pending.length))
        return -1;
    const maxMsBeforeStartTime = Math.max(...pending.map(p => p.msBeforeDueDate));
    return dueDateInMS - maxMsBeforeStartTime;
};
exports.get_next_reminder_timestamp_for_ticket = get_next_reminder_timestamp_for_ticket;
exports.UNIQUE_LIST_FIELDS = ['assignedTo', 'tags', 'closeReasons'];
// Bound on Enduser.stripeCustomerIds — one entry per connected Stripe Custom integration. Generous
// next to any real organization's number of connected Stripe accounts. Enforced by a relationship
// constraint, so it bounds API and staff writes only: the purchase path writes through the internal
// query builder, which does not run constraints (it is self-bounding anyway, since the upsert
// replaces by stripeKey rather than appending).
exports.MAX_STRIPE_CUSTOMER_IDS = 20;
// Bound on Enduser.chargebeeCustomerIds — one entry per (Chargebee site, business entity). Same reasoning
// and enforcement as MAX_STRIPE_CUSTOMER_IDS; the server-side $push (ensureChargebeeCustomer) is
// conditional on no entry existing for its site and entity, so it is self-bounding.
exports.MAX_CHARGEBEE_CUSTOMER_IDS = 20;
// Organization fields that only a Tellescope super admin may change, enforced by the
// 'Subscription date, period, and feature enablement cannot be updated' relationship constraint below.
// These stay readable by any user session — the webapp gates features on them client-side.
const SUPER_ADMIN_ONLY_ORGANIZATION_FIELDS = [
    'bedrockAIAllowed', 'stediAllowed', 'subscriptionExpiresAt', 'subscriptionPeriod',
    'allowCreateSuborganizations', 'customPortalURL', 'customPortalURLs', 'subdomains', 'plan',
    'skipActivePatientBilling', // an input to Tellescope's usage report
];
// Per-user AI credit fields. Credits a user holds are minted, not transferred from the
// organization's balance, so letting an organization admin write either of these would let them
// grant themselves unlimited AI spend at Tellescope's expense. Enforced by the 'AI credit fields
// on a user are Tellescope super admin only' relationship constraint in the users block below.
// They stay readable by a user session (the AI settings page shows the signed-in user's balance).
const SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS = ['creditCount', 'disableOrganizationCreditFallback'];
const SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS_MESSAGE = 'Only a Tellescope super admin can update user AI credits';
const sideEffects = {
    handleJourneyStateChange: {
        name: "handleJourneyStateChange",
        description: "Handles change in an enduser's journey"
    },
    sendEmails: {
        name: "sendEmails",
        description: "Sends emails if logOnly is not true"
    },
    sendSMSMessages: {
        name: "sendSMSMessages",
        description: "Sends emails if logOnly is not true"
    },
    updateChatroomCache: {
        name: "updateChatroomCache",
        description: "Updates the chatroom with a preview of the recent message and sender"
    },
    updateEnduserStatus: {
        name: "updateEnduserStatus",
        description: "Updates the journeys[journeyId] field in an enduser to reflect a new status update"
    },
    updatePostCommentCount: {
        name: "updatePostCommentCount",
        description: "Updates the comment count of a post"
    },
    handleTicketClosed: {
        name: "handleTicketClosed",
        description: "Handles automated actions based on a closed ticket",
    },
    notifyAIConversationFeedback: {
        name: "notifyAIConversationFeedback",
        description: "Posts a notice to the AI feedback Slack channel for each feedback entry added to an AI conversation",
    },
    incrementFieldCount: {
        name: "incrementFieldCount",
        description: "Increments numFields in a form when a new field is created",
    },
    decrementFieldCount: {
        name: "decrementFieldCount",
        description: "Decrements numFields in a form when a field is deleted",
    },
};
const BOOLEAN_EXAMPLES = [true, false];
const BuiltInFields = {
    _id: {
        validator: validation_1.mongoIdValidator,
        readonly: true,
    },
    businessId: {
        validator: validation_1.mongoIdStringRequired,
        readonly: true,
    },
    organizationIds: {
        validator: validation_1.listOfMongoIdStringValidatorEmptyOk,
        dependencies: [
            {
                dependsOn: ['organizations'],
                dependencyField: 'organizationIds',
                relationship: 'foreignKey',
                onDependencyDelete: 'delete',
            },
        ]
    },
    sharedWithOrganizations: {
        validator: validation_1.sharedWithOrganizationIdsValidator,
    },
    creator: {
        validator: validation_1.mongoIdStringRequired,
        readonly: true,
    },
    updatedAt: {
        validator: validation_1.dateValidator,
        readonly: true,
    },
    originalId: {
        validator: validation_1.stringValidator250,
    },
};
const build_schema = (schema) => schema;
exports.build_schema = build_schema;
const procedureCodesValidator = (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
    code: validation_1.stringValidator100,
    units: validation_1.nonNegNumberValidator,
    feeCents: validation_1.nonNegNumberValidatorOptional,
    modifiers: validation_1.listOfStringsValidatorOptionalOrEmptyOk,
}));
// { [modelName]: count } maps returned by user_logs.restore_deleted
const countsByModelValidator = (0, validation_1.objectAnyFieldsValidator)(validation_1.nonNegNumberValidator);
const diagnosisCodesValidator = (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
    code: validation_1.stringValidator100,
    description: validation_1.stringValidatorOptionalEmptyOkay,
}));
const aiConversationRunLeaseSecondsValidator = (0, validation_1.numberValidatorBuilder)({
    lower: constants_1.AI_CONVERSATION_RUN_LEASE_SECONDS_MIN,
    upper: constants_1.AI_CONVERSATION_RUN_LEASE_SECONDS_MAX,
    isOptional: true,
});
// documents the response shape only (responses are not validated)
const aiConversationRunValidator = (0, validation_1.objectValidator)({
    conversationId: validation_1.mongoIdStringRequired,
    phase: (0, validation_1.exactMatchValidator)([...constants_1.AI_CONVERSATION_RUN_PHASES]),
    seq: validation_1.nonNegNumberValidator,
    leaseId: validation_1.stringValidatorOptional,
    leaseExpiresAt: validation_1.dateValidatorOptional,
    cancelRequestedAt: validation_1.dateValidatorOptional,
    pause: validation_1.stringValidatorOptional,
    state: validation_1.stringValidatorOptional,
    updatedAt: validation_1.dateValidatorOptional,
});
// ai_conversations.feedback. Entries are appended only (the model disallows replaceObjectFields), so
// an entry's index never changes. Who may add one, and on which message, is the relationship rule
// "Feedback is added by the conversation's creator ..." in the ai_conversations block.
const AI_CONVERSATION_FEEDBACK_MAX_MESSAGE_INDEX = 1000000;
// Each added entry is posted to an internal Slack channel on its own, so one write may add only a few.
const AI_CONVERSATION_FEEDBACK_MAX_PER_UPDATE = 20;
const aiConversationFeedbackValidator = (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({
    messageIndex: (0, validation_1.integerValidatorBuilder)({ lower: 0, upper: AI_CONVERSATION_FEEDBACK_MAX_MESSAGE_INDEX }),
    score: (0, validation_1.integerValidatorBuilder)({ lower: -1, upper: 1 }), // -1 bad, 1 good, 0 reserved
    text: validation_1.stringValidator5000Optional,
    userId: validation_1.mongoIdStringRequired,
    timestamp: validation_1.dateValidator, // client-supplied, may be in the past
}));
exports.schema = (0, exports.build_schema)({
    endusers: {
        info: {
            description: "Used to represent patients or other endusers. See Users for managing your team member's accounts.",
            sideEffects: {
                create: [sideEffects.handleJourneyStateChange],
                update: [sideEffects.handleJourneyStateChange],
            }
        },
        constraints: {
            unique: [
                'email',
                'externalId',
                // 'devices.id' as any, { array: 'devices', itemKey: 'id', compareToOtherRecords: true }
                // A Stripe customer id identifies exactly one patient on its account, and the Stripe webhooks
                // resolve the patient by customer id alone — two patients holding one id makes that
                // attribution ambiguous, so it is rejected across records, not only within one.
                { array: 'stripeCustomerIds', itemKey: 'customerId', compareToOtherRecords: true },
                // ...and at most one entry per Stripe account within a patient, so resolution has one answer.
                { array: 'stripeCustomerIds', itemKey: 'stripeKey' },
                // Chargebee customer ids are unique within a site, and the Chargebee webhook resolves the patient
                // by (site, customer id): one patient per pair, across records...
                { array: 'chargebeeCustomerIds', itemKeys: ['environment', 'customerId'], compareToOtherRecords: true },
                // ...and one customer per site and business entity within a patient (a blank entity is one value)
                { array: 'chargebeeCustomerIds', itemKeys: ['environment', 'businessEntityId'] },
            ],
            relationship: [
                // {
                //   explanation: 'One of email or phone is required',
                //   evaluate: ({ email, phone }, s, _, method) => {
                //     // while endusers can be created by Worker without email or phone number, relax this restriction on updates
                //     if (method === 'update') return
                //     if (!(email || phone))
                //       return 'One of email or phone is required'
                //     } 
                // },
                {
                    explanation: 'Endusers can only access and modify their own profile',
                    evaluate: ({ _id }, _, session) => {
                        if (session.type === constants_1.USER_SESSION_TYPE)
                            return;
                        if (session.id !== (_id === null || _id === void 0 ? void 0 : _id.toString()))
                            return "Endusers may only update their own profile";
                    }
                }, {
                    explanation: "Enduser organizationIds can only be updated by users",
                    evaluate: ({}, _, session, method, { updates }) => {
                        if (method === 'create')
                            return; // create already admin restricted
                        if (session.type === 'user')
                            return;
                        if (!(updates === null || updates === void 0 ? void 0 : updates.organizationIds))
                            return;
                        return "Enduser organizationIds can only be updated by users";
                    }
                }, {
                    explanation: `An enduser can be linked to at most ${exports.MAX_STRIPE_CUSTOMER_IDS} Stripe accounts`,
                    // Bounds a list the purchase path appends to. The value checked is the POST-update document
                    // (weightedMerge of original and updates), so a $push that would take the list over the cap
                    // is caught, not only a wholesale replace.
                    evaluate: ({ stripeCustomerIds }) => {
                        if (stripeCustomerIds === undefined)
                            return; // not part of this write
                        if (!Array.isArray(stripeCustomerIds))
                            return; // shape is the validator's job
                        if (stripeCustomerIds.length > exports.MAX_STRIPE_CUSTOMER_IDS) {
                            return `An enduser can be linked to at most ${exports.MAX_STRIPE_CUSTOMER_IDS} Stripe accounts`;
                        }
                    }
                }, {
                    explanation: `An enduser can be linked to at most ${exports.MAX_CHARGEBEE_CUSTOMER_IDS} Chargebee customers`,
                    // same post-update check as the Stripe cap above
                    evaluate: ({ chargebeeCustomerIds }) => {
                        if (chargebeeCustomerIds === undefined)
                            return; // not part of this write
                        if (!Array.isArray(chargebeeCustomerIds))
                            return; // shape is the validator's job
                        if (chargebeeCustomerIds.length > exports.MAX_CHARGEBEE_CUSTOMER_IDS) {
                            return `An enduser can be linked to at most ${exports.MAX_CHARGEBEE_CUSTOMER_IDS} Chargebee customers`;
                        }
                    }
                }, {
                    explanation: 'invalidateSessionsBefore can only be set forward in time, never backwards',
                    evaluate: (_v, _deps, _session, method, { updates, original }) => {
                        // Same rule as on `users` (below); keep the two identical, including the order of the checks.
                        // Regression: sdk/src/tests/api_tests/enduser_session_invalidation.test.ts steps 4b–4e.
                        if ((updates === null || updates === void 0 ? void 0 : updates.invalidateSessionsBefore) === undefined)
                            return;
                        const next = new Date(updates.invalidateSessionsBefore);
                        if (isNaN(next.getTime()))
                            return "invalidateSessionsBefore must be a valid date";
                        if (method === 'create')
                            return; // nothing to compare against
                        const orig = original;
                        if (!(orig === null || orig === void 0 ? void 0 : orig.invalidateSessionsBefore))
                            return;
                        if (next < new Date(orig.invalidateSessionsBefore)) {
                            return "invalidateSessionsBefore can only be set forward in time";
                        }
                    }
                }
            ],
            access: [
                { type: 'filter', field: 'assignedTo' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: {
            read: {}, readMany: {},
            logout: {}, refresh_session: {}, update: {}, current_session_info: {},
            add_to_journey: {}, remove_from_journey: {}, begin_login_flow: {}, set_password: {}, /* restricted in handler to prevent updates when password is already set */
            unsubscribe: {},
        },
        fields: {
            ...BuiltInFields,
            sharedWithOrganizations: { ...BuiltInFields.sharedWithOrganizations, enduserUpdatesDisabled: true },
            recentViewers: { validator: validation_1.recentViewersValidator },
            healthie_dietitian_id: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true },
            healthieIntegrationId: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true }, // matches Integration.tenantId of an additional Healthie integration; unset/'' resolves to the primary
            mergedIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk, readonly: true, redactions: ['enduser'] },
            externalId: {
                validator: validation_1.stringValidator250,
                examples: ['addfed3e-ddea-415b-b52b-df820c944dbb'],
                enduserUpdatesDisabled: true,
            },
            email: {
                validator: validation_1.emailValidatorEmptyOkay,
                examples: ['test@tellescope.com'],
                redactions: ['enduser'],
            },
            unsubscribedFromMarketing: { validator: validation_1.booleanValidator },
            // email, phone and landline (below) identify the patient to login and to inbound call / email
            // matching: an enduser session may re-send its stored value but cannot change it. The alternate
            // lists are matched on the same way and are not enduser-writable at all.
            alternateEmails: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.emailValidator), redactions: ['enduser'], enduserUpdatesDisabled: true },
            alternatePhones: { validator: validation_1.listOfStringsValidatorEmptyOk, redactions: ['enduser'], enduserUpdatesDisabled: true },
            emailConsent: {
                validator: validation_1.booleanValidator,
                examples: BOOLEAN_EXAMPLES,
                initializer: e => !!e.email, // set by default on create when provided
                redactions: ['enduser'],
            },
            phone: {
                validator: validation_1.phoneValidatorOptional,
                examples: ['+14155555555'],
                redactions: ['enduser'],
            },
            landline: {
                validator: validation_1.phoneValidatorOptional,
                examples: ['+14155555555'],
                redactions: ['enduser'],
            },
            phoneConsent: {
                validator: validation_1.booleanValidator,
                examples: BOOLEAN_EXAMPLES,
                initializer: e => !!e.phone, // set by default on create when provided
                redactions: ['enduser'],
            },
            hashedPassword: {
                validator: validation_1.stringValidator100,
                readonly: true,
                redactions: ['all'],
            },
            fname: {
                validator: validation_1.nameValidator,
                redactions: ['enduser'],
            },
            mname: { validator: validation_1.nameValidator, redactions: ['enduser'], },
            lname: {
                validator: validation_1.nameValidator,
                redactions: ['enduser'],
            },
            suffix: {
                validator: validation_1.stringValidator100,
                redactions: ['enduser'],
            },
            dateOfBirth: {
                validator: validation_1.stringValidator250,
                redactions: ['enduser'],
            },
            journeys: {
                validator: validation_1.journeysValidator,
                redactions: ['enduser'],
                enduserUpdatesDisabled: true, // endusers may still use the add_to_journey / remove_from_journey custom actions
                dependencies: [
                    {
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'unset',
                        getDependentValues: t => { var _a; return Object.keys((_a = t.journeys) !== null && _a !== void 0 ? _a : {}); },
                        filterByDependency: journeyId => ({
                            field: `journeys.${journeyId}`,
                            value: 'any',
                        }),
                    },
                ]
            },
            scheduledJourneys: { validator: validation_1.scheduledJourneysValidator, enduserUpdatesDisabled: true }, // endusers leave an enrolled journey via remove_from_journey
            tags: {
                redactions: ['enduser'],
                validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay,
                enduserUpdatesDisabled: true,
            },
            accessTags: {
                redactions: ['enduser'],
                validator: validation_1.listOfStringsValidatorEmptyOk,
                enduserUpdatesDisabled: true,
            },
            unredactedTags: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
            },
            fields: {
                redactions: ['enduser'],
                validator: validation_1.fieldsValidator,
                enduserUpdatesDisabled: true, // intake forms write fields server-side; direct enduser PATCH is not a supported path
            },
            unredactedFields: {
                validator: validation_1.fieldsValidator,
            },
            preference: {
                redactions: ['enduser'],
                validator: validation_1.preferenceValidator,
            },
            assignedTo: {
                redactions: ['enduser'],
                validator: validation_1.listOfUniqueStringsValidatorEmptyOk,
                enduserUpdatesDisabled: true,
            },
            primaryAssignee: {
                validator: validation_1.mongoIdStringRequired,
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            unread: {
                redactions: ['enduser'],
                validator: validation_1.booleanValidator,
                enduserUpdatesDisabled: true,
            },
            lastActive: {
                validator: validation_1.dateValidator,
            },
            lastLogout: { validator: validation_1.dateValidator },
            invalidateSessionsBefore: { validator: validation_1.dateValidator },
            termsSigned: { validator: validation_1.dateValidator },
            termsVersion: { validator: validation_1.stringValidator100 },
            lastCommunication: {
                redactions: ['enduser'],
                validator: validation_1.dateValidator,
            },
            avatar: {
                validator: validation_1.stringValidator1000,
                // BUG: This dependency is disabled because handleDeletionForDependencies queries
                // by file._id instead of file.secureName (the dependencyField is ignored).
                // Fixing would require: 1) updating the delete handler to use dependencyField,
                // 2) adding an index on { businessId: 1, avatar: 1 } for endusers collection.
                // Not worth supporting for now since avatar file deletion is rare.
                // dependencies: [
                //   {
                //     dependsOn: ['files'],
                //     dependencyField: 'secureName',
                //     relationship: 'foreignKey',
                //     onDependencyDelete: 'unset',
                //   },
                // ]
            },
            // should allow any gender via API but our UI can limit to Tellescope types by default
            gender: { validator: validation_1.stringValidator, redactions: ['enduser'] },
            genderIdentity: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            pronouns: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            height: { validator: validation_1.genericUnitWithQuantityValidator, redactions: ['enduser'] },
            weight: { validator: validation_1.genericUnitWithQuantityValidator, redactions: ['enduser'] },
            // daily nutrition targets - enduser-readable and -writable (no redactions, no enduserUpdatesDisabled)
            dailyCalorieTarget: { validator: validation_1.nonNegNumberValidator },
            dailyProteinTarget: { validator: validation_1.nonNegNumberValidator },
            dailyCarbTarget: { validator: validation_1.nonNegNumberValidator },
            dailyFatTarget: { validator: validation_1.nonNegNumberValidator },
            dailyFiberTarget: { validator: validation_1.nonNegNumberValidator },
            dailyWaterTarget: { validator: validation_1.nonNegNumberValidator },
            source: { validator: validation_1.stringValidator1000Optional, enduserUpdatesDisabled: true },
            addressLineOne: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'] },
            addressLineTwo: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'] },
            city: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'] },
            state: { validator: validation_1.stateValidator, redactions: ['enduser'] },
            zipCode: { validator: validation_1.stringValidator25000EmptyOkay, redactions: ['enduser'] },
            zipPlusFour: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            timezone: { validator: validation_1.timezoneValidator },
            humanReadableId: { validator: validation_1.stringValidator100 },
            displayName: { validator: validation_1.stringValidator250 }, // intentionally not redacted for other endusers
            unsubscribedFromPortalChatNotifications: { validator: validation_1.booleanValidator },
            triggeredEvents: { validator: (0, validation_1.objectAnyFieldsValidator)(validation_1.numberValidator), enduserUpdatesDisabled: true },
            customTypeId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            language: { validator: validation_1.languageValidator },
            relationships: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.mongoIdStringRequired,
                    type: validation_1.stringValidator100,
                })),
                // each entry is mirrored onto the enduser it names, so an enduser session cannot write it
                enduserUpdatesDisabled: true,
            },
            markedReadAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, enduserUpdatesDisabled: true },
            markedUnreadAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, enduserUpdatesDisabled: true },
            note: { validator: validation_1.stringValidator25000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            noteIsFlagged: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            insurance: { validator: validation_1.insuranceOptionalValidator, redactions: ['enduser'], enduserUpdatesDisabled: true }, // patient insurance entry is supported via intake forms (server-side write)
            insuranceSecondary: { validator: validation_1.insuranceOptionalValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            bookingNotes: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    bookingPageId: validation_1.mongoIdStringRequired,
                    note: validation_1.stringValidator5000EmptyOkay,
                })),
                redactions: ['enduser'],
            },
            // AI agent conversations (Start AI Conversation journey action) — one entry per
            // (channel, source, destination) pairing, managed by the backend
            aiConversations: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    channel: (0, validation_1.exactMatchValidator)(['SMS']),
                    aiConversationId: validation_1.mongoIdStringRequired,
                    source: validation_1.stringValidator100,
                    destination: validation_1.stringValidator100,
                    active: validation_1.booleanValidator,
                    startedAt: validation_1.dateValidator,
                    endedAt: validation_1.dateValidatorOptional,
                    endedReason: validation_1.stringValidatorOptional,
                    journeyId: validation_1.mongoIdStringOptional,
                    automationStepId: validation_1.mongoIdStringOptional,
                })),
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            devices: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidatorOptional,
                    id: validation_1.stringValidatorOptional,
                    gatewayId: validation_1.stringValidatorOptional,
                    disabled: validation_1.booleanValidatorOptional,
                    archivedAt: validation_1.dateValidatorOptional,
                })),
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            programs: {
                validator: validation_1.enduserProgramsValidator,
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            references: { validator: validation_1.listOfRelatedRecordsValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            athenaDepartmentId: { validator: validation_1.stringValidator100, redactions: ['enduser'], enduserUpdatesDisabled: true },
            athenaPracticeId: { validator: validation_1.stringValidator100, redactions: ['enduser'], enduserUpdatesDisabled: true },
            salesforceId: { validator: validation_1.stringValidator100, redactions: ['enduser'], enduserUpdatesDisabled: true },
            vitalTriggersDisabled: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            defaultFromPhone: { validator: validation_1.phoneValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            defaultFromEmail: { validator: validation_1.emailValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            useDefaultFromEmailInAutomations: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            useDefaultFromPhoneInAutomations: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            stripeCustomerId: { validator: validation_1.stringValidator100, redactions: ['enduser'], enduserUpdatesDisabled: true },
            stripeKey: { validator: validation_1.stringValidator250, redactions: ['enduser'], enduserUpdatesDisabled: true },
            // One customer id per connected Stripe Custom integration, so a patient can be charged on more
            // than one Stripe account (the ids above are only valid on the one account that minted them).
            // Maintained server-side by the purchase path alone. A staff edit of the pair above is
            // deliberately NOT mirrored here — the two are edited independently. Same guards as
            // stripeCustomerId: staff/API writable for manual correction, never readable or writable by a
            // patient session.
            stripeCustomerIds: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    stripeKey: validation_1.stringValidator250,
                    customerId: validation_1.stringValidator100,
                })),
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            // Chargebee linkage fields. Normally written server-side at customer creation, but exposed as
            // staff-editable (enduserUpdatesDisabled) for manual correction — e.g. reflecting a Chargebee-side
            // customer transfer between business entities, for which Chargebee emits no webhook. Empty clears.
            chargebeeId: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            chargebeeEnvironment: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            chargebeeBusinessEntityId: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            // One Chargebee customer per (site, business entity), so a patient can buy on more than one site
            // or entity (a customer id belongs to one site and one entity). Written server-side when a customer
            // is created (ensureChargebeeCustomer) and staff/API writable for manual correction; never readable
            // or writable by a patient session. The triple above is frozen on the first customer linked and is
            // NOT mirrored here. Environments are stored normalized (normalize_chargebee_environment).
            chargebeeCustomerIds: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.chargebeeCustomerIdEntryValidator),
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            diagnoses: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.enduserDiagnosisValidator),
                redactions: ['enduser'],
                enduserUpdatesDisabled: true,
            },
            unsubscribedFromPhones: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay, redactions: ['enduser'] },
            lockedFromPortal: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            eligibleForAutoMerge: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            preferredPharmacy: { validator: validation_1.pharmacyValidator, redactions: ['enduser'] },
            aiSummary: { validator: validation_1.stringValidator25000, redactions: ['enduser'], enduserUpdatesDisabled: true },
            aiSummaryUpdatedAt: { validator: validation_1.dateValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            // recentMessagePreview: {
            //   validator: stringValidator,
            // },
        },
        customActions: {
            rename_stored_custom_fields: {
                op: "custom", access: 'update', method: "patch",
                name: 'Rename Custom Field',
                path: '/endusers/rename-stored-custom-field',
                description: "Rename a stored custom field for every Enduser",
                parameters: {
                    existingName: { validator: validation_1.stringValidator, required: true },
                    newName: { validator: validation_1.stringValidator, required: true },
                },
                returns: {},
            },
            customer_io_sync: {
                op: "custom", access: 'update', method: "post",
                name: 'Identify or Track via customer.io',
                path: '/customer-io/sync',
                description: "Identify or Track via customer.io",
                parameters: {
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    event: { validator: validation_1.stringValidator },
                    trackProperties: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {},
            },
            add_to_healthie_course: {
                op: "custom", access: 'update', method: "post",
                name: 'Add to Healthie Course (Program)',
                path: '/endusers/add-to-healthie-course',
                description: "Proxy for updateCourse mutation to add Enduser to Healthie Course",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    courseId: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {},
            },
            check_eligibility: {
                op: "custom", access: 'update', method: "post",
                name: 'Check Eligibility',
                path: '/endusers/check-eligibility',
                description: "Checks insurance eligibility via Candid or Canvas integration",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    integration: { validator: validation_1.stringValidator },
                    clearinghouse: { validator: validation_1.stringValidator },
                    insuranceType: { validator: (0, validation_1.exactMatchValidator)(['Primary', 'Secondary']) },
                    reCheck: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {
                    enduser: { validator: 'enduser' },
                }
            },
            add_to_journey: {
                op: "custom", access: 'update', method: "post",
                name: 'Add to journey',
                path: '/add-endusers-to-journey',
                description: "Adds (or restarts) endusers in a journey",
                warnings: ["The maximum number of enduserIds per call is 1000 (the default size limit of all array fields)"],
                parameters: {
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    journeyId: { validator: validation_1.mongoIdStringRequired, required: true },
                    automationStepId: { validator: validation_1.mongoIdStringRequired },
                    journeyContext: { validator: validation_1.journeyContextValidator },
                    throttle: { validator: validation_1.booleanValidatorOptional },
                    source: { validator: validation_1.stringValidatorOptional },
                    startAt: { validator: validation_1.dateValidatorOptional },
                    enduserStartTimes: { validator: (0, validation_1.objectAnyFieldsValidator)(validation_1.dateValidator) },
                },
                returns: {}
            },
            remove_from_journey: {
                op: "custom", access: 'update', method: "post",
                name: 'Remove from Journey',
                path: '/remove-endusers-from-journey',
                description: "Removes enduser(s) from in a journey",
                parameters: {
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    journeyId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {}
            },
            set_password: {
                op: "custom", access: 'update', method: "post",
                name: 'Set enduser password',
                path: '/set-enduser-password',
                description: "Sets (or resets) an enduser's password. Minimum length 8 characters. When called by enduser, can only be used to set initial password.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    password: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {} //authToken: { validator: stringValidator5000 } },
            },
            is_authenticated: {
                op: "custom", access: 'read', method: "get",
                name: 'Check enduser authentication',
                path: '/enduser-is-authenticated',
                description: "Checks the validity of an enduser's authToken",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired },
                    authToken: { validator: validation_1.stringValidator5000, required: true },
                },
                returns: {
                    isAuthenticated: { validator: validation_1.booleanValidator, required: true },
                    enduser: { validator: 'enduser' },
                } // todo: add enduser eventually, when validator defined
            },
            refresh_session: {
                op: "custom", access: 'update', method: "post",
                name: 'Refresh enduser authentication',
                path: '/refresh-enduser-session',
                description: "When called by an authenticated enduser, generates a new session",
                parameters: {
                    invalidatePreviousToken: { validator: validation_1.booleanValidator },
                },
                enduserOnly: true,
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    enduser: { validator: 'enduser', required: true },
                } // todo: add enduser eventually, when validator defined
            },
            generate_auth_token: {
                op: "custom", access: 'read', method: "get",
                name: 'Generate authToken',
                path: '/generate-enduser-auth-token',
                description: "Generates an authToken for use by an enduser. Useful for integrating a 3rd-party authentication process or creating a session for an enduser without a set password in Tellescope.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired },
                    externalId: { validator: validation_1.stringValidator250 },
                    email: { validator: validation_1.emailValidator },
                    phone: { validator: validation_1.phoneValidator },
                    durationInSeconds: { validator: validation_1.nonNegNumberValidator },
                    overrideOTP: { validator: validation_1.booleanValidatorOptional },
                    overrideConsent: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator100, required: true },
                    enduser: { validator: 'enduser', required: true },
                },
            },
            logout: {
                op: "custom", access: 'update', method: "post",
                name: 'Logout enduser',
                path: '/logout-enduser',
                description: "Logs out an enduser",
                parameters: {},
                returns: {},
            },
            current_session_info: {
                op: "custom", access: 'read', method: "get",
                name: 'Get session info',
                path: '/enduser-session-info',
                description: "When called by an authenticated enduser, returns their session details",
                parameters: {},
                enduserOnly: true,
                returns: {
                    enduser: { validator: 'enduser', required: true },
                } // todo: add enduser eventually, when validator defined
            },
            merge: {
                op: "custom", access: 'update', method: "post",
                name: 'Merge profiles',
                path: '/endusers/merge',
                description: "Migrates data from a source enduser to a target enduser, and then deletes the source enduser",
                parameters: {
                    sourceEnduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    destinationEnduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {},
            },
            push: {
                op: "custom", access: 'update', method: "post",
                name: 'Push',
                path: '/endusers/push',
                description: "Pushes (upserts) using some integrations, like Photon Health",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    destinations: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, },
                    externalIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, },
                    entrypoint: { validator: validation_1.stringValidator },
                },
                returns: {
                    fullscriptRedirectURL: { validator: validation_1.stringValidator },
                    vital_user_id: { validator: validation_1.stringValidator },
                    scriptsure_patient_id: { validator: validation_1.stringValidator },
                    scriptsure_deep_link: { validator: validation_1.stringValidator },
                    scriptsure_practice_id: { validator: validation_1.stringValidator },
                    vitl_uid: { validator: validation_1.stringValidator }, // VITL upsert key; equals the Tellescope enduser id
                },
            },
            bulk_update: {
                op: "custom", access: 'update', method: "patch",
                name: 'Bulk Updates',
                path: '/endusers/bulk-update',
                description: "Updates custom fields across a batch of endusers at once",
                parameters: {
                    ids: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    primaryAssignee: { validator: validation_1.mongoIdStringRequired },
                    fields: { validator: validation_1.fieldsValidator },
                    pushTags: { validator: validation_1.listOfStringsValidator },
                    replaceTags: { validator: validation_1.listOfStringsValidator },
                    customTypeId: { validator: validation_1.stringValidator },
                    updateAccessTags: { validator: validation_1.booleanValidator },
                    state: { validator: validation_1.stateValidator },
                },
                returns: {
                    updated: { validator: 'endusers' },
                },
            },
            bulk_assignment: {
                op: "custom", access: 'update', method: "patch",
                name: 'Bulk Assignment',
                path: '/endusers/bulk-assignment',
                description: "Add, remove, or replace care team members for endusers based on current assignment or custom field value",
                warnings: [
                    'ids added by addIds are included before ids in removeIds are removed',
                ],
                parameters: {
                    customTypeId: { validator: validation_1.mongoIdStringRequired },
                    addIds: { validator: validation_1.listOfMongoIdStringValidator },
                    removeIds: { validator: validation_1.listOfMongoIdStringValidator },
                    field: { validator: validation_1.stringValidator },
                    existingFieldValue: { validator: validation_1.stringValidator },
                    existingAssignment: { validator: validation_1.listOfStringsWithQualifierValidatorOptional },
                },
                returns: {
                    updated: { validator: 'endusers' },
                },
            },
            related_contacts_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Related Contacts Report',
                path: '/endusers/related-contacts-report',
                description: "Builds a report about related contacts",
                parameters: {
                    minimumRelationshipsCount: { validator: validation_1.numberValidator },
                },
                returns: {
                    report: { validator: (0, validation_1.listValidator)((0, validation_1.objectValidator)({ enduserId: validation_1.stringValidator, count: validation_1.numberValidator })), required: true }
                },
            },
            get_engagement_statistics: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Engagement Statistics',
                path: '/endusers/engagement',
                description: "Gets the number of active endusers over a period of time (only includes chats if enduserId is set). Uses default entity only by default",
                parameters: {
                    formIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    range: { validator: validation_1.dateRangeOptionalValidator },
                    customTypeId: { validator: validation_1.mongoIdStringOptional },
                    enduserFields: {
                        validator: (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({ field: validation_1.stringValidator, value: validation_1.stringValidator }))
                    },
                    endusersFilter: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                    groupBy: { validator: validation_1.stringValidator },
                    includeLinkClicks: { validator: validation_1.booleanValidator },
                },
                returns: {
                    count: { validator: validation_1.numberValidator, required: true },
                    grouped: { validator: validation_1.objectAnyFieldsAnyValuesValidator, },
                },
            },
            sync_zendesk: {
                op: 'custom', access: 'read', method: 'post',
                path: '/endusers/sync-zendesk',
                name: 'Sync historical Zendesk tickets for a given enduser',
                description: "",
                parameters: { enduserId: { validator: validation_1.mongoIdStringRequired, required: true } },
                returns: {}
            },
            get_journeys_report: {
                op: 'custom', access: 'read', method: 'post',
                path: '/endusers/journeys-report',
                name: 'Get journeys report',
                description: "",
                parameters: { journeyId: { validator: validation_1.mongoIdStringRequired } },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                }
            },
            dosespot: {
                op: 'custom', access: 'read', method: 'post',
                path: '/endusers/dosespot',
                name: 'Open in DoseSpot',
                description: "Upserts patient to DoseSpot and opens a deep-link in DoseSpot",
                parameters: { enduserId: { validator: validation_1.mongoIdStringRequired } },
                returns: { link: { validator: validation_1.stringValidator } }
            },
            load_inbox_data: {
                op: 'custom', access: 'read', method: 'get',
                path: '/endusers/load-inbox-data',
                name: 'Load Inbox Data',
                description: "Loads data for displaying on the inbox",
                parameters: {
                    limit: { validator: validation_1.nonNegNumberValidator },
                    userId: { validator: validation_1.mongoIdStringRequired },
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    inboxStatuses: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    lastEmailId: { validator: validation_1.mongoIdStringRequired },
                    lastChatRoomId: { validator: validation_1.mongoIdStringRequired },
                    lastSMSId: { validator: validation_1.mongoIdStringRequired },
                    lastGroupMMSId: { validator: validation_1.mongoIdStringRequired },
                    lastPhoneCallId: { validator: validation_1.mongoIdStringRequired },
                    lastTicketThreadCommentId: { validator: validation_1.mongoIdStringRequired },
                    lastChatRoomUpdatedAt: { validator: validation_1.dateValidatorOptional },
                    lastGroupMMSUpdatedAt: { validator: validation_1.dateValidatorOptional },
                    phoneNumber: { validator: validation_1.phoneValidatorOptional },
                },
                returns: {
                    emails: { validator: 'emails', required: true },
                    chat_rooms: { validator: 'chat_rooms', required: true },
                    sms_messages: { validator: 'sms_messages', required: true },
                    group_mms_conversations: { validator: 'group_mms_conversations', required: true },
                    phone_calls: { validator: 'phone_calls', required: true },
                    ticket_thread_comments: { validator: 'ticket_thread_comments', required: true },
                    endusers: { validator: 'endusers', required: true },
                }
            },
        },
        publicActions: {
            begin_login_flow: {
                op: "custom", access: 'read', method: "post",
                name: 'Begin enduser login flow',
                path: '/begin-enduser-login-flow',
                description: "Starts the login process for an enduser, supporting passwordless options",
                enduserOnly: true, // implemented as authenticate in enduser sdk only
                parameters: {
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true, },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                    phone: { validator: validation_1.phoneValidator },
                    email: { validator: validation_1.emailValidator },
                    redir: { validator: validation_1.stringValidator },
                    dateOfBirth: { validator: validation_1.stringValidator250 },
                    brandId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    result: { validator: validation_1.loginFlowResultValidator, required: true },
                    otpToken: { validator: validation_1.stringValidator, required: true },
                    email: { validator: validation_1.emailValidator },
                },
            },
            login: {
                op: "custom", access: 'read', method: "post",
                name: 'Login enduser',
                path: '/login-enduser',
                description: "Generates an authentication token for access to enduser-facing endpoints",
                enduserOnly: true, // implemented as authenticate in enduser sdk only
                parameters: {
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true, },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                    id: { validator: validation_1.mongoIdStringRequired },
                    phone: { validator: validation_1.phoneValidator },
                    email: { validator: validation_1.emailValidator },
                    password: { validator: validation_1.stringValidator100, required: true }, // required until optional challenge token available
                    durationInSeconds: { validator: validation_1.nonNegNumberValidator },
                },
                returns: { authToken: { validator: validation_1.stringValidator5000 } },
            },
            register: {
                op: "custom", access: 'create', method: "post",
                name: 'Register as Enduser',
                path: '/register-as-enduser',
                description: "Allows and enduser to register directly with an email and password",
                parameters: {
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true, },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                    email: { validator: validation_1.emailValidator, required: true },
                    password: { validator: validation_1.stringValidator100, required: true },
                    fname: { validator: validation_1.nameValidator },
                    lname: { validator: validation_1.nameValidator },
                    emailConsent: { validator: validation_1.booleanValidator },
                    termsSigned: { validator: validation_1.dateValidator },
                    termsVersion: { validator: validation_1.stringValidator100 },
                },
                returns: {} //authToken: { validator: stringValidator5000 } },
            },
            request_password_reset: {
                op: "custom", access: 'update', method: "post",
                name: 'Request Password Reset',
                path: '/request-enduser-password-reset',
                description: "Sends a password reset email",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true },
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true, },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                },
                returns: {},
            },
            reset_password: {
                op: "custom", access: 'update', method: "post",
                name: 'Reset Password',
                path: '/reset-enduser-password',
                description: "For a code generated by request-enduser-password-reset, sets a new password",
                parameters: {
                    resetToken: { validator: validation_1.stringValidator250, required: true },
                    newPassword: { validator: validation_1.passwordValidator, required: true },
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true, },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                },
                returns: {},
            },
            unsubscribe: {
                op: "custom", access: 'update', method: "post",
                name: 'Unsubscribe Enduser',
                path: '/unsubscribe-enduser',
                description: "Unsubscribes an enduser from one or more types of notifications",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    unsubscribeFrom: { validator: validation_1.listOfStringsValidator, required: true },
                    token: { validator: validation_1.stringValidator250 }, // from the unsubscribe link, when the link has one
                },
                returns: {},
            },
            get_otp_methods: {
                op: "custom", access: 'read', method: "get",
                name: 'Get OTP Methods',
                path: '/endusers/otp-methods',
                description: "Gets a list of possible OTP methods (e.g. email or sms) to refresh a given enduser session token",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    methods: { validator: validation_1.listOfStringsValidator, required: true },
                },
            },
            send_otp: {
                op: "custom", access: 'create', method: "post",
                name: 'Send OTP Code',
                path: '/endusers/send-otp-code',
                description: "Sends a otp code for a given method (e.g. email or sms)",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true },
                    method: { validator: validation_1.stringValidator, required: true },
                    brandId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {},
            },
            verify_otp: {
                op: "custom", access: 'create', method: "post",
                name: 'Verify Code',
                path: '/endusers/verify-otp-code',
                description: "For a valid OTP code, returns an enduser session",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true },
                    code: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    enduser: { validator: 'enduser', required: true },
                },
            },
        },
    },
    enduser_status_updates: {
        info: {
            sideEffects: { create: [sideEffects.updateEnduserStatus], createMany: [sideEffects.updateEnduserStatus] },
        },
        fields: {
            ...BuiltInFields,
            journeyId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            status: {
                required: true,
                validator: validation_1.stringValidator250,
                examples: ["Status"]
            }
        },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: { create: {}, createMany: {}, read: {}, readMany: {}, delete: {} },
        customActions: {},
    },
    api_keys: {
        info: {},
        fields: {
            ...BuiltInFields,
            hashedKey: {
                validator: validation_1.stringValidator,
                readonly: true,
            },
            approvedBusinessIds: {
                validator: validation_1.listOfMongoIdStringValidator,
                readonly: true,
            },
            scopes: {
                validator: (0, validation_1.exactMatchListValidator)([...types_models_1.API_KEY_SCOPES]),
                readonly: true,
            },
            // The one writable field on this model. hashedKey, approvedBusinessIds and scopes are all
            // readonly: true, so the update action below can only ever reach description.
            // Deliberately no `examples`: the generic test harness (sdk tests.ts instanceForModel) builds
            // its create payload from example values, and the api_keys `create` custom action only accepts
            // `scopes` — an extra field is a hard 400 from validateInput.
            description: {
                validator: validation_1.stringValidator1000Optional,
            },
        },
        constraints: { unique: [], relationship: [], access: [{ type: constants_1.CREATOR_ONLY_ACCESS }] },
        defaultActions: { read: {}, readMany: {}, update: {}, delete: {} },
        customActions: {
            create: {
                op: 'create', access: 'create',
                name: 'Generate ApiKey',
                description: "Generates and returns a new ApiKey. The returned key is not stored in Tellescope and cannot be retrieved later. Setting scopes restricts the key to only the corresponding endpoints (e.g. form-ingestion) and requires an Admin role.",
                parameters: {
                    scopes: { validator: (0, validation_1.exactMatchListValidator)([...types_models_1.API_KEY_SCOPES]) },
                },
                returns: {
                    id: {
                        validator: validation_1.mongoIdStringRequired,
                    },
                    key: {
                        validator: validation_1.stringValidator,
                    }
                }
            },
            get_organization_api_keys: {
                op: 'custom', access: 'read', method: 'get', adminOnly: true,
                name: 'Get Organization ApiKeys',
                path: '/organization-api-keys',
                description: "Returns metadata (id, creator, businessId, updatedAt, scopes, description) for all ApiKeys in the admin's organization. Never returns the secret key.",
                parameters: {},
                returns: {
                    apiKeys: { validator: validation_1.listOfObjectAnyFieldsAnyValuesValidator, required: true },
                },
            },
            update_organization_api_key: {
                op: 'custom', access: 'update', method: 'patch', adminOnly: true,
                name: 'Update Organization ApiKey',
                path: '/organization-api-key/:id',
                description: "Sets the description of an ApiKey in the admin's organization by id, regardless of which user created it. The description is the only editable field on an ApiKey; the key itself is never changed. An omitted description clears the existing one. Returns 404 if no key in the organization has that id.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    description: { validator: validation_1.stringValidator1000Optional },
                },
                returns: {},
            },
            delete_organization_api_key: {
                op: 'custom', access: 'delete', method: 'delete', adminOnly: true,
                name: 'Delete Organization ApiKey',
                path: '/organization-api-key/:id',
                description: "Deletes an ApiKey in the admin's organization by id, regardless of which user created it.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {},
            },
        }
    },
    integrations: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Only admin users can create an integration with an organization-wide title, or rename one to it",
                    // Titles match exactly
                    evaluate: (document, _, session, method, { updates, original }) => {
                        var _a;
                        const incoming = (method === 'create'
                            ? document.title
                            : updates === null || updates === void 0 ? void 0 : updates.title);
                        if (typeof incoming !== 'string')
                            return;
                        // a no-op re-send of the stored title is not a rename; settings editors re-PATCH it
                        if (method === 'update' && incoming === (original === null || original === void 0 ? void 0 : original.title))
                            return;
                        if (!constants_1.ORGANIZATION_WIDE_INTEGRATION_TITLES.includes(incoming))
                            return;
                        if (session.type === constants_1.USER_SESSION_TYPE && ((_a = session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin')))
                            return;
                        throw { code: 403, message: `Only admin users can give an integration the title "${incoming}"` };
                    },
                },
                {
                    explanation: "Only admin users can change the title, credentials or connection settings of an integration with an organization-wide title",
                    // Judged on the merged record against the stored one, so a field re-sent with its stored
                    // value (or merged into an unchanged value) is not a change; webhooksSecret is never read
                    // back, so any write of it counts. Other settings stay editable.
                    evaluate: (document, _, session, method, { updates, original }) => {
                        var _a;
                        if (method !== 'update' || !updates)
                            return;
                        const storedTitle = original === null || original === void 0 ? void 0 : original.title;
                        if (typeof storedTitle !== 'string' || !constants_1.ORGANIZATION_WIDE_INTEGRATION_TITLES.includes(storedTitle))
                            return;
                        if (session.type === constants_1.USER_SESSION_TYPE && ((_a = session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin')))
                            return;
                        const changed = constants_1.ORGANIZATION_WIDE_INTEGRATION_ADMIN_FIELDS.filter(f => (updates[f] !== undefined
                            && (f === 'webhooksSecret' || !Utilities.objects_equivalent(document[f], original[f]))));
                        if (changed.length === 0)
                            return;
                        throw { code: 403, message: `Only admin users can change ${changed.join(', ')} on an integration titled "${storedTitle}"` };
                    },
                },
            ],
            access: [{ type: constants_1.CREATOR_ONLY_ACCESS }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: { proxy_read: {}, proxy_write: {} },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Integration Title"]
            },
            authentication: {
                validator: validation_1.integrationAuthenticationsValidator,
                required: true,
                examples: [
                    {
                        type: 'oauth2',
                        info: {}
                    }
                ]
            },
            pushHistoricalEvents: { validator: validation_1.booleanValidator },
            pushHistoricalFiles: { validator: validation_1.booleanValidator },
            syncCareTeam: { validator: validation_1.booleanValidator },
            syncAsActive: { validator: validation_1.booleanValidator }, // e.g. for Zus
            requirePhoneToPushEnduser: { validator: validation_1.booleanValidator },
            lastSync: { validator: validation_1.nonNegNumberValidator },
            emailDisabled: { validator: validation_1.booleanValidator },
            syncUnrecognizedSenders: { validator: validation_1.booleanValidator },
            createEndusersForUnrecognizedSenders: { validator: validation_1.booleanValidator },
            calendars: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            environment: { validator: validation_1.stringValidator100 },
            webhooksSecret: { validator: validation_1.stringValidator, redactions: ['all'] },
            shouldCreateNotifications: { validator: validation_1.booleanValidator },
            disableEnduserAutoSync: { validator: validation_1.booleanValidator },
            disableTicketAutoSync: { validator: validation_1.booleanValidator },
            redactExternalEvents: { validator: validation_1.booleanValidator },
            syncEnduserFiles: { validator: validation_1.booleanValidator },
            pushCalendarDetails: { validator: validation_1.booleanValidator },
            defaultAttendeeId: { validator: validation_1.mongoIdStringRequired },
            sendEmailOnSync: { validator: validation_1.booleanValidator },
            enduserFieldMapping: { validator: validation_1.fieldMappingsValidator },
            default_dietitian_id: { validator: validation_1.stringValidator100 },
            dontPushCalendarEvent: { validator: validation_1.booleanValidator },
            dontPullCalendarEvent: { validator: validation_1.booleanValidator },
            pushAddedTags: { validator: validation_1.booleanValidator },
            pushRemovedTags: { validator: validation_1.booleanValidator },
            overwriteAddress: { validator: validation_1.booleanValidator },
            syncEnduserId: { validator: validation_1.booleanValidator },
            shardId: { validator: validation_1.stringValidator100 },
            tenantId: { validator: validation_1.stringValidator100 }, // per-integration disambiguator (e.g. Athena practice id, DoseSpot clinic id, additional-Healthie unique id)
        },
        customActions: {
            update_zoom: {
                adminOnly: true,
                op: 'custom', access: 'create', method: 'post',
                path: '/integrations/zoom-configuration',
                name: 'Creates (include clientId, clientSecret) or removes a Zoom configuration',
                description: "",
                parameters: {
                    clientId: { validator: validation_1.stringValidator },
                    clientSecret: { validator: validation_1.stringValidator },
                },
                returns: {}
            },
            proxy_read: {
                op: 'custom', access: 'read', method: 'get',
                path: '/integrations/proxy-read',
                name: 'Proxies a request for a given integration and returns the result',
                description: ("Stripe billing for enduser sessions (integration: 'Stripe') covers every Stripe account the enduser is linked to. "
                    + "type 'stripe-accounts' returns { data: { accounts: [{ stripeKey }] } }: the publishable keys of those accounts, never customer ids. "
                    + "type 'subscriptions' returns { data: { subscriptions } } and type 'invoices' returns { data: { invoices } }, each item tagged with the stripeKey of its account and sorted newest first across accounts. "
                    + "Pass query: JSON.stringify({ stripeKey }) to limit either to one account. "
                    + "Without a key, an account that fails is skipped and the request fails only if every account does. "
                    + "type 'setup-intent' returns { data: { clientSecret, publishableKey } } for one account: the one named by query: JSON.stringify({ stripeKey }), or else the account of the enduser's stripeKey/stripeCustomerId pair (400 if that pair isn't set). "
                    + "Its payment method can only be used with subscriptions on that same account. "
                    + "Chargebee billing for enduser sessions (integration: 'Chargebee') covers every site and business entity the enduser has a customer on; "
                    + "query: JSON.stringify({ environment, businessEntityId }) narrows it. Items are tagged with environment and businessEntityId, and a site that fails is skipped. "
                    + "type 'chargebee-accounts' returns { data: { accounts: [{ environment, businessEntityId }] } }, never customer ids. "
                    + "type 'subscriptions' returns { data: { subscriptions } }, each with items (item and item price names, the item's metadata), renewalEstimate and paymentSource ({ brand, last4 }). "
                    + "type 'invoices' returns { data: { invoices } }, newest first. type 'invoice-pdf' (id: the invoice id) returns a short-lived { download_url, valid_till }. "
                    + "type 'manage-payment-sources' returns { data: { hostedPage } } for Chargebee.js, and type 'portal' returns { data: { portal_session } }; both act on one account (the one the query selects, or the only one). "
                    + "Staff sessions (integration: 'Chargebee'): types 'shop-items' / 'shop-item' (active plans and charges) and 'shop-item-prices' / 'shop-item-price' (active prices), "
                    + "with query: JSON.stringify({ environment, businessEntityId?, search?, limit?, cursor?, itemId?, currency? }); lists return { data: { data, hasMore, nextCursor } }. search is a name prefix."),
                parameters: {
                    integration: { validator: validation_1.stringValidator, required: true },
                    type: { validator: validation_1.stringValidator, required: true },
                    id: { validator: validation_1.stringValidator },
                    query: { validator: validation_1.stringValidator },
                    healthieIntegrationId: { validator: validation_1.stringValidator100 }, // target an additional Healthie integration (Integration.tenantId); absent → primary
                    target: { validator: (0, validation_1.exactMatchValidatorOptional)(['home', 'plan', 'results', 'care', 'shop', 'account']) }, // Welle SSO launch deep-link target
                },
                returns: {
                    data: { validator: validation_1.optionalAnyObjectValidator, required: true },
                }
            },
            proxy_write: {
                op: 'custom', access: 'update', method: 'post',
                path: '/integrations/proxy-write',
                name: 'Proxies a write request to a given integration and returns the result',
                description: ("Stripe subscription management for enduser sessions (integration: 'Stripe'). "
                    + "The type is one of 'subscription-cancel', 'subscription-undo-cancel', 'subscription-pause', 'subscription-resume' or 'subscription-update-payment-method', with id set to the subscription id. "
                    + "query.stripeKey (optional) names the account the subscription is on. Without it, every account the enduser is linked to is checked. "
                    + "The subscription must belong to the enduser's customer on that account. "
                    + "For 'subscription-update-payment-method', query.paymentMethodId must come from a 'setup-intent' read on the same account. "
                    + "Chargebee (integration: 'Chargebee', enduser sessions): types 'subscription-cancel' (query.cancelImmediately, else at the end of the term), "
                    + "'subscription-undo-cancel', 'subscription-pause' (immediately; 400 unless the subscription is active or non-renewing with no contract term) and 'subscription-resume'. "
                    + "Optional query.environment / query.businessEntityId narrow the sites searched. Returns { data: { subscription, environment, businessEntityId } }; "
                    + "403 when the subscription belongs to another customer."),
                parameters: {
                    integration: { validator: validation_1.stringValidator, required: true },
                    type: { validator: validation_1.stringValidator, required: true },
                    query: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                    id: { validator: validation_1.stringValidator },
                    healthieIntegrationId: { validator: validation_1.stringValidator100 }, // target an additional Healthie integration (Integration.tenantId); absent → primary
                },
                returns: {
                    data: { validator: validation_1.optionalAnyObjectValidator, required: true },
                }
            },
            generate_google_auth_url: {
                op: 'custom', access: 'create', method: 'post',
                path: '/generate-google-auth-url',
                name: 'Generates a link to create a Google integration with Tellescope',
                description: "",
                parameters: {
                    calendarOnly: { validator: validation_1.booleanValidatorOptional },
                },
                returns: { authUrl: { validator: validation_1.stringValidator, required: true }, }
            },
            disconnect_google_integration: {
                op: 'custom', access: 'create', method: 'post',
                path: '/generate-square-auth-url',
                name: 'Generates a link to create a Square integration with Tellescope',
                description: "", parameters: {},
                returns: { authUrl: { validator: validation_1.stringValidator, required: true }, }
            },
            generate_oauth2_auth_url: {
                op: 'custom', access: 'create', method: 'post',
                path: '/generate-oauth2-auth-url',
                description: "",
                parameters: { integration: { validator: validation_1.integrationTitleValidator, } },
                returns: {
                    authUrl: { validator: validation_1.stringValidator, required: true },
                    state: { validator: validation_1.stringValidator, required: true },
                }
            },
            disconnect_oauth2_integration: {
                op: 'custom', access: 'delete', method: 'post',
                path: '/disconnect-oauth2-integration',
                name: 'Disconnects an integration with Square',
                description: "",
                parameters: { integration: { validator: validation_1.integrationTitleValidator } },
                returns: {}
            },
            refresh_oauth2_session: {
                op: 'custom', access: 'create', method: 'post',
                path: '/refresh-oauth2-session',
                name: 'Uses a refresh_token to refresh a session and return the result',
                description: "",
                parameters: { title: { validator: validation_1.stringValidator100, required: true } },
                returns: {
                    access_token: { validator: validation_1.stringValidator100, required: true },
                    expiry_date: { validator: validation_1.numberValidator, required: true },
                },
            },
            connect_stripe: {
                op: 'custom', access: 'create', method: 'post',
                adminOnly: true,
                path: '/connect-stripe',
                name: 'Begin Stripe integration via Connect',
                description: "",
                parameters: {
                    accountId: { validator: validation_1.stringValidator100 },
                    countryCode: { validator: (0, validation_1.exactMatchValidator)(['US', 'GB']) }
                },
                returns: {
                    accountLinkUrl: { validator: validation_1.stringValidator, required: true },
                    accountId: { validator: validation_1.stringValidator, required: true },
                }
            },
            connect_photon: {
                op: 'custom', access: 'create', method: 'post',
                path: '/integrations/connect-photon',
                name: 'Connect Photon Health',
                description: "",
                parameters: {
                    organizationId: { validator: validation_1.stringValidator100, required: true },
                    clientId: { validator: validation_1.stringValidator100, required: true },
                    clientSecret: { validator: validation_1.stringValidator100, required: true },
                    environment: { validator: validation_1.stringValidator },
                },
                returns: {
                    updatedOrganization: { validator: 'organization', required: true },
                }
            },
            disconnect_photon: {
                op: 'custom', access: 'create', method: 'post', adminOnly: true,
                path: '/integrations/disconnect-photon',
                name: 'Disconnect Photon Health',
                description: "",
                parameters: {},
                returns: {}
            },
            connect_elation: {
                op: 'custom', access: 'create', method: 'post',
                adminOnly: true,
                path: '/integrations/connect-elation',
                name: 'Connect Elation',
                description: "",
                parameters: {
                    clientId: { validator: validation_1.stringValidator100, required: true },
                    clientSecret: { validator: validation_1.stringValidator100, required: true },
                    environment: { validator: validation_1.stringValidator },
                },
                returns: { integration: { validator: 'integration', required: true } }
            },
            disconnect_elation: {
                op: 'custom', access: 'create', method: 'post', adminOnly: true,
                path: '/integrations/disconnect-elation',
                name: 'Disconnect Elation',
                description: "",
                parameters: {},
                returns: {}
            },
            connect_zendesk: {
                op: 'custom', access: 'create', method: 'post', adminOnly: true,
                path: '/integrations/configure-zendesk',
                name: 'Configure Zendesk',
                description: "",
                parameters: {
                    adminAPIKey: { validator: validation_1.stringValidator, required: true },
                    apiKeyEmail: { validator: validation_1.emailValidator, required: true },
                    clientId: { validator: validation_1.stringValidator, required: true },
                    clientSecret: { validator: validation_1.stringValidator, required: true },
                    subdomain: { validator: validation_1.stringValidator, required: true },
                },
                returns: {}
            },
            disconnect_zendesk: {
                op: 'custom', access: 'create', method: 'post', adminOnly: true,
                path: '/integrations/remove-zendesk-configuration',
                name: 'Remove Zendesk Configuration',
                description: "",
                parameters: {},
                returns: {}
            },
            add_api_key_integration: {
                op: 'custom', access: 'create', method: 'post', adminOnly: true,
                path: '/integrations/add-api-key',
                name: 'Add an API-Key based integration',
                description: "",
                parameters: {
                    API_KEY: { validator: validation_1.stringValidator, required: true },
                    integration: { validator: validation_1.stringValidator, required: true },
                    environment: { validator: validation_1.stringValidator },
                    externalId: { validator: validation_1.stringValidator },
                    webhooksSecret: { validator: validation_1.stringValidator },
                    fields: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                    scope: { validator: validation_1.stringValidator },
                },
                returns: { integration: { validator: 'integration' } }
            },
            remove_api_key_integration: {
                op: 'custom', access: 'delete', method: 'delete', adminOnly: true,
                path: '/integrations/remove-api-key',
                name: 'Remove an API-Key based integration',
                description: "",
                parameters: {
                    integration: { validator: validation_1.stringValidator, required: true },
                    externalId: { validator: validation_1.stringValidator },
                },
                returns: {}
            },
            sync_ehr: {
                op: 'custom', access: 'create', method: 'post',
                path: '/integrations/sync-ehr',
                name: 'Syncs EHR data which is not supported by webhooks (e.g. Dr. Chrono lab results)',
                description: "",
                parameters: {},
                returns: {}
            },
            daily_sync: {
                op: 'custom', access: 'create', method: 'post',
                path: '/integrations/daily-sync',
                name: 'Syncs background tasks (like subscribing to Gmail notifications) once per 24hours',
                description: "",
                parameters: {},
                returns: {}
            },
            load_payers: {
                op: "custom", access: 'read', method: "get",
                path: '/integrations/load-payers',
                name: 'Load Payers',
                description: "Loads insurer options for Insurance question type, pulling from integrations like Canvas/Candid",
                parameters: {
                    integration: { validator: validation_1.stringValidator },
                    offset: { validator: validation_1.nonNegNumberValidator },
                    limit: { validator: validation_1.nonNegNumberValidator },
                    query: { validator: validation_1.stringValidator },
                    next_page_token: { validator: validation_1.stringValidator },
                },
                returns: {
                    choices: {
                        validator: (0, validation_1.listValidator)((0, validation_1.objectValidator)({ name: validation_1.stringValidator, id: validation_1.stringValidator })),
                        required: true,
                    },
                    next_page_token: { validator: validation_1.stringValidator }
                },
            },
            load_redacted: {
                op: 'custom', access: 'read', method: 'get',
                path: '/integrations/load-redacted',
                name: 'Load Redacted Integrations',
                description: "Loads all integrations for the organization with sensitive fields removed",
                parameters: {},
                returns: {
                    integrations: {
                        validator: (0, validation_1.listValidatorEmptyOk)(validation_1.optionalAnyObjectValidator),
                        required: true,
                    },
                },
            },
            update_settings: {
                op: 'custom', access: 'update', method: 'post',
                path: '/integrations/update-settings',
                name: 'Update Integration Settings',
                description: "Updates non-sensitive integration settings",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    updates: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true },
                },
                returns: {
                    integration: { validator: validation_1.optionalAnyObjectValidator, required: true },
                },
            },
        }
    },
    engagement_events: {
        info: {},
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                updatesDisabled: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            type: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ['Test']
            },
            significance: {
                validator: validation_1.nonNegNumberValidator,
                required: true,
                examples: [1]
            },
            timestamp: {
                validator: validation_1.dateValidator,
                initializer: () => new Date(),
            },
            fields: {
                validator: validation_1.fieldsValidator,
            }
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'When created by an enduser, enduserId must match their id',
                    evaluate: ({ enduserId }, _, session) => {
                        if (session.type === constants_1.ENDUSER_SESSION_TYPE && session.id !== enduserId)
                            return "enduserId does not match creator id for enduser session";
                    }
                },
            ],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: { create: {} },
        customActions: {},
    },
    journeys: {
        info: {},
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ['Test']
            },
            defaultState: {
                validator: validation_1.stringValidator100,
                initializer: j => { var _a, _b; return (j.defaultState || ((_b = (_a = j.states) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.name) || 'New'); },
            },
            description: {
                validator: validation_1.stringValidator1000,
            },
            states: {
                validator: validation_1.journeyStatesValidator,
                initializer: j => j.defaultState
                    ? [{ name: j.defaultState, priority: "N/A" }]
                    : [{ name: 'New', priority: "N/A" }]
            },
            onIncomingEnduserCommunication: {
                validator: (0, validation_1.exactMatchValidator)(['Remove', ''])
            },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
        },
        constraints: {
            unique: ['title', { array: 'states', itemKey: 'name' }],
            relationship: [{
                    explanation: 'states must include defaultState',
                    evaluate: ({ defaultState, states }) => {
                        if (!(defaultState && states))
                            return;
                        if (states.find(s => s.name === defaultState) === undefined) {
                            return "defaultState does not exist in states";
                        }
                    }
                }]
        },
        defaultActions: {
            ...constants_1.DEFAULT_OPERATIONS,
            create: {
                warnings: [
                    "To update state names, use Update State to ensure that updates propagate to endusers",
                ],
            },
        },
        customActions: {
            // update_state: {
            //   op: 'custom', access: 'update', method: "patch",
            //   name: 'Update State',
            //   path: '/journey/:id/state/:name',
            //   description: "Updates a state in a journey. Endusers and automations are updated automatically.",
            //   parameters: { 
            //     id: { validator: mongoIdStringValidator },
            //     name: { validator: stringValidator100 },
            //     updates: { validator: journeyStateUpdateValidator, required: true },
            //   },
            //   returns: { 
            //     updated: { validator: 'journey' as any }
            //   },
            // },
            delete_states: {
                op: 'custom', access: 'update', method: "delete",
                name: 'Delete States',
                path: '/journey/:id/states',
                description: "Deletes states in a journey. Endusers and automations are updated automatically.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    states: { validator: validation_1.listOfStringsValidator, required: true },
                },
                returns: { updated: 'journey' },
            },
            handle_incoming_communication: {
                op: 'custom', access: 'update', method: "post",
                name: 'Handle Incoming Communication',
                path: '/journeys/handle-incoming-communication',
                description: "Handles removing endusers from relevant journeys and provides other automation on an incoming communication",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    channel: { validator: validation_1.stringValidator },
                    destination: { validator: validation_1.stringValidator },
                    messageId: { validator: validation_1.mongoIdStringOptional },
                },
                returns: {},
            },
            get_journey_statistics: {
                op: 'custom', access: 'read', method: "get",
                name: 'Journey Statistics',
                path: '/journeys/statistics',
                description: "Gets statistics for a journey",
                parameters: {
                    journeyId: { validator: validation_1.mongoIdStringRequired, required: true },
                    // omitted => both, preserving the existing response for external API consumers
                    metric: { validator: (0, validation_1.exactMatchValidatorOptional)(['steps', 'engagement']) },
                    // return the stored result without aggregating. Omitted keeps the existing behaviour
                    // (compute, store, respond), so unchanged API consumers never receive stale data.
                    cachedOnly: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {
                    // todo: document shape with validator
                    statistics: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                    // when the returned statistics were computed. Absent => nothing is stored for this
                    // journey yet (never computed, or still being computed by another request).
                    cachedAt: { validator: validation_1.dateValidatorOptional },
                },
            },
        },
    },
    emails: {
        info: {
            sideEffects: { create: [sideEffects.sendEmails] },
        },
        defaultActions: {
            create: {
                description: "Sends or logs an email"
            }, createMany: {
                description: "Sends or logs multiple emails"
            },
            update: {}, read: {}, readMany: {}, delete: {}
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Email and email consent must be set for enduser",
                    evaluate: ({ enduserId, logOnly, isMarketing, alternateToAddress }, deps, _, method) => {
                        const e = deps[enduserId !== null && enduserId !== void 0 ? enduserId : ''];
                        // include before logOnly return for test-coverage purposes
                        if (isMarketing && e.unsubscribedFromMarketing)
                            return "Unsubscribed from marketing";
                        if (logOnly === true)
                            return;
                        if (method === 'update')
                            return;
                        if (!e)
                            return; // not in cache, permit by default, likely during an update
                        if (!(e === null || e === void 0 ? void 0 : e.email) && !alternateToAddress)
                            return "Missing email";
                        // if (!e?.emailConsent) return "Missing email consent"
                    }
                }
            ],
            access: [
                { type: 'filter', field: 'userId' },
            ]
        },
        fields: {
            ...BuiltInFields,
            hiddenFromTimeline: { validator: validation_1.booleanValidator },
            copyOf: { validator: validation_1.mongoIdStringRequired },
            relatedContactId: { validator: validation_1.mongoIdStringRequired },
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            logOnly: {
                validator: validation_1.booleanValidator,
                examples: [true],
                initializer: () => false,
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            userId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                initializer: (a, s) => s.id,
            },
            subject: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ["Email Subject"],
            },
            textContent: {
                validator: validation_1.stringValidator100000EmptyOkay,
                required: true,
                examples: ["Hi there, this is Sebastian"],
            },
            HTMLContent: {
                validator: validation_1.stringValidator100000EmptyOkay,
            },
            timestamp: {
                validator: validation_1.dateValidator,
                initializer: () => new Date(),
            },
            delivered: {
                validator: validation_1.booleanValidator,
                readonly: true,
                initializer: s => !!s.logOnly
            },
            replyTo: {
                validator: validation_1.stringValidator,
                initializer: () => null,
            },
            threadId: {
                validator: validation_1.stringValidator,
                initializer: s => { var _a; return (_a = s.replyTo) !== null && _a !== void 0 ? _a : ''; },
                readonly: true,
            },
            source: {
                validator: validation_1.emailValidator,
                readonly: true,
            },
            openedAt: {
                validator: validation_1.dateValidator,
                readonly: true,
            },
            linkOpens: {
                validator: validation_1.numberToDateValidator,
                readonly: true,
                examples: [{ 0: new Date() }]
            },
            messageId: { validator: validation_1.stringValidator },
            inbound: {
                validator: validation_1.booleanValidator,
                initializer: () => false,
            },
            textEncoding: {
                validator: validation_1.emailEncodingValidator,
                readonly: true,
            },
            htmlEncoding: {
                validator: validation_1.emailEncodingValidator,
                readonly: true,
            },
            s3id: {
                validator: validation_1.stringValidator250,
                readonly: true,
            },
            readBy: { validator: validation_1.idStringToDateValidator },
            hiddenBy: { validator: validation_1.idStringToDateValidator },
            hiddenForAll: { validator: validation_1.booleanValidator },
            templateId: { validator: validation_1.mongoIdStringRequired },
            automationStepId: { validator: validation_1.mongoIdStringRequired },
            linkOpenTrackingIds: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
                initializer: () => [],
            },
            journeyContext: { validator: validation_1.journeyContextValidator },
            sendAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            isDraft: { validator: validation_1.booleanValidator },
            cc: { validator: validation_1.listOfStringsValidatorEmptyOk },
            fromEmailOverride: { validator: validation_1.stringValidator100 },
            ticketIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            alternateToAddress: { validator: validation_1.emailValidator },
            // staff-facing draft (may be AI-generated and unreviewed) — never expose it to the patient
            suggestedReply: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            suggestedReplyIsAIGenerated: { validator: validation_1.booleanValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            batchId: { validator: validation_1.stringValidator250 },
            isMarketing: { validator: validation_1.booleanValidator },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            canvasId: { validator: validation_1.stringValidator100 },
            discussionRoomId: { validator: validation_1.mongoIdStringRequired },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            calendarEventId: { validator: validation_1.mongoIdStringRequired },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        },
        customActions: {
            sync_integrations: {
                op: "custom", access: 'read', method: "post",
                name: 'Sync Integrations',
                path: '/sync-email-integrations',
                description: "Syncs email with external integrations (like Gmail) and returns any newly created messages",
                parameters: {
                    enduserEmail: { validator: validation_1.emailValidator, required: true },
                    allUsers: { validator: validation_1.booleanValidator },
                },
                returns: {
                    newEmails: { validator: 'emails', required: true },
                }
            },
            deliver_via_outlook: {
                op: "custom", access: 'create', method: "post",
                warnings: [
                    "Use Create Email instead, unless you want to avoid logging the message in Tellescope"
                ],
                name: 'Send Outlook Mail',
                path: '/deliver-email-via-outlook',
                description: "Sends an email via Outlook integration without creating a record in Tellescope",
                parameters: {
                    senderId: { validator: validation_1.stringValidator, required: true },
                    message: { validator: validation_1.stringValidator100000EmptyOkay, required: true },
                    replyId: { validator: validation_1.stringValidator1000Optional },
                    cc: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    timestamp: { validator: validation_1.stringValidator100, required: true },
                }
            },
            deliver_via_iterable: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Email via Iterable',
                path: '/emails/deliver-via-iterable',
                description: "Sends an email via Iterable",
                parameters: {
                    recipientEmail: { validator: validation_1.emailValidator, required: true },
                    campaignId: { validator: validation_1.stringValidator, required: true },
                },
                returns: {}
            },
            send_with_template: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Email via Template',
                path: '/emails/send-with-template',
                description: "Sends an email for a specific template on behalf of a user (senderId is user.id)",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    senderId: { validator: validation_1.mongoIdStringRequired, required: true },
                    templateId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: { email: { validator: 'email' } }
            },
            get_template_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Template Report',
                path: '/emails/template-report',
                description: "Builds a report showing Email details by template",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
        },
    },
    sms_messages: {
        info: {
            sideEffects: { create: [sideEffects.sendSMSMessages] },
        },
        publicActions: {
            leave_message: {
                op: "custom", access: 'create', method: "post",
                name: 'Leave Message',
                path: '/sms-messages/leave-message',
                description: "Leaves an SMS message submitted from a website page",
                parameters: {
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true },
                    fname: { validator: validation_1.nameValidator, required: true },
                    lname: { validator: validation_1.nameValidator, required: true },
                    phone: { validator: validation_1.phoneValidator, required: true },
                    message: { validator: validation_1.stringValidator5000, required: true },
                },
                returns: {},
            },
        },
        customActions: {
            send_with_template: {
                op: "custom", access: 'create', method: "post",
                name: 'Send SMS via Template',
                path: '/sms-messages/send-with-template',
                description: "Sends an sms for a specific template on behalf of a user (senderId is user.id)",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    senderId: { validator: validation_1.mongoIdStringRequired, required: true },
                    templateId: { validator: validation_1.mongoIdStringRequired, required: true },
                    fromNumber: { validator: validation_1.phoneValidator },
                },
                returns: { sms: { validator: 'sms_message' } }
            },
            send_message_as_user_notification: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Message as User Notification',
                path: '/sms-messages/send-message-as-user-notification',
                description: "Sends an SMS message as a user notification (e.g. for an upcoming calendar event)",
                parameters: {
                    to: { validator: validation_1.phoneValidator, required: true },
                    message: { validator: validation_1.stringValidator5000, required: true },
                },
                returns: { sms: { validator: 'sms_message' } }
            },
            get_number_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Number Report',
                path: '/sms-messages/number-report',
                description: "Builds a report showing sms details by organization and user phone numbers",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            get_template_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Template Report',
                path: '/sms-messages/template-report',
                description: "Builds a report showing sms details by template",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            send_message_to_number: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Message to Number',
                path: '/sms-messages/send-message-to-number',
                description: "Sends an SMS to the provided phone number, upserting an enduser if no match by phone",
                warnings: [
                    'message must be under 1200 characters',
                ],
                parameters: {
                    message: { validator: validation_1.stringValidator5000, required: true },
                    to: { validator: validation_1.phoneValidator, required: true }
                },
                returns: { enduser: { validator: 'enduser', required: true } },
            },
        },
        defaultActions: {
            create: {
                description: "Sends or logs an SMS message"
            }, createMany: {
                description: "Sends or logs multiple SMS message"
            },
            update: {}, read: {}, readMany: {}, delete: {}
        },
        enduserActions: { leave_message: {} },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Message must be non-empty",
                    evaluate: ({ message }, deps, _) => {
                        if (message === undefined)
                            return "message must not be blank";
                    }
                },
                {
                    explanation: "Phone number and phone consent must be set for enduser",
                    evaluate: ({ enduserPhoneNumber, enduserId, logOnly }, deps, _) => {
                        if (logOnly === true)
                            return;
                        const e = deps[enduserId !== null && enduserId !== void 0 ? enduserId : ''];
                        if (!e)
                            return; // not in cache, permit by default, likely during an update
                        if (!e.phone && !enduserPhoneNumber)
                            return "Missing phone";
                        // if (!e.phoneConsent) return "Missing phone consent"
                    }
                },
            ],
            access: [
                { type: 'filter', field: 'userId' },
            ]
        },
        fields: {
            ...BuiltInFields,
            hiddenFromTimeline: { validator: validation_1.booleanValidator },
            copyOf: { validator: validation_1.mongoIdStringRequired },
            relatedContactId: { validator: validation_1.mongoIdStringRequired },
            autoResolveToFrom: { validator: validation_1.booleanValidator },
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            logOnly: {
                validator: validation_1.booleanValidator,
                examples: [true],
                initializer: () => false,
            },
            templatedMessage: { validator: validation_1.stringValidator5000EmptyOkay },
            translations: { validator: validation_1.translationsValidator },
            message: {
                validator: validation_1.SMSMessageValidator,
                required: true,
                examples: ["Test message"],
                // updates should be allowed for drafts / unsent messages
                // updatesDisabled: true
            },
            linkOpens: {
                validator: validation_1.numberToDateValidator,
                readonly: true,
                examples: [{ 0: new Date() }]
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                // allow updates to support moving across profiles
                // updatesDisabled: true
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            userId: {
                validator: validation_1.mongoIdStringRequired,
                initializer: (a, s) => s.id,
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            inbound: {
                validator: validation_1.booleanValidator,
                initializer: () => false,
            },
            newThread: {
                validator: validation_1.booleanValidator,
                updatesDisabled: true,
            },
            delivered: {
                validator: validation_1.booleanValidator,
                readonly: true,
                initializer: s => !!s.logOnly
            },
            internalMessageId: {
                validator: validation_1.stringValidator250,
                readonly: true,
            },
            readBy: { validator: validation_1.idStringToDateValidator },
            hiddenBy: { validator: validation_1.idStringToDateValidator },
            hiddenForAll: { validator: validation_1.booleanValidator },
            templateId: { validator: validation_1.mongoIdStringRequired },
            automationStepId: { validator: validation_1.mongoIdStringRequired },
            linkOpenTrackingIds: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
                initializer: () => [],
            },
            journeyContext: { validator: validation_1.journeyContextValidator },
            sendAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            isDraft: { validator: validation_1.booleanValidator },
            timestamp: { validator: validation_1.dateValidator },
            ticketIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            // staff-facing draft (may be AI-generated and unreviewed) — never expose it to the patient
            suggestedReply: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            suggestedReplyIsAIGenerated: { validator: validation_1.booleanValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            phoneNumber: { validator: validation_1.stringValidatorOptionalEmptyOkay },
            enduserPhoneNumber: { validator: validation_1.phoneValidator },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            batchId: { validator: validation_1.stringValidator250 },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            canvasId: { validator: validation_1.stringValidator100 },
            discussionRoomId: { validator: validation_1.mongoIdStringRequired },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            calendarEventId: { validator: validation_1.mongoIdStringRequired },
            mediaURLs: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        },
    },
    chat_rooms: {
        info: {},
        constraints: {
            unique: [{ array: 'userIds' }, { array: 'enduserIds' }],
            relationship: [
                {
                    // Patient-initiated rooms targeting specific care-team staff (userIds) are an intended
                    // portal feature and are left unrestricted. An enduser may only add THEMSELVES to a room
                    // they create — they cannot add other patients (cross-patient PHI broadcast).
                    explanation: 'Endusers can only add their own id to enduserIds on chat rooms they create',
                    evaluate: (doc, _, session) => {
                        var _a;
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (((_a = doc.enduserIds) !== null && _a !== void 0 ? _a : []).some(id => id !== session.id))
                            return "enduserIds may only contain your own id for enduser session";
                    }
                },
                {
                    // Mute is per-user: one member's entry must never be writable by another, or by a
                    // whole-map replace that would erase everybody else's.
                    explanation: 'mutedBy may only contain the authenticated session\'s own id, and cannot be replaced wholesale',
                    evaluate: (doc, _, session, method, options) => {
                        var _a;
                        // the merged first argument always carries the existing map, so an update has to be
                        // judged on the raw updates; on create no updates are passed and the document IS the write
                        const mutedBy = method === 'update' ? (_a = options === null || options === void 0 ? void 0 : options.updates) === null || _a === void 0 ? void 0 : _a.mutedBy : doc.mutedBy;
                        if (mutedBy === undefined)
                            return;
                        if (options === null || options === void 0 ? void 0 : options.replaceObjectFields) {
                            return "mutedBy cannot be updated with replaceObjectFields, which would erase other users' mute state";
                        }
                        for (const id in mutedBy) {
                            if (id !== session.id)
                                return "mutedBy may only contain your own id";
                        }
                    }
                },
                {
                    // Integration webhooks (e.g. Beluga) route provider messages by source + externalId, so a
                    // patient must not choose the linkage of a room they create.
                    explanation: 'Endusers cannot set externalId on chat rooms',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.externalId !== undefined)
                            return "externalId cannot be set by endusers";
                    }
                },
                {
                    // aboutEnduserId marks a staff team chat about a patient, so only staff and API keys set it.
                    explanation: 'Endusers cannot set aboutEnduserId on chat rooms',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.aboutEnduserId !== undefined)
                            return "aboutEnduserId cannot be set by endusers";
                    }
                },
                {
                    // discussionRoomId links a record to its staff timeline discussion, so only staff and API keys set it.
                    explanation: 'Endusers cannot set discussionRoomId on chat rooms',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.discussionRoomId !== undefined)
                            return "discussionRoomId cannot be set by endusers";
                    }
                },
            ],
            access: [
                { type: 'filter', field: 'userIds' },
                { type: 'filter', field: 'enduserIds' },
            ]
        },
        fields: {
            ...BuiltInFields,
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            title: {
                validator: validation_1.stringValidator100,
            },
            numMessages: {
                validator: validation_1.nonNegNumberValidator,
                initializer: () => 0,
            },
            recentMessageSentAt: {
                validator: validation_1.nonNegNumberValidator,
            },
            type: {
                validator: validation_1.chatRoomTypeValidator,
                initializer: () => 'internal'
            },
            topic: {
                validator: validation_1.stringValidator5000, // long to support MP use case / custom topics
            },
            topicId: {
                validator: validation_1.stringValidator100,
            },
            description: {
                validator: validation_1.stringValidator250,
            },
            userIds: {
                validator: validation_1.listOfMongoIdStringValidatorEmptyOk,
                examples: [[constants_1.PLACEHOLDER_ID]],
                // required: true, // no longer required
                // add pull dependency for user deletion?
            },
            enduserIds: {
                validator: validation_1.listOfMongoIdStringValidatorEmptyOk,
                // add pull dependency for enduser deletion?
            },
            recentEnduserMessage: {
                validator: validation_1.stringValidator,
                readonly: true,
            },
            recentEnduserMessageSentAt: { validator: validation_1.nonNegNumberValidator },
            recentMessage: {
                validator: validation_1.stringValidator,
                initializer: () => '',
                readonly: true,
            },
            recentSender: {
                validator: validation_1.mongoIdStringRequired,
                initializer: () => '',
                readonly: true,
            },
            ticketId: {
                validator: validation_1.mongoIdStringRequired,
            },
            endedAt: {
                validator: validation_1.dateValidator,
            },
            tags: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
            },
            infoForUser: {
                validator: validation_1.chatRoomUserInfoValidator,
            },
            aboutEnduserId: {
                validator: validation_1.mongoIdStringRequired,
                enduserUpdatesDisabled: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            // Per-user mute for team chats: { [userId]: Date } when muted, '' when un-muted. An un-mute
            // writes '' instead of deleting the key so that the per-key $set a PATCH produces can never
            // clobber another member's concurrent mute. A session may only write its OWN key (see the
            // relationship constraint above), and the map is redacted from endusers.
            mutedBy: { validator: validation_1.idStringToDateValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            fields: { validator: validation_1.fieldsValidator },
            // chat_rooms is enduser-readable (see enduserActions + the enduserIds access filter below), so
            // this staff-facing draft must be redacted — a patient should never see an unsent reply.
            suggestedReply: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            suggestedReplyIsAIGenerated: { validator: validation_1.booleanValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            discussionRoomId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            identifier: { validator: validation_1.stringValidator100 },
            externalId: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true },
            emoji: { validator: validation_1.stringValidator100 },
            source: { validator: validation_1.stringValidator100 },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            groupMentions: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: { create: {}, read: {}, readMany: {}, display_info: {}, mark_read: {} },
        customActions: {
            mark_read: {
                op: "custom", access: 'update', method: "post",
                name: 'Mark Read',
                path: '/mark-chat-room-read',
                description: "Marks the conversation read by the authenticated user",
                parameters: { id: { validator: validation_1.mongoIdStringRequired, required: true } },
                returns: {
                    updated: { validator: 'Room' },
                } // add room eventually, when validator defined
            },
            display_info: {
                op: "custom", access: 'read', method: "get",
                name: 'Attendee display info',
                path: '/chat-room-display-info',
                description: "Returns an object which maps userIds/enduserIds to display information. Includes the roomId as the 'id' field.",
                parameters: { id: { validator: validation_1.mongoIdStringRequired, required: true } },
                returns: {
                    display_info: { validator: validation_1.meetingDisplayInfoValidator, required: true },
                    id: { validator: validation_1.mongoIdStringRequired },
                }
            },
            send_healthie_chat: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Healthie Chat',
                path: '/chat-rooms/send-healthie-chat',
                description: "Marks the conversation read by the authenticated user",
                parameters: {
                    identifier: { validator: validation_1.stringValidator100, required: true },
                    templateId: { validator: validation_1.mongoIdStringRequired, required: true },
                    includeCareTeam: { validator: validation_1.booleanValidator, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    journeyId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    room: { validator: 'Room' },
                } // add room eventually, when validator defined
            },
            load_team_chat: {
                op: "custom", access: 'read', method: "get",
                name: 'Load Team Chat',
                path: '/chat-rooms/load-team-chat',
                description: "Loads team chat rooms with server-side filtering for rooms where the user is creator, in userIds, or on care team for aboutEnduserId",
                parameters: {
                    lastUpdatedAt: {
                        validator: validation_1.dateValidatorOptional,
                        description: "Keyset cursor: returns rooms whose most recent message is strictly older than this. Pass the recentMessageSentAt of the last room in the previous page. Defaults to now.",
                    },
                    limit: { validator: validation_1.nonNegNumberValidator },
                    showClosed: { validator: validation_1.booleanValidatorOptional },
                    showMuted: {
                        validator: validation_1.booleanValidatorOptional,
                        description: "When true, also returns rooms the authenticated user has muted. Muted rooms are excluded by default.",
                    },
                    mdbFilter: {
                        validator: validation_1.objectAnyFieldsAnyValuesValidator,
                        description: "A MongoDB filter over chat rooms, applied in addition to the rooms the authenticated user can access and to the other parameters: it can narrow the result, never widen it. Fields redacted for the caller and the $where, $expr, $function and $accumulator operators are rejected with a 400.",
                    },
                    search: {
                        validator: validation_1.stringValidator100,
                        description: "Case-insensitive text search of at most 100 characters; a longer value is rejected with a 400. Matches the room's title, description and most recent message, the names of the users in userIds, and the name of the aboutEnduserId patient when the caller can read that patient's record. A query of 2 to 6 words also matches a person when every word is in their first or last name; a longer query matches a person only as a whole phrase. Regex special characters are removed, and a query of fewer than 3 remaining characters is ignored. Each name lookup resolves at most 25,000 records, beyond which matches are truncated. A search is an unindexed pattern match, so clients should debounce input. Results keep the same ordering and paging as an unfiltered load.",
                    },
                },
                returns: {
                    chat_rooms: { validator: 'chat_rooms' },
                    endusers: { validator: 'endusers' },
                }
            },
        },
    },
    chats: {
        info: {
            name: 'ChatMessages',
            description: "Messages between users in a given Chat Room",
            sideEffects: {
                create: [sideEffects.updateChatroomCache]
            }
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    // canvasId links a message to a Canvas record; a patient must not choose that linkage.
                    explanation: 'Endusers cannot set canvasId on messages',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.canvasId !== undefined)
                            return "canvasId cannot be set by endusers";
                    }
                },
            ],
            access: [{ type: 'dependency', foreignModel: 'chat_rooms', foreignField: '_id', accessField: 'roomId' }]
        },
        defaultActions: { create: {}, update: {}, read: {}, readMany: {}, delete: {} }, // avoid createMany for now
        readFilter: {
        // roomId: { required: true },
        },
        enduserActions: { create: {}, read: {}, readMany: {} },
        customActions: {},
        fields: {
            ...BuiltInFields,
            journeyId: { validator: validation_1.mongoIdStringRequired, enduserCreateDisabled: true },
            roomId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                updatesDisabled: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['chat_rooms'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            linkOpens: {
                validator: validation_1.numberToDateValidator,
                readonly: true,
                examples: [{ 0: new Date() }]
            },
            senderId: {
                validator: validation_1.mongoIdStringRequired,
                // if changing readonly to false, need to update side effect for track_chats_timestamp
                // readonly: true, // create a separate endpoint for storing enduser chats
                initializer: (a, s) => s.id,
                enduserCreateDisabled: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['users', 'endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            userId: {
                validator: validation_1.mongoIdStringRequired,
                // don't use initializer to avoid setting userId by Admin API caller
                // initializer: (a, s) => s.type === 'user' ? s.id : undefined,
                enduserCreateDisabled: true,
            },
            message: {
                validator: validation_1.stringValidator5000,
                required: true,
                examples: ["Message"]
            },
            html: { validator: validation_1.stringValidator5000 },
            replyId: {
                validator: validation_1.mongoIdStringRequired,
                updatesDisabled: true,
                dependencies: [{
                        dependsOn: ['chats'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            readBy: { validator: validation_1.idStringToDateValidator, enduserCreateDisabled: true },
            hiddenBy: { validator: validation_1.idStringToDateValidator, enduserCreateDisabled: true },
            hiddenForAll: { validator: validation_1.booleanValidator, enduserCreateDisabled: true },
            attachments: {
                validator: validation_1.listOfChatAttachmentsValidator,
            },
            templateId: { validator: validation_1.mongoIdStringRequired, enduserCreateDisabled: true },
            automationStepId: { validator: validation_1.mongoIdStringRequired, enduserCreateDisabled: true },
            linkOpenTrackingIds: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
                initializer: () => [],
            },
            timestamp: { validator: validation_1.dateValidator, enduserCreateDisabled: true },
            ticketIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            enduserId: {
                validator: validation_1.mongoIdStringOptional,
                initializer: (_, s) => s.type === 'enduser' ? s.id : undefined,
                enduserCreateDisabled: true,
            },
            mentions: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
            canvasId: { validator: validation_1.stringValidator100 },
            quote: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.stringValidator5000OptionalEmptyOkay) },
            sendAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, enduserCreateDisabled: true },
            isDraft: { validator: validation_1.booleanValidator, enduserCreateDisabled: true },
            source: { validator: validation_1.stringValidator100 },
        },
    },
    users: {
        info: {
            description: "Used to represent your team member accounts. See Endusers for representing patients and other types of stakeholders.",
        },
        constraints: {
            unique: ['username'],
            globalUnique: ['email', 'phone'],
            relationship: [
                {
                    explanation: "Only admin users can set the admin role",
                    evaluate: ({ _id }, deps, session, type, { updates }) => {
                        var _a, _b;
                        // NOTE: this self-exception is NOT a privilege-escalation hole.
                        // It looks like a non-admin could self-promote by updating their own record, but the
                        // "Only admin users can update user roles" constraint below (which has NO self-exception)
                        // runs in this same AND-evaluated array and rejects ANY non-admin update that includes
                        // `roles`. validateRelationshipConstraints throws on the FIRST evaluator returning a string,
                        // so a non-admin self-update with `roles` is blocked there regardless of this branch.
                        // An Admin self-updating passes that constraint via its Admin check, so this branch is
                        // redundant-but-safe. Regression: sdk/src/tests/api_tests/security/self-admin-role-assignment.test.ts
                        if (_id && _id.toString() === session.id)
                            return;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return;
                        if ((_b = updates === null || updates === void 0 ? void 0 : updates.roles) === null || _b === void 0 ? void 0 : _b.includes("Admin"))
                            return "Only Admin users can assign the Admin role";
                    }
                },
                // unnecessary now do to other restrictions, should just be controlled by users.update access permission
                // remove to allow non-admin to update other users' availabilities, for example
                // {
                //   explanation: "Only admin users can update others' profiles",
                //   evaluate: ({ _id }, _, session) => {
                //     if (_id && _id.toString() === session.id) return
                //     if ((session as UserSession)?.roles?.includes('Admin')) return
                //     return "Only admin users can update others' profiles"
                //   }
                // }, 
                {
                    explanation: "Only admin users can update tags when accessTags is enabled",
                    evaluate: ({ _id }, _, session, method, { updates }) => {
                        var _a;
                        // editing a user's tags is a privilege-escalation vector whenever tags gate visibility:
                        // enduser access tags (eat) OR resource access tags (erat). Skip only when neither is enabled.
                        if (session.type === 'user' && !session.eat && !(session === null || session === void 0 ? void 0 : session.erat))
                            return; // neither access-tags feature enabled
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return;
                        if (method === 'create')
                            return;
                        if (!(updates === null || updates === void 0 ? void 0 : updates.tags))
                            return;
                        return "Only admin users can update tags when accessTags is enabled";
                    }
                },
                {
                    explanation: "Only admin users can update user email",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.email) === undefined)
                            return; // refused whenever the key is present
                        return "Only admin users can update user email";
                    }
                },
                {
                    explanation: "Only admin users can update user roles",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if (!(updates === null || updates === void 0 ? void 0 : updates.roles))
                            return; // roles not provided (empty array is blocked by validator)
                        return "Only admin users can update user roles";
                    }
                },
                {
                    explanation: "Only admin users can update user lockouts",
                    evaluate: ({ _id }, _, session, method, { updates }) => {
                        var _a;
                        if ((updates === null || updates === void 0 ? void 0 : updates.lockedOutUntil) !== undefined && session.id === (_id === null || _id === void 0 ? void 0 : _id.toString())) {
                            return "Users cannot update own lock status";
                        }
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.lockedOutUntil) === undefined)
                            return; // not provided
                        return "Only admin users can update user lockouts";
                    }
                },
                {
                    explanation: "Only admin users can expire user sessions",
                    evaluate: ({}, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.invalidateSessionsBefore) === undefined)
                            return; // not provided
                        return "Only admin users can expire user sessions";
                    }
                },
                {
                    // an expiry that could move backwards would un-expire tokens an admin had already revoked
                    explanation: 'invalidateSessionsBefore can only be set forward in time, never backwards',
                    evaluate: (_v, _deps, _session, method, { updates, original }) => {
                        // Deliberately `=== undefined` and NOT a truthiness check. Fields are validated with
                        // isOptional (modules/routing.ts createDefaultEndpoints), and build_validator returns ''
                        // unchanged for an empty string before any date coercion — so
                        // `invalidateSessionsBefore: ""` would otherwise store a falsy value that passes a
                        // truthiness guard here AND makes the is_logged_in comparison skip entirely, silently
                        // restoring every token the admin had just revoked. dateValidator likewise lets an
                        // unparseable string through as an Invalid Date, which is truthy but compares false
                        // against everything — the same bypass by another route.
                        // Scope: UPDATES only. modules/routing.ts passes no `updates` on create (it calls
                        // validateRelationshipConstraints with `'create', {}`), so this returns on the line
                        // below for a create and an invalid value there is not caught here. That is tolerable —
                        // it is admin-only, affects a brand-new account with no tokens, and the next valid
                        // update overwrites it — but it is not a guarantee this constraint makes.
                        // Regression: sdk/src/tests/api_tests/user_session_invalidation.test.ts check 4b.
                        if ((updates === null || updates === void 0 ? void 0 : updates.invalidateSessionsBefore) === undefined)
                            return;
                        const next = new Date(updates.invalidateSessionsBefore);
                        if (isNaN(next.getTime()))
                            return "invalidateSessionsBefore must be a valid date";
                        if (method === 'create')
                            return; // nothing to compare against
                        const orig = original;
                        if (!(orig === null || orig === void 0 ? void 0 : orig.invalidateSessionsBefore))
                            return;
                        if (next < new Date(orig.invalidateSessionsBefore)) {
                            return "invalidateSessionsBefore can only be set forward in time";
                        }
                    }
                },
                {
                    explanation: "Only admin users can update failed login attempts",
                    evaluate: ({ _id }, _, session, method, { updates }) => {
                        var _a;
                        if ((updates === null || updates === void 0 ? void 0 : updates.failedLoginAttempts) !== undefined && session.id === (_id === null || _id === void 0 ? void 0 : _id.toString())) {
                            return "Users cannot update own failed login attempts";
                        }
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.failedLoginAttempts) === undefined)
                            return; // not provided
                        return "Only admin users can update failed login attempts";
                    }
                },
                {
                    explanation: "Only admin users can update elationUserId",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.elationUserId) === undefined)
                            return; // refused whenever the key is present
                        return "Only admin users can update elationUserId";
                    }
                },
                {
                    explanation: "Only admin users can update doseSpotUserId",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.doseSpotUserId) === undefined)
                            return; // refused whenever the key is present
                        return "Only admin users can update doseSpotUserId";
                    }
                },
                {
                    explanation: "Only admin users can update scriptSurePrescriberId",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if ((updates === null || updates === void 0 ? void 0 : updates.scriptSurePrescriberId) === undefined)
                            return; // refused whenever the key is present
                        return "Only admin users can update scriptSurePrescriberId";
                    }
                },
                {
                    explanation: "Only admin users can update requireSSO",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if (!(updates === null || updates === void 0 ? void 0 : updates.requireSSO))
                            return; // requireSSO not provided
                        return "Only admin users can update requireSSO";
                    }
                },
                {
                    explanation: "Only admin users can update switchOnly",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        // `=== undefined` rather than a truthiness check: switchOnly is a boolean, so
                        // `switchOnly: false` (the value that unlocks password login on a switch-only
                        // account) must be caught too.
                        if ((updates === null || updates === void 0 ? void 0 : updates.switchOnly) === undefined)
                            return; // switchOnly not provided
                        return "Only admin users can update switchOnly";
                    }
                },
                {
                    explanation: "Only admin users can update allowedMFAMethods",
                    evaluate: ({ roles }, _, session, method, { updates }) => {
                        var _a;
                        if ((_a = session === null || session === void 0 ? void 0 : session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin'))
                            return; // admin can do this
                        if (method === 'create')
                            return; // create already admin restricted
                        if (!(updates === null || updates === void 0 ? void 0 : updates.allowedMFAMethods))
                            return; // allowedMFAMethods not provided
                        return "Only admin users can update allowedMFAMethods";
                    }
                },
                {
                    explanation: "User organizationIds are readonly",
                    evaluate: ({}, _, session, method, { updates }) => {
                        if (method === 'create')
                            return; // only concerned with updates
                        if (!(updates === null || updates === void 0 ? void 0 : updates.organizationIds))
                            return;
                        return "User organizationIds are readonly";
                    }
                },
                {
                    explanation: "linkedAccountAccess mutations are constrained to the owner with allowlisted transitions",
                    evaluate: (record, _, session, method, { updates, original }) => {
                        var _a, _b;
                        var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
                        if (!updates || !('linkedAccountAccess' in updates))
                            return;
                        if (method === 'create') {
                            if (updates.linkedAccountAccess && updates.linkedAccountAccess.length > 0) {
                                return "linkedAccountAccess cannot be set on user creation";
                            }
                            return;
                        }
                        // Grant management is reserved to the actor's own session. From a switched session
                        // (session.actorUserId set), even targeting the proxy identity's own record is rejected —
                        // otherwise A-as-B could self-approve other pending requests on B, or delete B's existing
                        // grants and silently revoke other grantees.
                        if (session.actorUserId) {
                            return "Cannot update linkedAccountAccess from a switched session";
                        }
                        // self-update only — record carries the post-merge updated document; original is the prior state.
                        const ownerId = (_d = (_c = (_a = record._id) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _c !== void 0 ? _c : (_b = original === null || original === void 0 ? void 0 : original._id) === null || _b === void 0 ? void 0 : _b.toString()) !== null && _d !== void 0 ? _d : original === null || original === void 0 ? void 0 : original.id;
                        if (!(ownerId && ownerId === session.id)) {
                            return "Only the account owner can update linkedAccountAccess";
                        }
                        const oldEntries = (_e = original === null || original === void 0 ? void 0 : original.linkedAccountAccess) !== null && _e !== void 0 ? _e : [];
                        const newEntries = (_f = updates.linkedAccountAccess) !== null && _f !== void 0 ? _f : [];
                        for (const newEntry of newEntries) {
                            const oldMatch = oldEntries.find(e => e.userId === newEntry.userId);
                            if (!oldMatch) {
                                return "Cannot add entries to linkedAccountAccess via direct update; use request_linked_account_access";
                            }
                            if (newEntry.email !== oldMatch.email)
                                return "linkedAccountAccess entry email is immutable";
                            if (((_g = newEntry.fname) !== null && _g !== void 0 ? _g : null) !== ((_h = oldMatch.fname) !== null && _h !== void 0 ? _h : null))
                                return "linkedAccountAccess entry fname is immutable";
                            if (((_j = newEntry.lname) !== null && _j !== void 0 ? _j : null) !== ((_k = oldMatch.lname) !== null && _k !== void 0 ? _k : null))
                                return "linkedAccountAccess entry lname is immutable";
                            if (((_l = newEntry.orgName) !== null && _l !== void 0 ? _l : null) !== ((_m = oldMatch.orgName) !== null && _m !== void 0 ? _m : null))
                                return "linkedAccountAccess entry orgName is immutable";
                            if (new Date(newEntry.createdAt).getTime() !== new Date(oldMatch.createdAt).getTime())
                                return "linkedAccountAccess entry createdAt is immutable";
                            // requestExpiresAt is absent on admin pre-granted entries (invite_user). Compare
                            // through null rather than through `new Date(undefined)`, whose NaN !== NaN would
                            // report every untouched pre-granted entry as mutated — which would block the owner
                            // from accepting any later pending request, since that PATCH re-sends the whole array.
                            const newExpires = newEntry.requestExpiresAt ? new Date(newEntry.requestExpiresAt).getTime() : null;
                            const oldExpires = oldMatch.requestExpiresAt ? new Date(oldMatch.requestExpiresAt).getTime() : null;
                            if (newExpires !== oldExpires)
                                return "linkedAccountAccess entry requestExpiresAt is immutable";
                            if (newEntry.status !== oldMatch.status) {
                                if (!(oldMatch.status === 'pending' && newEntry.status === 'accepted')) {
                                    return "linkedAccountAccess status can only transition from pending to accepted";
                                }
                                // Reject approval of an expired pending request — owner must wait for the requester
                                // to re-issue. requestExpiresAt is immutable per the rule above; the only way for a
                                // pending entry to refresh is request_linked_account_access replacing the expired entry.
                                if (oldExpires !== null && oldExpires < Date.now()) {
                                    return "linkedAccountAccess request has expired and cannot be approved; requester must re-request";
                                }
                            }
                        }
                        return;
                    }
                },
                {
                    explanation: "Legacy accountAccessGrantedTo field is no longer accepted",
                    evaluate: (_, __, ___, ____, { updates }) => {
                        if (updates && 'accountAccessGrantedTo' in updates) {
                            return "accountAccessGrantedTo has been replaced by linkedAccountAccess";
                        }
                        return;
                    }
                },
                {
                    explanation: "AI credit fields on a user are Tellescope super admin only",
                    // Modeled on the organizations 'Subscription date, period, and feature enablement cannot
                    // be updated' constraint: key on PRESENCE, never truthiness. An update field validates
                    // with isOptional, so `creditCount: 0` / `disableOrganizationCreditFallback: false`
                    // reach here as falsy values — a truthiness check would let an org admin zero a balance
                    // or switch the no-fallback flag off, which is exactly the escalation this guards.
                    //
                    // `create` is covered too (unlike most users constraints, which return early on it):
                    // users.create is admin-only, not super-admin-only, so without this an org admin could
                    // mint credits on a brand new user. On create `options.updates` is not populated
                    // (routing.ts passes `{}`), so the built document is what has to be inspected.
                    evaluate: (document, _, session, method, { updates }) => {
                        const touched = (method === 'create'
                            ? SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS.some(f => (document === null || document === void 0 ? void 0 : document[f]) !== undefined)
                            : SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS.some(f => f in (updates !== null && updates !== void 0 ? updates : {})));
                        if (!touched)
                            return; // not changing
                        if (session.type === 'enduser')
                            return SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS_MESSAGE;
                        if (!session.isa)
                            return SUPER_ADMIN_ONLY_USER_CREDIT_FIELDS_MESSAGE;
                    }
                },
            ],
        },
        defaultActions: {
            create: { adminOnly: true }, createMany: { adminOnly: true }, delete: { adminOnly: true },
            read: {}, readMany: {}, update: { description: "Users can only be updated by self or an organization admin" }
        },
        enduserActions: { display_info: {}, read: {}, readMany: {} },
        customActions: {
            invite_user: {
                op: "custom", access: 'create', method: "post",
                name: 'Invite User',
                path: '/invite-user-to-organization',
                description: "Invites a user to register for the given (sub)-organization",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true },
                    fname: { validator: validation_1.nameValidator, required: true },
                    lname: { validator: validation_1.nameValidator, required: true },
                    internalDisplayName: { validator: validation_1.stringValidatorOptionalEmptyOkay },
                    organizationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    role: { validator: validation_1.stringValidator },
                    tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    // Admin-only options (both enforced inside the handler — invite_user is deliberately
                    // not adminOnly, so that anyone with users.create access can still send a plain invite).
                    // skipInviteEmail creates the account with no invite email, no invite code, and
                    // switchOnly: true — it is only accepted alongside a non-empty linkedAccountAccessFor,
                    // which pre-grants linked-account (switch-in) access to the named, already-registered
                    // users. Emails that don't resolve to an eligible grantee are dropped silently.
                    skipInviteEmail: { validator: validation_1.booleanValidatorOptional },
                    linkedAccountAccessFor: { validator: validation_1.listOfEmailsValidatorUniqueOptionalOrEmptyOkay },
                },
                returns: {
                    created: { validator: 'user', required: true },
                }
            },
            send_invitation_to_existing: {
                op: "custom", access: 'create', method: "post",
                name: 'Invite user to join organization',
                path: '/invite-existing-user-to-organization',
                description: "Invites a user to join the current (sub)organization",
                parameters: { userId: { validator: validation_1.mongoIdStringRequired, required: true } },
                returns: {},
            },
            generate_auth_token: {
                op: "custom", access: 'create', method: "get",
                adminOnly: true,
                name: 'Generate authToken (Admin Only)',
                path: '/generate-auth-token',
                description: "Generates an authToken for a user or enduser. Useful for integrating a 3rd-party authentication process.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired },
                    externalId: { validator: validation_1.stringValidator250 },
                    email: { validator: validation_1.emailValidator },
                    phone: { validator: validation_1.phoneValidator },
                    durationInSeconds: { validator: validation_1.nonNegNumberValidator },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator100, required: true },
                    enduser: { validator: 'enduser', required: false },
                    user: { validator: 'user', required: false },
                },
            },
            display_info: {
                op: "custom", access: 'read', method: "get",
                name: 'User Display Info',
                path: '/user-display-info',
                description: "Gets display info for users, accessible by endusers",
                parameters: {},
                returns: {
                    validator: validation_1.listOfDisplayNameInfo
                },
            },
            refresh_session: {
                op: "custom", access: 'update', method: "post",
                name: 'Refresh user authentication',
                path: '/refresh-session',
                description: "When called by an authenticated user, generates a new session. By default the new session keeps the duration of the current one. Pass expirationInSeconds to set the new session's duration instead (at most 72 hours; larger values are reduced to 72 hours).",
                parameters: {
                    invalidatePreviousToken: { validator: validation_1.booleanValidator },
                    expirationInSeconds: { validator: validation_1.positiveNumberValidator },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user' },
                } // add enduser eventually, when validator defined
            },
            configure_MFA: {
                op: "custom", access: 'update', method: "post",
                name: 'Configure MFA',
                path: '/users/configure-mfa',
                description: "Configures MFA (or removes it, when allowed by an organization). When the account already has an MFA method, removing one requires `code`: a current authenticator code, emailed code or recovery code, which is used up.",
                parameters: {
                    disable: { validator: validation_1.booleanValidator },
                    method: { validator: (0, validation_1.exactMatchValidator)(['email', 'authenticator']) },
                    code: { validator: validation_1.stringValidator100 },
                },
                returns: {
                    recoveryCodes: { validator: validation_1.listOfStringsValidator, required: true },
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                }
            },
            begin_TOTP_configuration: {
                op: "custom", access: 'update', method: "post",
                name: 'Begin TOTP Configuration',
                path: '/users/begin-totp-configuration',
                description: "Begins authenticator-app (TOTP) MFA enrollment, returning the otpauth URL and secret to display. When the account already has an MFA method, requires `code`: a current authenticator code, emailed code or recovery code, which is used up.",
                parameters: {
                    code: { validator: validation_1.stringValidator100 },
                },
                returns: {
                    otpauthURL: { validator: validation_1.stringValidator, required: true },
                    secret: { validator: validation_1.stringValidator, required: true },
                }
            },
            confirm_TOTP_configuration: {
                op: "custom", access: 'update', method: "post",
                name: 'Confirm TOTP Configuration',
                path: '/users/confirm-totp-configuration',
                description: "Completes authenticator-app (TOTP) MFA enrollment by verifying a code from the authenticator app",
                parameters: {
                    code: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {
                    recoveryCodes: { validator: validation_1.listOfStringsValidator, required: true },
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                }
            },
            generate_MFA_challenge: {
                op: "custom", access: 'update', method: "post",
                name: 'Generate MFA Challenge',
                path: '/users/generate-mfa-challenge',
                description: "Begins the MFA verification process, e.g. by sending an email with a code",
                parameters: {
                    method: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {}
            },
            submit_MFA_challenge: {
                op: "custom", access: 'update', method: "post",
                name: 'Submit MFA Challenge',
                path: '/users/submit-mfa-challenge',
                description: "Completes the MFA verification process and generates a new auth token",
                parameters: {
                    code: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                }
            },
            get_engagement_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Engagement Report',
                path: '/users/get-engagement-report',
                description: "Gets a report on engagement by care team",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                    excludeAutomated: { validator: validation_1.booleanValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true },
                }
            },
            configure_inbox: {
                op: "custom", access: 'update', method: "post",
                name: 'Configure Inbox',
                path: '/users/configure-inbox',
                description: "Configured inbox to support built-in email server",
                parameters: {
                    username: { validator: validation_1.subdomainValidator, required: true },
                    fname: { validator: validation_1.nameValidator, required: true },
                    lname: { validator: validation_1.nameValidator, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            consent: {
                op: "custom", access: 'update', method: "patch",
                name: 'Consent to ToS / Privacy Policy',
                path: '/users/consent',
                description: "Stores consents",
                parameters: {
                    termsVersion: { validator: validation_1.stringValidator, required: true }
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            get_users_for_groups: {
                op: "custom", access: 'read', method: "get",
                name: 'Get userIds for Group',
                path: '/users/group',
                description: "Loads all user ids for a given group",
                parameters: {
                    groups: { validator: validation_1.listOfStringsValidator, required: true }
                },
                returns: {
                    userIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                },
            },
            play_phone_message: {
                op: "custom", access: 'create', method: "post",
                name: 'Play Phone Message',
                path: '/users/play-phone-message',
                description: "Calls the user and plays a recorded message",
                parameters: {
                    userId: { validator: validation_1.mongoIdStringRequired, required: true },
                    message: { validator: validation_1.stringValidator5000, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    journeyContext: { validator: validation_1.journeyContextValidator },
                },
                returns: {},
            },
            get_linked_accounts: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Linked Accounts',
                path: '/users/linked-accounts',
                description: "Returns accounts that have granted access to the caller",
                parameters: {},
                returns: {
                    linkedAccounts: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true },
                },
            },
            switch_account: {
                op: "custom", access: 'update', method: "post",
                name: 'Switch Account',
                path: '/users/switch-account',
                description: "Switches the current session to a target account that has granted access",
                parameters: {
                    targetUserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            request_linked_account_access: {
                op: "custom", access: 'update', method: "post",
                name: 'Request Linked Account Access',
                path: '/users/request-linked-account-access',
                description: "Requests linked-account access from another user identified by email; the target user must accept before the requester can switch into the account",
                parameters: {
                    targetEmail: { validator: validation_1.emailValidator, required: true },
                },
                returns: {},
            },
        },
        publicActions: {
            begin_sso: {
                op: "custom", access: 'read', method: "post",
                name: 'Begin SSO',
                path: '/users/begin-sso',
                description: "Begins an SSO login process for a specific user",
                parameters: {
                    provider: { validator: validation_1.stringValidator, required: true },
                    configurationId: { validator: validation_1.mongoIdStringRequired },
                    redirectUrl: { validator: validation_1.stringValidator },
                },
                returns: {
                    url: { validator: validation_1.stringValidator, required: true },
                },
            },
            complete_sso: {
                op: "custom", access: 'read', method: "post",
                name: 'Complete SSO',
                path: '/users/complete-SSO',
                description: "For a valid token generated by SSO, authenticate",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            register: {
                op: "custom", access: 'create', method: "post",
                name: 'Register',
                path: '/users/register',
                description: "Registers a new account",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true },
                    password: { validator: validation_1.stringValidator100, required: true },
                    termsVersion: { validator: validation_1.stringValidator100, required: true },
                    inviteCode: { validator: validation_1.stringValidator1000 },
                    // shared code for self-service signup, required unless inviteCode is given - see
                    // api/modules/registration_code.ts
                    registrationCode: { validator: validation_1.stringValidator1000 },
                },
                returns: {},
            },
            login: {
                op: "custom", access: 'update', method: "post",
                name: 'Login',
                path: '/users/login',
                description: "Login with email and password",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true },
                    password: { validator: validation_1.stringValidator100, required: true },
                    expirationInSeconds: { validator: validation_1.numberValidator }
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            login_with_google: {
                op: "custom", access: 'update', method: "post",
                name: 'Login with Google',
                path: '/users/login-google',
                description: "Login with Google",
                parameters: {
                    jwt: { validator: validation_1.stringValidator25000, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
            request_password_reset: {
                op: "custom", access: 'update', method: "post",
                name: 'Request Password Reset',
                path: '/request-password-reset',
                description: "Sends a password reset email",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true }
                },
                returns: {},
            },
            reset_password: {
                op: "custom", access: 'update', method: "post",
                name: 'Reset Password',
                path: '/reset-password',
                description: "For a code generated by request-password-reset, sets a new password",
                parameters: {
                    resetToken: { validator: validation_1.stringValidator250, required: true },
                    newPassword: { validator: validation_1.passwordValidator, required: true },
                },
                returns: {},
            },
            submit_email_verification: {
                op: "custom", access: 'update', method: "post",
                name: 'Submit Email Verification',
                path: '/users/submit-email-verification',
                description: "Verifies a user's email address",
                parameters: {
                    email: { validator: validation_1.emailValidator, required: true },
                    code: { validator: validation_1.stringValidator1000, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    user: { validator: 'user', required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            billingTags: { validator: validation_1.labeledFieldsValidator, redactions: ['enduser'] },
            defaultLocationId: { validator: validation_1.mongoIdStringRequired, redactions: ['enduser'] },
            email: {
                validator: validation_1.emailValidator,
                required: true,
                updatesDisabled: true,
                examples: ['test@tellescope.com'],
                redactions: ['enduser'],
            },
            phone: {
                validator: validation_1.phoneValidator,
                redactions: ['enduser'],
            },
            fields: {
                validator: validation_1.fieldsValidator,
                redactions: ['enduser'],
            },
            unredactedFields: {
                validator: validation_1.fieldsValidator,
            },
            username: {
                validator: validation_1.subdomainValidator,
                readonly: true, // able to set once, then not change (for now, due to email configuration)
                redactions: ['enduser'],
            },
            externalId: {
                validator: validation_1.stringValidator250,
                redactions: ['enduser'],
            },
            fname: { validator: validation_1.nameValidator, },
            lname: { validator: validation_1.nameValidator, },
            displayName: { validator: validation_1.stringValidatorOptionalEmptyOkay }, // enduser-facing
            internalDisplayName: { validator: validation_1.stringValidator100, redactions: ['enduser'] }, // internal-facing
            suffixes: { validator: validation_1.listOfStringsValidatorEmptyOk },
            organization: {
                validator: validation_1.mongoIdStringRequired,
                updatesDisabled: true,
                redactions: ['enduser'],
            },
            orgEmail: {
                validator: validation_1.emailValidator,
                readonly: true, // able to set once, then not change (for now, due to email configuration)
                redactions: ['enduser'],
            },
            pauboxEmail: {
                validator: validation_1.emailValidator,
                redactions: ['enduser'],
            },
            accountType: {
                validator: validation_1.stringValidator,
                readonly: true,
                redactions: ['enduser'],
            },
            roles: {
                validator: validation_1.listOfStringsValidator, // important that this doesn't allow empty roles (would grant default permissions which may be higher)
                // unredacted March 1, 2024 -- useful for filtering scheduling and/or care team display for enduser by role
                // redactions: ['enduser'],
            },
            acknowledgedIntegrations: { validator: validation_1.dateValidator, redactions: ['enduser'] },
            disableIncomingPhoneCalls: { validator: validation_1.booleanValidator, redactions: ['enduser'] },
            skills: {
                validator: validation_1.listOfStringsValidatorEmptyOk,
                redactions: ['enduser'],
            },
            careTeamRole: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            verifiedEmail: {
                updatesDisabled: true, // allow it to be set on creation by admin via API to streamline SSO support
                validator: validation_1.booleanValidator,
                redactions: ['enduser'],
            },
            hashedPass: {
                validator: validation_1.stringValidator,
                readonly: true, // update via separate password reset function
                redactions: ['all'],
            },
            hashedInviteCode: { validator: validation_1.stringValidator100, readonly: true, redactions: ['all'] },
            notificationPreferences: {
                validator: validation_1.notificationPreferencesValidator,
                redactions: ['enduser'],
            },
            portalSettings: {
                validator: validation_1.userPortalSettingsValidator,
            },
            preferences: {
                validator: validation_1.userPreferencesValidator,
                redactions: ['enduser'], // frontend-only settings; endusers have no business reading them
            },
            notificationEmailsDisabled: { validator: validation_1.booleanValidator, redactions: ['enduser'] },
            // Per-user AI credit balance, same unit as organizations.creditCount. Deliberately NOT
            // `readonly: true` (which organizations.creditCount uses): a super admin has to be able to
            // top it up and zero it repeatedly, and readonly would lock them out too. Writes are gated
            // by the 'AI credit fields on a user are Tellescope super admin only' relationship
            // constraint above instead.
            creditCount: {
                validator: validation_1.numberValidator,
                redactions: ['enduser'],
            },
            disableOrganizationCreditFallback: {
                validator: validation_1.booleanValidator,
                redactions: ['enduser'],
            },
            avatar: {
                validator: validation_1.stringValidator1000,
                // BUG: This dependency is disabled because handleDeletionForDependencies queries
                // by file._id instead of file.secureName (the dependencyField is ignored).
                // Fixing would require: 1) updating the delete handler to use dependencyField,
                // 2) adding an index on { businessId: 1, avatar: 1 } for users collection.
                // Not worth supporting for now since avatar file deletion is rare.
                // dependencies: [
                //   {
                //     dependsOn: ['files'],
                //     dependencyField: 'secureName',
                //     relationship: 'foreignKey',
                //     onDependencyDelete: 'unset',
                //   },
                // ]
            },
            credentialedStates: {
                validator: validation_1.stateCredentialsValidator,
            },
            timezone: { validator: validation_1.timezoneValidator, redactions: ['enduser'] },
            weeklyAvailabilities: { validator: validation_1.weeklyAvailabilitiesValidator, redactions: ['enduser'] },
            calendarEventLimits: { validator: validation_1.calendarEventLimitsValidator, redactions: ['enduser'] },
            autoReplyEnabled: { validator: validation_1.booleanValidatorOptional, redactions: ['enduser'] },
            pushNotificationIosTokens: { validator: validation_1.listOfStringsValidatorEmptyOk, redactions: ['enduser'] },
            pushNotificationFirebaseTokens: { validator: validation_1.listOfStringsValidatorEmptyOk, redactions: ['enduser'] },
            callRouting: { validator: validation_1.userCallRoutingBehaviorValidator, redactions: ['enduser'] },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            emailSignature: { validator: validation_1.stringValidator1000, redactions: ['enduser'] },
            disableTicketAutoAssignment: { validator: validation_1.booleanValidator, redactions: ['enduser'] },
            ticketAssignmentPriority: { validator: validation_1.nonNegNumberValidator, redactions: ['enduser'] },
            specialties: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, redactions: ['enduser'] },
            bio: { validator: validation_1.stringValidator25000EmptyOkay },
            TIN: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'] },
            NPI: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'] },
            DEA: { validator: validation_1.stringValidatorOptionalEmptyOkay, redactions: ['enduser'] },
            voicemailPlayback: { validator: validation_1.phonePlaybackValidatorOptional, redactions: ['enduser'] },
            lockedOutUntil: { validator: validation_1.numberValidator, redactions: ['enduser'] },
            invalidateSessionsBefore: { validator: validation_1.dateValidator, redactions: ['enduser'] },
            failedLoginAttempts: { validator: validation_1.nonNegNumberValidator, redactions: ['enduser'] },
            failedMFAAttempts: { validator: validation_1.nonNegNumberValidator, readonly: true, redactions: ['enduser'] }, // wrong second-factor codes in a row
            elationUserId: { validator: validation_1.numberValidator, redactions: ['enduser'] },
            iOSBadgeCount: { validator: validation_1.nonNegNumberValidator, redactions: ['enduser'] },
            availableFromNumbers: { validator: validation_1.listOfStringsValidatorEmptyOk, redactions: ['enduser'] },
            availableFromEmails: { validator: validation_1.listOfStringsValidatorEmptyOk, redactions: ['enduser'] },
            doseSpotUserId: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            scriptSurePrescriberId: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            isScriptsureProvider: { validator: validation_1.booleanValidatorOptional, redactions: ['enduser'] },
            url: { validator: validation_1.stringValidator1000 },
            templateFields: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    field: validation_1.stringValidator100,
                    value: validation_1.stringValidator5000,
                })),
                redactions: ['enduser'],
            },
            canvasId: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            medplumId: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            athenaId: { validator: validation_1.stringValidator100, redactions: ['enduser'] },
            dashboardView: { validator: validation_1.customDashboardViewValidator, redactions: ['enduser'] },
            hideFromCalendarView: { validator: validation_1.booleanValidator, redactions: ['enduser'] },
            requireSSO: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay, redactions: ['enduser'] },
            switchOnly: { validator: validation_1.booleanValidatorOptional, redactions: ['enduser'] },
            allowedMFAMethods: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.exactMatchValidator)(['email', 'authenticator'])), redactions: ['enduser'] },
            linkedAccountAccess: { validator: validation_1.linkedAccountAccessValidator, redactions: ['enduser'] },
        }
    },
    templates: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            get_templated_message: {
                op: "custom", access: 'read', method: "post",
                name: 'Get templated message',
                path: '/templated-message',
                description: "Returns a message with template values replaced. Uses POST to support large bodies.",
                parameters: {
                    message: { validator: validation_1.stringValidator100000EmptyOkay, required: true },
                    userId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    html: { validator: validation_1.stringValidator100000EmptyOkay },
                    subject: { validator: validation_1.stringValidatorOptionalEmptyOkay },
                    channel: { validator: validation_1.communicationsChannelValidator },
                    automationStepId: { validator: validation_1.mongoIdStringRequired },
                    journeyContext: { validator: validation_1.journeyContextValidator },
                    relatedContactId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    plaintext: { validator: validation_1.stringValidator25000, required: true },
                    html: { validator: validation_1.stringValidator25000, required: true },
                    subject: { validator: validation_1.stringValidator },
                    linkOpenTrackingIds: { validator: validation_1.listOfStringsValidatorEmptyOk, required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            mmsAttachmentURLs: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Template Name"],
            },
            subject: {
                validator: validation_1.stringValidator250,
                required: true,
                examples: ["Template Subject"],
            },
            message: {
                validator: validation_1.stringValidator100000EmptyOkay,
                required: true,
                examples: ["This is the template message......"],
            },
            html: {
                validator: validation_1.stringValidator100000EmptyOkay,
                examples: ["This is the template message......"],
            },
            editorState: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            type: {
                validator: validation_1.messageTemplateTypeValidator,
                initializer: () => 'enduser'
            },
            mode: {
                validator: validation_1.messageTemplateModeValidator,
            },
            isMarketing: { validator: validation_1.booleanValidator },
            hideFromCompose: { validator: validation_1.booleanValidator },
            forChannels: { validator: validation_1.listOfStringsValidatorEmptyOk },
            forRoles: { validator: validation_1.listOfStringsValidatorEmptyOk },
            forEntityTypes: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            forUserTags: { validator: validation_1.listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        },
    },
    files: {
        info: {},
        constraints: { unique: [], relationship: [] },
        defaultActions: { read: {}, readMany: {}, update: {}, delete: {} },
        enduserActions: { prepare_file_upload: {}, confirm_file_upload: {}, file_download_URL: {}, read: {}, readMany: {}, delete: { creatorOnly: true }, update: {} /* allow to hide from client side */ },
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            source: { validator: validation_1.stringValidator100 },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            name: {
                validator: validation_1.stringValidator250,
                required: true,
            },
            size: {
                validator: validation_1.fileSizeValidator,
                required: true,
            },
            type: {
                validator: validation_1.fileTypeValidator,
                required: true
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
            },
            formResponseId: {
                validator: validation_1.mongoIdStringRequired,
            },
            secureName: {
                validator: validation_1.stringValidator250,
                readonly: true,
            },
            hideFromEnduserPortal: { validator: validation_1.booleanValidator }, // enduser self-hide
            pushedToClientPortal: { validator: validation_1.booleanValidator }, // user push
            hiddenFromEnduser: { validator: validation_1.booleanValidator }, // user hide
            isCalledOut: { validator: validation_1.booleanValidator },
            externalId: {
                validator: validation_1.stringValidator250,
                enduserUpdatesDisabled: true,
                examples: ['addfed3e-ddea-415b-b52b-df820c944dbb'],
            },
            publicRead: { validator: validation_1.booleanValidator, readonly: true },
            fromPublicSession: { validator: validation_1.booleanValidator, readonly: true }, // uploaded by a public (not signed-in) patient session
        },
        customActions: {
            prepare_file_upload: {
                op: "custom", access: 'create', method: "post",
                name: 'Prepare File Upload',
                path: '/prepare-file-upload',
                description: "Generates an upload link for a file, storing metadata as a File record.",
                parameters: {
                    name: {
                        validator: validation_1.stringValidator250,
                        required: true,
                    },
                    size: {
                        validator: validation_1.fileSizeValidator,
                        required: true,
                    },
                    type: {
                        validator: validation_1.fileTypeValidator,
                        required: true
                    },
                    publicRead: { validator: validation_1.booleanValidator },
                    isCalledOut: { validator: validation_1.booleanValidator },
                    publicName: { validator: validation_1.stringValidator5000 },
                    enduserId: {
                        validator: validation_1.mongoIdStringRequired,
                        dependencies: [{
                                dependsOn: ['endusers'],
                                dependencyField: '_id',
                                relationship: 'foreignKey',
                                onDependencyDelete: 'setNull',
                            }]
                    },
                    source: { validator: validation_1.stringValidator100 },
                    externalId: { validator: validation_1.stringValidator100 },
                    hiddenFromEnduser: { validator: validation_1.booleanValidator },
                    tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
                },
                returns: {
                    presignedUpload: {
                        validator: validation_1.objectAnyFieldsAnyValuesValidator,
                    },
                    file: {
                        validator: 'file', // todo: add file validator
                    },
                },
            },
            file_download_URL: {
                op: "custom", access: 'read', method: "get",
                name: 'Generate File Download',
                path: '/file-download-URL',
                description: "Generates a temporary download link for a file (which expires in no more than 7 days).",
                parameters: {
                    secureName: { validator: validation_1.stringValidator250, required: true },
                    preferInBrowser: { validator: validation_1.booleanValidator },
                },
                returns: {
                    downloadURL: { validator: validation_1.stringValidator250, required: true },
                    name: { validator: validation_1.stringValidator100, required: true },
                },
            },
            confirm_file_upload: {
                op: "custom", access: 'create', method: "post",
                name: 'Confirm File Upload',
                path: '/files/confirm-upload',
                description: "Triggers file create side effects / webhooks to be called after client-side upload is complete. Optionally syncs file to Beluga if syncToBeluga is true and formResponseId is provided, or to MD Integrations if syncToMDI is true and formResponseId is provided. For MD Integrations, mdiFileType sets the MDI file type; 'driver-license' links the file to the patient's driver_license_id instead of attaching it to the case.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    syncToBeluga: { validator: validation_1.booleanValidator },
                    syncToMDI: { validator: validation_1.booleanValidator },
                    formResponseId: { validator: validation_1.mongoIdStringRequired },
                    mdiFileType: { validator: (0, validation_1.exactMatchValidator)([...constants_1.MDI_FILE_TYPES]) },
                },
                returns: {},
            },
            send_fax: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Fax (via mFax integration)',
                path: '/files/send-fax',
                description: "Sends a fax via mFax to the destination number",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    recipientFaxNumber: { validator: validation_1.phoneValidator, required: true },
                },
                returns: {},
            },
            push: {
                op: "custom", access: 'create', method: "post",
                name: 'Push File',
                path: '/files/push',
                description: "Sends a file to an integrated system (e.g. athenahealth)",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    destination: { validator: validation_1.stringValidator, required: true },
                    type: { validator: validation_1.stringValidator },
                    typeId: { validator: validation_1.stringValidator },
                    canvasCategory: { validator: validation_1.stringValidator },
                    canvasType: { validator: validation_1.canvasCodingValidator },
                    canvasReviewMode: { validator: validation_1.stringValidator },
                    canvasComment: { validator: validation_1.stringValidator5000 },
                },
                returns: {
                    file: { validator: 'file' },
                },
            },
        },
    },
    tickets: {
        info: {
            sideEffects: {
                update: [sideEffects.handleTicketClosed],
            }
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'When created by an enduser, enduserId must match their id',
                    evaluate: ({ enduserId }, _, session) => {
                        if (session.type === constants_1.ENDUSER_SESSION_TYPE && session.id !== enduserId)
                            return "enduserId does not match creator id for enduser session";
                    }
                },
                {
                    // relatedRecords holds { type, id } references to other (including integration) records.
                    explanation: 'Endusers cannot set relatedRecords on tickets they create',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.relatedRecords !== undefined)
                            return "relatedRecords cannot be set by endusers";
                    }
                },
            ],
            access: [
                { type: 'filter', field: 'owner' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            bulk_assign: {
                op: "custom", access: 'update', method: "patch",
                name: 'Bulk Assign Tickets',
                path: '/tickets/bulk-assign',
                description: "Assigns a list of tickets by id (does not send webhooks). When addToCareTeam is true, the new owner is also added to the care team of each ticket's enduser. When queueId is provided, only tickets still in that queue are assigned, and they are removed from the queue (as with assign-from-queue) rather than left in it. A non-admin caller assigning tickets to itself is added only to the care team of endusers it can already read. Exactly one of userId or toQueueId is required. When toQueueId is provided (requires queueId, and must differ from it), tickets still in queueId are moved into toQueueId instead of being assigned: they stay unowned, and owner, dequeue fields and care teams are unchanged (addToCareTeam is ignored). In that case assigned is the number of tickets moved.",
                parameters: {
                    ids: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    userId: { validator: validation_1.mongoIdStringRequired },
                    addToCareTeam: { validator: validation_1.booleanValidatorOptional },
                    queueId: { validator: validation_1.mongoIdStringRequired },
                    toQueueId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    assigned: { validator: validation_1.nonNegNumberValidator },
                    skipped: { validator: validation_1.nonNegNumberValidator },
                },
            },
            bulk_delete: {
                op: "custom", access: 'delete', method: "delete",
                name: 'Bulk Delete Tickets',
                path: '/tickets/bulk-delete',
                description: "Deletes a list of tickets by id (does not send webhooks)",
                parameters: {
                    ids: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                },
                returns: {},
            },
            assign_from_queue: {
                op: "custom", access: 'update', method: "patch",
                name: 'Assign From Queue',
                path: '/tickets/assign-from-queue',
                description: "Takes a specific ticket (or next available) from a queue and assigns to the caller of this endpoint",
                parameters: {
                    userId: { validator: validation_1.mongoIdStringRequired },
                    ticketId: { validator: validation_1.mongoIdStringRequired },
                    queueId: { validator: validation_1.mongoIdStringRequired },
                    overrideRestrictions: { validator: validation_1.booleanValidator },
                },
                returns: {
                    ticket: { validator: 'ticket', required: true },
                    queue: { validator: 'ticket_queue', required: true },
                    enduser: { validator: 'enduser', required: true },
                },
            },
            update_indexes: {
                op: "custom", access: 'update', method: "patch",
                name: 'Update Indexes',
                path: '/tickets/update-indexes',
                description: "Updates indexes for a number of tickets to adjust the default sorting",
                parameters: {
                    updates: { validator: validation_1.indexUpdatesValidator, required: true },
                },
                returns: {},
            },
            get_report: {
                op: "custom", access: 'read', method: "all",
                name: 'Get Report',
                path: '/tickets/report',
                description: "Gets aggregate data for building a report on tickets",
                parameters: {
                    userId: { validator: validation_1.mongoIdStringOptional },
                    title: { validator: validation_1.stringValidator25000 },
                    titles: { validator: validation_1.listOfStringsValidatorEmptyOk },
                    range: { validator: validation_1.dateRangeOptionalValidator },
                    rangeField: { validator: validation_1.stringValidator },
                    groupByOwnerAndTitle: { validator: validation_1.booleanValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            get_distribution_report: {
                op: "custom", access: 'read', method: "all",
                name: 'Get Report',
                path: '/tickets/distribution-report',
                description: "Gets aggregate data for a report on ticket distributions",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            close_ticket: {
                op: "custom", access: 'update', method: "post",
                name: 'Close Ticket',
                path: '/tickets/close',
                description: "Closes a ticket and returns any resulting tickets for a current journey",
                parameters: {
                    ticketId: { validator: validation_1.mongoIdStringRequired },
                    closedForReason: { validator: validation_1.stringValidator },
                },
                returns: {
                    updated: { validator: 'ticket', required: true },
                    generated: { validator: 'ticket' },
                },
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator1000,
                required: true,
                examples: ["Ticket Name"],
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            automationStepId: {
                validator: validation_1.mongoIdStringRequired,
            },
            closedForReason: { validator: validation_1.stringValidator },
            closeReasons: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            closedBy: { validator: validation_1.mongoIdStringRequired },
            chatRoomId: {
                validator: validation_1.mongoIdStringRequired,
            },
            dueDateInMS: {
                validator: validation_1.nonNegNumberValidator,
            },
            closedAt: {
                validator: validation_1.dateValidator,
            },
            owner: {
                validator: validation_1.mongoIdStringRequired,
            },
            skipCareTeamAssignment: {
                validator: validation_1.booleanValidator,
            },
            message: {
                validator: validation_1.stringValidator5000,
                examples: ["Message"],
            },
            type: {
                validator: validation_1.stringValidator100,
            },
            skillsRequired: {
                validator: validation_1.listOfStringsValidator,
            },
            priority: { validator: validation_1.numberValidator },
            stage: { validator: validation_1.stringValidator100 },
            blockerDescription: { validator: validation_1.stringValidator5000EmptyOkay },
            index: { validator: validation_1.numberValidator },
            carePlanId: { validator: validation_1.mongoIdStringRequired },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            purchaseId: { validator: validation_1.mongoIdStringRequired },
            hiddenFromTickets: { validator: validation_1.booleanValidator },
            htmlDescription: { validator: validation_1.stringValidator100000OptionalEmptyOkay }, // keep consistent with createTicket action
            formResponseIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            actions: { validator: validation_1.ticketActionsValidator },
            closeOnFinishedActions: { validator: validation_1.booleanValidator },
            remindAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            reminderSilencedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            relatedRecords: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.relatedRecordValidator) },
            attachments: { validator: validation_1.listOfChatAttachmentsValidator },
            snoozes: { validator: validation_1.ticketSnoozesValidator },
            requireConfirmation: { validator: validation_1.booleanValidator },
            queueId: { validator: validation_1.mongoIdStringRequired }, // required for worker to be able to add ticket to queue
            reminders: { validator: (0, validation_1.listValidatorEmptyOk)(validation_1.ticketReminderValidator) }, // expose at least for testing
            nextReminderInMS: {
                validator: validation_1.numberValidator,
                readonly: true,
                initializer: exports.get_next_reminder_timestamp_for_ticket,
            },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            calendarEventId: { validator: validation_1.mongoIdStringRequired },
            calendarEventTitle: { validator: validation_1.stringValidator },
            calendarEventStartTimeInMS: { validator: validation_1.nonNegNumberValidator },
            observationId: { validator: validation_1.mongoIdStringRequired },
            phoneCallId: { validator: validation_1.mongoIdStringRequired },
            smsId: { validator: validation_1.mongoIdStringRequired },
            emailId: { validator: validation_1.mongoIdStringRequired },
            orderId: { validator: validation_1.mongoIdStringRequired },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            restrictByState: { validator: validation_1.stateValidator },
            restrictByTags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            restrictByTagsQualifier: { validator: validation_1.listQueryQualifiersValidator },
            archiveReason: { validator: validation_1.stringValidator },
            contextFormIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            contextContentIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            contextEnduserFields: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
            isTodo: { validator: validation_1.booleanValidator },
            databaseRecordId: { validator: validation_1.mongoIdStringRequired },
            databaseRecordCreator: { validator: validation_1.mongoIdStringRequired },
            faxLogId: { validator: validation_1.mongoIdStringRequired },
            triggerFileId: { validator: validation_1.mongoIdStringRequired },
            disableEditTitle: { validator: validation_1.booleanValidator },
            templateId: { validator: validation_1.mongoIdStringOptional },
        }
    },
    meetings: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: [
                { type: 'filter', field: 'attendees.id' },
            ]
        },
        defaultActions: {
            readMany: {
                ...constants_1.DEFAULT_OPERATIONS['readMany'],
                adminOnly: true,
            }
        },
        enduserActions: { my_meetings: {}, join_meeting_for_event: {}, read: {} },
        customActions: {
            read: {
                op: "read", access: 'read', method: "get",
                description: "Get a meeting",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired },
                },
                returns: 'meetings',
            },
            start_meeting: {
                op: "custom", access: 'create', method: "post",
                name: 'Start Meeting',
                path: '/start-meeting',
                description: "Generates an video meeting room",
                parameters: {
                    attendees: { validator: validation_1.listOfUserIndentitiesValidator },
                    publicRead: { validator: validation_1.booleanValidator },
                },
                returns: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    meeting: { validator: validation_1.meetingInfoValidator, required: true },
                    host: { validator: validation_1.attendeeValidator, required: true },
                },
            },
            send_invite: {
                op: "custom", access: 'update', method: "post",
                name: "Send Meeting Invite",
                path: '/send-meeting-invite',
                description: "Sends a meeting invite via email to the given enduser",
                parameters: {
                    meetingId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {},
            },
            end_meeting: {
                op: "custom", access: 'update', method: "post",
                name: "End Meeting",
                path: '/end-meeting',
                description: "Ends a video meeting",
                parameters: { id: { validator: validation_1.mongoIdStringRequired, required: true } },
                returns: {},
            },
            add_attendees_to_meeting: {
                op: "custom", access: 'update', method: "post",
                name: 'Add Attendees to Meeting',
                path: '/add-attendees-to-meeting',
                description: "Adds other attendees to a meeting, or dials out to a phone number",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    attendees: { validator: validation_1.listOfUserIndentitiesValidator },
                    phoneNumber: { validator: validation_1.phoneValidator },
                },
                returns: {},
            },
            attendee_info: {
                op: "custom", access: 'read', method: "get",
                name: 'Get attendee info for meeting',
                path: '/attendee-info',
                description: "Gets meeting info for the current user, and details about other attendees",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    attendee: { validator: validation_1.attendeeValidator, required: true },
                    others: { validator: validation_1.listOfUserIndentitiesValidator, required: true },
                },
            },
            my_meetings: {
                op: "custom", access: 'read', method: "get",
                name: 'Get list of meetings',
                path: '/my-meetings',
                description: "Gets meetings for the current user.",
                parameters: {},
                returns: { validator: validation_1.meetingsListValidator, required: true },
            },
            start_meeting_for_event: {
                op: "custom", access: 'create', method: "post",
                name: 'Start Scheduled Meeting',
                path: '/start-meeting-for-event',
                description: "Generates an video meeting room",
                parameters: {
                    calendarEventId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    meeting: { validator: validation_1.meetingInfoValidator, required: true },
                    host: { validator: validation_1.attendeeValidator, required: true },
                },
            },
            join_meeting_for_event: {
                op: "custom", access: 'update', method: "post",
                name: 'Join Scheduled Meeting',
                path: '/join-meeting-for-event',
                description: "Generates an video meeting room",
                parameters: {
                    calendarEventId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    meeting: { validator: validation_1.meetingInfoValidator, required: true },
                    attendee: { validator: validation_1.attendeeValidator, required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            // all fields are updatable by custom endpoints only
            status: {
                validator: validation_1.meetingStatusValidator,
                readonly: true,
                initializer: () => 'scheduled',
            },
            attendees: {
                validator: validation_1.listOfAttendeesValidator,
                readonly: true,
            },
            meetingInfo: {
                validator: validation_1.meetingInfoValidator,
                readonly: true
            },
            publicRead: { validator: validation_1.booleanValidator },
            endedAt: { validator: validation_1.dateValidator },
        }
    },
    notes: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            copiedFrom: { validator: validation_1.mongoIdStringOptional },
            copiedFromEnduserId: { validator: validation_1.mongoIdStringOptional },
            hiddenFromTimeline: { validator: validation_1.booleanValidator },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            ticketId: {
                validator: validation_1.mongoIdStringRequired,
            },
            text: {
                validator: validation_1.stringValidator5000,
                examples: ["Text"],
            },
            title: {
                validator: validation_1.stringValidator250,
                examples: ["Text"],
            },
            fields: {
                validator: validation_1.fieldsValidator,
            },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            discussionRoomId: { validator: validation_1.mongoIdStringRequired },
            source: { validator: validation_1.stringValidator },
            externalId: { validator: validation_1.stringValidator },
            aiGenerated: { validator: validation_1.booleanValidator },
        }
    },
    forms: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            get_form_statistics: {
                op: "custom", access: 'read', method: "get",
                name: 'Form Statistics',
                path: '/forms/statistics',
                description: "Gets response statistics for a given form",
                parameters: {
                    formId: { validator: validation_1.mongoIdStringOptional, required: true },
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    // todo: document shape with validator
                    statistics: { validator: validation_1.objectAnyFieldsAnyValuesValidator }
                },
            },
        },
        enduserActions: { read: {}, readMany: {} },
        publicActions: {
            public_form_details: {
                op: "custom", access: 'read', method: "get",
                path: '/forms/public-details',
                name: 'Get details for public form',
                description: "Gets details for public form, e.g. whether to require date of birth. When language is provided and the form has a translation configured for it, also returns the display-text translation map.",
                parameters: {
                    formId: { validator: validation_1.mongoIdStringRequired, required: true },
                    language: { validator: validation_1.stringValidator100 },
                },
                returns: {
                    form: { validator: 'form', required: true },
                    translations: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            showByUserTags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            belugaVisitType: { validator: validation_1.stringValidator },
            belugaVerificationId: { validator: validation_1.stringValidator },
            belugaPharmacyMappings: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidatorOptionalEmptyOkay,
                    pharmacyId: validation_1.stringValidator100,
                    patientPreference: validation_1.stringValidator5000,
                    conditions: validation_1.compoundFilterValidator,
                })),
            },
            belugaCombineMatchingPharmacyMappings: { validator: validation_1.booleanValidator },
            mdiCaseOfferings: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    offering_id: validation_1.stringValidator100,
                    conditions: validation_1.compoundFilterValidator,
                }))
            },
            autoMergeOnSubmission: { validator: validation_1.booleanValidator },
            procedureCodes: { validator: procedureCodesValidator },
            diagnosisCodes: { validator: diagnosisCodesValidator },
            gtmTag: { validator: validation_1.stringValidator100EscapeHTML },
            sendProductNamesToGTM: { validator: validation_1.booleanValidator },
            dontSyncToCanvasOnSubmission: { validator: validation_1.booleanValidator },
            dontAssociateCanvasResponsesWithAppointments: { validator: validation_1.booleanValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            title: {
                validator: validation_1.stringValidator250,
                required: true,
                examples: ["Text"],
            },
            numFields: {
                validator: validation_1.nonNegNumberValidator,
                initializer: () => 0,
                examples: [0],
            },
            redirectToBookedAppointmentOnSubmit: { validator: validation_1.booleanValidator },
            displayTitle: { validator: validation_1.stringValidator1000 },
            description: { validator: validation_1.stringValidator5000EmptyOkay },
            customGreeting: { validator: validation_1.stringValidator5000 },
            customSignature: { validator: validation_1.stringValidator5000 },
            customSubject: { validator: validation_1.stringValidator5000 },
            allowPublicURL: { validator: validation_1.booleanValidator },
            intakePhone: { validator: validation_1.intakePhoneValidator },
            intakeEmailRequired: { validator: validation_1.booleanValidator },
            intakeEmailHidden: { validator: validation_1.booleanValidator },
            intakeDateOfBirth: { validator: validation_1.intakeDateOfBirthValidator },
            intakeState: { validator: validation_1.intakeDateOfBirthValidator },
            intakeGender: { validator: validation_1.intakeDateOfBirthValidator },
            intakeGenderIsSex: { validator: validation_1.booleanValidator },
            thanksMessage: { validator: validation_1.stringValidator5000EmptyOkay },
            htmlThanksMessage: { validator: validation_1.stringValidator5000EmptyOkay },
            type: { validator: validation_1.formTypeValidator },
            scoring: { validator: validation_1.formScoringValidator },
            realTimeScoring: { validator: validation_1.booleanValidator },
            externalId: { validator: validation_1.stringValidator100 },
            ga4measurementId: { validator: validation_1.stringValidator100 },
            backgroundColor: { validator: validation_1.stringValidator100 },
            productIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            submitRedirectURL: { validator: validation_1.stringValidator5000 },
            customization: { validator: validation_1.formCustomizationValidator },
            publicFormIdRedirect: { validator: validation_1.mongoIdStringOptional },
            disabled: { validator: validation_1.booleanValidatorOptional },
            disableAutomaticIntegrationPush: { validator: validation_1.booleanValidatorOptional },
            customTypeIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            lockResponsesOnSubmission: { validator: validation_1.booleanValidatorOptional },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            language: { validator: validation_1.stringValidator },
            translationConfigurations: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    language: validation_1.stringValidator100,
                    configurationId: validation_1.mongoIdStringRequired,
                }))
            },
            isNonVisitElationNote: { validator: validation_1.booleanValidator },
            elationVisitNotePractitionerIds: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            elationVisitNoteType: { validator: validation_1.stringValidator100 },
            elationSkipBlankResponses: { validator: validation_1.booleanValidator },
            publicShowLanguage: { validator: validation_1.booleanValidator },
            publicShowDownload: { validator: validation_1.booleanValidator },
            canvasId: { validator: validation_1.stringValidator100 },
            canvasQuestionId: { validator: validation_1.stringValidator100 },
            syncToOLH: { validator: validation_1.booleanValidator },
            syncToOLHPartnersAPI: { validator: validation_1.booleanValidator },
            syncWithResponsesFromFormIds: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
            syncAnswersAsHtml: { validator: validation_1.booleanValidator },
            syncAddressAsPlainText: { validator: validation_1.booleanValidator },
            scoresSync: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    score: validation_1.stringValidator100,
                    externalId: validation_1.stringValidator100,
                }))
            },
            syncEnduserFieldsToEHR: { validator: validation_1.booleanValidator },
            enduserFieldsSync: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    field: validation_1.stringValidator100,
                    externalId: validation_1.stringValidator100,
                }))
            },
            hideAfterUnsubmittedInMS: { validator: validation_1.numberValidator },
            hideUnsubmittedCreatedAtRange: { validator: validation_1.dateRangeOptionalValidator },
            hideFromCompose: { validator: validation_1.booleanValidator },
            hideFromBulkSubmission: { validator: validation_1.booleanValidator },
            enduserFieldsToAppendForSync: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
            allowPortalSubmission: { validator: validation_1.booleanValidator },
            allowPortalSubmissionEnduserCondition: { validator: validation_1.optionalAnyObjectValidator },
            canvasNoteCoding: { validator: validation_1.canvasCodingValidatorOptional },
            syncToCanvasAsDataImport: { validator: validation_1.booleanValidator },
            matchCareTeamTagsForCanvasPractitionerResolution: { validator: validation_1.listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay },
            ipAddressCustomField: { validator: validation_1.stringValidatorOptionalEmptyOkay },
            version: { validator: (0, validation_1.exactMatchValidatorOptional)(['v1', 'v2']) },
            aiSummaryConfiguration: { validator: validation_1.aiSummaryConfigurationValidator },
            responseAISummaryConfiguration: { validator: validation_1.aiSummaryConfigurationValidator },
        }
    },
    form_fields: {
        info: {
            sideEffects: {
                create: [sideEffects.incrementFieldCount],
                delete: [sideEffects.decrementFieldCount],
            }
        },
        constraints: {
            unique: [],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'forms', foreignField: '_id', accessField: 'formId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            load_choices_from_database: {
                op: "custom", access: 'read', method: "get",
                path: '/form-fields/load-choices-from-database',
                name: 'Load Choices From Database',
                description: "Loads choices for a Database Select field type in a form",
                parameters: {
                    fieldId: { validator: validation_1.mongoIdStringRequired, required: true },
                    limit: { validator: validation_1.nonNegNumberValidator, required: false },
                    lastId: { validator: validation_1.mongoIdStringRequired, required: false },
                    databaseId: { validator: validation_1.mongoIdStringRequired, required: false },
                    search: { validator: validation_1.stringValidatorOptionalEmptyOkay, required: false },
                    minSearchScore: { validator: validation_1.nonNegNumberValidatorOptional, required: false },
                    minimumShouldMatch: { validator: validation_1.minimumShouldMatchValidatorOptional, required: false },
                },
                returns: {
                    choices: { validator: 'database_records', required: true }
                },
            },
            booking_info: {
                op: "custom", access: 'read', method: "get",
                path: '/form-fields/booking-info',
                name: 'Load Appointment Booking Info',
                description: "Loads necessary information for rendering an Appointment Booking field",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    bookingPageId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserFields: {
                        validator: (0, validation_1.objectValidator)({
                            state: validation_1.stateValidatorOptional,
                        }, { isOptional: true, emptyOk: true })
                    }
                },
                returns: {
                    warningMessage: { validator: validation_1.stringValidator },
                    bookingURL: { validator: validation_1.stringValidator, required: true },
                    entropy: { validator: validation_1.stringValidator, required: true },
                },
            },
        },
        enduserActions: { read: {}, readMany: {}, load_choices_from_database: {}, booking_info: {} },
        fields: {
            ...BuiltInFields,
            internalNote: { validator: validation_1.stringValidator },
            formId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                dependencies: [
                    {
                        dependsOn: ['forms'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    },
                ],
                examples: [constants_1.PLACEHOLDER_ID],
            },
            title: {
                validator: validation_1.stringValidatorOptionalEmptyOkay,
                required: true,
                examples: ["Text"],
                initializer: () => '',
            },
            headerText: { validator: validation_1.stringValidator250 },
            placeholder: { validator: validation_1.stringValidatorOptional },
            type: {
                validator: validation_1.formFieldTypeValidator,
                examples: ['number'],
            },
            previousFields: {
                validator: validation_1.previousFormFieldsValidator,
                initializer: () => [], // default to [] on create when client omits it, so previousFields is never persisted as undefined
                examples: [[{ type: 'root', info: {} }]]
            },
            flowchartUI: { validator: validation_1.flowchartUIValidator },
            options: { validator: validation_1.formFieldOptionsValidator },
            // Open, key-generic bag (see formFieldSettingsValidator). Staff/API-writable only — form_fields
            // has no enduser create/update action — and readable by endusers, which the public form
            // renderer needs to honour insuranceRelationships.
            settings: { validator: validation_1.formFieldSettingsValidator },
            description: { validator: validation_1.stringValidator25000EmptyOkay },
            htmlDescription: { validator: validation_1.stringValidator25000EmptyOkay },
            intakeField: { validator: validation_1.stringValidator5000EmptyOkay }, // todo: ensure built-ins are ignored
            isOptional: { validator: validation_1.booleanValidator },
            fullZIP: { validator: validation_1.booleanValidator },
            isInGroup: { validator: validation_1.booleanValidator },
            externalId: { validator: validation_1.stringValidator1000 },
            sharedWithEnduser: { validator: validation_1.booleanValidator },
            calloutConditions: { validator: validation_1.formFieldCalloutConditionsValidator },
            mdiImportantValues: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            mdiCriticalValues: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            mdiIgnore: { validator: validation_1.booleanValidator },
            highlightOnTimeline: { validator: validation_1.booleanValidator },
            prepopulateFromFields: { validator: validation_1.booleanValidator },
            prepopulateFromDatabase: {
                validator: (0, validation_1.objectValidator)({
                    databaseId: validation_1.mongoIdStringOptional,
                    field: validation_1.stringValidatorOptionalEmptyOkay,
                    overwrite: validation_1.booleanValidatorOptional,
                }, { isOptional: true, emptyOk: true })
            },
            disabledWhenPrepopulated: { validator: validation_1.booleanValidator },
            feedback: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.formFieldFeedbackValidator) },
            titleFontSize: { validator: validation_1.nonNegNumberValidator },
            groupShowCondition: { validator: validation_1.compoundFilterValidator },
        }
    },
    form_responses: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
        },
        fields: {
            ...BuiltInFields,
            discussionRoomId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            hiddenFromTimeline: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            lockedAt: { validator: validation_1.dateValidator, enduserUpdatesDisabled: true },
            formId: {
                validator: validation_1.stringValidator100, // allow other external id types here too, not just mongoid
                required: true,
                // set when the response is prepared: it decides which form scores the answers and what they
                // write onto the patient record. Staff may move a response to another form; an enduser may not
                enduserUpdatesDisabled: true,
                dependencies: [
                    {
                        dependsOn: ['forms'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    },
                ],
                examples: [constants_1.PLACEHOLDER_ID],
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                // staff may repoint a response to correct a mistake, but an enduser may not: this field
                // chooses who save_enduser_updates_for_form_response writes the intake answers to, and the
                // foreign key is only checked for existence, not for access
                enduserUpdatesDisabled: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            submissionExpiresAt: {
                validator: validation_1.nonNegNumberValidator,
                updatesDisabled: true,
            },
            openedAt: {
                validator: validation_1.dateValidator,
            },
            // only staff create copies, and these two are control fields, not data: copiedFrom now gates
            // whether save_enduser_updates_for_form_response writes the intake answers at all (it returns
            // early for a copy), and copiedFromEnduserId is what the webapp's "View original patient" link
            // points at. Endusers may update their own in-progress response, so without this lock a
            // portal patient could stamp copiedFrom on their own draft to silently suppress the intake
            // sync of everything they answer, or point the staff-facing link at an arbitrary patient id.
            // Same reasoning as enduserId above.
            copiedFrom: { validator: validation_1.mongoIdStringOptional, enduserUpdatesDisabled: true },
            copiedFromEnduserId: { validator: validation_1.mongoIdStringOptional, enduserUpdatesDisabled: true },
            publicSubmit: { validator: validation_1.booleanValidator },
            submittedBy: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            submittedByIsPlaceholder: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            markedAsSubmitted: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // endusers submit via the submit_form_response custom action
            viewedInLanguage: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true }, // set via submit_form_response; display language only — stored answers remain English
            accessCode: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true }, // issued when the response is prepared; a form link carries it
            userEmail: { validator: validation_1.emailValidator, enduserUpdatesDisabled: true },
            submittedAt: { validator: validation_1.dateValidator, enduserUpdatesDisabled: true },
            formTitle: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            responses: { validator: validation_1.formResponsesValidator },
            draftSavedAt: { validator: validation_1.dateValidator },
            draftSavedBy: { validator: validation_1.mongoIdStringRequired },
            hideFromEnduserPortal: { validator: validation_1.booleanValidator },
            sharedVia: { validator: validation_1.communicationsChannelValidator },
            isInternalNote: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, enduserUpdatesDisabled: true },
            publicIdentifier: { validator: validation_1.stringValidator250 },
            // Written server-side (the Formsort / form-ingestion upsert sets it, prepare_form_response and the
            // portal do not send it) and read as a trust signal: an answer may only carry its own OpenLoop
            // mapping on an ingestion-sourced response (see INGESTED_RESPONSE_SOURCE in integrations/openloop).
            // An enduser session could otherwise set it on a draft response of its own and forge that.
            source: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            externalId: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            rootResponseId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            parentResponseId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, enduserUpdatesDisabled: true },
            carePlanId: { validator: validation_1.mongoIdStringRequired },
            context: { validator: validation_1.stringValidator1000 },
            logoURL: { validator: validation_1.stringValidator5000, enduserUpdatesDisabled: true },
            logoHeight: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true },
            calendarEventId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            releasedAfterPaymentAt: { validator: validation_1.dateValidator, readonly: true },
            // written only by submit_form_response; staff-only, so the portal never receives submitter IPs
            signatureAudits: { validator: validation_1.formResponseSignatureAuditsValidator, readonly: true, redactions: ['enduser'] },
            groupId: { validator: validation_1.mongoIdStringRequired },
            groupInstance: { validator: validation_1.stringValidator100 },
            groupPosition: { validator: validation_1.nonNegNumberValidator },
            hideAfterUnsubmittedInMS: { validator: validation_1.numberValidator },
            hideUnsubmittedCreatedAtRange: { validator: validation_1.dateRangeOptionalValidator },
            addenda: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    text: validation_1.stringValidator25000EmptyOkay,
                    timestamp: validation_1.dateValidator,
                    userId: validation_1.mongoIdStringRequired,
                })),
                enduserUpdatesDisabled: true,
            },
            followups: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    formId: validation_1.mongoIdStringRequired,
                    formResponseId: validation_1.mongoIdStringOptional,
                    completedAt: validation_1.dateValidatorOptional,
                }))
            },
            canvasEncounterId: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true },
            pushedToPortalAt: { validator: validation_1.dateValidatorOptional },
            belugaScheduleLink: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true }, // written by the Beluga integration; staff open it from the timeline
            mdiStatus: { validator: validation_1.stringValidator },
            mdiSyncError: {
                validator: (0, validation_1.objectValidator)({
                    message: validation_1.stringValidator5000,
                    missingFields: validation_1.listOfStringsValidatorOptionalOrEmptyOk,
                    at: validation_1.dateValidator,
                }),
                readonly: true,
            },
            fieldViews: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    fieldId: validation_1.mongoIdStringRequired,
                    fieldTitle: validation_1.stringValidator250,
                    timestamp: validation_1.dateValidator,
                }))
            },
            startedViaPinnedForm: { validator: validation_1.booleanValidator },
            enduserAISummary: { validator: validation_1.stringValidator25000, redactions: ['enduser'], enduserUpdatesDisabled: true },
            responsesAISummary: { validator: validation_1.stringValidator25000, redactions: ['enduser'], enduserUpdatesDisabled: true },
            responsesAISummaryGeneratedAt: { validator: validation_1.dateValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            procedureCodes: { validator: procedureCodesValidator, enduserUpdatesDisabled: true },
            diagnosisCodes: { validator: diagnosisCodesValidator, enduserUpdatesDisabled: true },
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: {
            prepare_form_response: {}, prepare_form_group_response: {}, info_for_access_code: {}, submit_form_response: {}, stripe_details: {}, chargebee_details: {},
            read: {}, readMany: {}, save_field_response: {},
            update: {} /* allows for hiding from client portal, storing partial responses while submitting form */
        },
        customActions: {
            prepare_form_response: {
                op: "custom", access: 'create', method: "post",
                path: '/prepare-form-response',
                name: 'Prepare Form Response',
                description: "Generates an access code that allows an enduser to submit a form response.",
                parameters: {
                    formId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    automationStepId: { validator: validation_1.mongoIdStringRequired },
                    expireAt: { validator: validation_1.dateValidator },
                    sharedVia: { validator: validation_1.communicationsChannelValidator },
                    isInternalNote: { validator: validation_1.booleanValidator },
                    title: { validator: validation_1.stringValidator },
                    parentResponseId: { validator: validation_1.mongoIdStringRequired },
                    rootResponseId: { validator: validation_1.mongoIdStringRequired },
                    carePlanId: { validator: validation_1.mongoIdStringRequired },
                    calendarEventId: { validator: validation_1.mongoIdStringRequired },
                    context: { validator: validation_1.stringValidator1000 },
                    groupId: { validator: validation_1.mongoIdStringRequired },
                    groupInstance: { validator: validation_1.stringValidator100 },
                    groupPosition: { validator: validation_1.nonNegNumberValidator },
                    startedViaPinnedForm: { validator: validation_1.booleanValidator },
                    procedureCodes: { validator: procedureCodesValidator },
                    diagnosisCodes: { validator: diagnosisCodesValidator },
                },
                returns: {
                    accessCode: { validator: validation_1.stringValidator250, required: true },
                    url: { validator: validation_1.stringValidator250, required: true },
                    response: { validator: 'form_response', required: true },
                    fullURL: { validator: validation_1.stringValidator250, required: true },
                },
            },
            prepare_form_group_response: {
                op: "custom", access: 'create', method: "post",
                path: '/prepare-form-group-response',
                name: 'Prepare Form Group Response',
                description: "Generates the unsubmitted form responses for every form of a Form Group under one group instance, and returns a link to the first of them.",
                parameters: {
                    formGroupId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    rootResponseId: { validator: validation_1.mongoIdStringRequired },
                    parentResponseId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    groupId: { validator: validation_1.stringValidator250, required: true },
                    groupInstance: { validator: validation_1.stringValidator250, required: true },
                    fullURL: { validator: validation_1.stringValidator250, required: true },
                },
            },
            generate_pdf: {
                op: "custom", access: 'read', method: "get",
                name: 'Generate PDF',
                path: '/form-responses/generate-pdf',
                description: "Get a PDF document generated for a given form response. version 'v2' returns a paginated, formatted document (logo, header, rich text, images, grouped questions); omitted or 'v1' returns the original single-page document.",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    version: { validator: (0, validation_1.exactMatchValidatorOptional)(['v1', 'v2']) },
                },
                returns: {},
            },
            push_to_EHR: {
                op: "custom", access: 'update', method: "post",
                name: 'Push to EHR',
                path: '/form-responses/push-to-ehr',
                description: "Pushes to an external EHR (e.g. Healthie)",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    addedResponses: { validator: validation_1.formResponsesValidator },
                    target: { validator: validation_1.stringValidator },
                },
                returns: {},
            },
            create_canvas_note: {
                op: "custom", access: 'create', method: "post",
                name: 'Create Canvas Note',
                path: '/form-responses/create-canvasnote',
                description: "Compiles FormResponses and creates a Note in Canvas",
                warnings: ['This returns early as the sync process can take a while for many form responses'],
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    formIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    noteCoding: { validator: validation_1.canvasCodingValidator, required: true },
                    matchCareTeamTagsForCanvasPractitionerResolution: {
                        validator: validation_1.listOfStringsWithQualifierValidator,
                        required: true,
                    },
                    syncAllFormResponses: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {},
            },
            save_field_response: {
                op: "custom", access: 'update', method: "patch",
                name: 'Save Field Response',
                path: '/save-field-response',
                description: "With an accessCode, includes the answer to an individual field in a partial form response, or logs a field view.",
                parameters: {
                    formResponseId: { validator: validation_1.mongoIdStringRequired },
                    accessCode: { validator: validation_1.stringValidator250 },
                    response: { validator: validation_1.formResponseValidator },
                    responses: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.formResponseValidator) },
                    viewOnly: { validator: validation_1.booleanValidator },
                    fieldId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    formResponse: 'form response',
                },
            },
            submit_form_response: {
                op: "custom", access: 'update', method: "patch",
                name: 'Submit Form Response',
                path: '/submit-form-response',
                description: "With an accessCode, stores responses to a form.",
                parameters: {
                    accessCode: { validator: validation_1.stringValidator250, required: true },
                    responses: { validator: validation_1.formResponsesValidator, required: true },
                    automationStepId: { validator: validation_1.mongoIdStringRequired },
                    customerId: { validator: validation_1.stringValidator },
                    productIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    utm: { validator: validation_1.labeledFieldsValidator },
                    markedAsSubmitted: { validator: validation_1.booleanValidator },
                    enduserAISummary: { validator: validation_1.stringValidator25000 },
                    dontSyncToElation: { validator: validation_1.booleanValidator },
                    viewedInLanguage: { validator: validation_1.stringValidator100 },
                },
                returns: {
                    formResponse: 'form response',
                    nextFormGroupPublicURL: { validator: validation_1.stringValidator },
                    redirectTo: { validator: validation_1.stringValidator },
                },
            },
            info_for_access_code: {
                op: "custom", access: 'read', method: "get",
                name: 'Info for Access Code',
                path: '/form-info-for-access-code',
                description: "With an accessCode, retrieves the relevant info for submitting a form",
                parameters: {
                    accessCode: { validator: validation_1.stringValidator250, required: true },
                },
                returns: {
                    form: 'form',
                    fields: 'form fields',
                    response: 'form response',
                },
            },
            stripe_details: {
                op: "custom", access: 'read', method: "get",
                name: 'Stripe details for form field',
                path: '/form-responses/stripe-details',
                description: "Gets the relevant information for a Stripe field",
                parameters: {
                    fieldId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    selectedProductIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {
                    clientSecret: { validator: validation_1.stringValidator, required: true },
                    customerId: { validator: validation_1.stringValidator, required: true },
                    publishableKey: { validator: validation_1.stringValidator, required: true },
                    stripeAccount: { validator: validation_1.stringValidator, required: true },
                    businessName: { validator: validation_1.stringValidator, required: true },
                    isCheckout: { validator: validation_1.booleanValidator },
                    amount: { validator: validation_1.nonNegNumberValidator },
                    currency: { validator: validation_1.stringValidator100 },
                    // product titles for the GTM form_purchase event, populated only when the form opts in
                    // (Form.sendProductNamesToGTM); '' otherwise so no product names reach Google
                    gtmPurchaseName: { validator: validation_1.stringValidator },
                },
            },
            chargebee_details: {
                op: "custom", access: 'read', method: "get",
                name: 'Chargebee details for form field',
                path: '/form-responses/chargebee-details',
                description: "Gets the relevant information for a Chargebee field",
                parameters: {
                    fieldId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    billingAddress: {
                        validator: (0, validation_1.objectValidator)({
                            addressLineOne: validation_1.stringValidatorOptional,
                            addressLineTwo: validation_1.stringValidatorOptional,
                            city: validation_1.stringValidatorOptional,
                            state: validation_1.stringValidatorOptional,
                            zipCode: validation_1.stringValidatorOptional,
                        }),
                    },
                    verify: { validator: validation_1.booleanValidator },
                },
                returns: {
                    url: { validator: validation_1.stringValidator },
                    hasPaymentMethod: { validator: validation_1.booleanValidator },
                },
            },
            get_distribution_report: {
                op: "custom", access: 'read', method: "all",
                name: 'Get Distribution of Answers for Forms',
                path: '/form-responses/distribution-report',
                description: "Get statistics on the number of *unique* endusers who have submitted forms, grouped by form submitter ID",
                parameters: {
                    formIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, required: true },
                    submittedAtRange: { validator: validation_1.dateRangeOptionalValidator, required: true },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
        },
        publicActions: {
            session_for_public_form: {
                op: "custom", access: 'create', method: "post",
                path: '/session-for-public-form',
                name: 'Generate Session for Public Form',
                description: "Generates a session for filling out a public form.",
                parameters: {
                    formId: { validator: validation_1.mongoIdStringRequired, required: true },
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    resumeAccessCode: { validator: validation_1.stringValidator250 },
                    email: { validator: validation_1.emailValidator },
                    dateOfBirth: { validator: validation_1.stringValidator100 },
                    phone: { validator: validation_1.phoneValidator },
                    fname: { validator: validation_1.nameValidator },
                    lname: { validator: validation_1.nameValidator },
                    gender: { validator: validation_1.tellescopeGenderValidator },
                    publicIdentifier: { validator: validation_1.stringValidator },
                    state: { validator: validation_1.stateValidator },
                    customTypeId: { validator: validation_1.stringValidator },
                    skipMatch: { validator: validation_1.booleanValidator },
                    groupId: { validator: validation_1.mongoIdStringRequired },
                    utm: { validator: validation_1.labeledFieldsValidator },
                },
                returns: {
                    accessCode: { validator: validation_1.stringValidator250, required: true },
                    authToken: { validator: validation_1.stringValidator250, required: true },
                    url: { validator: validation_1.stringValidator250, required: true },
                    path: { validator: validation_1.stringValidator250, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
            },
        },
    },
    webhooks: {
        info: {
            description: `Allows you to subscribe to Webhooks when models in Tellescope are created, updated, and deleted.

        <strong style="font-size: 25px">
        To avoid echo (receiving webhooks when updating records with an API Key), pass the use { dontSendWebhook: true } in the "options" parameter to update (PATCH) requests
        We rate limit requests which perform the same update to the same record to help you detect echo during development
        </strong>

        Each webhook is a POST request to the given URL, of the form <pre>{ 
          model: string, 
          type: 'create' | 'update' | 'delete', 
          records: object[], 
          timestamp: string, 
          integrity: string, 
          relatedRecords: { [id: string]: object } 
}</pre>
        This includes the name of the model, the type of operation performed, and an array of the new, updated, or deleted model(s).

        <strong>Each 'create' webhook may include more than one record (e.g. when records are created as part of a bulk POST) </strong>

        The integrity field is a sha256 hash of (record ids concatenated from index 0 to the end, with the timestamp and then secret appended)
        For example hook: { records: [{ id: '1', ... }, { id: '4', ... }], timestamp: "1029358" } with secret set as "secret",
        integrity = sha256('141029358secret')
        Each time you handle a webhook, you should verify the integrity field is correct to ensure that the request is actually coming from Tellescope. 

        For performance, a relatedRecords object is provided as a cache. This object maps some ids referenced in the webhook records to the corresponding models in Tellescope. 
        For a given webhook, relatedRecords may be empty, or may not include all related ids. In such cases, you'll need to query against the Tellescope API for an up-to-date reference.

        Currently supported models for Webhooks: ${Object.keys(types_models_1.WEBHOOK_MODELS).join(', ')}

        You can handle webhooks from automations in Tellescope, which have a simpler format: <pre>{ 
          type: 'automation'
          message: string,
          timestamp: string, 
          integrity: string, 
          enduserId: string, 
}</pre>
        In this case, integrity is a simple sha256 hash of message + timestamp + secret

        You can also handle calendar event reminders as webhooks, which have the format: <pre>{ 
          type: 'calendar_event_reminder'
          event: CalendarEvent,
          timestamp: string, 
          integrity: string, 
}</pre>
        In this case, integrity is a simple sha256 hash of event.id + timestamp + secret
      `
        },
        constraints: {
            unique: [],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            configure: {
                op: "custom", access: 'create', method: "post",
                adminOnly: true,
                name: 'Configure Webhooks (Admin Only)',
                path: '/configure-webhooks',
                description: "Sets the URL, secret, and initial subscriptions for your organization. Your secret must exceed 15 characters and should be generated randomly. This endpoint ensures duplicate webhook records aren't created.",
                parameters: {
                    url: { validator: validation_1.urlValidator, required: true },
                    secret: { validator: validation_1.stringValidator5000, required: true },
                    subscriptions: { validator: validation_1.WebhookSubscriptionValidator },
                },
                returns: {},
            },
            get_configuration: {
                op: "custom", access: 'read', method: "get",
                adminOnly: true,
                name: 'Get current configuration info',
                path: '/webhook-configuration',
                description: "DEPRECATED: Returns current webhook configuration",
                parameters: {},
                returns: {
                    subscriptions: { validator: validation_1.WebhookSubscriptionValidator },
                    url: { validator: validation_1.stringValidator5000 },
                },
            },
            update: {
                op: "custom", access: 'update', method: "patch",
                adminOnly: true,
                name: 'Update Webhooks (Admin Only)',
                path: '/update-webhooks',
                description: "DEPRECATED: Modifies only subscriptions to models included in subscriptionUpdates. To remove subscriptions for a given model, set all values to false.",
                parameters: {
                    url: { validator: validation_1.urlValidator },
                    secret: { validator: validation_1.stringValidator5000 },
                    subscriptionUpdates: { validator: validation_1.WebhookSubscriptionValidator },
                },
                returns: {},
            },
            send_automation_webhook: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Automation Webhook',
                path: '/send-automation-webhook',
                description: "Sends a webhook with the automations format, useful for testing automation integrations",
                parameters: {
                    message: { validator: validation_1.stringValidator5000 }, // no longer required for custom webhooks
                    enduserId: { validator: validation_1.mongoIdStringRequired }, // can make required after initial updates to ensure worker uses this
                    automationStepId: { validator: validation_1.mongoIdStringRequired }, // can make required after initial updates to ensure worker uses this
                    action: { validator: validation_1.optionalAnyObjectValidator },
                    context: { validator: validation_1.journeyContextValidator },
                },
                returns: {},
            },
            send_calendar_event_reminder_webhook: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Calendar Event Reminder Webhook',
                path: '/send-calendar-event-reminder-webhook',
                description: "Sends a webhook with the calendar reminder format, useful for testing integrations",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {},
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            secret: {
                validator: validation_1.stringValidator250,
                examples: ["Text"],
            },
            url: {
                validator: validation_1.urlValidator,
                examples: ["Text"],
            },
            subscriptions: {
                validator: validation_1.WebhookSubscriptionValidator,
            },
            deliveryFailureCount: {
                validator: validation_1.nonNegNumberValidatorOptional,
                readonly: true, // server-managed: incremented on failed delivery attempts, not customer-settable
            },
        }
    },
    calendar_events: {
        info: {},
        constraints: {
            unique: ['startLinkToken'],
            access: [
                { type: 'filter', field: 'attendees.id' },
            ],
            relationship: [{
                    explanation: 'enduser cannot update public events',
                    evaluate: (r, t, s) => {
                        if (s.type === 'user')
                            return;
                        if (r.publicRead)
                            return "Enduser cannot create or update public events";
                    }
                }, {
                    // attendeeStatuses / cancelledGroupAttendees are attendee-keyed and drive per-attendee
                    // automation triggers. An enduser attendee can PATCH the whole event, so without this an
                    // enduser could add/modify/remove another attendee's entry (firing or suppressing that
                    // patient's Appointment triggers). Endusers may only touch their OWN id's entry here; the
                    // portal self-cancel (which appends the enduser's own cancelledGroupAttendees entry) is
                    // unaffected. Staff sessions are unrestricted.
                    explanation: 'enduser may only update their own attendee-status entry',
                    evaluate: (r, t, s, method, options) => {
                        var _a, _b;
                        if (s.type === 'user')
                            return;
                        const enduserId = s.id;
                        const othersKey = (entries) => ((entries || [])
                            .filter(e => e.id !== enduserId)
                            .map(e => { var _a, _b; return `${(_a = e.id) !== null && _a !== void 0 ? _a : ''}|${(_b = e.status) !== null && _b !== void 0 ? _b : ''}|${e.at ? new Date(e.at).getTime() : ''}`; })
                            .sort());
                        const unchanged = (before, after) => (before.length === after.length && before.every((k, i) => k === after[i]));
                        if (!unchanged(othersKey((_a = options === null || options === void 0 ? void 0 : options.original) === null || _a === void 0 ? void 0 : _a.attendeeStatuses), othersKey(r.attendeeStatuses))) {
                            return "Endusers may only update their own attendee status";
                        }
                        if (!unchanged(othersKey((_b = options === null || options === void 0 ? void 0 : options.original) === null || _b === void 0 ? void 0 : _b.cancelledGroupAttendees), othersKey(r.cancelledGroupAttendees))) {
                            return "Endusers may only cancel themselves out of a group event";
                        }
                    }
                }, {
                    // An enduser may change only its own entry in joinedVideoCall and enduserFormResponses;
                    // every other entry (staff entries included) must be unchanged, as for attendeeStatuses
                    // above. Appending its own joinedVideoCall entry is unaffected. Staff sessions are
                    // unrestricted.
                    explanation: 'enduser may only update their own video call and form entries',
                    evaluate: (r, t, s, method, options) => {
                        var _a, _b;
                        if (s.type === 'user')
                            return;
                        const enduserId = s.id;
                        const othersKey = (entries, keyOf, serialize) => ((entries || [])
                            .filter(e => keyOf(e) !== enduserId)
                            .map(serialize)
                            .sort());
                        const unchanged = (before, after) => (before.length === after.length && before.every((k, i) => k === after[i]));
                        const joined = (entries) => othersKey(entries, e => e === null || e === void 0 ? void 0 : e.id, e => { var _a; return `${(_a = e === null || e === void 0 ? void 0 : e.id) !== null && _a !== void 0 ? _a : ''}|${(e === null || e === void 0 ? void 0 : e.at) ? new Date(e.at).getTime() : ''}`; });
                        if (!unchanged(joined((_a = options === null || options === void 0 ? void 0 : options.original) === null || _a === void 0 ? void 0 : _a.joinedVideoCall), joined(r.joinedVideoCall))) {
                            return "Endusers may only update their own video call entry";
                        }
                        const forms = (entries) => othersKey(entries, e => e === null || e === void 0 ? void 0 : e.enduserId, e => { var _a, _b, _c; return `${(_a = e === null || e === void 0 ? void 0 : e.enduserId) !== null && _a !== void 0 ? _a : ''}|${(_b = e === null || e === void 0 ? void 0 : e.formId) !== null && _b !== void 0 ? _b : ''}|${(_c = e === null || e === void 0 ? void 0 : e.accessCode) !== null && _c !== void 0 ? _c : ''}`; });
                        if (!unchanged(forms((_b = options === null || options === void 0 ? void 0 : options.original) === null || _b === void 0 ? void 0 : _b.enduserFormResponses), forms(r.enduserFormResponses))) {
                            return "Endusers may only update their own form entry";
                        }
                    }
                }, {
                    // `attendees` decides who the event's video links sign in as, and an enduser attendee can
                    // PATCH the whole event. Endusers may only add or remove their OWN entry, which is all the
                    // portal's group-event self-cancel does: every other entry must be unchanged, in the same
                    // order (the first `user` entry is the host). Staff sessions are unrestricted.
                    explanation: 'enduser may only add or remove their own attendee entry',
                    evaluate: (r, t, s, method, options) => {
                        var _a, _b;
                        if (s.type === 'user')
                            return;
                        const enduserId = s.id;
                        const others = (entries) => ((entries || [])
                            .filter(e => e.id !== enduserId)
                            .map(e => { var _a, _b, _c; return `${(_a = e.type) !== null && _a !== void 0 ? _a : ''}|${(_b = e.id) !== null && _b !== void 0 ? _b : ''}|${(_c = e.joinLinkToken) !== null && _c !== void 0 ? _c : ''}`; }));
                        const before = others((_a = options === null || options === void 0 ? void 0 : options.original) === null || _a === void 0 ? void 0 : _a.attendees);
                        const after = others(r.attendees);
                        if (before.length !== after.length || before.some((k, i) => k !== after[i])) {
                            return "Endusers may only add or remove themselves as an attendee";
                        }
                        // an enduser's own entry is always an enduser entry
                        if (((_b = options === null || options === void 0 ? void 0 : options.updates) === null || _b === void 0 ? void 0 : _b.attendees) !== undefined
                            && (r.attendees || []).some(e => e.id === enduserId && e.type !== 'enduser')) {
                            return "Endusers may only add or remove themselves as an attendee";
                        }
                    }
                }, {
                    // statusChangeSource attributes a status change (a cancel) and drives the by-patient / by-staff
                    // filter of the appointment triggers. An enduser that writes statusChangeSource may only attribute
                    // the change to itself. Judged on the MERGED value (a write without replaceObjectFields keeps
                    // stored sub-fields), and applied to writes that carry the field. Staff sessions are unrestricted.
                    explanation: 'enduser may only attribute a status change to themselves',
                    evaluate: (r, t, s, method, options) => {
                        var _a;
                        if (s.type === 'user')
                            return;
                        if (((_a = options === null || options === void 0 ? void 0 : options.updates) === null || _a === void 0 ? void 0 : _a.statusChangeSource) === undefined)
                            return;
                        const source = r.statusChangeSource;
                        if ((source === null || source === void 0 ? void 0 : source.source) !== 'enduser'
                            || typeof source.identifier !== 'string'
                            || source.identifier.toLowerCase() !== String(s.id).toLowerCase()
                            || (source.byEnduserExternal != null && source.byEnduserExternal !== true)) {
                            return "Endusers may only attribute a status change to themselves";
                        }
                    }
                }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            get_events_for_user: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Events for User (Including Integrations)',
                path: '/events-for-user',
                description: "Combines internal and external events, formatted as a Tellescope events",
                parameters: {
                    userId: { validator: validation_1.mongoIdStringRequired, required: true },
                    from: { validator: validation_1.dateValidator, required: true },
                    userIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    to: { validator: validation_1.dateValidator },
                    limit: { validator: validation_1.nonNegNumberValidator },
                },
                returns: {
                    events: { validator: 'calendar_events', required: true }
                },
            },
            load_events: {
                op: "custom", access: 'read', method: "get",
                name: 'Load Events',
                path: '/calendar-events/load-events',
                description: "For loading Tellescope events across multiple users for a given time period",
                parameters: {
                    userIds: { validator: validation_1.listOfStringsValidator, required: true },
                    from: { validator: validation_1.dateValidator, required: true },
                    to: { validator: validation_1.dateValidator, required: true },
                    limit: { validator: validation_1.nonNegNumberValidator },
                    external: { validator: validation_1.booleanValidator },
                },
                returns: {
                    events: { validator: 'calendar_events', required: true }
                },
            },
            out_of_office: {
                op: "custom", access: 'read', method: "get",
                name: 'Out of Office Status',
                path: '/calendar-events/out-of-office',
                description: "Which staff users are currently, or imminently, out of office. "
                    + "Returns only user ids and absolute time windows — never event titles or descriptions.",
                warnings: [
                    "Scoped to the caller's business and sub-organizations, but NOT to the caller's own calendar events, so that a user can see when a peer is out of office.",
                    "userIds is optional. When omitted, all users in the organization are considered.",
                ],
                parameters: {
                    userIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                },
                returns: {
                    outOfOffice: { validator: validation_1.userOutOfOfficesValidator, required: true }
                },
            },
            generate_meeting_link: {
                op: "custom", access: 'read', method: "post",
                name: 'Generate Meeting Link',
                path: '/generate-meeting-link',
                description: "Generates a link to join a scheduled meeting for an enduser",
                parameters: {
                    eventId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    link: { validator: validation_1.stringValidator1000, required: true }
                },
            },
            get_appointment_availability: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Appointment Availability for a Calendar Event Type',
                path: '/calendar-availability',
                description: "Gets availability blocks for different users based on their internal and external calendars",
                warnings: [
                    "businessId is currently required when not authenticating as an Enduser (e.g. API key or unauthenticated requests)",
                    "The limit parameter indicates the number of future calendar event conflicts to look up when determining availability. This defaults to a high value (500) and should only be reduced with caution.",
                    "If restrictedByState, and authenticated as an enduser, state will be pulled from the enduser automatically. If state is not defined, will result in a 400 error",
                    "If restrictedByState, and authenticated as a user (e.g. by API Key), you can provide state as a parameter",
                ],
                parameters: {
                    calendarEventTemplateId: { validator: validation_1.mongoIdStringRequired, required: true },
                    from: { validator: validation_1.dateValidator, required: true },
                    locationId: { validator: validation_1.mongoIdStringRequired },
                    restrictedByState: { validator: validation_1.booleanValidator },
                    state: { validator: validation_1.stateValidator },
                    multi: { validator: validation_1.booleanValidator },
                    to: { validator: validation_1.dateValidator },
                    limit: { validator: validation_1.nonNegNumberValidator },
                    businessId: { validator: validation_1.mongoIdStringRequired }, // required for unauthenticated access
                    userId: { validator: validation_1.mongoIdStringRequired }, // required for unauthenticated access
                    userIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk }, // required for unauthenticated access
                    intervalInMinutes: { validator: validation_1.nonNegNumberValidator },
                },
                returns: {
                    availabilityBlocks: { validator: validation_1.baseAvailabilityBlocksValidator, required: true }
                },
            },
            book_appointment: {
                op: "custom", access: 'create', method: "post",
                name: 'Book Appointment',
                path: '/book-appointment',
                description: "Books an appointment with a given user if available",
                parameters: {
                    calendarEventTemplateId: { validator: validation_1.mongoIdStringRequired, required: true },
                    userId: { validator: validation_1.mongoIdStringRequired, required: true },
                    otherUserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    startTime: { validator: validation_1.dateValidator, required: true },
                    locationId: { validator: validation_1.mongoIdStringRequired },
                    rescheduledCalendarEventId: { validator: validation_1.mongoIdStringRequired },
                    bookingPageId: { validator: validation_1.mongoIdStringRequired },
                    agreedToTerms: { validator: validation_1.appointmentTermsValidator },
                    timezone: { validator: validation_1.timezoneValidator },
                    fields: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
                    token: { validator: validation_1.stringValidator },
                    customerId: { validator: validation_1.stringValidator100 },
                    intervalInMinutes: { validator: validation_1.nonNegNumberValidator },
                    holdUntil: { validator: validation_1.dateValidator },
                    holdFormResponseId: { validator: validation_1.mongoIdStringRequired },
                    reason: { validator: validation_1.stringValidator5000 },
                    scheduledBy: { validator: validation_1.mongoIdStringRequired },
                    externalId: { validator: validation_1.stringValidator100 },
                },
                returns: {
                    createdEvent: { validator: 'calenar_event' },
                },
            },
            stripe_details: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Stripe Details',
                path: '/scheduling/stripe-details',
                description: "Gets Stripe checkout details for an appointment booking flor",
                parameters: {},
                returns: {
                    stripe: {
                        validator: (0, validation_1.objectValidator)({
                            customerId: validation_1.stringValidator1000,
                            clientSecret: validation_1.stringValidator1000,
                            publishableKey: validation_1.stringValidator1000,
                            stripeAccount: validation_1.stringValidator1000,
                            businessName: validation_1.stringValidator1000,
                        })
                    }
                },
            },
            generate_zoom_meeting: {
                op: "custom", access: 'create', method: "post",
                name: 'Generate Zoom Meeting',
                path: '/generate-zoom-meeting',
                description: "Generates a Zoom meeting for including in a Calendar Event",
                parameters: {
                    userId: { validator: validation_1.stringValidator, required: true },
                    calendarEventId: { validator: validation_1.stringValidator },
                    startTimeInMS: { validator: validation_1.nonNegNumberValidator },
                    durationInMinutes: { validator: validation_1.nonNegNumberValidator },
                },
                returns: {
                    updatedEvent: { validator: 'calendar_event', required: true },
                },
            },
            change_zoom_host: {
                op: "custom", access: 'update', method: "post",
                name: 'Update Zoom Meeting Host',
                path: '/change-zoom-host',
                description: "Updates the host for an existing Zoom meeting",
                parameters: {
                    calendarEventId: { validator: validation_1.stringValidator, required: true },
                    userId: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    updatedEvent: { validator: 'calendar_event', required: true },
                },
            },
            download_ics_file: {
                op: "custom", access: 'read', method: "get",
                name: 'Download ICS file',
                path: '/calendar-events/download-ics-file',
                description: "A URL which triggers the download of an ICS file for a given event",
                parameters: {
                    calendarEventId: { validator: validation_1.mongoIdStringRequired, required: true },
                    attendeeId: { validator: validation_1.stringValidator },
                    attendeeType: { validator: validation_1.sessionTypeValidator },
                    excludeAttendee: { validator: validation_1.booleanValidator },
                },
                returns: {},
            },
            get_report: {
                op: "custom", access: 'read', method: "all",
                name: 'Report',
                path: '/calendar-events/report',
                description: "Builds a report",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                    templateIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    groupBy: { validator: validation_1.stringValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            get_status_report: {
                op: "custom", access: 'read', method: "all",
                name: 'Report',
                path: '/calendar-events/status-report',
                description: "Builds a report on events by status",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                    groupBy: { validator: validation_1.stringValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            push: {
                op: "custom", access: 'create', method: "post",
                name: 'Push to external EHRs',
                path: '/calendar-events/push',
                description: "Syncs to an external EHR (e.g. Canvas)",
                parameters: {
                    calendarEventId: { validator: validation_1.mongoIdStringRequired, required: true },
                    destinations: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk }
                },
                returns: {
                    event: { validator: 'calendar_event', required: true },
                },
            },
            bulk_update: {
                op: "custom", access: 'update', method: "patch",
                name: 'Bulk Update Recurring Events',
                path: '/calendar-events/bulk-update',
                description: "Performs bulk operations on a recurring event series starting from the given event, or a set of specific events",
                parameters: {
                    recurringEventId: { validator: validation_1.mongoIdStringRequired },
                    ids: { validator: validation_1.listOfMongoIdStringValidator },
                    action: { validator: (0, validation_1.exactMatchValidator)(['cancel_for_attendee', 'remove_attendee', 'cancel', 'delete', 'uncancel_for_attendee', 'uncancel', 'confirm', 'no_show', 'un_no_show']), required: true },
                    scope: { validator: (0, validation_1.exactMatchValidatorOptional)(['this_and_future', 'all']) },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    cancelReason: { validator: validation_1.stringValidator5000 },
                },
                returns: {
                    updated: { validator: 'calendar_events' },
                    deleted: { validator: 'calendar_events' },
                },
            },
        },
        publicActions: {
            session_for_join_link: {
                op: "custom", access: 'read', method: "get",
                path: '/calendar-events/session-join-link',
                name: 'Gets Start Link Info (enduser only)',
                description: "Gets session and event details for a join link",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true }
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator250, required: true },
                    eventId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
            },
            session_for_start_link: {
                op: "custom", access: 'read', method: "get",
                path: '/calendar-events/session-link',
                name: 'Gets Start Link Info (user only)',
                description: "Gets session and event details for a start link",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true }
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator250, required: true },
                    eventId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
            },
            session_for_public_appointment_booking: {
                op: "custom", access: 'create', method: "post",
                path: '/session-for-public-appointment-booking',
                name: 'Generate Session for Public Appointment Booking',
                description: "Generates a session for booking an appointment",
                parameters: {
                    email: { validator: validation_1.emailValidator },
                    calendarEventTemplateId: { validator: validation_1.mongoIdStringRequired, required: true },
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true }, // organizationIds can be pulled from the corresponding appointment
                    dateOfBirth: { validator: validation_1.stringValidator },
                    phone: { validator: validation_1.phoneValidator },
                    fname: { validator: validation_1.nameValidator },
                    lname: { validator: validation_1.nameValidator },
                    state: { validator: validation_1.stateValidator },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator250, required: true },
                    stripe: {
                        validator: (0, validation_1.objectValidator)({
                            customerId: validation_1.stringValidator1000,
                            clientSecret: validation_1.stringValidator1000,
                            publishableKey: validation_1.stringValidator1000,
                            stripeAccount: validation_1.stringValidator1000,
                            businessName: validation_1.stringValidator1000,
                        })
                    }
                },
            },
            details_for_appointment_booking_page: {
                op: "custom", access: 'read', method: "get",
                path: '/details-for-appointment-booking-page',
                name: 'Gets Appointment Booking Details',
                description: "Gets details related to booking an appointment",
                parameters: {
                    appointmentBookingPageId: { validator: validation_1.mongoIdStringRequired, required: true },
                    businessId: { validator: validation_1.mongoIdStringRequired, required: true }, // organizationIds can be pulled from the corresponding appointment
                    userId: { validator: validation_1.mongoIdStringRequired },
                    userTags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    userFilterTags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {
                    appointmentBookingPage: { validator: 'appointment_booking_page', required: true },
                    calendarEventTemplates: { validator: 'calendar_event_templates', required: true },
                    locations: { validator: 'appointment_locations', required: true },
                    products: { validator: 'products', required: true },
                    userDisplayName: { validator: validation_1.stringValidator },
                    userAvatar: { validator: validation_1.stringValidator },
                    users: { validator: "users" },
                },
            }
        },
        enduserActions: {
            read: {}, readMany: {}, update: {}, // for cancelling
            get_appointment_availability: {}, book_appointment: {}, stripe_details: {},
            session_for_public_appointment_booking: {}, download_ics_file: {},
        },
        fields: {
            ...BuiltInFields,
            sendIcsEmail: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            athenaDepartmentId: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true },
            generateAthenaTelehealthLink: { validator: validation_1.booleanValidator },
            athenaTypeId: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true },
            athenaBookingTypeId: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true },
            preventCancelMinutesInAdvance: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            preventRescheduleMinutesInAdvance: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            preventCancelInPortal: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            preventRescheduleInPortal: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            actualDuration: { validator: validation_1.nonNegNumberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            dontSyncToCanvas: { validator: validation_1.booleanValidator },
            // title, displayTitle, displayDescription, description, startTimeInMS, instructions and
            // externalVideoURL are enduserUpdatesDisabled: an enduser attendee may PATCH the event
            // (enduserActions.update, for cancelling), and these are staff-set content rendered into
            // outbound messages (directly, or inside add_to_gcal_link) by {{calendar_event.*}} and
            // {{calendar_event.next_event.*}}. A patient-written value there would be templated into another
            // attendee's message, and a moved start time would make a shared event another patient's "next
            // appointment". The portal never writes them (see the note on the video fields below).
            title: {
                validator: validation_1.stringValidator250,
                required: true,
                examples: ["Text"],
                enduserUpdatesDisabled: true,
            },
            displayTitle: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            displayDescription: { validator: validation_1.stringValidator5000, enduserUpdatesDisabled: true },
            startTimeInMS: {
                validator: validation_1.nonNegNumberValidator,
                examples: [100],
                required: true,
                enduserUpdatesDisabled: true,
            },
            durationInMinutes: {
                validator: validation_1.nonNegNumberValidator,
                examples: [100],
                required: true,
                enduserUpdatesDisabled: true,
            },
            locationId: { validator: validation_1.mongoIdStringRequired },
            locationIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            type: { validator: validation_1.stringValidator100 },
            description: { validator: validation_1.stringValidator5000, enduserUpdatesDisabled: true },
            agreedToTerms: { validator: validation_1.appointmentTermsValidator },
            meetingId: { validator: validation_1.mongoIdStringRequired, readonly: true },
            bookingPageId: { validator: validation_1.mongoIdStringRequired }, // allows rescheduling via booking page
            meetingStatus: { validator: validation_1.meetingStatusValidator },
            videoCallAttendance: { validator: validation_1.listOfVideoCallParticipantEventsValidator, readonly: true },
            attachments: { validator: validation_1.listOfGenericAttachmentsValidator },
            cancelledAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            rescheduledAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            noShowedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            rescheduledTo: { validator: validation_1.mongoIdStringRequired },
            chatRoomId: {
                validator: validation_1.mongoIdStringRequired,
                dependencies: [{
                        dependsOn: ['chat_rooms'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            carePlanId: {
                validator: validation_1.mongoIdStringRequired,
                dependencies: [{
                        dependsOn: ['care_plans'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            carePlanNote: { validator: validation_1.stringValidator5000EmptyOkay, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            attendees: {
                validator: validation_1.calendarEventAttendeesValidator,
                initializer: () => [],
            },
            reminders: {
                validator: validation_1.listOfCalendarEventRemindersValidator,
                initializer: () => [],
                enduserUpdatesDisabled: true, // patients read only their own skipEnduserIds; reminders are staff-managed
            },
            templateId: {
                validator: validation_1.mongoIdStringRequired,
                enduserUpdatesDisabled: true,
                dependencies: [{
                        dependsOn: ['calendar_event_templates'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop',
                    }]
            },
            publicRead: { validator: validation_1.booleanValidator },
            wasSelfScheduled: { validator: validation_1.booleanValidator },
            enableVideoCall: { validator: validation_1.booleanValidator },
            fields: { validator: validation_1.fieldsValidator },
            numRSVPs: { validator: validation_1.nonNegNumberValidator },
            image: { validator: validation_1.stringValidator5000 },
            // staff share content with an event's attendees through this list; an attendee must not add to it
            sharedContentIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, enduserUpdatesDisabled: true },
            enduserFormResponses: { validator: validation_1.enduserFormResponsesForEventValidator },
            color: { validator: validation_1.stringValidator1000 },
            location: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            locationURL: { validator: validation_1.stringValidator1000, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            locationNotes: { validator: validation_1.stringValidator5000, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            phone: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true }, // leave more generous than phone validator in favor of lower friction; event-wide staff/server state, see completedAt
            portalSettings: { validator: validation_1.calendarEventPortalSettingsValidator },
            externalId: { validator: validation_1.stringValidator, enduserUpdatesDisabled: true },
            source: { validator: validation_1.stringValidator },
            // The four video fields are enduserUpdatesDisabled because an enduser attendee can PATCH the
            // event (enduserActions.update, for cancelling) and these are server-side state, not patient
            // input: book_appointment keys the "has this event already got a meeting?" decision off
            // videoURL, so a patient-planted link would be served to every later attendee of a group event
            // and would suppress the real meeting entirely. The portal only ever reads them (Events.tsx
            // writes attendees / cancelledGroupAttendees / cancelReason / cancelledAt /
            // statusChangeSource), so nothing legitimate is blocked.
            videoIntegration: { validator: validation_1.videoIntegrationTypesValidator, enduserUpdatesDisabled: true },
            videoHostUserId: { validator: validation_1.mongoIdStringRequired, enduserUpdatesDisabled: true },
            videoURL: { validator: validation_1.stringValidator, enduserUpdatesDisabled: true },
            // the Zoom host start_url: opening it STARTS the meeting as host, so it must never reach a
            // patient attendee. Note that custom actions returning a calendar event (book_appointment)
            // bypass applyRedactions and have to strip it themselves.
            videoStartURL: { validator: validation_1.stringValidator, redactions: ['enduser'], enduserUpdatesDisabled: true },
            externalVideoURL: { validator: validation_1.stringValidator, enduserUpdatesDisabled: true },
            timezone: { validator: validation_1.timezoneValidator },
            copiedFrom: { validator: validation_1.mongoIdStringRequired },
            // Staff-facing. book_appointment fills it from enduser.bookingNotes, which is itself redacted for
            // endusers, and on a group event every attendee reads the same record — so without this the
            // note about one patient reached that patient and everyone who joined after them.
            internalNotes: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            hiddenFromPortal: { validator: validation_1.booleanValidatorOptional, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            enduserAttendeeLimit: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            bufferEndMinutes: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            bufferStartMinutes: { validator: validation_1.numberValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            canvasCoding: { validator: validation_1.canvasCodingValidatorOptional },
            canvasReasonCoding: { validator: validation_1.canvasCodingValidatorOptional },
            canvasLocationId: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true },
            references: { validator: validation_1.listOfRelatedRecordsValidator, enduserUpdatesDisabled: true },
            // Event-wide staff/server state: on a group event every attendee shares this record, so these are
            // staff/API-key writable only (enduserUpdatesDisabled, not updatesDisabled): completedAt, completedBy,
            // noShowedAt, confirmedAt, actualDuration, outOfOffice, hiddenFromPortal, dontSyncToElation, sendIcsEmail,
            // allowGroupReschedule, preventRescheduleInPortal, preventRescheduleMinutesInAdvance, preventCancelInPortal,
            // preventCancelMinutesInAdvance, requirePortalCancelReason, enduserAttendeeLimit, durationInMinutes,
            // bufferStartMinutes, bufferEndMinutes, locationURL, location, locationNotes, phone, carePlanNote, templateId
            completedAt: { validator: validation_1.dateValidatorOptional, enduserUpdatesDisabled: true },
            completedBy: { validator: validation_1.stringValidator, enduserUpdatesDisabled: true },
            confirmedAt: { validator: validation_1.dateValidatorOptional, enduserUpdatesDisabled: true },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            cancelledGroupAttendees: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.mongoIdStringRequired,
                    at: validation_1.dateValidator,
                }))
            },
            attendeeStatuses: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.mongoIdStringRequired,
                    at: validation_1.dateValidator,
                    status: (0, validation_1.exactMatchValidator)(['Confirmed', 'Completed', 'Cancelled', 'No-showed', 'Rescheduled']),
                }))
            },
            useUserURL: { validator: validation_1.booleanValidator },
            instructions: { validator: validation_1.stringValidator5000EmptyOkay, enduserUpdatesDisabled: true },
            reason: { validator: validation_1.stringValidator5000 },
            scheduledBy: { validator: validation_1.mongoIdStringRequired },
            // isAllDay: { validator: booleanValidator },
            statusChangeSource: {
                validator: (0, validation_1.objectValidator)({
                    source: validation_1.stringValidator100,
                    identifier: validation_1.stringValidator100,
                    byEnduserExternal: validation_1.booleanValidatorOptional,
                }),
            },
            cancelReason: { validator: validation_1.stringValidator5000 },
            dontAutoSyncPatientToHealthie: { validator: validation_1.booleanValidator },
            healthieInsuranceBillingEnabled: { validator: validation_1.booleanValidator },
            // staff/API only: a patient attendee could otherwise reopen the host's slot for their own appointment
            dontBlockAvailability: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true },
            outOfOffice: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            previousStartTimes: { validator: validation_1.listOfNumbersValidatorUniqueOptionalOrEmptyOkay },
            requirePortalCancelReason: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            startLinkToken: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true, redactions: ['all'] }, // write-only-by-design (staff/API-key set it via PATCH, nothing reads it back). enduserUpdatesDisabled blocks the patient WRITE; redactions:['all'] blocks the READ for endusers + non-admin users (both could otherwise redeem a staff-set token for the host's session). NOT readonly (would break the legit staff write).
            canvasEncounterId: { validator: validation_1.stringValidator100, enduserUpdatesDisabled: true },
            allowGroupReschedule: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            joinedVideoCall: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.mongoIdStringRequired,
                    at: validation_1.dateValidator,
                }))
            },
            createAndBookAthenaSlot: { validator: validation_1.booleanValidator },
            dontSyncToElation: { validator: validation_1.booleanValidator, enduserUpdatesDisabled: true }, // event-wide staff/server state, see completedAt
            resendRemindersOnAttendeeAdd: { validator: validation_1.booleanValidator },
        }
    },
    calendar_event_templates: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            dontSyncToElation: { validator: validation_1.booleanValidator },
            sendIcsEmail: { validator: validation_1.booleanValidator },
            createAndBookAthenaSlot: { validator: validation_1.booleanValidator },
            athenaDepartmentId: { validator: validation_1.stringValidator1000 },
            generateAthenaTelehealthLink: { validator: validation_1.booleanValidator },
            athenaTypeId: { validator: validation_1.stringValidator1000 },
            athenaBookingTypeId: { validator: validation_1.stringValidator1000 },
            preventCancelMinutesInAdvance: { validator: validation_1.numberValidator },
            preventRescheduleMinutesInAdvance: { validator: validation_1.numberValidator },
            preventCancelInPortal: { validator: validation_1.booleanValidator },
            preventRescheduleInPortal: { validator: validation_1.booleanValidator },
            preventBookingWhenUpcomingExists: { validator: validation_1.booleanValidator },
            dontSyncToCanvas: { validator: validation_1.booleanValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            allowGroupReschedule: { validator: validation_1.booleanValidator },
            dontAutoSyncPatientToHealthie: { validator: validation_1.booleanValidator },
            title: {
                validator: validation_1.stringValidator250,
                required: true,
                examples: ["Text"],
            },
            displayTitle: { validator: validation_1.stringValidator250 },
            displayDescription: { validator: validation_1.stringValidator5000 },
            durationInMinutes: {
                validator: validation_1.nonNegNumberValidator,
                examples: [100],
                required: true,
            },
            portalSettings: { validator: validation_1.calendarEventPortalSettingsValidator },
            productIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
            type: { validator: validation_1.stringValidator100 },
            description: { validator: validation_1.stringValidator5000 },
            reminders: {
                validator: validation_1.listOfCalendarEventRemindersValidator,
                initializer: () => [],
            },
            publicRead: { validator: validation_1.booleanValidator },
            enableVideoCall: { validator: validation_1.booleanValidator },
            enableSelfScheduling: { validator: validation_1.booleanValidator },
            restrictedByState: { validator: validation_1.booleanValidator },
            image: { validator: validation_1.stringValidator5000 },
            confirmationEmailDisabled: { validator: validation_1.booleanValidatorOptional },
            confirmationSMSDisabled: { validator: validation_1.booleanValidatorOptional },
            // confirmationSenderId: { validator: mongoIdStringValidator },
            carePlanForms: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            carePlanContent: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            carePlanFiles: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            videoIntegration: { validator: validation_1.videoIntegrationTypesValidator },
            generateZoomLinkWhenBooked: { validator: validation_1.booleanValidator },
            color: { validator: validation_1.stringValidator1000 },
            apiOnly: { validator: validation_1.booleanValidator },
            enduserAttendeeLimit: { validator: validation_1.numberValidator },
            bufferEndMinutes: { validator: validation_1.numberValidator },
            bufferStartMinutes: { validator: validation_1.numberValidator },
            dontBlockAvailability: { validator: validation_1.booleanValidator },
            canvasCoding: { validator: validation_1.canvasCodingValidatorOptional },
            canvasReasonCoding: { validator: validation_1.canvasCodingValidatorOptional },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            matchToHealthieTemplate: { validator: validation_1.booleanValidator },
            healthieTemplateId: { validator: validation_1.stringValidator },
            healthieInsuranceBillingEnabled: { validator: validation_1.booleanValidator },
            useUserURL: { validator: validation_1.booleanValidator },
            instructions: { validator: validation_1.stringValidator5000EmptyOkay },
            requiresEnduser: { validator: validation_1.booleanValidator },
            requirePortalCancelReason: { validator: validation_1.booleanValidator },
            replaceHostOnReschedule: { validator: validation_1.booleanValidator },
            resendRemindersOnAttendeeAdd: { validator: validation_1.booleanValidator },
        }
    },
    calendar_event_RSVPs: {
        info: {},
        constraints: {
            unique: [
                ['eventId', 'creator'], // one per eventId-creator combo
            ],
            relationship: [],
        },
        customActions: {},
        defaultActions: { ...constants_1.DEFAULT_OPERATIONS, update: { creatorOnly: true }, delete: { creatorOnly: true } },
        enduserActions: { create: {}, read: {}, readMany: {}, delete: {} },
        fields: {
            ...BuiltInFields,
            eventId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['calendar_events'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            displayName: {
                validator: validation_1.stringValidator,
                initializer: (_, s) => { var _a; return (_a = s.fname) !== null && _a !== void 0 ? _a : ''; },
            },
            avatar: {
                validator: validation_1.stringValidator1000,
                initializer: (_, s) => { var _a; return (_a = s.avatar) !== null && _a !== void 0 ? _a : ''; },
            },
            status: { validator: validation_1.stringValidator },
            creatorType: {
                readonly: true,
                validator: validation_1.sessionTypeValidator,
                initializer: (_, s) => s.type,
            }
        }
    },
    automation_steps: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'Event, action, and conditions cannot all be shared by an existing event automation (no duplicates)',
                    evaluate: () => { } // implemented in routing.ts
                },
                {
                    explanation: 'A list-item mutation may only touch the sub-fields its list field declares',
                    evaluate: (step, _deps, _session, _method, options) => {
                        var _a;
                        var _b;
                        // a partial update may carry no action at all, so fall back to the stored one; the two are
                        // never merged, since an action is always written whole
                        const action = (_b = step.action) !== null && _b !== void 0 ? _b : (_a = options.original) === null || _a === void 0 ? void 0 : _a.action;
                        if (!action)
                            return;
                        // the same helper the Journey Editor blocks on (and the same one automation_triggers uses),
                        // so the editor and the server reject the same actions with the same wording
                        return (0, validation_1.list_item_mutation_error)(action) || undefined;
                    }
                },
            ],
            access: []
        },
        defaultActions: {
            ...constants_1.DEFAULT_OPERATIONS,
            // this is not validated, but this is too useful for copying journey to disable
            // createMany: undefined, // need to validate parent node is same journey before enabling
        },
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            journeyId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            events: {
                validator: validation_1.automationEventsValidator,
                examples: [
                    // [],
                    [
                        {
                            type: "onJourneyStart",
                            info: {},
                        }
                    ],
                ],
                required: true,
            },
            action: {
                validator: validation_1.automationActionValidator,
                required: true,
                examples: [{
                        type: "sendEmail",
                        info: {
                            senderId: constants_1.PLACEHOLDER_ID,
                            templateId: constants_1.PLACEHOLDER_ID,
                        },
                    }]
            },
            conditions: { validator: validation_1.listOfAutomationConditionsValidator },
            flowchartUI: { validator: validation_1.flowchartUIValidator },
            continueOnError: { validator: validation_1.booleanValidator }, // currently unused, keep in action instead
            enduserConditions: { validator: validation_1.optionalAnyObjectValidator },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
        }
    },
    automated_actions: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            process: {
                op: 'custom', access: 'update', method: 'post', adminOnly: true,
                path: '/automated-actions/process',
                name: 'Process Automation Action',
                description: "Generic endpoint for processing automation actions by type. Used by worker for new action types.",
                parameters: {
                    automatedActionId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    success: { validator: validation_1.booleanValidator, required: true },
                    error: { validator: validation_1.stringValidator5000 },
                    unimplemented: { validator: validation_1.booleanValidator },
                }
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            cancelConditions: {
                validator: validation_1.cancelConditionsValidator,
            },
            automationStepId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['automation_steps'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // worth keeping as a log of some automated action, even if the automation itself is no longer active
                    }]
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            journeyId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // worth keeping as a log of some automated action, even if the automation itself is no longer active
                    }]
            },
            event: {
                validator: validation_1.automationEventValidator,
                examples: [{
                        type: "onJourneyStart",
                        info: {},
                    }],
                required: true,
            },
            action: {
                validator: validation_1.automationActionValidator,
                required: true,
                examples: [{
                        type: "sendEmail",
                        info: {
                            senderId: constants_1.PLACEHOLDER_ID,
                            templateId: constants_1.PLACEHOLDER_ID,
                        },
                    }]
            },
            status: {
                validator: validation_1.automatedActionStatusValidator,
                required: true,
                examples: ['active']
            },
            processAfter: {
                validator: validation_1.nonNegNumberValidator,
                required: true,
                examples: [Date.now()],
            },
            journeyContext: { validator: validation_1.journeyContextValidator },
            externalId: { validator: validation_1.stringValidator100 },
            // index into AUTOMATED_ACTION_CANCEL_REASONS. Set together with cancelledBy: a cancelReason of
            // 'Removed by User' with no cancelledBy is how a Remove from All Journeys cancellation is
            // displayed as "Removed by Automation", so writing one without the other mislabels the row.
            cancelReason: { validator: validation_1.automatedActionCancelReasonValidator },
            cancelledBy: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
            },
        }
    },
    user_logs: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: []
        },
        defaultActions: { read: {}, readMany: {} },
        customActions: {
            restore_deleted: {
                op: "custom", access: 'create', method: "post",
                name: 'Restore a deleted record',
                path: '/user-logs/restore-deleted',
                description: "Re-creates a deleted record, and the records that were cascade-deleted with it, from the audit log. "
                    + "Admin only. Currently supports contacts (endusers) only. Idempotent: pressing it again finishes an "
                    + "interrupted restore and duplicates nothing. Best-effort: only records captured in the audit log are restored.",
                adminOnly: true,
                parameters: {
                    userLogId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    resource: { validator: validation_1.stringValidator100 },
                    resourceId: { validator: validation_1.mongoIdStringRequired },
                    restoredCounts: { validator: countsByModelValidator },
                    skippedCounts: { validator: countsByModelValidator },
                    failedModels: { validator: validation_1.listOfStringsValidatorEmptyOk },
                },
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            userId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                // dependencies: [{
                //   dependsOn: ['users'], 
                //   dependencyField: '_id',
                //   relationship: 'foreignKey',
                //   onDependencyDelete: 'delete',
                // }]
            },
            enduserId: { validator: validation_1.mongoIdStringRequired },
            resource: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
            },
            resourceId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
            },
            action: {
                validator: validation_1.CUDStringValidator,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
            },
        }
    },
    user_notifications: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: [
                { type: 'filter', field: 'userId' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            bulk_update: {
                op: "custom", access: 'create', method: "post",
                name: 'Bulk update (read or delete)',
                path: '/notifications/bulk-update',
                description: "Marks all as read, or deletes all notifications",
                parameters: {
                    action: { validator: validation_1.stringValidator250 },
                },
                returns: {},
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            userId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            type: { validator: validation_1.stringValidator100, required: true, examples: ['type'] },
            message: { validator: validation_1.stringValidator5000, required: true, examples: ['message'] },
            read: { validator: validation_1.booleanValidator },
            relatedRecords: { validator: validation_1.listOfRelatedRecordsValidator },
        }
    },
    enduser_observations: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'When created by an enduser, enduserId must match their id',
                    evaluate: ({ enduserId }, _, session) => {
                        if (session.type === constants_1.ENDUSER_SESSION_TYPE && session.id !== enduserId)
                            return "enduserId does not match creator id for enduser session";
                    }
                },
                {
                    // externalId links an observation to an integration record (updates: enduserUpdatesDisabled).
                    explanation: 'Endusers cannot set externalId on observations they create',
                    evaluate: (doc, _, session, method) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (method === 'create' && doc.externalId !== undefined)
                            return "externalId cannot be set by endusers";
                    }
                },
            ],
        },
        defaultActions: {
            ...constants_1.DEFAULT_OPERATIONS,
            create: {
                warnings: [
                    `"timestamp" is the datetime displayed in the Tellescope UI for Vitals, and defaults to the submission datetime with a precision of milliseconds. A "createdAt" timestamp is tracked automatically with a precision of seconds. "recordedAt" can be used to store another datetime but is not required and not exposed in our UI.`,
                ],
            },
            createMany: {
                warnings: [
                    `"timestamp" is the datetime displayed in the Tellescope UI for Vitals, and defaults to the submission datetime with a precision of milliseconds. A "createdAt" timestamp is tracked automatically with a precision of seconds. "recordedAt" can be used to store another datetime but is not required and not exposed in our UI.`,
                ],
            }
        },
        customActions: {
            load: {
                op: "custom", access: 'read', method: "get",
                name: 'Load Enduser Observations (Vitals)',
                path: '/enduser-observations/load',
                description: "Loads all observations between a given time period for an Enduser, including id, timestamp, measurement, and source",
                parameters: {
                    from: { validator: validation_1.dateValidator, required: true },
                    to: { validator: validation_1.dateValidator, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    careTeam: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    unreviewed: { validator: validation_1.booleanValidator },
                },
                returns: {
                    observations: { validator: 'enduser_observations', required: true },
                },
            },
            acknowledge: {
                op: "custom", access: 'update', method: "post",
                name: 'Acknowledge Observations (Vitals)',
                path: '/enduser-observations/acknowledge',
                description: "Bulk acknowledge (mark reviewed) EnduserObservations or update exclusion flag for vital count lookback",
                parameters: {
                    ids: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    excludeFromVitalCountLookback: { validator: validation_1.booleanValidator },
                },
                returns: {},
            },
        },
        enduserActions: { create: {}, createMany: {}, read: {}, readMany: {}, load: {}, update: { creatorOnly: true }, delete: { creatorOnly: true } },
        fields: {
            ...BuiltInFields,
            timestampIsEstimated: { validator: validation_1.booleanValidator },
            category: {
                required: true,
                validator: validation_1.FHIRObservationCategoryValidator,
                examples: ['vital-signs', 'laboratory'],
            },
            status: {
                required: true,
                validator: validation_1.FHIRObservationStatusCodeValidator,
                examples: ['final'],
            },
            measurement: {
                required: true,
                validator: validation_1.FHIRObservationValueValidator,
                examples: [{
                        unit: 'mmol',
                        value: 8,
                    }],
            },
            components: {
                validator: validation_1.observationComponentsValidator,
                examples: [[{ code: { text: 'Protein' }, valueQuantity: { value: 42, unit: 'g' } }]],
            },
            enduserId: {
                required: true,
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            code: { validator: validation_1.stringValidator },
            source: { validator: validation_1.stringValidator },
            type: { validator: validation_1.stringValidator },
            notes: { validator: validation_1.stringValidator },
            qualitativeResult: { validator: validation_1.stringValidator250 },
            refRange: { validator: validation_1.stringValidator250 },
            statusIndicator: { validator: validation_1.stringValidator100 },
            recordedAt: { validator: validation_1.dateValidator },
            reviewedAt: { validator: validation_1.dateValidatorOptional },
            timestamp: { validator: validation_1.dateValidator, initializer: () => new Date() },
            statusChangedBy: { validator: validation_1.mongoIdStringRequired },
            beforeMeal: { validator: validation_1.booleanValidator },
            medStatus: { validator: validation_1.stringValidator },
            flags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay, enduserUpdatesDisabled: true },
            irregularHeartbeat: { validator: validation_1.booleanValidator },
            dontTrigger: { validator: validation_1.booleanValidator },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            showWithPlotsByUnit: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            invalidationReason: { validator: validation_1.stringValidatorOptionalEmptyOkay },
            externalId: { validator: validation_1.stringValidator250, enduserUpdatesDisabled: true },
            // enduserUpdatesDisabled: the Vital Count trigger's programs filter is a database predicate over
            // this field, so an enduser could otherwise re-tag a reading they created and move themselves
            // between non-adherence thresholds. `create` stays open to enduser sessions, and the field stays
            // enduser-readable — the patient is enrolled in the program.
            programs: { validator: validation_1.recordProgramsValidator, enduserUpdatesDisabled: true },
        }
    },
    managed_content_records: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'Endusers cannot self-publish managed content or bind it to another enduser',
                    evaluate: (doc, _, session) => {
                        if (session.type !== constants_1.ENDUSER_SESSION_TYPE)
                            return;
                        if (doc.publicRead)
                            return "publicRead cannot be set by endusers";
                        if (doc.allowUnauthenticatedAccess)
                            return "allowUnauthenticatedAccess cannot be set by endusers";
                        if (doc.forInternalUse)
                            return "forInternalUse cannot be set by endusers";
                        if (doc.enduserId !== undefined && doc.enduserId !== session.id)
                            return "enduserId does not match creator id for enduser session";
                    }
                },
            ],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            update_indexes: {
                op: "custom", access: 'update', method: "patch",
                name: 'Update Indexes',
                path: '/managed-content-records/update-indexes',
                description: "Updates indexes for a number of managed content records to adjust the default sorting",
                parameters: {
                    updates: { validator: validation_1.indexUpdatesValidator, required: true },
                },
                returns: {},
            },
        },
        publicActions: {
            load_unauthenticated: {
                op: 'custom', access: 'read', method: 'get',
                path: '/managed-content-records/load-unauthenticated',
                name: "For accessing content which is available without authentication",
                description: "",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    record: { validator: 'managed_content_record', required: true },
                }
            },
        },
        enduserActions: {
            // Content attachments grant file access, so only staff may create content.
            read: {}, readMany: {},
        },
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            slug: { validator: validation_1.stringValidator250 },
            title: {
                validator: validation_1.stringValidator1000,
                required: true,
                examples: ["Template Name"],
            },
            category: {
                validator: validation_1.stringValidator100,
            },
            description: {
                validator: validation_1.stringValidator5000,
                examples: ["Template Subject"],
            },
            textContent: {
                validator: validation_1.stringValidator25000,
                required: true,
                examples: ["This is the template message......"],
            },
            htmlContent: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            editorState: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            type: {
                validator: validation_1.managedContentRecordTypeValidator,
                updatesDisabled: true,
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete', // if enduserId exist (should only be for Individual), clean up as dependency of enduser
                    }]
            },
            assignmentType: { validator: validation_1.managedContentRecordAssignmentTypeValidator },
            attachments: {
                validator: validation_1.listOfChatAttachmentsValidator,
            },
            blocks: { validator: validation_1.blocksValidator },
            headerPhoto: { validator: validation_1.stringValidator250 },
            publicRead: { validator: validation_1.booleanValidator },
            mode: { validator: validation_1.messageTemplateModeValidator, },
            files: { validator: validation_1.listOfStringsValidatorEmptyOk },
            tags: { validator: validation_1.listOfStringsValidatorEmptyOk },
            embeddingType: { validator: validation_1.embeddingTypeValidator },
            embedding: { validator: (0, validation_1.listValidator)(validation_1.numberValidator) },
            forInternalUse: { validator: validation_1.booleanValidator },
            allowUnauthenticatedAccess: { validator: validation_1.booleanValidator },
            portalIndex: { validator: validation_1.numberValidator },
        }
    },
    managed_content_record_assignments: {
        info: {},
        constraints: {
            unique: [
                ['contentId', 'enduserId'],
            ],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            contentId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['managed_content_records'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
        }
    },
    forums: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Template Name"],
            },
            description: {
                validator: validation_1.stringValidator5000,
                examples: ["Template Subject"],
            },
            publicRead: { validator: validation_1.booleanValidator },
            slug: { validator: validation_1.stringValidator250 },
        },
    },
    forum_posts: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'forums', foreignField: '_id', accessField: 'forumId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { create: {}, read: {}, readMany: {}, update: { creatorOnly: true }, delete: { creatorOnly: true } },
        fields: {
            ...BuiltInFields,
            forumId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forums'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            postedBy: {
                validator: validation_1.userIdentityValidator,
                initializer: (_, s) => ({ type: s.type, id: s.id }),
                enduserCreateDisabled: true,
                enduserUpdatesDisabled: true,
            },
            numComments: {
                validator: validation_1.nonNegNumberValidator,
                initializer: () => 0,
                updatesDisabled: true,
            },
            numLikes: {
                validator: validation_1.nonNegNumberValidator,
                updatesDisabled: true,
                initializer: () => 0,
            },
            title: {
                validator: validation_1.stringValidator5000,
                required: true,
                examples: ["This is the template message......"],
            },
            textContent: {
                validator: validation_1.stringValidator25000,
                required: true,
                examples: ["This is the template message......"],
            },
            htmlContent: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            editorState: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            slug: { validator: validation_1.stringValidator250 },
            attachments: {
                validator: validation_1.listOfChatAttachmentsValidator,
            },
        },
    },
    post_comments: {
        info: {
            sideEffects: {
                create: [sideEffects.updatePostCommentCount],
                update: [sideEffects.updatePostCommentCount],
            }
        },
        constraints: {
            unique: [],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'forums', foreignField: '_id', accessField: 'forumId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { create: {}, read: {}, readMany: {}, delete: { creatorOnly: true } },
        fields: {
            ...BuiltInFields,
            forumId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forums'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            postId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forum_posts'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            threadId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                initializer: s => { var _a; return (_a = s.replyTo) !== null && _a !== void 0 ? _a : ''; },
                dependencies: [{
                        dependsOn: ['post_comments'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop',
                    }]
            },
            replyTo: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['post_comments'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop',
                    }]
            },
            postedBy: {
                validator: validation_1.userIdentityValidator,
                initializer: (_, s) => ({ type: s.type, id: s.id }),
                enduserCreateDisabled: true,
            },
            attachments: { validator: validation_1.listOfStringsValidator },
            textContent: {
                validator: validation_1.stringValidator25000,
                required: true,
                examples: ["This is the template message......"],
            },
            htmlContent: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            editorState: {
                validator: validation_1.stringValidator25000,
                examples: ["This is the template message......"],
            },
            numLikes: { validator: validation_1.nonNegNumberValidator, updatesDisabled: true },
            numReplies: { validator: validation_1.nonNegNumberValidator, updatesDisabled: true },
        },
    },
    post_likes: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'forums', foreignField: '_id', accessField: 'forumId' }]
        },
        defaultActions: { read: {}, readMany: {}, delete: {} }, // create is custom
        enduserActions: { create: {}, unlike_post: {}, readMany: {} },
        customActions: {
            create: {
                op: "custom", access: 'create', method: "post",
                name: 'Like Forum Post',
                path: '/post-like', // follows default format
                description: "Likes a post",
                parameters: {
                    postId: { validator: validation_1.mongoIdStringRequired, required: true },
                    forumId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {} //authToken: { validator: stringValidator5000 } },
            },
            unlike_post: {
                op: "custom", access: 'update', method: "post",
                name: 'Unlike Forum Post',
                path: '/unlike-forum-post',
                description: "Removes a like for a given forum post",
                parameters: {
                    postId: { validator: validation_1.mongoIdStringRequired, required: true },
                    forumId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {} //authToken: { validator: stringValidator5000 } },
            },
        },
        fields: {
            ...BuiltInFields,
            // creator: {
            //   ...BuiltInFields.creator,
            //   dependencies: [{
            //       dependsOn: ['endusers'], 
            //       dependencyField: '_id',
            //       relationship: 'foreignKey',
            //       onDependencyDelete: 'delete',
            //     },
            //     {
            //       dependsOn: ['users'], 
            //       dependencyField: '_id',
            //       relationship: 'foreignKey',
            //       onDependencyDelete: 'delete',
            //     }
            //   ],
            // },
            forumId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forums'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            postId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forum_posts'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
        },
    },
    comment_likes: {
        info: {},
        constraints: {
            unique: [
                ['commentId', 'creator'], // one per eventId-creator combo
            ],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'forums', foreignField: '_id', accessField: 'forumId' }]
        },
        customActions: {},
        defaultActions: { create: {}, read: {}, readMany: {}, delete: { creatorOnly: true } },
        enduserActions: { create: {}, read: {}, readMany: {}, delete: {} },
        fields: {
            ...BuiltInFields,
            forumId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forums'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            postId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['forum_posts'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            commentId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['post_comments'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
        }
    },
    organizations: {
        info: {},
        constraints: {
            unique: [],
            globalUnique: ['subdomain'], // must be unique across all organizations in tellescope
            relationship: [
                {
                    explanation: 'Only organization owner can update owner',
                    evaluate: (updated, lookup, session, type, options) => {
                        var _a;
                        if (type !== 'update')
                            return; // not updating
                        if (!((_a = options.updates) === null || _a === void 0 ? void 0 : _a.owner))
                            return; // not changing owner
                        if (!options.original)
                            return; // original not provided to check previous owner (bug)
                        const original = options.original;
                        if (original.owner) {
                            if (original.owner !== session.id) {
                                return "Only owner can change ownership";
                            }
                        }
                        else if (original.creator !== session.id) {
                            return "Only creator can set initial owner";
                        }
                    }
                },
                {
                    // Who must pass MFA, whether Okta's MFA stands in for Tellescope's, and who may switch is the
                    // organization's sign-in policy. A switched session (actorUserId: someone operating an account
                    // on a grant) changing it would widen what every later switch may do, including its own after
                    // the grant ends. Key presence, so false counts.
                    explanation: "A switched session cannot change the organization's sign-in policy",
                    evaluate: (updated, lookup, session, type, options) => {
                        if (type !== 'update')
                            return;
                        if (!(session === null || session === void 0 ? void 0 : session.actorUserId))
                            return;
                        if (['oktaSatisfiesMFA', 'enforceMFA', 'accountSwitchingEnabled'].some(f => { var _a; return f in ((_a = options === null || options === void 0 ? void 0 : options.updates) !== null && _a !== void 0 ? _a : {}); })) {
                            return "Only the account owner's own session can change the organization's sign-in policy, not a switched account";
                        }
                    }
                },
                {
                    explanation: 'Subscription date, period, and feature enablement cannot be updated',
                    evaluate: (updated, lookup, session, type, options) => {
                        if (type !== 'update')
                            return; // not updating
                        // Key presence, not truthiness: testing the value let an org admin CLEAR any of these
                        // (bedrockAIAllowed: false, subscriptionPeriod: 0, subscriptionExpiresAt: '') because the
                        // falsy value short-circuited this guard before the session.isa check ever ran. They could
                        // never grant themselves a flag, but they could switch one off.
                        if (!SUPER_ADMIN_ONLY_ORGANIZATION_FIELDS.some(f => { var _a; return f in ((_a = options.updates) !== null && _a !== void 0 ? _a : {}); }))
                            return; // not changing
                        if (session.type === 'enduser')
                            return "User only";
                        if (!session.isa)
                            return "Not allowed";
                    }
                },
                {
                    explanation: 'AI credit alerts require at least one notification recipient',
                    // An alert threshold with nobody to notify is a setting that silently does nothing, so
                    // the pair is refused rather than saved with a warning. Both directions are covered:
                    // setting a threshold while the merged recipient list is empty, and emptying the list
                    // while a threshold is already stored.
                    evaluate: (updated, lookup, session, type, options) => {
                        var _a, _b;
                        if (type !== 'create' && type !== 'update')
                            return;
                        const updates = ((_a = options.updates) !== null && _a !== void 0 ? _a : {});
                        const original = ((_b = options.original) !== null && _b !== void 0 ? _b : {});
                        // PRESENCE, never truthiness — the same rule as the two constraints above. `0` is a
                        // legitimate threshold ("only tell me when I actually run out") and `[]` is exactly
                        // the recipient list this rule exists to catch; both are falsy.
                        const thresholdInUpdates = 'aiCreditAlertThreshold' in updates;
                        const emailsInUpdates = 'aiCreditAlertEmails' in updates;
                        if (type === 'update' && !thresholdInUpdates && !emailsInUpdates)
                            return; // not changing
                        // On create `options.updates` is not populated (routing.ts passes `{}`), so the built
                        // document is what has to be inspected.
                        const created = updated;
                        // Merged state: the update's value where the update carries the field, the stored one
                        // otherwise.
                        const threshold = type === 'create'
                            ? created.aiCreditAlertThreshold
                            : thresholdInUpdates ? updates.aiCreditAlertThreshold : original.aiCreditAlertThreshold;
                        // `aiCreditAlertEmails` is a LIST, and withObjectUpdates (api/modules/database.ts)
                        // turns a list update into a `$push` unless `replaceObjectFields` is set — so
                        // `aiCreditAlertEmails: []` on its own appends nothing and leaves the stored list
                        // alone, and only a replacing update can actually empty it. Modelling that here is
                        // what keeps the rule from refusing a save that would not have emptied anything, and
                        // what lets the cap below count the list as it will be STORED.
                        const emails = (() => {
                            var _a, _b;
                            if (type === 'create')
                                return created.aiCreditAlertEmails;
                            if (!emailsInUpdates)
                                return original.aiCreditAlertEmails;
                            if (options.replaceObjectFields)
                                return updates.aiCreditAlertEmails;
                            return [...((_a = original.aiCreditAlertEmails) !== null && _a !== void 0 ? _a : []), ...((_b = updates.aiCreditAlertEmails) !== null && _b !== void 0 ? _b : [])];
                        })();
                        // The ceiling on the list, BEFORE the "no threshold" return below: a list can be grown
                        // with no threshold stored, and the default threshold still sends to it. Each alert is
                        // one email per address from Tellescope's own notifications address, so an uncapped
                        // list is a way to mail any number of unverified third parties. Only when the update
                        // carries the list (or on create), so an unrelated threshold change is never refused
                        // on account of a list this update did not touch.
                        //
                        // NOT atomic: this reads the stored list and the write that follows appends to it, so
                        // appends racing each other can each pass and together store more than the cap. That
                        // is tolerated because the cap that bounds MAIL is applied again when an alert is sent
                        // (runAICreditAlertCheck); an over-long stored list only shows addresses that are
                        // never written to, and any further append to it is refused.
                        if ((type === 'create' || emailsInUpdates)
                            && Array.isArray(emails) && emails.length > Utilities.MAX_AI_CREDIT_ALERT_RECIPIENTS) {
                            return `AI credit alerts can have at most ${Utilities.MAX_AI_CREDIT_ALERT_RECIPIENTS} recipient emails`;
                        }
                        if (threshold === undefined)
                            return; // no threshold stored or being set — nothing to require
                        // An update field validates with isOptional, and build_validator returns '' unchanged
                        // before any numeric coercion — so `aiCreditAlertThreshold: ''` would be STORED as a
                        // falsy non-number, read back by resolveAICreditAlertThreshold as "unset", and
                        // silently restore the $10 default. That is precisely the inert threshold this rule
                        // exists to prevent, so refuse it instead of storing it.
                        if (typeof threshold !== 'number' || !Number.isFinite(threshold)) {
                            return 'AI credit alert threshold must be a number of credits';
                        }
                        if (Array.isArray(emails) && emails.length > 0)
                            return;
                        return 'At least one AI credit alert recipient email is required when an alert threshold is set';
                    }
                },
                {
                    explanation: 'Nested list fields in settings must not contain duplicates',
                    evaluate: (updated, lookup, session, type, options) => {
                        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
                        if (type !== 'update')
                            return;
                        if (!((_a = options.updates) === null || _a === void 0 ? void 0 : _a.settings))
                            return;
                        const updateSettings = options.updates.settings;
                        const originalSettings = (_b = options.original) === null || _b === void 0 ? void 0 : _b.settings;
                        if (!updateSettings)
                            return;
                        const isReplace = !!options.replaceObjectFields;
                        const checkStringArray = (newArr, oldArr, label) => {
                            if (!newArr)
                                return;
                            const hasDupesWithin = newArr.length !== new Set(newArr).size;
                            if (isReplace) {
                                // Only reject if replacement has internal dupes AND grows the array
                                if (hasDupesWithin && newArr.length > (oldArr || []).length)
                                    return `Duplicate value in ${label}`;
                            }
                            else {
                                // Merge: reject if new values have internal dupes or overlap with existing
                                if (hasDupesWithin)
                                    return `Duplicate value in ${label}`;
                                if (oldArr) {
                                    const oldSet = new Set(oldArr);
                                    if (newArr.some(v => oldSet.has(v)))
                                        return `Duplicate value in ${label}`;
                                }
                            }
                        };
                        const checkObjectArray = (newArr, oldArr, key, label) => {
                            if (!newArr)
                                return;
                            const newValues = newArr.map(item => item[key]);
                            const hasDupesWithin = newValues.length !== new Set(newValues).size;
                            if (isReplace) {
                                if (hasDupesWithin && newArr.length > (oldArr || []).length)
                                    return `Duplicate ${key} in ${label}`;
                            }
                            else {
                                if (hasDupesWithin)
                                    return `Duplicate ${key} in ${label}`;
                                if (oldArr) {
                                    const oldKeys = new Set(oldArr.map(item => item[key]));
                                    if (newValues.some(v => oldKeys.has(v)))
                                        return `Duplicate ${key} in ${label}`;
                                }
                            }
                        };
                        return (checkObjectArray((_c = updateSettings.endusers) === null || _c === void 0 ? void 0 : _c.customFields, (_d = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.endusers) === null || _d === void 0 ? void 0 : _d.customFields, 'field', 'settings.endusers.customFields')
                            || checkObjectArray((_e = updateSettings.endusers) === null || _e === void 0 ? void 0 : _e.builtinFields, (_f = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.endusers) === null || _f === void 0 ? void 0 : _f.builtinFields, 'field', 'settings.endusers.builtinFields')
                            || checkStringArray((_g = updateSettings.endusers) === null || _g === void 0 ? void 0 : _g.tags, (_h = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.endusers) === null || _h === void 0 ? void 0 : _h.tags, 'settings.endusers.tags')
                            || checkStringArray((_j = updateSettings.endusers) === null || _j === void 0 ? void 0 : _j.dontRecordCallsToPhone, (_k = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.endusers) === null || _k === void 0 ? void 0 : _k.dontRecordCallsToPhone, 'settings.endusers.dontRecordCallsToPhone')
                            || checkStringArray((_l = updateSettings.calendar) === null || _l === void 0 ? void 0 : _l.cancelReasons, (_m = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.calendar) === null || _m === void 0 ? void 0 : _m.cancelReasons, 'settings.calendar.cancelReasons'));
                    }
                },
                {
                    explanation: 'messagingTags must not contain duplicates',
                    evaluate: (updated, lookup, session, type, options) => {
                        var _a;
                        var _b;
                        if (type !== 'update')
                            return;
                        // Key presence, not truthiness. `messagingTags: []` -- the write that clears the list
                        // after deleting the last entry -- must still be evaluated, and an empty array is the
                        // only legal falsy-looking value here. `undefined` is the one value that means
                        // "this write does not touch the field".
                        const updates = options.updates;
                        if ((updates === null || updates === void 0 ? void 0 : updates.messagingTags) === undefined)
                            return;
                        const newTags = updates.messagingTags;
                        if (!Array.isArray(newTags))
                            return; // a non-array is rejected by the validator already
                        const oldTags = (_b = (_a = options.original) === null || _a === void 0 ? void 0 : _a.messagingTags) !== null && _b !== void 0 ? _b : [];
                        // What must be duplicate-free is the RESULTING list, not the submitted one:
                        //  - replace mode stores exactly what was submitted, so any duplicate inside it is a
                        //    duplicate in the result -- including a same-length rename of one entry onto
                        //    another's name, which the settings constraint's checkStringArray lets through
                        //    because it only rejects a replacement that GROWS the array.
                        //  - merge mode pushes, so the result is the stored list plus the submitted values; a
                        //    submitted value equal to another submitted value OR to one already stored is a
                        //    duplicate in the result.
                        const resulting = options.replaceObjectFields ? newTags : [...oldTags, ...newTags];
                        if (resulting.length !== new Set(resulting).size)
                            return 'Duplicate value in messagingTags';
                    }
                },
                {
                    explanation: 'Each form id may appear only once in healthieAnswersToSync',
                    // The same shape as the messagingTags rule above: what must be free of repeats is the
                    // RESULTING list (replace mode stores the submitted list, merge mode pushes onto the stored
                    // one), so a same-length replacement holding a repeat is refused too. Ids compare trimmed,
                    // as they do when a synced note is matched to an entry; blank ids are ignored.
                    evaluate: (updated, lookup, session, type, options) => {
                        var _a;
                        var _b;
                        if (type !== 'update')
                            return;
                        const updates = options.updates;
                        if ((updates === null || updates === void 0 ? void 0 : updates.healthieAnswersToSync) === undefined)
                            return;
                        const newEntries = updates.healthieAnswersToSync;
                        if (!Array.isArray(newEntries))
                            return; // a non-array is rejected by the validator already
                        const oldEntries = (_b = (_a = options.original) === null || _a === void 0 ? void 0 : _a.healthieAnswersToSync) !== null && _b !== void 0 ? _b : [];
                        const resulting = options.replaceObjectFields ? newEntries : [...oldEntries, ...newEntries];
                        const ids = resulting
                            .map(e => (typeof (e === null || e === void 0 ? void 0 : e.id) === 'string' ? e.id.trim() : ''))
                            .filter(id => id !== '');
                        if (ids.length !== new Set(ids).size)
                            return 'Duplicate form id in healthieAnswersToSync';
                    }
                },
            ],
        },
        defaultActions: { read: {}, readMany: {}, update: {},
            /* in API, deleting root organization is explicitly blocked, but this allows for deleting sub organizations */
            delete: {}
        },
        customActions: {
            create_and_join: {
                op: "custom", access: 'create', method: "post",
                name: 'Create and Join Organization',
                path: '/organizations/create-and-join',
                description: "Creates and joins a new organization",
                parameters: {
                    name: { validator: validation_1.stringValidator250, required: true },
                    subdomain: { validator: validation_1.slugValidator, required: true },
                },
                returns: {
                    authToken: { validator: validation_1.stringValidator, required: true },
                    organization: { validator: 'organization', required: true },
                    user: { validator: 'user', required: true },
                }
            },
            add_athena_subscription: {
                op: "custom", access: 'create', method: "post",
                adminOnly: true,
                name: 'Add Athena Subscription',
                path: '/organizations/athena-subscription',
                description: "Creates an Athena subscription",
                parameters: {
                    startAt: { validator: validation_1.dateValidator },
                    type: { validator: validation_1.athenaSubscriptionTypeValidator, required: true },
                    frequency: { validator: validation_1.nonNegNumberValidator, required: true },
                },
                returns: {
                    organization: { validator: 'organization' },
                }
            },
            sync_athena_subscription: {
                op: "custom", access: 'create', method: "post",
                adminOnly: true,
                name: 'Sync Athena Subscription',
                path: '/organizations/sync-athena-subscription',
                description: "Syncs an Athena subscription",
                parameters: {
                    type: { validator: validation_1.athenaSubscriptionTypeValidator, required: true },
                    backgroundTaskId: { validator: validation_1.mongoIdStringOptional, },
                    enduserId: { validator: validation_1.mongoIdStringOptional, },
                },
                returns: {}
            },
            sync_note_to_canvas: {
                op: "custom", access: 'read', method: "post",
                name: 'Push Canvas Note',
                path: '/organizations/sync-note-to-canvas',
                description: "Syncs a text note to canvas using questionnaire details in canvasMessageSync",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    note: { validator: validation_1.stringValidator25000, required: true },
                },
                returns: {
                    canvasId: { validator: validation_1.stringValidator100, required: true }
                }
            },
            link_twilio: {
                op: "custom", access: 'update', method: "post",
                adminOnly: true,
                name: 'Link Twilio',
                path: '/organizations/link-twilio',
                description: "Links to an existing Twilio sub-account configuration or creates a new one",
                parameters: {},
                returns: {
                    organization: { validator: 'organization', required: true },
                }
            },
            load_twilio_embed: {
                op: "custom", access: 'read', method: "get",
                adminOnly: true,
                name: 'Get Twilio Embed',
                path: '/organizations/twilio-embed',
                description: "Gets detail to load an embedded Twilio UI in Tellescope. Use type='tfn-verification' for TFN verification embed.",
                parameters: {
                    type: { validator: validation_1.stringValidator },
                    phoneNumberSid: { validator: validation_1.stringValidator },
                },
                returns: {
                    id: { validator: validation_1.stringValidator },
                    inquiryId: { validator: validation_1.stringValidator },
                    phoneNumberSid: { validator: validation_1.stringValidator },
                    token: { validator: validation_1.stringValidator, required: true },
                }
            },
        },
        enduserActions: {},
        publicActions: {
            get_theme: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Organization Theme',
                path: '/organization-theme', // follows default format
                description: "Gets theme information for an organization",
                parameters: {
                    businessId: { validator: validation_1.mongoIdStringRequired },
                    organizationIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                },
                returns: {
                    theme: { validator: validation_1.organizationThemeValidator, required: true },
                }
            },
        },
        fields: {
            ...BuiltInFields,
            inboxThreadsBuiltFrom: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            inboxThreadsBuiltTo: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            outOfOfficeHours: { validator: validation_1.outOfOfficeBlocksValidator },
            bedrockAIAllowed: { validator: validation_1.booleanValidator }, // restricted to Telescope super admin only
            stediAllowed: { validator: validation_1.booleanValidator }, // restricted to Telescope super admin only
            // ceilings on patient-started eligibility checks; billing configuration, so hidden from patients
            stediPatientChecksPerHour: { validator: validation_1.stediPatientCheckLimitValidator, redactions: ['enduser'] },
            stediPatientChecksPerDay: { validator: validation_1.stediPatientCheckLimitValidator, redactions: ['enduser'] },
            plan: {
                validator: (0, validation_1.objectValidator)({
                    type: validation_1.stringValidatorOptional,
                }),
            },
            onboardingStatus: { validator: validation_1.userPortalSettingsValidator }, // key-value store, same shape as User.portalSettings; read/write for org admins (not super-admin restricted)
            creditCount: { validator: validation_1.numberValidator, readonly: true },
            /* ------------------- AI credit low-balance alerts ------------------- */
            // Threshold in CREDITS, the same unit as creditCount above ($1 = 1,000,000). Writable by
            // an organization admin (deliberately NOT in SUPER_ADMIN_ONLY_ORGANIZATION_FIELDS — it
            // controls when a customer is warned about their own balance, not whether they may spend).
            // Unset means DEFAULT_AI_CREDIT_ALERT_THRESHOLD ($10); there is no migration.
            // `redactions: ['enduser']` on both: applyRedactions is a DENYLIST over schema fields, so a
            // field that is not listed is handed to whoever can read the record. `enduserActions` is
            // empty today, so no patient-session read of an organization exists — this is the guarantee
            // that holds if one is ever added, rather than leaving the billing contacts' addresses to be
            // noticed later. Staff sessions are unaffected: the nav-bar banner reads the threshold from
            // a user session, and the module test pins both halves (ai_credit_alerts.test.ts).
            aiCreditAlertThreshold: { validator: validation_1.nonNegNumberValidator, redactions: ['enduser'] },
            // Alert recipients. Unique + lowercased by the validator; an EMPTY list alongside a stored
            // threshold is refused by the 'AI credit alerts require at least one notification
            // recipient' relationship constraint above, so a threshold is never silently inert. The same
            // constraint refuses a list longer than MAX_AI_CREDIT_ALERT_RECIPIENTS.
            aiCreditAlertEmails: {
                validator: validation_1.listOfEmailsValidatorUniqueOptionalOrEmptyOkay,
                redactions: ['enduser'],
            },
            // Server-only per-episode markers, set by the atomic claim in modules/ai_credit_alerts.ts.
            // `readonly: true` keeps every session from writing them (a customer could otherwise
            // silence their own alerts, or re-trigger them at will), and `redactions: ['all']` keeps
            // them out of every read that goes through applyRedactions and out of aggregation output —
            // applyRedactions is a denylist over schema FIELDS, so omitting them from the schema
            // entirely would have left them exposed by convert_id_name's spread. NOT every response:
            // organizations.link_twilio and organizations.add_athena_subscription (both adminOnly,
            // api/v1/api.ts) answer with the stored record unredacted, so an Admin can read these two
            // timestamps for their own organization there. They say when it was emailed about its own
            // balance: no credential, no PHI, and still unwritable.
            aiCreditAlertLowSentAt: { validator: validation_1.dateValidator, readonly: true, redactions: ['all'] },
            aiCreditAlertZeroSentAt: { validator: validation_1.dateValidator, readonly: true, redactions: ['all'] },
            stripeKeyDetails: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    key: validation_1.stringValidator5000EmptyOkay,
                    title: validation_1.stringValidator5000EmptyOkay,
                }))
            },
            metriportIntegrationDetails: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidator5000EmptyOkay,
                    environment: validation_1.stringValidator1000Optional,
                }))
            },
            healthieIntegrationIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, readonly: true }, // tenantIds of additional Healthie integrations; maintained by integrations create/delete side effects
            // the site URLs (Integration.authentication.info.external_id) of the organization's Chargebee
            // integrations, as entered; maintained by integrations add/remove_api_key_integration
            chargebeeEnvironments: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, readonly: true },
            chargebeeBusinessEntities: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    environment: validation_1.stringValidator1000,
                    businessEntityId: validation_1.stringValidator1000,
                    name: validation_1.stringValidator1000Optional,
                }))
            },
            name: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Template Name"],
            },
            subdomain: {
                validator: validation_1.slugValidator,
                required: true,
                readonly: true, // mutated only by Tellescope (internal); see CloudFront portal-v2 alias safety
                examples: ["subdomain"],
            },
            limits: {
                validator: validation_1.organizationLimitsValidator,
                readonly: true, // to be set by Tellescope super admin only
            },
            owner: { validator: validation_1.mongoIdStringRequired },
            parentOrganizationId: { validator: validation_1.mongoIdStringRequired },
            subscriptionExpiresAt: { validator: validation_1.dateValidator },
            subscriptionPeriod: { validator: validation_1.numberValidator },
            logoVersion: { validator: validation_1.numberValidator },
            faviconVersion: { validator: validation_1.numberValidator },
            roles: { validator: validation_1.listOfStringsValidatorEmptyOk },
            skills: { validator: validation_1.listOfStringsValidator },
            // Pre-defined message tags offered on timeline Email / SMS / Group MMS / Chat items.
            // EmptyOk so clearing the list to [] is a legal write (a delete of the last entry).
            // Duplicates are rejected by the 'messagingTags must not contain duplicates' relationship
            // constraint in constraints.relationship above, which -- unlike a `unique: true` validator
            // -- can also see the STORED list, and so can catch a merge-mode push of a value the org
            // already has.
            messagingTags: { validator: validation_1.listOfStringsValidatorEmptyOk },
            themeColor: { validator: validation_1.stringValidator100 },
            themeColorSecondary: { validator: validation_1.stringValidator100 },
            enduserDisplayName: { validator: validation_1.stringValidator100 },
            customPortalURL: { validator: validation_1.stringValidator250 },
            customPortalURLs: { validator: validation_1.listOfStringsValidator },
            subdomains: { validator: validation_1.listOfStringsValidator },
            portalSettings: { validator: validation_1.portalSettingsValidator },
            settings: { validator: validation_1.organizationSettingsValidator },
            timezone: { validator: validation_1.timezoneValidator },
            forwardAllIncomingEmailsTo: { validator: validation_1.emailValidator },
            zendeskSettings: {
                validator: (0, validation_1.objectValidator)({
                    priorityGroups: validation_1.listOfStringsValidatorOptionalOrEmptyOk,
                    resolutionFieldId: validation_1.stringValidatorOptionalEmptyOkay,
                    resolutionFieldOptions: validation_1.listOfStringsValidatorOptionalOrEmptyOk,
                    syncTagsToZendesk: validation_1.booleanValidator,
                })
            },
            hasTicketQueues: { validator: validation_1.booleanValidator },
            customAutoreplyMessage: { validator: validation_1.stringValidator1000 },
            customZoomEmailTemplate: { validator: validation_1.stringValidator5000 },
            customZoomEmailSubject: { validator: validation_1.stringValidator1000 },
            customZoomSMSTemplate: { validator: validation_1.stringValidator1000 },
            altVitalTeamIds: { validator: (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({
                    teamId: validation_1.stringValidator100,
                    label: validation_1.stringValidator100,
                })) },
            billingOrganizationName: { validator: validation_1.stringValidator },
            billingOrganizationNPI: { validator: validation_1.stringValidator },
            billingOrganizationTaxId: { validator: validation_1.stringValidator },
            billingOrganizationAddress: { validator: validation_1.addressValidator },
            videoCallBackgroundImage: { validator: validation_1.stringValidator },
            sendToVoicemailOOO: { validator: validation_1.booleanValidator },
            forwardingOOONumber: { validator: validation_1.phoneValidator },
            onCallUserIds: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
            outOfOfficeVoicemail: { validator: validation_1.phonePlaybackValidator },
            enduserProfileWebhooks: { validator: validation_1.enduserProfileWebhooksValidator },
            showCommunity: { validator: validation_1.booleanValidator },
            phoneLabels: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    label: validation_1.stringValidator100,
                    number: validation_1.stringValidator100,
                }))
            },
            faxDestinations: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    label: validation_1.stringValidator100,
                    number: validation_1.stringValidator100,
                }))
            },
            faxCoverPageEnabled: { validator: validation_1.booleanValidator },
            faxCoverPageId: { validator: validation_1.stringValidator250 },
            athenaFieldsSync: { validator: validation_1.fieldsSyncValidator },
            athenaDepartments: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.stringValidator100,
                    timezone: validation_1.timezoneValidator,
                }))
            },
            fieldsToAdminNote: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            incomingCallDisplayFields: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            canvasMessageSync: {
                validator: (0, validation_1.objectValidator)({
                    id: validation_1.stringValidator100,
                    questionId: validation_1.stringValidator100,
                })
            },
            canvasSyncEmailConsent: { validator: validation_1.booleanValidator },
            canvasSyncPhoneConsent: { validator: validation_1.booleanValidator },
            canvasStateToLocationId: { validator: (0, validation_1.objectAnyFieldsValidator)(validation_1.stringValidator100) },
            enforceMFA: { validator: validation_1.booleanValidator },
            accountSwitchingEnabled: { validator: validation_1.booleanValidator },
            oktaSatisfiesMFA: { validator: validation_1.booleanValidator, redactions: ['enduser'] },
            replyToEnduserTransactionalEmails: { validator: validation_1.emailValidator },
            customTermsOfService: { validator: validation_1.stringValidator },
            customPrivacyPolicy: { validator: validation_1.stringValidator },
            customPolicies: { validator: validation_1.customPoliciesValidator },
            customPoliciesVersion: { validator: validation_1.stringValidator },
            requireCustomTermsOnMagicLink: { validator: validation_1.booleanValidator },
            allowCreateSuborganizations: { validator: validation_1.booleanValidator },
            answersSyncToPortal: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.stringValidator100,
                    questions: (0, validation_1.listValidatorEmptyOk)(validation_1.stringValidator1000),
                }))
            },
            // Per Healthie form type id, the question labels whose answers are stored when a locked chart
            // note syncs in. A repeated form id is rejected by the 'Each form id may appear only once in
            // healthieAnswersToSync' relationship constraint above.
            healthieAnswersToSync: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.stringValidator100,
                    questions: (0, validation_1.listValidatorEmptyOk)(validation_1.stringValidator1000),
                })),
                redactions: ['enduser'],
            },
            externalFormIdsToSync: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            healthieImportLockedNotesFromTellescope: { validator: validation_1.booleanValidator },
            healthieMatchAcrossIntegrations: { validator: validation_1.booleanValidator },
            analyticsIframes: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidator1000,
                    iframeURL: validation_1.stringValidator1000,
                }))
            },
            defaultDoseSpotPharmacies: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    id: validation_1.stringValidator100,
                    name: validation_1.stringValidator,
                }))
            },
            groups: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            canvasURL: { validator: validation_1.stringValidator },
            healthiePortalURL: { validator: validation_1.stringValidator },
            observationInvalidationReasons: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            observationFlagOptions: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            customNotificationTypes: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            customerIOFields: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            customerIOIdField: { validator: validation_1.stringValidator },
            hasConnectedPaubox: { validator: validation_1.booleanValidator },
            hasConnectedBridge: { validator: validation_1.booleanValidator },
            hasConnectedMDIntegrations: { validator: validation_1.booleanValidator },
            hasConnectedSeason: { validator: validation_1.booleanValidator },
            hasConnectedWelle: { validator: validation_1.booleanValidator },
            createEnduserForms: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            defaultSummaryJourneyId: {
                validator: validation_1.mongoIdStringOptional, // optional => '' allowed, which clears the setting
                dependencies: [
                    {
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'unset',
                    },
                ],
            },
            skipActivePatientBilling: { validator: validation_1.booleanValidator },
            portalV2SchemaURL: { validator: validation_1.stringValidator },
            timeTrackingPrograms: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidator100,
                    billingCodes: (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({
                        billingCode: validation_1.stringValidator100,
                        timeInMinutes: validation_1.nonNegNumberValidator,
                        repeatable: validation_1.booleanValidatorOptional,
                        feeCents: validation_1.nonNegNumberValidatorOptional,
                    })),
                    forms: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                        id: validation_1.mongoIdStringRequired,
                    })),
                    summaryFormId: validation_1.mongoIdStringOptional,
                }))
            },
            programs: { validator: validation_1.organizationProgramsValidator },
            belugaAutomationMappings: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidator5000OptionalEmptyOkay,
                    enduserCondition: validation_1.optionalAnyObjectValidator,
                    patientPreferences: (0, validation_1.listValidator)((0, validation_1.objectValidator)({
                        name: validation_1.stringValidator,
                        strength: validation_1.stringValidator,
                        refills: validation_1.stringValidator,
                        quantity: validation_1.stringValidator,
                        daysSupply: validation_1.stringValidator,
                        medId: validation_1.stringValidator,
                    })),
                    pharmacyId: validation_1.stringValidator,
                }))
            },
            fromPhoneRules: {
                validator: validation_1.fromPhoneRulesValidator,
                redactions: ['enduser'],
            },
        },
    },
    databases: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Template Name"],
            },
            fields: {
                required: true,
                validator: validation_1.databaseFieldsValidator,
            },
            numRecords: {
                readonly: true,
                validator: validation_1.nonNegNumberValidator,
                initializer: () => 0,
            },
            // organizationRead: { validator: booleanValidator },
            visibleForRoles: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            isReferralDatabase: { validator: validation_1.booleanValidator }
        },
    },
    database_records: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
            access: [{ type: 'dependency', foreignModel: 'databases', foreignField: '_id', accessField: 'databaseId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            databaseId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['databases'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            values: {
                required: true,
                validator: validation_1.databaseRecordValuesValidator,
            },
        },
    },
    portal_customizations: {
        info: {},
        constraints: {
            unique: [
            // no longer unique, to support custom iframe pages
            // 'page' // prevents duplicate customizations for the same page (may need to combine with a version number / draft status later to allow drafting)
            ],
            relationship: [
                {
                    explanation: 'Home page cannot be disabled',
                    evaluate: ({ page, disabled }) => {
                        if (page === 'Home' && disabled)
                            return 'Home page cannot be disabled';
                    }
                },
            ],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { readMany: {} },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator1000,
                examples: ['Example Title']
            },
            page: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ['Home']
            },
            blocks: {
                required: true,
                examples: [[]],
                validator: validation_1.portalBlocksValidator,
            },
            disabled: { validator: validation_1.booleanValidator },
            mobileBottomNavigationPosition: { validator: validation_1.nonNegNumberValidator },
            headerImageURL: { validator: validation_1.stringValidator1000 },
            iframeURL: { validator: validation_1.stringValidator1000 },
            iconURL: { validator: validation_1.stringValidator1000 },
            activeIconURL: { validator: validation_1.stringValidator1000 },
            showStripePortalLink: { validator: validation_1.booleanValidator },
            hideCancellatation: { validator: validation_1.booleanValidator },
            hideReschedule: { validator: validation_1.booleanValidator },
            hiddenEventTitles: { validator: validation_1.listOfStringsValidatorEmptyOk },
            hiddenFormIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            brandId: { validator: validation_1.mongoIdStringRequired, examples: [constants_1.PLACEHOLDER_ID] }
        },
    },
    care_plans: {
        info: {},
        constraints: {
            unique: [
            // ['enduserId', 'title']
            ],
            relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator1000,
                required: true,
                examples: ['Example Title']
            },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            description: {
                validator: validation_1.stringValidator1000,
            },
            eventIds: {
                validator: validation_1.listOfMongoIdStringValidatorEmptyOk,
            },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            completedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            htmlDescription: { validator: validation_1.stringValidator100000EmptyOkay },
            hideRemainingTicketsProgress: { validator: validation_1.booleanValidator },
            highlightedEnduserFields: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            closeAutomaticallyByTicket: { validator: validation_1.booleanValidator },
        },
    },
    role_based_access_permissions: {
        info: {},
        constraints: {
            unique: ['role'],
            relationship: [
                {
                    explanation: "role can't be 'Admin'",
                    evaluate: ({ role }, deps, _) => {
                        if (role === 'Admin')
                            return "role must not be 'Admin'";
                    }
                },
            ],
        },
        defaultActions: {
            read: {}, readMany: {},
            create: { rootAdminOnly: true }, createMany: { rootAdminOnly: true }, update: { rootAdminOnly: true }, delete: { rootAdminOnly: true },
        },
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            role: {
                validator: validation_1.stringValidator250,
                required: true,
                examples: ["Role"],
            },
            permissions: {
                validator: validation_1.accessPermissionsValidator,
                required: true,
                examples: [
                    {
                        endusers: {
                            create: null,
                            read: null,
                            delete: null,
                            update: null,
                        }
                    },
                ]
            },
            uiRestrictions: { validator: validation_1.userUIRestrictionsValidator },
            fieldRedactions: { validator: validation_1.userFieldRedactionsValidator },
            portalSchemaRestrictions: {
                validator: validation_1.portalSchemaRestrictionsValidator,
                initializer: () => ({ disableEditContent: true, disableEditTheming: true, disableEditSnippets: true }),
            },
            color: { validator: validation_1.stringValidator1000 },
            description: { validator: validation_1.stringValidator1000Optional },
        }
    },
    appointment_booking_pages: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            generate_access_token: {
                op: "custom", access: 'create', method: "post",
                name: 'Generate Access Token',
                path: '/appointment-booking-pages/generate-access-token',
                description: "Generates a 1-time access token for booking an appointment",
                parameters: {
                    expiresAt: { validator: validation_1.dateValidator, required: true },
                    bookingPageId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    token: { validator: validation_1.stringValidator, required: true },
                }
            },
        },
        publicActions: {
            validate_access_token: {
                op: "custom", access: 'read', method: "get",
                name: 'Validate Access Token',
                path: '/appointment-booking-pages/validate-access-token',
                description: "Validates an appointment booking token",
                parameters: {
                    token: { validator: validation_1.stringValidator, required: true },
                    bookingPageId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    isValid: { validator: validation_1.booleanValidator, required: true },
                }
            },
        },
        enduserActions: {
            read: {}, readMany: {}, validate_access_token: {},
        },
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            dontRestrictRescheduleToOriginalHost: { validator: validation_1.booleanValidator },
            gtmTag: { validator: validation_1.stringValidator100EscapeHTML },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Appointment Booking Title"]
            },
            calendarEventTemplateIds: {
                validator: validation_1.listOfMongoIdStringValidator,
                required: true,
                examples: [[constants_1.PLACEHOLDER_ID]]
            },
            locationIds: {
                validator: validation_1.listOfMongoIdStringValidatorEmptyOk,
                required: true,
                examples: [[constants_1.PLACEHOLDER_ID]]
            },
            terms: { validator: validation_1.appointmentTermsValidator },
            endDate: { validator: validation_1.dateValidator },
            startDate: { validator: validation_1.dateValidator },
            backgroundColor: { validator: validation_1.stringValidator100 },
            primaryColor: { validator: validation_1.stringValidator100 },
            secondaryColor: { validator: validation_1.stringValidator100 },
            intakeTitle: { validator: validation_1.stringValidator1000 },
            intakeDescription: { validator: validation_1.stringValidator1000 },
            portalDescription: { validator: validation_1.stringValidator1000 },
            thankYouRedirectURL: { validator: validation_1.stringValidator1000 },
            thankYouTitle: { validator: validation_1.stringValidator1000 },
            thankYouDescription: { validator: validation_1.stringValidator1000 },
            thankYouHeaderImageURL: { validator: validation_1.stringValidator1000 },
            thankYouMainImageURL: { validator: validation_1.stringValidator1000 },
            ga4measurementId: { validator: validation_1.stringValidator100 },
            hiddenFromPortal: { validator: validation_1.booleanValidator },
            hoursBeforeBookingAllowed: { validator: validation_1.numberValidatorOptional },
            limitedToCareTeam: { validator: validation_1.booleanValidator },
            limitedByState: { validator: validation_1.booleanValidator },
            limitedByTagsPortal: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            enableUserSelection: { validator: validation_1.booleanValidator },
            topLogo: { validator: validation_1.stringValidator },
            requireLocationSelection: { validator: validation_1.booleanValidator },
            fontFace: { validator: validation_1.stringValidator },
            fontFamily: { validator: validation_1.stringValidator5000EmptyOkay },
            fontURL: { validator: validation_1.stringValidator },
            collectReason: { validator: (0, validation_1.exactMatchValidator)(['Do Not Collect', 'Optional', 'Required']) },
            restrictionsByTemplate: { validator: validation_1.bookingRestrictionsByTemplateValidator },
            publicMulti: { validator: validation_1.booleanValidator },
            publicUserTags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            publicUserFilterTags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            appointmentSlotsMaxHeight: { validator: validation_1.numberValidatorOptional },
            includeRelatedContactTypes: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            calendarTitleText: { validator: validation_1.stringValidator1000 },
            emailFieldBehavior: { validator: (0, validation_1.exactMatchValidator)(['required', 'optional', 'hidden']) },
            language: { validator: validation_1.stringValidator },
            publicShowLanguage: { validator: validation_1.booleanValidator },
            // defer to template
            // productIds: { validator: listOfStringsValidator },
        }
    },
    appointment_locations: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Appointment Booking Title"]
            },
            address: { validator: validation_1.stringValidator1000 },
            city: { validator: validation_1.stringValidator },
            zipCode: { validator: validation_1.stringValidator1000 },
            phone: { validator: validation_1.stringValidator }, // phoneValidator assumes cell phone and strips formatting, this should not
            state: { validator: validation_1.stateValidator },
            timezone: { validator: validation_1.timezoneValidator },
            canvasLocationId: { validator: validation_1.stringValidator1000 },
            canvasUseHostDefaultLocation: { validator: validation_1.booleanValidator },
            healthieContactType: { validator: validation_1.stringValidator100 },
            healthieLocationId: { validator: validation_1.stringValidator100 },
            healthieUseZoom: { validator: validation_1.booleanValidator },
            instructions: { validator: validation_1.stringValidator5000EmptyOkay },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        }
    },
    products: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            prepare_stripe_checkout: {
                op: "custom", access: 'create', method: "post",
                name: 'Prepare Stripe Checkout',
                path: '/products/prepare-stripe-checkout',
                description: "Prepares a Stripe checkout process",
                parameters: {
                    // exactly one of productIds / items is required - enforced in the handler, which can
                    // distinguish "both" from "neither" and say so, rather than by required: true here
                    productIds: { validator: validation_1.listOfMongoIdStringValidatorOptional },
                    items: { validator: validation_1.listOfStripeCheckoutItemsValidatorOptional },
                    stripeKey: { validator: validation_1.stringValidator250 },
                    // submitted intake responses released to Healthie / OpenLoop once Stripe confirms payment
                    // (enduser sessions and Stripe Custom only - see the handler)
                    formResponseIds: { validator: validation_1.listOfMongoIdStringValidatorOptional },
                },
                returns: {
                    clientSecret: { validator: validation_1.stringValidator, required: true },
                    customerId: { validator: validation_1.stringValidator, required: true },
                    publishableKey: { validator: validation_1.stringValidator, required: true },
                    stripeAccount: { validator: validation_1.stringValidator },
                    isCheckout: { validator: validation_1.booleanValidator },
                    businessName: { validator: validation_1.stringValidator, required: true },
                },
            },
            get_stripe_portal_session: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Stripe Portal Session (Enduser Only)',
                path: '/products/stripe-portal-session',
                description: ("Returns a Stripe billing portal URL for the enduser. "
                    + "With stripeKey, the portal is for the enduser's customer on that Stripe account, looked up on the server. "
                    + "stripeCustomerId is optional; if sent, it must be a customer the enduser is linked to on that account. "
                    + "Without stripeKey, the organization's legacy Stripe Custom configuration is used, and stripeCustomerId must match the enduser's."),
                parameters: {
                    stripeKey: { validator: validation_1.stringValidator250, },
                    stripeCustomerId: { validator: validation_1.stringValidator100, },
                    return_url: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    url: { validator: validation_1.stringValidator, required: true },
                },
            },
            prepare_chargebee_checkout: {
                op: "custom", access: 'create', method: "post",
                name: 'Prepare Chargebee Checkout (Enduser Only)',
                path: '/products/prepare-chargebee-checkout',
                description: ("Opens a Chargebee hosted checkout for the patient's cart of Products priced in Chargebee (chargebeeItemPriceId). "
                    + "A cart holds at most one plan, at quantity 1, plus one-time charges; a charge may exceed quantity 1 only with per-unit pricing. "
                    + "environment selects the Chargebee site and may be omitted when the organization has only one. "
                    + "formResponseIds names submitted intake responses that are released once the checkout is paid. "
                    + "returnUrl, when given, must be on one of the organization's portal domains."),
                parameters: {
                    items: { validator: validation_1.listOfChargebeeCheckoutItemsValidator, required: true },
                    environment: { validator: validation_1.stringValidator250 },
                    businessEntityId: { validator: validation_1.stringValidator250 },
                    formResponseIds: { validator: validation_1.listOfMongoIdStringValidatorOptional },
                    returnUrl: { validator: validation_1.stringValidator1000Optional },
                },
                returns: {
                    hostedPage: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true },
                    site: { validator: validation_1.stringValidator, required: true },
                    environment: { validator: validation_1.stringValidator, required: true },
                    businessEntityId: { validator: validation_1.stringValidator },
                    businessName: { validator: validation_1.stringValidator, required: true },
                },
            },
            complete_chargebee_checkout: {
                op: "custom", access: 'create', method: "post",
                name: 'Complete Chargebee Checkout (Enduser Only)',
                path: '/products/complete-chargebee-checkout',
                description: ("Reports the state of a hosted checkout opened by prepare_chargebee_checkout. Once it has succeeded, "
                    + "the intake responses it paid for are released and the page is acknowledged. Safe to call more than once."),
                parameters: {
                    environment: { validator: validation_1.stringValidator250, required: true },
                    businessEntityId: { validator: validation_1.stringValidator250 },
                    hostedPageId: { validator: validation_1.stringValidator250, required: true },
                },
                returns: {
                    status: { validator: validation_1.stringValidator, required: true },
                    invoiceId: { validator: validation_1.stringValidator },
                    subscriptionId: { validator: validation_1.stringValidator },
                },
            },
        },
        enduserActions: {
            read: {}, readMany: {},
            prepare_stripe_checkout: {},
            get_stripe_portal_session: {},
            prepare_chargebee_checkout: {},
            complete_chargebee_checkout: {},
        },
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Product Title"]
            },
            cost: {
                validator: validation_1.costValidator,
                required: true,
                examples: [{ amount: 500, currency: 'USD' }],
            },
            processor: {
                validator: validation_1.paymentProcessorValidator,
                examples: ['Stripe'],
            },
            description: { validator: validation_1.stringValidator5000EmptyOkay },
            htmlDescription: { validator: validation_1.stringValidator25000EmptyOkay },
            cptCode: { validator: validation_1.billingCodeValidatorOptional },
            image: { validator: validation_1.stringValidator100000EmptyOkay },
            showInPortal: { validator: validation_1.booleanValidator },
            categories: { validator: validation_1.listOfStringsValidatorEmptyOk },
            maxCheckoutCount: { validator: validation_1.numberValidatorOptional },
            stripeProductId: { validator: validation_1.stringValidator100 },
            stripeSubscriptionId: { validator: validation_1.stringValidator100 },
            stripePriceId: { validator: validation_1.stringValidator100 },
            additionalStripePriceIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            chargebeeItemPriceId: { validator: validation_1.stringValidator100 },
            // the site chargebeeItemPriceId belongs to; blank matches it on every site (stored normalized)
            chargebeeEnvironment: { validator: validation_1.chargebeeEnvironmentValidatorOptional },
        }
    },
    purchases: {
        info: {},
        constraints: { unique: [], relationship: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            charge_card_on_file: {
                op: "custom", access: 'create', method: "post",
                name: 'Charge Stripe Card on File',
                path: '/purchases/charge-card',
                description: "Charges an existing card on file (if saved), otherwise throws an error",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    productIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
                    priceIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk }, // stripe price IDs, not Tellescope ids
                    cost: { validator: validation_1.costValidator },
                    stripeKey: { validator: validation_1.stringValidator },
                    description: { validator: validation_1.stringValidator },
                    subscriptionPriceId: { validator: validation_1.stringValidatorOptional },
                },
                returns: {},
            },
            chargebee_charge_card_on_file: {
                op: "custom", access: 'create', method: "post",
                name: 'Charge Chargebee Card on File',
                path: '/purchases/chargebee-charge-card',
                description: "Charges a Chargebee customer's card on file",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    chargebeeEnvironment: { validator: validation_1.stringValidator, required: true },
                    // optional: without it, the patient's only customer on the site is charged, and a patient with
                    // customers in several business entities is refused
                    chargebeeBusinessEntityId: { validator: validation_1.stringValidator100Optional },
                    chargeType: { validator: validation_1.stringValidator, required: true },
                    itemPriceId: { validator: validation_1.stringValidator100 },
                    quantity: { validator: validation_1.numberValidator },
                    couponIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    cost: { validator: validation_1.costValidator },
                    description: { validator: validation_1.stringValidator },
                },
                returns: {},
            },
        },
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            productId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['products'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop',
                    }]
            },
            productIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Product Title"]
            },
            cost: {
                validator: validation_1.costValidator,
                required: true,
                examples: [{ amount: 500, currency: 'USD' }],
            },
            processor: {
                validator: validation_1.paymentProcessorValidator,
                required: true,
                examples: ['Stripe'],
            },
            // for timestamp of old/imported data processed before Tellescope
            processedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            description: { validator: validation_1.stringValidator5000EmptyOkay },
            refundedAmount: { validator: validation_1.nonNegNumberValidator },
            source: { validator: validation_1.stringValidatorOptional },
            externalId: { validator: validation_1.stringValidator },
            cptCode: { validator: validation_1.billingCodeValidatorOptional },
            notes: { validator: validation_1.stringValidator5000EmptyOkay },
            stripeProductName: { validator: validation_1.stringValidator5000EmptyOkay },
            couponCodes: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            formResponseIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk, readonly: true },
            // publishable key of the Stripe Custom account charged; written only by the Stripe Custom webhook.
            // Hidden from patient sessions, like Enduser.stripeKey and Enduser.stripeCustomerIds.
            stripeKey: { validator: validation_1.stringValidator, readonly: true, redactions: ['enduser'] },
            // the Chargebee site and business entity charged; written only by the Chargebee webhook, and
            // hidden from patients like stripeKey
            chargebeeEnvironment: { validator: validation_1.stringValidator, readonly: true, redactions: ['enduser'] },
            chargebeeBusinessEntityId: { validator: validation_1.stringValidator, readonly: true, redactions: ['enduser'] },
            // the Chargebee payment a payment_succeeded Purchase records, so a resent event records it once;
            // written only by the Chargebee webhook
            chargebeeTransactionId: { validator: validation_1.stringValidator, readonly: true, redactions: ['enduser'] },
        }
    },
    purchase_credits: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Purchase Credit"]
            },
            value: {
                validator: validation_1.purchaseCreditValueValidator,
                required: true,
                examples: [{
                        type: "Credit",
                        info: { amount: 100, currency: "USD" },
                    }]
            },
            usedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, },
            description: { validator: validation_1.stringValidator5000EmptyOkay },
        }
    },
    phone_calls: {
        info: {
            description: (`"to" and "from" represent phone numbers. To represent the caller and callee, set userId and enduserId.

{ "isVoicemail": true } indicates that an inbound call was not answered, but not necessarily that a full voicemail was left
If a voicemail is left, it is indicated by recordingURI, transcription, or recordingDurationInSeconds        
`)
        },
        constraints: {
            unique: [],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            authenticate_calling: {
                op: "custom", access: 'create', method: "post",
                name: 'Start Phone Call',
                path: '/authenticate-twilio-phone-call',
                description: "Generates an access token for creating / receiving calls via Twilio",
                parameters: {
                    os: { validator: (0, validation_1.exactMatchValidator)(['ios', 'android']) },
                    type: { validator: validation_1.userCallRoutingBehaviorValidator },
                },
                returns: {
                    accessToken: { validator: validation_1.stringValidator, required: true },
                    identity: { validator: validation_1.stringValidator, required: true },
                }
            },
            get_number_report: {
                op: "custom", access: 'read', method: "get",
                name: 'Number Report',
                path: '/phone-calls/number-report',
                description: "Builds a report showing call details by organization and user phone numbers",
                parameters: {
                    range: { validator: validation_1.dateRangeOptionalValidator },
                },
                returns: {
                    report: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true }
                },
            },
            upgrade_to_conference: {
                op: "custom", access: 'update', method: "post",
                name: 'Upgrade to Conference',
                path: '/phone-calls/upgrade-to-conference',
                description: "Upgrades a live inbound call to a conference call",
                parameters: {
                    id: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {},
            },
            cold_transfer: {
                op: "custom", access: 'update', method: "post",
                name: 'Cold Transfer',
                path: '/phone-calls/cold-transfer',
                description: "Cold transfers an active inbound call to another user, falling through to voicemail if unanswered",
                parameters: {
                    callSid: { validator: validation_1.stringValidator100, required: true },
                    targetUserId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {},
            },
            add_conference_attendees: {
                op: "custom", access: 'update', method: "post",
                name: 'Add Conference Attendees',
                path: '/phone-calls/add-conference-attendees',
                description: "Adds attendees to conference call",
                parameters: {
                    conferenceId: { validator: validation_1.stringValidator100, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    byClientId: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    byPhone: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {},
            },
            remove_conference_attendees: {
                op: "custom", access: 'update', method: "post",
                name: 'Remove Conference Attendees',
                path: '/phone-calls/remove-conference-attendees',
                description: "Removes attendees from a conference call",
                parameters: {
                    conferenceId: { validator: validation_1.stringValidator100, required: true },
                    byClientId: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    byPhone: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                },
                returns: {},
            },
            modify_conference_attendee_status: {
                op: "custom", access: 'update', method: "post",
                name: 'Modify Conference Attendee Status',
                path: '/phone-calls/modify-conference-attendee-status',
                description: "Modifies a conference attendee's status (e.g. places them on or off hold with hold music). Defaults to the patient (enduser) leg when no label is provided. At least one status field must be provided.",
                parameters: {
                    conferenceId: { validator: validation_1.stringValidator100, required: true },
                    label: { validator: validation_1.stringValidator100 },
                    hold: { validator: validation_1.booleanValidator },
                },
                returns: {},
            },
            end_conference: {
                op: "custom", access: 'update', method: "post",
                name: 'End Conference',
                path: '/phone-calls/end-conference',
                description: "Ends an active conference call for all participants",
                parameters: {
                    id: { validator: validation_1.stringValidator100, required: true },
                },
                returns: {},
            },
            cancel_recording: {
                op: "custom", access: 'update', method: "post",
                name: 'End Conference',
                path: '/phone-calls/cancel-recording',
                description: "Stops recording an active phone call",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    callId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {},
            },
            delete_recordings: {
                op: "custom", access: 'delete', method: "post",
                name: 'Delete Recordings',
                path: '/phone-calls/delete-recordings',
                description: "Deletes all call recordings in Twilio from a certain date",
                parameters: {
                    callIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                },
                returns: {},
            },
            // can be done in front-end
            // send_digits: {
            //   op: "custom", access: 'create', method: "post", 
            //   name: 'Send Digits',
            //   path: '/phone-calls/send-digits',
            //   description: "Sends digits, e.g. 1234#, for an active phone call",
            //   parameters: { 
            //     callId: { validator: stringValidator, required: true },
            //     digits: { validator: stringValidator100, required: true },
            //   },
            //   returns: { } 
            // },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            inbound: { validator: validation_1.booleanValidator, required: true, examples: [true] },
            externalId: { validator: validation_1.stringValidator100 },
            to: { validator: validation_1.stringValidator100 },
            from: { validator: validation_1.stringValidator100 },
            isVoicemail: { validator: validation_1.booleanValidator },
            recordingURI: { validator: validation_1.stringValidator1000 },
            recordingId: { validator: validation_1.stringValidator100 },
            // set by the recording webhook when the org copies call recordings into files; never client-written
            recordingFileId: { validator: validation_1.mongoIdStringRequired, readonly: true },
            // set by delete_recordings to the RecordingSid it removed; checked by the copy before it links a file
            deletedRecordingId: { validator: validation_1.stringValidator100, readonly: true, redactions: ['all'] },
            transcriptionId: { validator: validation_1.stringValidator100 },
            recordingDurationInSeconds: { validator: validation_1.nonNegNumberValidator },
            transcription: { validator: validation_1.stringValidator25000 },
            translations: { validator: validation_1.translationsValidator },
            recordingTranscriptionData: { validator: validation_1.stringValidator25000 },
            aiSummary: { validator: validation_1.stringValidator5000 },
            note: { validator: validation_1.stringValidator5000EmptyOkay },
            unread: { validator: validation_1.booleanValidator },
            userId: { validator: validation_1.mongoIdStringRequired },
            dialedUserIds: { validator: validation_1.listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk, updatesDisabled: true },
            ignoredUserIds: { validator: validation_1.listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk, updatesDisabled: true },
            lastDialedUserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk, updatesDisabled: true },
            coldTransfers: { validator: validation_1.coldTransfersValidator, updatesDisabled: true },
            ticketId: { validator: validation_1.mongoIdStringRequired },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            readBy: { validator: validation_1.idStringToDateValidator },
            hiddenBy: { validator: validation_1.idStringToDateValidator },
            hiddenForAll: { validator: validation_1.booleanValidator },
            ticketIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            tags: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            callDurationInSeconds: { validator: validation_1.numberValidator },
            timestamp: { validator: validation_1.dateValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        },
    },
    analytics_frames: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'Title is required when parentFrame is undefined',
                    evaluate: ({ title, parentFrame }, _, session) => {
                        if (!(title || parentFrame))
                            return "Title is required";
                    }
                },
            ],
            access: [
                { type: 'filter', field: 'visibleForUserIds' },
            ],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            update_indexes: {
                op: "custom", access: 'update', method: "patch",
                name: 'Update Indexes',
                path: '/analytics-frames/update-indexes',
                description: "Updates indexes for a number of analytics frames to adjust the default sorting",
                parameters: {
                    updates: { validator: validation_1.indexUpdatesValidator, required: true },
                },
                returns: {},
            },
            get_result_for_query: {
                op: "custom", access: 'read', method: "get",
                name: 'Get analytics for query',
                path: '/result-for-analytics-query',
                description: "Returns a computed result for an analytics query",
                parameters: {
                    query: { validator: validation_1.analyticsQueryValidator, required: true },
                    createdRange: { validator: validation_1.dateRangeValidator },
                    createdAvailabilities: { validator: validation_1.weeklyAvailabilitiesValidator },
                    updatedRange: { validator: validation_1.dateRangeValidator },
                    groupByCareTeam: { validator: validation_1.booleanValidator },
                },
                returns: {
                    count: { validator: validation_1.nonNegNumberValidator },
                    percentage: { validator: validation_1.stringValidator },
                    values: { validator: validation_1.analyticsQueryResultsValidator },
                }
            },
            custom_aggregation: {
                op: "custom", access: 'read', method: "post",
                name: 'Custom analytics aggregation',
                path: '/analytics/custom-aggregation',
                description: "Execute a custom MongoDB aggregation on a specified model for analytics",
                parameters: {
                    modelName: { validator: validation_1.stringValidator, required: true },
                    aggregation: { validator: validation_1.listOfObjectAnyFieldsAnyValuesValidator, required: true },
                },
                returns: { result: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true } }
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            createdAvailabilities: { validator: validation_1.weeklyAvailabilitiesValidator },
            title: {
                validator: validation_1.stringValidator100,
                examples: ["Example Title"]
            },
            query: {
                validator: validation_1.analyticsQueryValidator,
                required: true,
                examples: [{
                        resource: "Endusers",
                        info: {
                            method: 'Total',
                            parameters: {},
                        },
                        filter: {},
                    }],
            },
            createdRange: { validator: validation_1.dateRangeValidator },
            updatedRange: { validator: validation_1.dateRangeValidator },
            parentFrame: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['analytics_frames'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            type: { validator: validation_1.analyticsFrameTypeValidator },
            groupMin: { validator: validation_1.nonNegNumberValidator },
            groupMax: { validator: validation_1.nonNegNumberValidator },
            groupByCareTeam: { validator: validation_1.booleanValidator },
            displayType: { validator: validation_1.stringValidator100 },
            analyticsFrameGroupingCategory: { validator: validation_1.analyticsFrameGroupingCategoriesValidator },
            truncationLength: { validator: validation_1.nonNegNumberValidator },
            showEllipsis: { validator: validation_1.booleanValidator },
            orderedLabels: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            overrideGlobalRange: { validator: validation_1.booleanValidator },
            visibleForRoles: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            visibleForUserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        },
    },
    availability_blocks: {
        info: {},
        constraints: {
            unique: [],
            relationship: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            update_order: {
                op: "custom", access: 'update', method: "post",
                name: 'Update order of availability blocks',
                path: '/update-order-of-availability-blocks',
                description: "Returns a computed result for an analytics query",
                parameters: {
                    indexUpdates: { validator: validation_1.indexUpdatesValidator, required: true }
                },
                returns: {}
            },
            handle_autoreply: {
                op: "custom", access: 'update', method: "post",
                adminOnly: true,
                name: 'Handle Autoreply',
                path: '/handle-out-of-office-autoreply',
                description: "Handles autoreply during out-of-office periods, throttled to one message per hour",
                parameters: {
                    channel: { validator: validation_1.communicationsChannelValidator, required: true },
                    // messageId: { validator: mongoIdStringValidator, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    threadId: { validator: validation_1.mongoIdStringRequired },
                    userId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {}
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            entity: { validator: validation_1.availabilityEntitiesValidator, required: true, examples: ['organization'] },
            entityId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [
                // causes bad error on create
                // {
                //   dependsOn: ['organizations'],
                //   dependencyField: '_id',
                //   relationship: 'foreignKey',
                //   onDependencyDelete: 'delete',
                // },
                // {
                //   dependsOn: ['users'],
                //   dependencyField: '_id',
                //   relationship: 'foreignKey',
                //   onDependencyDelete: 'delete',
                // },
                ]
            },
            index: { validator: validation_1.nonNegNumberValidator, required: true, examples: [30] },
            dayOfWeekStartingSundayIndexedByZero: { validator: validation_1.nonNegNumberValidator, required: true, examples: [30] },
            startTimeInMinutes: { validator: validation_1.nonNegNumberValidator, required: true, examples: [30] },
            endTimeInMinutes: { validator: validation_1.nonNegNumberValidator, required: true, examples: [30] },
            active: { validator: validation_1.dateRangeOptionalValidator },
            source: { validator: validation_1.stringValidator100 },
            externalId: { validator: validation_1.stringValidator100 },
            typeId: { validator: validation_1.stringValidator100 },
            athenaDepartmentId: { validator: validation_1.stringValidator100 },
        },
    },
    enduser_views: {
        info: {},
        constraints: { unique: ['title'], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Custom View"]
            },
            fields: {
                validator: validation_1.listOfStringsValidator,
            },
            filter: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
            defaultForRole: { validator: validation_1.stringValidator100 },
            defaultForUserIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            hideFromRoles: { validator: validation_1.listOfStringsValidatorEmptyOk },
            hideProfileLink: { validator: validation_1.booleanValidator },
            customTypeId: { validator: validation_1.mongoIdStringRequired },
            style: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
            sort: { validator: validation_1.sortingFieldsValidator },
        }
    },
    enduser_profile_views: {
        info: {},
        constraints: { unique: ['title'], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Custom Profile View"]
            },
            blocks: {
                validator: validation_1.enduserProfileViewBlocksValidator,
                required: true,
                examples: [
                    [{
                            type: 'Field Group',
                            info: {
                                fields: ['email'],
                                title: 'title'
                            }
                        }]
                ]
            },
            showCompose: { validator: validation_1.booleanValidator },
            defaultForRoles: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            hiddenFromRoles: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            defaultForUserIds: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        }
    },
    custom_dashboards: {
        info: {},
        constraints: { unique: [], relationship: [], access: [{ type: 'filter', field: 'userIds' }, { type: 'visibleToAllUsers', field: 'visibleToAllUsers' }], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Main Dashboard"]
            },
            type: {
                validator: validation_1.stringValidator100,
                examples: ["home"]
            },
            description: {
                validator: validation_1.stringValidator5000,
                examples: ["A customizable dashboard for tracking key metrics"]
            },
            blocks: {
                validator: validation_1.customDashboardBlocksValidator,
                required: true,
                examples: [[{
                            type: 'Inbox',
                            info: {},
                            colSpan: 2,
                            rowSpan: 1
                        }]]
            },
            userIds: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            visibleToAllUsers: { validator: validation_1.booleanValidator, examples: [true] },
            defaultForRoles: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            hiddenFromRoles: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            defaultForUserIds: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            gridConfig: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
        }
    },
    background_errors: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            mark_read: {
                op: "custom", access: 'update', method: "post",
                name: 'Mark Read',
                description: "Marks all background errors as read",
                path: '/background-errors/mark-read',
                parameters: {},
                returns: {},
            }
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Automation Error"]
            },
            message: {
                validator: validation_1.stringValidator25000,
                required: true,
                examples: ["Details relating to an automation error"]
            },
            acknowledgedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            journeyId: { validator: validation_1.mongoIdStringRequired },
            enduserId: { validator: validation_1.mongoIdStringRequired },
            userId: { validator: validation_1.mongoIdStringRequired },
        }
    },
    automation_triggers: {
        info: {},
        // making title unique causes issues in journey copy when creating copy of waitForTrigger action
        constraints: {
            unique: [],
            relationship: [{
                    explanation: 'Form Unsubmitted event type is deprecated for new triggers',
                    evaluate: (trigger, _deps, _session, method, options) => {
                        var _a, _b;
                        const eventType = (_a = trigger.event) === null || _a === void 0 ? void 0 : _a.type;
                        if (eventType === undefined)
                            return;
                        if (!validation_1.DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES.includes(eventType))
                            return;
                        if (method === 'create') {
                            return `The "${eventType}" event type has been deprecated and cannot be used for new triggers.`;
                        }
                        if (method === 'update' && options.original) {
                            const originalType = (_b = options.original.event) === null || _b === void 0 ? void 0 : _b.type;
                            if (originalType !== eventType) {
                                return `Cannot change trigger event type to "${eventType}". This event type has been deprecated.`;
                            }
                        }
                    }
                }, {
                    explanation: 'Some actions act on a record that only certain events supply',
                    evaluate: (trigger, _deps, _session, _method, options) => {
                        var _a, _b, _c, _d, _e, _f;
                        var _g, _h;
                        // a partial update may carry only one of the two, so fall back to the stored record
                        const actionType = (_g = (_a = trigger.action) === null || _a === void 0 ? void 0 : _a.type) !== null && _g !== void 0 ? _g : (_c = (_b = options.original) === null || _b === void 0 ? void 0 : _b.action) === null || _c === void 0 ? void 0 : _c.type;
                        if (actionType === undefined)
                            return;
                        const allowed = validation_1.AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS[actionType];
                        if (!allowed)
                            return;
                        const eventType = (_h = (_d = trigger.event) === null || _d === void 0 ? void 0 : _d.type) !== null && _h !== void 0 ? _h : (_f = (_e = options.original) === null || _e === void 0 ? void 0 : _e.event) === null || _f === void 0 ? void 0 : _f.type;
                        if (eventType && allowed.includes(eventType))
                            return;
                        return `The "${actionType}" action can only be used with the ${allowed.map(e => `"${e}"`).join(' or ')} event.`;
                    }
                }, {
                    explanation: 'A list-item mutation may only touch the sub-fields its list field declares',
                    evaluate: (trigger, _deps, _session, _method, options) => {
                        var _a;
                        var _b;
                        // a partial update may carry no action at all, so fall back to the stored one; the two are
                        // never merged, since an action is always written whole
                        const action = (_b = trigger.action) !== null && _b !== void 0 ? _b : (_a = options.original) === null || _a === void 0 ? void 0 : _a.action;
                        if (!action)
                            return;
                        // same helper the trigger editor blocks on, so the editor and the server reject the same
                        // actions with the same wording
                        return (0, validation_1.list_item_mutation_error)(action) || undefined;
                    }
                }],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            trigger_events: {
                op: "custom", access: 'create', method: "post",
                adminOnly: true,
                name: 'Trigger Event',
                path: '/automation-triggers/trigger-events',
                description: "Triggers a list of events for endusers",
                parameters: {
                    triggers: {
                        validator: (0, validation_1.listValidator)((0, validation_1.objectValidator)({
                            action: validation_1.objectAnyFieldsAnyValuesValidator,
                            automationTriggerId: validation_1.mongoIdStringRequired,
                            enduserId: validation_1.mongoIdStringRequired,
                            journeyContext: validation_1.optionalAnyObjectValidator,
                        })),
                        required: true,
                    }
                },
                returns: {}
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            title: {
                validator: validation_1.stringValidator100,
                required: true,
                examples: ["Automation Trigger"]
            },
            event: {
                validator: validation_1.automationTriggerEventValidator,
                required: true,
                examples: [
                    {
                        type: "Form Submitted",
                        info: {
                            formId: constants_1.PLACEHOLDER_ID
                        }
                    }
                ]
            },
            action: {
                validator: validation_1.automationTriggerActionValidator,
                required: true,
                examples: [
                    {
                        type: "Add To Journey",
                        info: {
                            journeyId: constants_1.PLACEHOLDER_ID
                        }
                    }
                ]
            },
            status: {
                validator: validation_1.automatioNTriggerStatusValidator,
                required: true,
                examples: ["Active"]
            },
            enduserCondition: {
                validator: (0, validation_1.orValidator)({
                    optional: validation_1.optionalAnyObjectValidator,
                    included: validation_1.objectAnyFieldsAnyValuesValidator,
                }, { isOptional: true })
            },
            journeyId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            oncePerEnduser: { validator: validation_1.booleanValidator },
            // automationStepId: { 
            //   validator: mongoIdStringValidator,
            //   examples: [PLACEHOLDER_ID],
            //   dependencies: [{
            //     dependsOn: ['automation_steps'],
            //     dependencyField: '_id',
            //     relationship: 'foreignKey',
            //     onDependencyDelete: 'delete',
            //   }]
            // },
            triggerNextAt: { validator: validation_1.dateValidator },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            availabilityTimezone: { validator: validation_1.timezoneValidator },
            weeklyAvailabilities: { validator: validation_1.weeklyAvailabilitiesValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        }
    },
    superbill_providers: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            address: {
                validator: validation_1.addressValidator,
                required: true,
                examples: [{
                        city: 'city',
                        state: 'CA',
                        lineOne: 'address line one',
                        zipCode: '12345',
                    }]
            },
            email: {
                validator: validation_1.emailValidator,
                required: true,
                examples: ['example@tellescope.com']
            },
            phone: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['415-415-4155'],
            },
            officeName: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['office name'],
            },
            taxId: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['XX-XXXXXXX'],
            },
            providerName: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['provider name'],
            },
            placeOfServiceCode: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['17'],
            },
            providerLicense: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['17'],
            },
            providerNPI: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ['17'],
            },
        }
    },
    superbills: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            appointmentDate: {
                validator: validation_1.dateValidator,
                required: true,
                examples: [new Date()]
            },
            patient: {
                validator: validation_1.superbillPatientInfoValidator,
                required: true,
                examples: [] // too lazy
            },
            provider: {
                validator: validation_1.superbillProviderInfoValidator,
                required: true,
                examples: [] // too lazy
            },
            lineItems: {
                validator: validation_1.superbillLineItemsValidator,
                required: true,
                examples: [] // too lazy
            }
        }
    },
    enduser_medications: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            create_scriptsure_order: {
                op: "custom", access: 'update', method: "post",
                path: "/enduser-medications/create-scriptsure-order",
                name: 'Create ScriptSure Order',
                description: "Creates a pending order in ScriptSure for a draft medication and returns the widget URL",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    orderId: { validator: validation_1.stringValidator },
                    sessionToken: { validator: validation_1.stringValidator },
                    patientId: { validator: validation_1.stringValidator },
                    widgetUrl: { validator: validation_1.stringValidator },
                },
            },
        },
        enduserActions: {
            read: {}, readMany: {},
        },
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                updatesDisabled: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            title: {
                required: true,
                validator: validation_1.stringValidator,
                examples: ['Medication Name'],
            },
            calendarEventId: { validator: validation_1.mongoIdStringRequired },
            prescribedBy: { validator: validation_1.mongoIdStringRequired },
            prescribedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            startedTakingAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            stoppedTakingAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            rxNormCode: { validator: validation_1.stringValidator },
            ndc: { validator: validation_1.stringValidator100 }, // National Drug Code
            fdbCode: { validator: validation_1.stringValidator },
            dispensing: {
                validator: (0, validation_1.objectValidator)({
                    quantity: validation_1.numberValidator,
                    unit: validation_1.stringValidator,
                }),
            },
            dosage: {
                validator: (0, validation_1.objectValidator)({
                    value: validation_1.stringValidator,
                    unit: validation_1.stringValidator,
                    quantity: validation_1.stringValidator,
                    frequency: validation_1.stringValidator,
                    frequencyDescriptor: validation_1.stringValidatorOptional,
                    description: validation_1.stringValidatorOptional,
                }),
            },
            source: { validator: validation_1.stringValidator1000Optional },
            externalId: { validator: validation_1.stringValidator250 },
            notes: { validator: validation_1.stringValidator },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            orderStatus: { validator: validation_1.stringValidator1000 },
            externalOrderId: { validator: validation_1.stringValidator250 },
            pharmacyName: { validator: validation_1.stringValidator1000 },
            prescriberName: { validator: validation_1.stringValidator1000 },
            reasonForTaking: { validator: validation_1.stringValidator },
            directions: { validator: validation_1.stringValidator },
            pharmacyId: { validator: validation_1.stringValidator1000 },
            status: { validator: validation_1.stringValidator },
            allergyNote: { validator: validation_1.stringValidator1000 },
            protocol: { validator: validation_1.stringValidator1000 },
            category: { validator: validation_1.stringValidator250 },
            scriptSureDraft: {
                validator: validation_1.optionalAnyObjectValidator,
            },
        }
    },
    phone_trees: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            start_outbound_call: {
                op: "custom", access: 'create', method: "post", path: "/phone-trees/start-outbound-call",
                name: 'Start Outbound Call',
                description: "Starts an phone call using the logic of an Outbound Phone Tree",
                parameters: {
                    treeId: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    journeyId: { validator: validation_1.mongoIdStringRequired, required: true },
                    automationStepId: { validator: validation_1.mongoIdStringRequired, required: true },
                    journeyContext: { validator: validation_1.optionalAnyObjectValidator },
                },
                returns: {}
            }
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator },
            number: {
                required: true,
                validator: validation_1.stringValidator,
                examples: ['+15555555555'],
            },
            isActive: {
                required: true,
                validator: validation_1.booleanValidator,
                examples: [true],
            },
            nodes: {
                required: true,
                validator: validation_1.phoneTreeNodesValidator,
                examples: [
                    [
                    //   {
                    //   id: "10293u0f913ikf0foeq",
                    //   action: {
                    //     type: 'Dial Users',
                    //     info: {
                    //       userIds: [PLACEHOLDER_ID],
                    //     },
                    //   },
                    //   events: [{
                    //     type: 'Start',
                    //     parentId: "10293u0f913ikf0foeq",
                    //     info: {},
                    //   }]
                    // }
                    ],
                ]
            },
            testEnduserIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            enduserCondition: { validator: validation_1.phoneTreeEnduserConditionValidator },
            bypassOOO: { validator: validation_1.booleanValidator },
            defaultEntityType: { validator: validation_1.stringValidator100 },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            outboundNumber: { validator: validation_1.stringValidator100, examples: ['+15555555555'] },
        }
    },
    enduser_custom_types: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ["Title"]
            },
            builtinFields: {
                validator: validation_1.buildInFieldsValidator,
            },
            customFields: {
                validator: validation_1.customEnduserFieldsValidatorOptionalOrEmpty,
            },
            createEnduserForms: {
                validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk,
            }
        }
    },
    table_views: {
        info: {},
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            accessTags: { redactions: ['enduser'], validator: validation_1.listOfStringsValidatorEmptyOk },
            title: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ["Title"]
            },
            page: {
                validator: validation_1.stringValidator,
                required: true,
                examples: ["Title"]
            },
            columns: {
                validator: validation_1.tableViewColumnsValidator,
                required: true,
                examples: [[]],
            },
            defaultForRoles: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            defaultForUserIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            filter: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
        }
    },
    email_sync_denials: {
        info: {},
        constraints: { unique: ['email'], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            email: {
                validator: validation_1.emailValidator,
                required: true,
                examples: ["test@test.com"]
            },
        }
    },
    ticket_threads: {
        info: {
            description: 'For Zendesk integration'
        },
        constraints: { unique: [], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            send_message: {
                op: 'custom', access: 'create', method: 'post',
                path: '/ticket-threads/send-message',
                name: 'Send Zendesk Message',
                description: "Creates a Zendesk ticket or adds a comment to an existing ticket",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    html_body: { validator: validation_1.stringValidator25000, required: true },
                    public: { validator: validation_1.booleanValidator, required: true },
                    ticketThreadId: { validator: validation_1.mongoIdStringRequired },
                    subject: { validator: validation_1.stringValidator250 },
                    brandId: { validator: validation_1.externalIdNumberValidatorOptional },
                    emailCCs: { validator: validation_1.listOfEmailCCsValidator },
                },
                returns: {
                    success: { validator: validation_1.booleanValidator, required: true },
                    ticketId: { validator: validation_1.externalIdNumberValidatorOptional },
                    error: { validator: validation_1.stringValidator },
                },
            },
            update_status: {
                op: 'custom', access: 'update', method: 'patch',
                path: '/ticket-threads/update-status',
                name: 'Update Zendesk Ticket Status',
                description: "Updates the status of a Zendesk ticket",
                parameters: {
                    ticketThreadId: { validator: validation_1.mongoIdStringRequired, required: true },
                    status: { validator: validation_1.stringValidator100, required: true },
                    resolutionFieldId: { validator: validation_1.stringValidator250 },
                    closeReason: { validator: validation_1.stringValidator250 },
                },
                returns: {
                    success: { validator: validation_1.booleanValidator, required: true },
                },
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            source: { validator: validation_1.stringValidator100, },
            externalId: { validator: validation_1.stringValidator100, },
            subject: { validator: validation_1.stringValidator1000 },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            group: { validator: validation_1.stringValidator250 },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        }
    },
    ticket_thread_comments: {
        info: {
            description: 'For Zendesk integration'
        },
        constraints: {
            unique: [], relationship: [],
            access: [{ type: 'dependency', foreignModel: 'ticket_threads', foreignField: '_id', accessField: 'ticketThreadId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            externalId: { validator: validation_1.stringValidator100, },
            source: { validator: validation_1.stringValidator100, },
            ticketThreadId: {
                validator: validation_1.mongoIdStringRequired, required: true, examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['ticket_threads'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            externalThreadId: { validator: validation_1.stringValidator100, },
            public: { validator: validation_1.booleanValidator, required: true, examples: [true] },
            plaintext: { validator: validation_1.stringValidator25000EmptyOkay },
            html: { validator: validation_1.stringValidator25000EmptyOkay },
            type: { validator: validation_1.stringValidator100, },
            attachments: { validator: validation_1.listOfChatAttachmentsValidator },
            enduserId: { validator: validation_1.mongoIdStringRequired },
            userId: { validator: validation_1.mongoIdStringRequired },
            inbound: { validator: validation_1.booleanValidator },
            readBy: { validator: validation_1.idStringToDateValidator },
            hiddenBy: { validator: validation_1.idStringToDateValidator },
            hiddenForAll: { validator: validation_1.booleanValidator },
            ticketIds: { validator: validation_1.listOfStringsValidatorEmptyOk },
            group: { validator: validation_1.stringValidator250 },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
            userDisplayName: { validator: validation_1.stringValidator250 },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        }
    },
    configurations: {
        info: {},
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        // enduser reads are reduced to records with publicRead: true (see build_enduser_filter in
        // api database.ts) — integration configs (API keys etc.) never set the flag and stay invisible
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            type: { validator: validation_1.stringValidator250, examples: ['string'] },
            value: { validator: validation_1.stringValidator100000OptionalEmptyOkayEscapeHTML, examples: ['string'] },
            publicRead: { validator: validation_1.booleanValidator }, // opt-in enduser read access (e.g. form translation maps); staff-only writable since endusers have no create/update on this model
        },
    },
    time_tracks: {
        info: {},
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Historical time tracks require closedAt, lockedAt, lockedByUserId, totalDurationInMS, and timestamps",
                    evaluate: (v, _deps, _session, method) => {
                        if (method !== 'create')
                            return;
                        const tt = v;
                        if (!tt.isHistorical)
                            return;
                        const missing = [];
                        if (!tt.closedAt)
                            missing.push('closedAt');
                        if (!tt.lockedAt)
                            missing.push('lockedAt');
                        if (!tt.lockedByUserId)
                            missing.push('lockedByUserId');
                        if (tt.totalDurationInMS === undefined || tt.totalDurationInMS === null)
                            missing.push('totalDurationInMS');
                        if (!tt.timestamps || tt.timestamps.length === 0)
                            missing.push('timestamps');
                        if (missing.length > 0)
                            return `Historical time tracks require: ${missing.join(', ')}`;
                    }
                },
                {
                    explanation: "Locked time tracks only allow review field updates, or owner resubmission of rejected entries",
                    evaluate: (_v, _deps, session, method, { original, updates }) => {
                        if (method !== 'update')
                            return;
                        const orig = original;
                        if (!(orig === null || orig === void 0 ? void 0 : orig.lockedAt))
                            return;
                        const u = updates;
                        const reviewFields = ['reviewedAt', 'reviewedByUserId', 'reviewApproved', 'reviewNote'];
                        const nonReviewFields = Object.keys(updates || {}).filter(k => !reviewFields.includes(k));
                        if (nonReviewFields.length === 0)
                            return; // pure review update — unchanged behavior
                        const isRejected = !!orig.reviewedAt && orig.reviewApproved === false;
                        const resubmitFields = [
                            ...reviewFields,
                            'correctedAt', 'correctedByUserId', 'correctionNote',
                            'originalTotalDurationInMS', 'totalDurationInMS',
                            'lockedAt', 'lockedByUserId',
                        ];
                        const disallowed = Object.keys(updates || {}).filter(k => !resubmitFields.includes(k));
                        if (isRejected && session.id === orig.userId && disallowed.length === 0) {
                            if ((u === null || u === void 0 ? void 0 : u.reviewedAt) !== '')
                                return "Resubmitting a rejected time track requires clearing reviewedAt (set to '')";
                            if ((u === null || u === void 0 ? void 0 : u.reviewApproved) === true)
                                return "Cannot approve your own time track during resubmission";
                            return; // valid resubmit — entry returns to Pending
                        }
                        return `Time track is locked. Only review fields (${reviewFields.join(', ')}) can be updated.`;
                    }
                },
                {
                    explanation: "Corrections require lockedAt, lockedByUserId, originalTotalDurationInMS, and totalDurationInMS",
                    evaluate: (_v, _deps, _session, method, { updates }) => {
                        if (method !== 'update')
                            return;
                        const u = updates;
                        if (!(u === null || u === void 0 ? void 0 : u.correctedAt))
                            return;
                        const missing = [];
                        if (!u.lockedAt)
                            missing.push('lockedAt');
                        if (!u.lockedByUserId)
                            missing.push('lockedByUserId');
                        if (u.originalTotalDurationInMS === undefined || u.originalTotalDurationInMS === null)
                            missing.push('originalTotalDurationInMS');
                        if (u.totalDurationInMS === undefined || u.totalDurationInMS === null)
                            missing.push('totalDurationInMS');
                        if (missing.length > 0)
                            return `Corrections require: ${missing.join(', ')}`;
                    }
                },
                {
                    explanation: "Users cannot review their own time tracks",
                    evaluate: (_v, _deps, _session, method, { original, updates }) => {
                        if (method !== 'update')
                            return;
                        const u = updates;
                        const orig = original;
                        if ((u === null || u === void 0 ? void 0 : u.reviewedByUserId) && u.reviewedByUserId === (orig === null || orig === void 0 ? void 0 : orig.userId))
                            return 'Users cannot review their own time tracks';
                    }
                },
            ],
            access: [
                { type: 'filter', field: 'userId' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Client Meeting'] },
            userId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                initializer: (a, s) => s.id,
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            enduserId: {
                validator: validation_1.mongoIdStringOptional,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'setNull',
                    }]
            },
            timestamps: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    type: validation_1.stringValidator,
                    timestamp: validation_1.dateValidator,
                })),
                initializer: () => [{ type: 'start', timestamp: new Date() }],
            },
            closedAt: { validator: validation_1.dateValidatorOptional },
            totalDurationInMS: { validator: validation_1.numberValidatorOptional },
            programTitle: { validator: validation_1.stringValidatorOptionalEmptyOkay },
            activity: {
                validator: (0, validation_1.objectValidator)({
                    type: validation_1.stringValidator,
                    id: validation_1.stringValidator,
                }, { isOptional: true, emptyOk: true }),
            },
            isHistorical: { validator: validation_1.booleanValidatorOptional, updatesDisabled: true },
            correctedAt: { validator: validation_1.dateValidatorOptional },
            correctedByUserId: { validator: validation_1.mongoIdStringOptional },
            correctionNote: { validator: validation_1.stringValidator1000Optional },
            originalTotalDurationInMS: { validator: validation_1.numberValidatorOptional },
            reviewedAt: { validator: validation_1.dateValidatorOptional },
            reviewedByUserId: { validator: validation_1.mongoIdStringOptional },
            reviewApproved: { validator: validation_1.booleanValidatorOptional },
            reviewNote: { validator: validation_1.stringValidator1000Optional },
            lockedAt: { validator: validation_1.dateValidatorOptional },
            lockedByUserId: { validator: validation_1.mongoIdStringOptional },
            // server-appended on resubmission of a rejected entry (see routing.ts update handler)
            // note: reviewApproved remains false after resubmit (booleans can't be cleared to '') — status logic must key off reviewedAt
            reviewHistory: {
                validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    reviewedAt: validation_1.dateValidator,
                    reviewedByUserId: validation_1.mongoIdStringOptional,
                    reviewApproved: validation_1.booleanValidatorOptional,
                    reviewNote: validation_1.stringValidator1000Optional,
                    resubmittedAt: validation_1.dateValidatorOptional,
                    resubmittedByUserId: validation_1.mongoIdStringOptional,
                })),
                readonly: true, // server-appended only — clients can read, never write
            },
        },
    },
    ticket_queues: {
        info: {},
        constraints: {
            unique: ['title'], relationship: [],
            access: [
                { type: 'filter', field: 'userIds' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            update_indexes: {
                op: "custom", access: 'update', method: "patch",
                name: 'Update Indexes',
                path: '/ticket-queues/update-indexes',
                description: "Updates indexes for a number of ticket queues to adjust the default sorting",
                parameters: {
                    updates: { validator: validation_1.indexUpdatesValidator, required: true },
                },
                returns: {},
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            userIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            type: { validator: validation_1.stringValidator100 },
            defaultFromNumber: { validator: validation_1.stringValidatorOptional },
            enduserFields: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
            preventPull: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk },
            overdueReminderUserId: { validator: validation_1.mongoIdStringRequired },
        },
    },
    ticket_templates: {
        info: {},
        constraints: {
            unique: ['title'],
            relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator250, required: true, examples: ['Template Title'] },
            type: { validator: validation_1.stringValidator100 },
            stage: { validator: validation_1.stringValidator100 },
            priority: { validator: validation_1.numberValidator },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            actions: { validator: validation_1.ticketActionsValidator },
            closeOnFinishedActions: { validator: validation_1.booleanValidator },
            contextFormIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            contextContentIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
            contextEnduserFields: { validator: validation_1.listOfUniqueStringsValidatorEmptyOk },
        },
    },
    group_mms_conversations: {
        info: {},
        constraints: {
            unique: [], relationship: [],
            access: [
                { type: 'filter', field: 'userIds' },
            ]
        },
        defaultActions: {
            // enable create for automated testing of inbox loading without having to send actual messages
            create: { warnings: ["Use start-conversation to create records"], },
            read: {}, readMany: {}, update: {}, delete: {}
        },
        customActions: {
            start_conversation: {
                op: "custom", access: 'create', method: "post",
                name: 'Start Conversation',
                path: '/group-mms-conversations/start-conversation',
                description: "Creates a new conversation and sends the initial message",
                parameters: {
                    message: { validator: validation_1.stringValidator, required: true },
                    sender: { validator: validation_1.mongoIdStringRequired, required: true },
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    userIds: { validator: validation_1.listOfMongoIdStringValidator, required: true },
                    phoneNumber: { validator: validation_1.phoneValidator, required: true },
                    title: { validator: validation_1.stringValidator, required: true },
                },
                returns: {
                    conversation: { validator: 'group_mms_conversations' },
                }
            },
            send_message: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Message',
                path: '/group-mms-conversations/send-message',
                description: "Sends a new message in an existing conversation",
                parameters: {
                    message: { validator: validation_1.stringValidator, required: true },
                    sender: { validator: validation_1.mongoIdStringRequired, required: true },
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    logOnly: { validator: validation_1.booleanValidatorOptional }
                },
                returns: {
                    conversation: { validator: 'group_mms_conversations' },
                }
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            markedUnreadForAll: { validator: validation_1.booleanValidator },
            inboxStatus: { validator: validation_1.stringValidator100 },
            userIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            enduserIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            externalId: { validator: validation_1.stringValidator, readonly: true },
            phoneNumber: { validator: validation_1.stringValidator, readonly: true },
            destinations: { validator: validation_1.listOfStringsValidator, readonly: true },
            title: { validator: validation_1.stringValidator, readonly: true },
            messages: { validator: validation_1.mmsMessagesValidator, updatesDisabled: true, /* allows creating empty when testing while still broadly readonly */ },
            userStates: { validator: validation_1.groupMMSUserStatesValidator },
            tags: { validator: validation_1.listOfStringsValidatorEmptyOk },
            // staff-facing draft — no enduser read action on this model today, so defense-in-depth
            suggestedReply: { validator: validation_1.stringValidator5000EmptyOkay, redactions: ['enduser'], enduserUpdatesDisabled: true },
            hiddenBy: { validator: validation_1.idStringToDateValidator },
            hiddenForAll: { validator: validation_1.booleanValidator },
            assignedTo: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            pinnedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
        },
    },
    enduser_encounters: {
        info: {
            description: 'Encounters, currently for use with Candid integration only'
        },
        constraints: {
            unique: [], relationship: [],
            access: [{ type: 'filter', field: 'providerUserId' }]
        },
        defaultActions: { create: {}, read: {}, readMany: {}, delete: {} },
        customActions: {
            create_candid_encounter: {
                op: "custom", access: 'create', method: "post",
                name: 'Create Encounter With Candid',
                path: '/enduser-encounters/create-candid-encounter',
                description: "Creates an Encounter in Candid",
                parameters: {
                    encounterId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    encounter: { validator: 'enduser_encounter', required: true },
                }
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            externalId: { validator: validation_1.stringValidator100, examples: ['externalId'], readonly: true },
            title: { validator: validation_1.stringValidator, examples: ['Title'], required: true },
            integration: { validator: (0, validation_1.exactMatchValidator)([constants_1.CANDID_TITLE]), examples: [constants_1.CANDID_TITLE], readonly: true },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            providerUserId: { validator: validation_1.mongoIdStringRequired, required: true, examples: [constants_1.PLACEHOLDER_ID] },
            authorizedRelease: { validator: validation_1.booleanValidator, required: true, examples: [true] },
            dateOfService: { validator: validation_1.stringValidator, required: true, examples: ['MM-DD-YYYY'] },
            diagnoses: { validator: validation_1.diagnosesValidator, required: true, examples: [[{ type: 'LOI', code: "CODE_HERE" }]] },
            placeOfServiceCode: { validator: validation_1.stringValidator, required: true, examples: ['02', '11'] },
            billingProviderAddress: { validator: validation_1.addressValidator },
            serviceFacilityAddress: { validator: validation_1.addressValidator },
        }
    },
    enduser_orders: {
        info: {
            description: 'Lab, medication, and device orders'
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: 'When created by an enduser, enduserId must match their id',
                    evaluate: ({ enduserId }, _, session) => {
                        if (session.type === constants_1.ENDUSER_SESSION_TYPE && session.id !== enduserId)
                            return "enduserId does not match creator id for enduser session";
                    }
                },
            ],
            access: [{ type: 'filter', field: 'userId' }]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        enduserActions: { read: {}, readMany: {} }, // creation is staff-only: externalId + source link the order to an integration
        customActions: {
            get_available_tests: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Available Tests',
                path: '/enduser-orders/get-available-tests',
                description: "Gets available tests (Vital). If zipCode is provided, filters by availability.",
                parameters: {
                    zipCode: { validator: validation_1.stringValidator },
                    teamId: { validator: validation_1.stringValidator }
                },
                returns: {
                    tests: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)(validation_1.objectAnyFieldsAnyValuesValidator), required: true },
                }
            },
            create_smart_meter_order: {
                op: "custom", access: 'create', method: "post",
                name: 'Place Smart Meter Order',
                path: '/enduser-orders/create-smart-meter-order',
                description: "Creates a Smart Meter Order",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    lines: { validator: validation_1.smartMeterLinesValidator, required: true },
                    shipping: { validator: validation_1.stringValidator },
                },
                returns: {
                    order: { validator: 'enduser_order', required: true },
                }
            },
            create_lab_order: {
                op: "custom", access: 'create', method: "post",
                name: 'Create Lab Order (Vital)',
                path: '/enduser-orders/create-lab-order',
                description: "Creates a lab order via Vital",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    labTestId: { validator: validation_1.stringValidator, required: true },
                    physicianUserId: { validator: validation_1.mongoIdStringRequired },
                    teamId: { validator: validation_1.stringValidator },
                    activateBy: { validator: validation_1.stringValidator },
                    aoe_answers: {
                        validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                            marker_id: validation_1.numberValidator,
                            question_id: validation_1.numberValidator,
                            answer: validation_1.stringValidator,
                        })),
                    }
                },
                returns: {
                    order: { validator: 'enduser_order', required: true },
                }
            },
            cancel_order: {
                op: "custom", access: 'create', method: "post",
                name: 'Cancel Order',
                path: '/enduser-orders/cancel-lab-order',
                description: "Cancels a lab order via Junction (formerly Vital)",
                parameters: {
                    orderId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    order: { validator: 'enduser_order' },
                }
            },
        },
        fields: {
            ...BuiltInFields,
            externalId: { validator: validation_1.stringValidator100, examples: ['externalId'], required: true },
            source: { validator: validation_1.stringValidator100, examples: ['source'], required: true },
            transactionId: { validator: validation_1.stringValidator100 }, // Junction (Vital) order transaction id: links a redraw to its original order
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            userId: { validator: validation_1.mongoIdStringRequired },
            title: { validator: validation_1.stringValidator, required: true, examples: ['title'] },
            status: { validator: validation_1.stringValidator, required: true, examples: ['status'] },
            description: { validator: validation_1.stringValidator1000 },
            frequency: { validator: validation_1.stringValidator100 },
            items: { validator: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                    title: validation_1.stringValidator,
                    tracking: validation_1.stringValidatorOptional,
                })) },
            tracking: { validator: validation_1.stringValidatorOptional },
            carrier: { validator: validation_1.stringValidatorOptional },
            shippedDate: { validator: validation_1.stringValidatorOptional },
            deliveredDate: { validator: validation_1.stringValidatorOptional },
            fill: { validator: validation_1.stringValidatorOptional },
            sku: { validator: validation_1.stringValidatorOptional },
            bookingLink: { validator: validation_1.stringValidatorOptional },
            pharmacy: { validator: validation_1.stringValidatorOptional },
            pharmacyOrderId: { validator: validation_1.stringValidatorOptional },
            cancelledDate: { validator: validation_1.stringValidatorOptional },
            cancellationReason: { validator: validation_1.stringValidatorOptional },
            medication: { validator: validation_1.stringValidatorOptional },
            medicationSku: { validator: validation_1.stringValidatorOptional },
            protocol: { validator: validation_1.stringValidator1000 },
            programs: { validator: validation_1.recordProgramsValidator },
            references: { validator: validation_1.listOfRelatedRecordsValidator, readonly: true },
        }
    },
    vital_configurations: {
        info: {},
        constraints: {
            unique: [], relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            unit: { validator: validation_1.stringValidator100, required: true, examples: ['lb'] },
            ranges: {
                validator: validation_1.vitalConfigurationRangesValidator,
                required: true,
                examples: [
                    [{
                            classification: "High",
                            comparison: {
                                type: 'Less Than',
                                value: 5,
                            }
                        }]
                ]
            },
            mealStatus: { validator: (0, validation_1.exactMatchValidator)(['Any', 'Before', 'After']) },
            originalConfigurationId: { validator: validation_1.mongoIdStringRequired },
            enduserId: { validator: validation_1.mongoIdStringRequired },
        },
    },
    blocked_phones: {
        info: {},
        constraints: {
            unique: ['phone'], relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            phone: { validator: validation_1.stringValidator, required: true, examples: ['+15555555555'] },
        },
    },
    prescription_routes: {
        info: {},
        constraints: {
            unique: [], relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator105, required: true, examples: ['Title'] }, // ScriptSure compound title limit: 105 chars
            state: { validator: validation_1.stateValidator, required: true, examples: ['CA'] },
            templateIds: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, examples: [['tmp_01GZMD9Q71W7T44812351V9QZN']] },
            pharmacyId: { validator: validation_1.stringValidator },
            pharmacyLabel: { validator: validation_1.stringValidator },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            source: { validator: validation_1.stringValidator100, },
            drugId: { validator: validation_1.stringValidator },
            ndc: { validator: validation_1.stringValidator100 }, // National Drug Code
            quantity: { validator: validation_1.nonNegNumberValidator }, // Quantity for non-compound medications
            refills: { validator: validation_1.nonNegNumberValidator }, // Number of refills (0 or more)
            duration: { validator: validation_1.nonNegNumberValidator }, // Days supply
            // Compound-specific fields (for ScriptSure compound orders)
            compoundQuantity: { validator: validation_1.nonNegNumberValidator },
            compoundQuantityQualifier: { validator: validation_1.stringValidator100 },
            sig: { validator: validation_1.stringValidator }, // Directions/instructions
            pharmacyNote: { validator: validation_1.stringValidator210 }, // Note to pharmacy (ScriptSure limit: 210 chars)
            controlledSubstance: { validator: (0, validation_1.exactMatchValidatorOptional)(['0', '2', '3', '4', '5']) }, // DEA schedule (MED_REF_DEA_CD)
        },
    },
    enduser_problems: {
        info: {
            description: 'Problems'
        },
        constraints: {
            unique: [], relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            externalId: { validator: validation_1.stringValidator100, examples: ['externalId'] },
            source: { validator: validation_1.stringValidator100, examples: ['source'] },
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                examples: [constants_1.PLACEHOLDER_ID],
                required: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            title: { validator: validation_1.stringValidator, required: true, examples: ['title'] },
            code: { validator: validation_1.stringValidator100 },
            codeset: { validator: validation_1.stringValidator100 },
            references: { validator: validation_1.listOfRelatedRecordsValidator, updatesDisabled: true },
        }
    },
    flowchart_notes: {
        info: {
            description: ''
        },
        constraints: {
            unique: [], relationship: [],
            access: []
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            flowchartId: { validator: validation_1.stringValidator100, required: true, examples: ['externalId'] },
            note: { validator: validation_1.stringValidator5000, required: true, examples: ['Note'] },
            flowchartUI: { validator: validation_1.flowchartUIValidator },
        }
    },
    webhook_logs: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: { readMany: {} },
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            payload: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
            response: { validator: validation_1.objectAnyFieldsAnyValuesValidator },
            responseCode: { validator: validation_1.numberValidator },
            url: { validator: validation_1.stringValidator },
        }
    },
    form_groups: {
        info: { description: '' },
        constraints: { unique: ['title'], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            formIds: { validator: validation_1.listOfMongoIdStringValidator, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
        }
    },
    portal_brandings: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            enduserField: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            enduserValue: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            primary: { validator: validation_1.stringValidator },
            secondary: { validator: validation_1.stringValidator },
            logoURL: { validator: validation_1.stringValidator },
            subdomain: { validator: validation_1.stringValidator },
            customPortalURL: { validator: validation_1.stringValidator },
            portalSettings: { validator: validation_1.portalSettingsValidator },
            portalV2SchemaURL: { validator: validation_1.stringValidator },
        }
    },
    message_template_snippets: {
        info: { description: '' },
        constraints: {
            // one row per key per brand: the brand-less row is the default for a key, and each brand may
            // carry at most one override sharing that key. Compound (rather than unique: ['key']) because an
            // override MUST share its key with the default it overrides
            unique: [['key', 'brandId']],
            relationship: [],
            access: [],
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            key: { validator: validation_1.stringValidator, required: true, examples: ['Unique Key'] },
            value: { validator: validation_1.stringValidator, required: true, examples: ['Value'] },
            brandId: { validator: validation_1.mongoIdStringRequired, examples: [constants_1.PLACEHOLDER_ID] },
        }
    },
    fax_logs: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator100, required: true, examples: ['Title'] },
            externalId: { validator: validation_1.stringValidator100, required: true, examples: ['external-uuid'] },
            source: { validator: validation_1.stringValidator100, required: true, examples: ['mFax'] },
            fileId: { validator: validation_1.mongoIdStringRequired, required: true, examples: [constants_1.PLACEHOLDER_ID] },
            from: { validator: validation_1.stringValidator100, required: true, examples: ['+15555555555'] },
            to: { validator: validation_1.stringValidator100, required: true, examples: ['+15555555555'] },
            inbound: { validator: validation_1.booleanValidator, required: true, examples: [true] },
            enduserId: { validator: validation_1.mongoIdStringRequired },
            userId: { validator: validation_1.mongoIdStringRequired },
            errorMessage: { validator: validation_1.stringValidator },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        }
    },
    call_hold_queues: {
        info: {},
        constraints: {
            unique: ['title'], relationship: [],
            access: [
                { type: 'filter', field: 'userIds' },
            ]
        },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            answer_call: {
                op: "custom", access: 'read', method: "post",
                name: 'Answer Queued Call',
                path: '/call-hold-queues/answer',
                description: "Answers the next call in a hold queue, if available",
                parameters: {
                    queueId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {}
            },
            get_details: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Queue Details',
                path: '/call-hold-queues/details',
                description: "Gets current details / stats about queue",
                parameters: {},
                returns: {
                    queues: {
                        validator: (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({
                            averageWaitTime: validation_1.numberValidator,
                            currentSize: validation_1.numberValidator,
                            friendlyName: validation_1.stringValidator,
                        }))
                    }
                }
            },
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            userIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
        },
    },
    suggested_contacts: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            phone: { validator: validation_1.phoneValidator, examples: ["+15555555555"] },
            email: { validator: validation_1.emailValidator, examples: ['test@tellescope.com'] },
        }
    },
    diagnosis_codes: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            code: { validator: validation_1.stringValidator, required: true, examples: ['A000'] },
            display: { validator: validation_1.stringValidator, required: true, examples: ["Cholera due to Vibrio cholerae 01, biovar cholerae"] },
            system: { validator: validation_1.stringValidator, required: true, examples: ['http://hl7.org/fhir/sid/icd-10-cm'] },
        }
    },
    allergy_codes: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {},
        enduserActions: { read: {}, readMany: {} },
        fields: {
            ...BuiltInFields,
            code: { validator: validation_1.stringValidator, required: true, examples: ['6-2754'] },
            display: { validator: validation_1.stringValidator, required: true, examples: ["minocycline HCl"] },
            system: { validator: validation_1.stringValidator, required: true, examples: ['http://www.fdbhealth.com/'] },
        }
    },
    integration_logs: {
        info: { description: 'Read Only' },
        constraints: { unique: [], relationship: [], access: [] },
        // Admin-only on every read surface: the routes here, the staff bulk loader (which follows
        // readMany), and custom_aggregation / $lookup (aggregation-security.ts).
        defaultActions: { read: { adminOnly: true }, readMany: { adminOnly: true } },
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            integration: { validator: validation_1.stringValidator, readonly: true, examples: ['Canvas'] },
            status: { validator: (0, validation_1.exactMatchValidator)(['Success', 'Error', 'Info']), readonly: true, examples: ['Error'] },
            type: { validator: validation_1.stringValidator, readonly: true, examples: ['Patient Create'] },
            payload: { validator: validation_1.stringValidator, readonly: true, examples: ['{}'] },
            response: { validator: validation_1.stringValidator, readonly: true, examples: ['{}'] },
            url: { validator: validation_1.stringValidator, readonly: true, examples: ['https://www.tellescope.com'] },
            enduserId: { validator: validation_1.mongoIdStringRequired, readonly: true },
        }
    },
    organization_payments: {
        info: { description: 'Read Only - Organization Payment Transaction Logs' },
        constraints: { unique: [['stripePaymentIntentId']], relationship: [], access: [] },
        defaultActions: { read: {}, readMany: {} },
        customActions: {},
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            amountInCents: { validator: validation_1.nonNegNumberValidator, readonly: true, examples: [2500] },
            type: { validator: validation_1.stringValidator100, readonly: true, examples: ['ai_credits'] },
            status: { validator: (0, validation_1.exactMatchValidator)(['pending', 'completed', 'failed', 'refunded']), readonly: true, examples: ['completed'] },
            stripePaymentIntentId: { validator: validation_1.stringValidator, readonly: true, examples: ['pi_xxx'] },
            stripeCheckoutSessionId: { validator: validation_1.stringValidator, readonly: true, examples: ['cs_xxx'] },
            userId: { validator: validation_1.mongoIdStringRequired, readonly: true },
            title: { validator: validation_1.stringValidator, readonly: true, examples: ['AI Credits Purchase'] },
            data: { validator: validation_1.objectAnyFieldsAnyValuesValidator, readonly: true },
        }
    },
    enduser_eligibility_results: {
        info: {},
        constraints: { unique: [['externalId', 'source']], relationship: [], },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            develop_health_run_benefit_verification: {
                op: "custom", access: 'create', method: "post",
                name: 'Run Benefit Verification (Develop Health)',
                path: '/enduser-eligibility-results/develop-health/run-benefit-verification',
                description: "Runs a medication benefit verification for an enduser",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    providerUserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    insuranceType: { validator: validation_1.stringValidator100, examples: ["Primary", "Secondary"] }, // Primary or Secondary
                    diagnoses: {
                        validator: validation_1.developHealthDiagnosesValidator,
                        required: true,
                    },
                    drug_history: {
                        validator: (0, validation_1.objectValidator)({
                            currently_taking_drugs: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({ name: validation_1.stringValidator })),
                            previously_taken_drugs: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({ name: validation_1.stringValidator })),
                        }),
                        required: true,
                    },
                    drugs: {
                        validator: validation_1.developHealthDrugsValidator,
                        required: true,
                    },
                    use_patient_plan_fund_source_check: { validator: validation_1.booleanValidator },
                    mock_result: { validator: validation_1.developHealthMockResultValidator },
                },
                returns: {
                    result: { validator: 'enduser_eligibility_result', required: true },
                }
            }
        },
        enduserActions: {},
        fields: {
            ...BuiltInFields,
            enduserId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                updatesDisabled: true,
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'delete',
                    }]
            },
            title: { validator: validation_1.stringValidator, required: true, examples: ["Drug Name (20mg, x8)"] },
            type: { validator: validation_1.stringValidator250, required: true, examples: ["Prescription"] },
            externalId: { validator: validation_1.stringValidator250, required: true, examples: [constants_1.PLACEHOLDER_ID] },
            source: { validator: validation_1.stringValidator250, required: true, examples: [constants_1.DEVELOP_HEALTH_TITLE] },
            status: { validator: validation_1.stringValidator250, required: true, examples: ["Pending"] },
        }
    },
    waitlists: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        defaultActions: constants_1.DEFAULT_OPERATIONS,
        customActions: {
            grant_access_from_waitlist: {
                op: "custom", access: 'update', method: "post",
                name: 'Remove from Waitlist',
                path: '/waitlists/grant-access',
                description: "Removes count from waitlist and adds to corresponding Journey",
                parameters: {
                    id: { validator: validation_1.mongoIdStringRequired, required: true },
                    count: { validator: validation_1.positiveNumberValidator, required: true },
                },
                returns: {
                    waitlist: { validator: 'waitlist', required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title'] },
            journeyId: { validator: validation_1.mongoIdStringRequired, required: true, examples: [constants_1.PLACEHOLDER_ID] },
            enduserIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
        }
    },
    ai_conversations: {
        info: {
            description: '',
            sideEffects: {
                update: [sideEffects.notifyAIConversationFeedback],
            },
        },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Only the creator of an ai_conversation can update it",
                    // Applies to admins and update 'All' as well. A write rule, not an access constraint, so
                    // reads are unaffected. Thrown rather than returned so the status is 404, as in
                    // send_message / agent_message.
                    evaluate: (_, __, session, method, { original }) => {
                        if (method !== 'update')
                            return;
                        const creator = original === null || original === void 0 ? void 0 : original.creator;
                        if (creator && creator.toString() === session.id)
                            return;
                        throw { code: 404, message: "Conversation not found" };
                    },
                },
                {
                    explanation: "Feedback is added by the conversation's creator, as themselves, on an existing assistant message, only with an update, and at most 20 entries per update",
                    // Runs after the creator rule above, so a non-creator is already refused with its 404.
                    // The entries this write adds are `updates.feedback` (appended to the stored list, since
                    // replaceObjectFields is refused for this model), judged against the stored messages.
                    evaluate: (conversation, _, session, method, { updates, original }) => {
                        var _a, _b;
                        var _c;
                        if (method === 'create') {
                            if ((_a = conversation.feedback) === null || _a === void 0 ? void 0 : _a.length) {
                                return 'Feedback can only be added to an existing conversation, with an update';
                            }
                            return;
                        }
                        const added = updates === null || updates === void 0 ? void 0 : updates.feedback;
                        if (added === undefined)
                            return; // not part of this write
                        if (!Array.isArray(added))
                            return 'Feedback must be a list of entries'; // the validator only yields lists
                        if (added.length > AI_CONVERSATION_FEEDBACK_MAX_PER_UPDATE) {
                            return `At most ${AI_CONVERSATION_FEEDBACK_MAX_PER_UPDATE} feedback entries can be added in one update`;
                        }
                        const messages = (_c = original === null || original === void 0 ? void 0 : original.messages) !== null && _c !== void 0 ? _c : [];
                        for (const entry of added) {
                            if ((entry === null || entry === void 0 ? void 0 : entry.userId) !== session.id) {
                                return 'Feedback userId must be the id of the user giving the feedback';
                            }
                            const index = entry.messageIndex;
                            if (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index >= messages.length
                                || ((_b = messages[index]) === null || _b === void 0 ? void 0 : _b.role) !== 'assistant') {
                                return 'Feedback messageIndex must be the index of an assistant message in this conversation';
                            }
                        }
                    },
                },
            ],
            access: [],
        },
        defaultActions: { create: {}, read: {}, readMany: {}, update: { disallowReplaceObjectFields: true } },
        customActions: {
            send_message: {
                op: "custom", access: 'create', method: "post",
                name: 'Send Message',
                path: '/ai-conversations/send-message',
                description: "Sends a message to the AI conversation. Use 'messages' for multi-turn conversations, or 'message' for a single user message. At least one of 'message' or 'messages' must be provided.",
                parameters: {
                    message: { validator: validation_1.stringValidator100000 }, // optional when messages is provided
                    messages: { validator: (0, validation_1.listValidator)(validation_1.AIMessageInputValidator) }, // when provided and non-empty, takes precedent over message
                    type: { validator: validation_1.stringValidator100 }, // only used on creation
                    maxTokens: { validator: validation_1.positiveNumberValidator },
                    conversationId: { validator: validation_1.mongoIdStringRequired },
                    prompt: { validator: validation_1.stringValidator100000EmptyOkay },
                    orchestrationId: { validator: validation_1.stringValidatorOptional }, // optional ID to group multiple conversations as part of the same workflow
                    enduserId: { validator: validation_1.mongoIdStringRequired }, // optional patient this conversation is about
                    journeyId: { validator: validation_1.mongoIdStringRequired }, // optional journey that produced this conversation
                    automationStepId: { validator: validation_1.mongoIdStringRequired }, // optional automation step that produced this conversation
                    model: { validator: validation_1.selectableAIModelValidator }, // see SELECTABLE_AI_MODELS (constants); defaults to DEFAULT_AI_MODEL; must match the conversation's model when continuing
                },
                returns: {
                    ai_conversation: { validator: 'ai_conversation', required: true },
                },
            },
            generate_ai_decision: {
                op: "custom", access: 'create', method: "post",
                name: 'Generate AI Decision',
                path: '/ai-conversations/generate-ai-decision',
                description: "Generates a decision from the AI conversation and continues in Journey",
                parameters: {
                    enduserId: { validator: validation_1.mongoIdStringRequired, required: true },
                    automationStepId: { validator: validation_1.mongoIdStringRequired, required: true },
                    outcomes: { validator: validation_1.listOfStringsValidator, required: true },
                    prompt: { validator: validation_1.stringValidator5000OptionalEmptyOkay }, // legacy, now optional
                    sources: { validator: (0, validation_1.listValidator)(validation_1.AIDecisionSourceValidator) }, // legacy, now optional
                    aiSummaryConfiguration: { validator: validation_1.aiSummaryConfigurationValidator }, // new shared config
                    journeyContext: { validator: validation_1.journeyContextValidator },
                },
                returns: {},
            },
            // A thin Anthropic Messages proxy: native tool use, client-placed cache_control, optional SSE
            // streaming. The server never executes a tool and never builds a prompt — it forwards the
            // caller's transcript, bills the turn and writes the audit record. Shape validation lives in
            // the agent* validators; the cross-field rules (tool pairing, caps, cache_control budget) are
            // in validateAgentRequest (api/modules/bedrock.ts) so they produce specific messages.
            agent_message: {
                op: "custom", access: 'create', method: "post",
                name: 'Agent Message',
                path: '/ai-conversations/agent-message',
                description: "Sends an Anthropic-shaped transcript to the configured model with native tool use and prompt caching, and records the turn against an ai_conversation. A user message may include { type: 'document' | 'image', fileId } blocks referencing Tellescope files, which the server resolves and attaches (requires files read access). Returns { conversationId, reply }, or a text/event-stream when stream is true.",
                parameters: {
                    messages: { validator: validation_1.agentMessagesValidator, required: true },
                    system: { validator: validation_1.agentSystemValidator },
                    tools: { validator: validation_1.agentToolsValidator },
                    tool_choice: { validator: validation_1.agentToolChoiceValidator },
                    maxTokens: { validator: validation_1.nonNegNumberValidator },
                    stream: { validator: validation_1.booleanValidatorOptional },
                    conversationId: { validator: validation_1.mongoIdStringRequired },
                    type: { validator: validation_1.stringValidator100 }, // only used on creation
                    model: { validator: validation_1.selectableAIModelValidator }, // see SELECTABLE_AI_MODELS (constants); must match the conversation's model when continuing
                    orchestrationId: { validator: validation_1.stringValidatorOptional },
                    enduserId: { validator: validation_1.mongoIdStringRequired },
                    journeyId: { validator: validation_1.mongoIdStringRequired },
                    automationStepId: { validator: validation_1.mongoIdStringRequired },
                },
                returns: {
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    reply: { validator: validation_1.objectAnyFieldsAnyValuesValidator, required: true },
                },
            },
            // Resumable run state (claim_run / save_run / get_run / cancel_run). It lives in an internal
            // collection beside the conversation, never on the record, so it is never part of a read of
            // the conversation or of the webhook agent_message triggers. Every action on an existing
            // conversation requires the continue-a-record roles agent_message requires AND that the caller
            // created the conversation (admins included), else 404. claim_run without a conversationId
            // creates one behind agent_message's create checks and credit gate instead.
            claim_run: {
                op: "custom", access: 'update', method: "post",
                name: 'Claim Run',
                path: '/ai-conversations/claim-run',
                description: "Claims the renewable lease on a conversation's agent run and returns the run with its saved state and a new leaseId. Answers 409 while another lease is live. Clears any pending cancel request. Without conversationId, creates the conversation from type, model and orchestrationId (behind the same role check and credit gate as agent_message, which answer with agent_message's errors) and claims its run in the same request; run.conversationId is the new id. type, model and orchestrationId are refused alongside a conversationId.",
                parameters: {
                    conversationId: { validator: validation_1.mongoIdStringRequired },
                    leaseSeconds: { validator: aiConversationRunLeaseSecondsValidator },
                    type: { validator: validation_1.stringValidator100 }, // only used on creation
                    model: { validator: validation_1.selectableAIModelValidator }, // only used on creation; see SELECTABLE_AI_MODELS (constants)
                    orchestrationId: { validator: validation_1.stringValidatorOptional }, // only used on creation
                },
                returns: {
                    run: { validator: aiConversationRunValidator, required: true },
                },
            },
            save_run: {
                op: "custom", access: 'update', method: "post",
                name: 'Save Run',
                path: '/ai-conversations/save-run',
                description: "Saves a conversation's agent run as the lease holder and renews the lease (or releases it). Saving phase 'idle' clears pause, and clears state unless state is sent. Answers 409 when leaseId is no longer the current lease. The response shows cancelRequestedAt when a cancel is pending.",
                parameters: {
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    leaseId: { validator: validation_1.stringValidator100, required: true },
                    phase: { validator: (0, validation_1.exactMatchValidator)([...constants_1.AI_CONVERSATION_RUN_PHASES]) },
                    pause: { validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_CONVERSATION_RUN_PAUSE_MAX_LENGTH, label: 'pause' }) },
                    state: { validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_CONVERSATION_RUN_STATE_MAX_LENGTH, label: 'state' }) },
                    leaseSeconds: { validator: aiConversationRunLeaseSecondsValidator },
                    release: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {
                    run: { validator: aiConversationRunValidator, required: true },
                },
            },
            get_run: {
                op: "custom", access: 'read', method: "get",
                name: 'Get Run',
                path: '/ai-conversations/run',
                description: "Reads a conversation's agent run (phase 'idle', seq 0 when none was saved). Returns { unchanged: true } instead when sinceSeq equals the run's seq. state is included only with includeState.",
                parameters: {
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                    sinceSeq: { validator: validation_1.nonNegNumberValidatorOptional },
                    includeState: { validator: validation_1.booleanValidatorOptional },
                },
                returns: {
                    run: { validator: aiConversationRunValidator },
                    unchanged: { validator: validation_1.booleanValidatorOptional },
                },
            },
            cancel_run: {
                op: "custom", access: 'update', method: "post",
                name: 'Cancel Run',
                path: '/ai-conversations/cancel-run',
                description: "Requests cancellation of a conversation's agent run; needs no lease. The lease holder sees cancelRequestedAt in its next save_run response, and the next claim_run clears it. When the conversation has no saved run there is nothing to cancel: nothing is recorded, and the idle default (seq 0, no cancelRequestedAt) is returned.",
                parameters: {
                    conversationId: { validator: validation_1.mongoIdStringRequired, required: true },
                },
                returns: {
                    run: { validator: aiConversationRunValidator, required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            type: { validator: validation_1.stringValidator, required: true, examples: ['HTML Template Generation'] },
            modelName: { validator: validation_1.stringValidator, required: true, examples: ['Claude Sonnet 5.5', 'Claude Opus 5.5', 'Claude Sonnet 5', 'Claude Opus 5', 'Claude Opus 4.8'] },
            orchestrationId: { validator: validation_1.stringValidatorOptional, examples: ['workflow-123', 'batch-456'] },
            enduserId: {
                validator: validation_1.mongoIdStringOptional,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['endusers'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // we need to retain the audit record as proof we bill the customer correctly for their usage
                    }],
            },
            journeyId: {
                validator: validation_1.mongoIdStringOptional,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['journeys'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // keep the audit record even if the journey is deleted
                    }],
            },
            automationStepId: {
                validator: validation_1.mongoIdStringOptional,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['automation_steps'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // keep the audit record even if the step is deleted
                    }],
            },
            // voice agent (type: 'voice_agent') usage-only conversations — content-free entries for billing/audit
            callSid: { validator: validation_1.stringValidator250 },
            phoneTreeId: {
                validator: validation_1.mongoIdStringOptional,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['phone_trees'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'nop', // retain the billing audit record even if the tree is deleted
                    }],
            },
            nodeId: { validator: validation_1.stringValidator250 },
            messages: {
                validator: (0, validation_1.listValidatorEmptyOk)((0, validation_1.objectValidator)({
                    role: (0, validation_1.exactMatchValidator)(['user', 'assistant']),
                    text: validation_1.stringValidator25000,
                    timestamp: validation_1.dateValidator,
                    tokens: validation_1.nonNegNumberValidator,
                    content: (0, validation_1.listValidatorOptionalOrEmptyOk)((0, validation_1.objectValidator)({
                        type: (0, validation_1.exactMatchValidator)(['text', 'image', 'file', 'tool_use', 'tool_result', 'document']),
                        text: validation_1.stringValidatorOptional,
                        // agent_message tool-loop blocks; see types-models AICOnversationMessageContent
                        id: validation_1.stringValidatorOptional,
                        name: validation_1.stringValidatorOptional,
                        input: validation_1.objectAnyFieldsAnyValuesValidator,
                        tool_use_id: validation_1.stringValidatorOptional,
                        content: validation_1.stringValidator100000OptionalEmptyOkay,
                        is_error: validation_1.booleanValidatorOptional,
                        // agent_message attachment ('document' / 'image'): the files record the caller
                        // referenced. The base64 the server substituted for the model call is never stored.
                        fileId: validation_1.mongoIdStringOptional,
                    })),
                    userId: validation_1.mongoIdStringOptional,
                    systemPrompt: validation_1.stringValidator5000OptionalEmptyOkay,
                    // metering fields (voice agent) — optional on every message; see types-models AIConversationMessage
                    invocationId: validation_1.stringValidatorOptional,
                    turnId: validation_1.stringValidatorOptional,
                    toolRound: validation_1.nonNegNumberValidatorOptional,
                    status: (0, validation_1.exactMatchValidatorOptional)(['pending', 'completed', 'errored_pre_stream', 'errored_mid_stream', 'rejected_pre_request']),
                    estimated: validation_1.booleanValidatorOptional,
                    stopReason: validation_1.stringValidatorOptional,
                    interrupted: validation_1.booleanValidatorOptional,
                    latencyMs: validation_1.nonNegNumberValidatorOptional,
                    cacheReadInputTokens: validation_1.nonNegNumberValidatorOptional,
                    cacheWriteInputTokens: validation_1.nonNegNumberValidatorOptional,
                    ratedAt: validation_1.dateValidatorOptional,
                    creditsCharged: validation_1.nonNegNumberValidatorOptional,
                }))
            },
            feedback: { validator: aiConversationFeedbackValidator },
        }
    },
    /**
     * ai_documents — the MUTABLE HEAD of a saved AI App (and, later, Agent).
     *
     * PRIVATE BY DEFAULT: a provider reads only documents they created (read is Default), and an
     * admin reads every one. Sharing is opt-in and READ-ONLY — `visibleToAllUsers` opens a document
     * to every staff user in the organization, `sharedWithUserIds` to named users (the two access
     * constraints below, OR-ed with the creator arm the `filter` constraint carries). Only the creator
     * or an admin may update a document, change its sharing or save a version onto it: the access
     * constraints also scope UPDATE queries, so the relationship rule "Only the creator or an admin
     * can update an ai_document" (and the matching check in save_version) is what keeps sharing from
     * granting write access.
     *
     * Nobody may delete at any level — `delete` is absent from defaultActions, so the route 405s even
     * for an admin, because ai_conversations will cite documents for audit. Retirement is `archivedAt`.
     */
    ai_documents: {
        info: { description: 'A saved AI App or Agent. The mutable head; the payload lives in ai_document_versions. Private to its creator (and admins) unless shared with visibleToAllUsers or sharedWithUserIds; sharing grants read access only.' },
        constraints: {
            unique: [],
            relationship: [
                {
                    explanation: "Agent governance fields are only valid on a document with kind 'agent'",
                    // `document` is the merged result on update and the raw body on create. kind is
                    // updatesDisabled, so on update the merged kind is always the STORED one — which is what
                    // makes "an app can never carry governance fields" hold for the lifetime of the record.
                    // Checked against `updates` on update rather than the merge so an unrelated edit to a
                    // document is never blamed for a field it did not send.
                    evaluate: (document, _, __, method, { updates }) => {
                        if (document.kind === constants_1.AI_DOCUMENT_AGENT_KIND)
                            return;
                        const source = (method === 'create' ? document : updates !== null && updates !== void 0 ? updates : {});
                        // `!== undefined`, never truthiness: update fields validate with isOptional and
                        // build_validator returns '' unchanged, so `runAsUserId: ""` is a real, present value
                        // that a truthiness check would wave through.
                        const present = constants_1.AI_DOCUMENT_GOVERNANCE_FIELDS.filter(f => source[f] !== undefined);
                        if (present.length === 0)
                            return;
                        return (`${present.join(', ')} ${present.length === 1 ? 'is' : 'are'} only valid on an ai_document with kind '${constants_1.AI_DOCUMENT_AGENT_KIND}'`
                            + ` (this document's kind is '${document.kind}')`);
                    },
                },
                {
                    explanation: "kind must be a lowercase slug",
                    // Belt and braces over aiDocumentKindValidator, which cannot see every value: the generic
                    // create/update endpoints build every field's validator with `isOptional: true`
                    // (routing.ts createDefaultEndpoints), and build_validator returns '' unchanged before the
                    // escape function runs — so `kind: ""` reaches the database with the slug rule never
                    // consulted, and `required` only rejects `undefined`. A document's kind is updatesDisabled
                    // and is what gates the governance fields, so an empty one would be permanent.
                    evaluate: (document) => {
                        const kind = document.kind;
                        if (kind === undefined)
                            return; // presence is `required`'s job, and it reports it better
                        if (validation_1.AI_DOCUMENT_KIND_REGEX.test(kind))
                            return;
                        return "kind must be a lowercase slug of 1-50 characters matching ^[a-z][a-z0-9-]{0,49}$ (e.g. 'app', 'agent')";
                    },
                },
                {
                    explanation: "Only admin users can set runAsUserId",
                    // runAsUserId is an impersonation grant: a background run acts as that user. Gating it on
                    // the session's Admin role (not on `session.id === creator`, which is what time_tracks
                    // does) is the point — a non-admin must not be able to name anyone, including themselves.
                    evaluate: (document, _, session, method, { updates, original }) => {
                        var _a;
                        const incoming = (method === 'create'
                            ? document.runAsUserId
                            : updates === null || updates === void 0 ? void 0 : updates.runAsUserId);
                        if (incoming === undefined)
                            return;
                        // a no-op re-send of the stored value is not an escalation; webapp editors re-PATCH
                        // every field of the record they loaded, including ones the user never saw
                        if (method === 'update' && incoming === (original === null || original === void 0 ? void 0 : original.runAsUserId))
                            return;
                        if (session.type === 'user' && ((_a = session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin')))
                            return;
                        return "Only admin users can set runAsUserId on an ai_document";
                    },
                },
                {
                    explanation: "Only the creator or an admin can update an ai_document",
                    // Required, not belt and braces: the access constraints below scope update queries too
                    // (buildQueryObject applies them at every access type), so without this rule a user the
                    // document is merely SHARED with — by sharedWithUserIds or visibleToAllUsers — would match
                    // the update query and could edit it, re-share it or archive it. A role granted update
                    // 'All' keeps the usual meaning of All.
                    evaluate: (_, __, session, method, { original }) => {
                        var _a, _b, _c;
                        if (method !== 'update')
                            return;
                        if (session.type === 'user' && ((_a = session.roles) === null || _a === void 0 ? void 0 : _a.includes('Admin')))
                            return;
                        if (((_c = (_b = session.access) === null || _b === void 0 ? void 0 : _b.ai_documents) === null || _c === void 0 ? void 0 : _c.update) === 'All')
                            return;
                        if ((original === null || original === void 0 ? void 0 : original.creator) === session.id)
                            return;
                        return "Only the creator or an admin can update an ai_document";
                    },
                },
            ],
            // A document is readable by its creator (the `filter` constraint's built-in creator arm — it
            // is the ONLY source of that arm once any constraint is declared), by the users it is shared
            // with, and by every staff user when visibleToAllUsers is true. These only bite below 'All':
            // buildQueryObject returns before applying any constraint at 'All', which is why provider
            // read is Default (constants.ts).
            access: [
                { type: 'filter', field: 'sharedWithUserIds' },
                { type: 'visibleToAllUsers', field: 'visibleToAllUsers' },
            ],
        },
        // No delete: conversations cite documents for audit. `archivedAt` is the retirement path.
        defaultActions: { create: {}, createMany: {}, read: {}, readMany: {}, update: {} },
        customActions: {
            save_version: {
                op: "custom", access: 'update', method: "post",
                name: 'Save Version',
                path: '/ai-documents/save-version',
                description: "Appends an immutable ai_document_versions record and advances the document's currentVersion and currentVersionId together, creating the document when documentId is omitted. Returns 409 when expectedVersion is no longer the document's current version.",
                parameters: {
                    documentId: { validator: validation_1.mongoIdStringOptional },
                    kind: { validator: validation_1.aiDocumentKindValidator },
                    title: { validator: validation_1.stringValidator250 },
                    description: { validator: validation_1.stringValidator5000Optional },
                    card: { validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_DOCUMENT_CARD_MAX_LENGTH, label: 'card' }) },
                    definition: { validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_DOCUMENT_DEFINITION_MAX_LENGTH, label: 'definition' }), required: true },
                    allowedTools: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    autopilotTools: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk },
                    expectedVersion: { validator: validation_1.nonNegNumberValidatorOptional },
                },
                returns: {
                    document: { validator: 'ai_document', required: true },
                    version: { validator: 'ai_document_version', required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            kind: {
                validator: validation_1.aiDocumentKindValidator,
                required: true,
                updatesDisabled: true, // which governance fields are legal depends on it; create a new document instead
                examples: ['app', 'agent'],
            },
            title: { validator: validation_1.stringValidator250, required: true, examples: ['Intake summarizer'] },
            description: { validator: validation_1.stringValidator5000Optional },
            card: {
                validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_DOCUMENT_CARD_MAX_LENGTH, label: 'card' }),
                unfilterable: true,
                // '' is accepted and means "no card" — build_validator returns an empty string unchanged
                // for an optional field, before the validator's own parse check runs. Deliberate: it is how
                // every other optional field in the schema is cleared.
                description: 'Opaque JSON string (<= 2,000 characters) the front end renders as a launcher card, or "" for none. Never parsed by the server.',
            },
            currentVersion: {
                validator: validation_1.nonNegNumberValidator,
                readonly: true, // only save_version moves it; readonly fields are dropped from create/update
                initializer: () => 0,
            },
            currentVersionId: { validator: validation_1.mongoIdStringOptional, readonly: true },
            // Initialized to '' rather than left absent so that `archivedAt: ''` — the filter the UI uses
            // for "active documents", and the one inbox_threads already writes at creation — actually
            // matches. A missing field is not matched by an equality filter on ''.
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator, initializer: () => '' },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            // ---- sharing: valid on every kind, read access only, never copied onto versions ----
            visibleToAllUsers: { validator: validation_1.booleanValidatorOptional, examples: [true] },
            sharedWithUserIds: {
                validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk,
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'pull',
                    }],
            },
            // ---- governance: rejected with a 400 unless kind === 'agent' (see the constraint above) ----
            runAsUserId: {
                validator: validation_1.mongoIdStringOptional,
                description: "Admin-only. The user a background run acts as.",
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'unset',
                    }],
            },
            approverUserIds: {
                validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk,
                dependencies: [{
                        dependsOn: ['users'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'pull',
                    }],
            },
            maxCredits: { validator: validation_1.nonNegNumberValidatorOptional },
            autopilotEnabled: { validator: validation_1.booleanValidatorOptional },
            scheduleCron: { validator: validation_1.stringValidator100Optional },
        },
    },
    /**
     * ai_document_versions — the IMMUTABLE BODY.
     *
     * Written only by ai_documents.save_version: `create`, `update` and `delete` are all absent from
     * defaultActions, so every generic write route answers 405 regardless of role. A separate
     * collection rather than a `versions: []` array on the head because one `definition` routinely
     * exceeds 100 KB and an array of them reaches Mongo's 16 MB document cap.
     */
    ai_document_versions: {
        info: { description: 'An immutable, numbered version of an ai_document. Written only by ai-documents/save-version. Readable by exactly the users who can read its document.' },
        constraints: {
            unique: [],
            relationship: [],
            // A version is readable iff its head is: reads are post-filtered through the session's own
            // ai_documents access (enforceForeignAccessConstraints), so nothing about sharing is copied
            // onto the version. The base query adds no creator arm for a model with constraints, so
            // without this every version in the tenant would be readable at Default.
            //
            // Because that rule is a POST-filter, it cannot bound a query: below 'All' read, a list or
            // count of versions must name one documentId (or read by id) (assertAIDocumentVersionsReadIsScoped
            // in routing.ts), and aggregating versions requires Full Access read on ai_documents
            // (denialForParentScopedCollection).
            access: [{ type: 'dependency', foreignModel: 'ai_documents', foreignField: '_id', accessField: 'documentId' }],
        },
        defaultActions: { read: {}, readMany: {} }, // no create/update/delete: versions are immutable
        customActions: {},
        fields: {
            ...BuiltInFields,
            documentId: {
                validator: validation_1.mongoIdStringRequired,
                required: true,
                examples: [constants_1.PLACEHOLDER_ID],
                dependencies: [{
                        dependsOn: ['ai_documents'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        // Inert today — ai_documents has no delete action, so the route 405s for everyone. If one
                        // is ever added, read withoutAIDocumentBlobs in api/v1/api.ts FIRST: the cascade writes
                        // each deleted dependent verbatim into user_logs, which would put a 2 MB definition in
                        // the audit collection — the one hole in the rule that the blobs never reach a log.
                        onDependencyDelete: 'delete',
                    }],
            },
            version: { validator: validation_1.positiveNumberValidator, required: true, examples: [1] },
            definition: {
                validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_DOCUMENT_DEFINITION_MAX_LENGTH, label: 'definition' }),
                required: true,
                unfilterable: true,
                description: 'Opaque JSON string (<= 2,000,000 characters). The front end owns the shape; the server stores it verbatim and never parses it.',
            },
            // copied from the head at save time, so a pinned version renders without its head
            title: { validator: validation_1.stringValidator250 },
            description: { validator: validation_1.stringValidator5000Optional },
            card: {
                validator: (0, validation_1.jsonStringValidator)({ maxLength: constants_1.AI_DOCUMENT_CARD_MAX_LENGTH, label: 'card' }),
                unfilterable: true,
            },
            // Written by the client through save_version, read by nothing on the server today — here now
            // so the P4 background-run tool policy does not need a second schema round. `readonly`
            // declares what the absent create/update actions already enforce: no generic endpoint may
            // write them, and save_version (which inserts below route validation) is the only writer.
            allowedTools: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, readonly: true },
            autopilotTools: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, readonly: true },
        },
    },
    inbox_threads: {
        info: { description: '' },
        constraints: { unique: [], relationship: [], access: [] },
        // we can't offer read defaults because they don't account for access permissions of each message channel
        // Threads are built by the server; the generic create and createMany routes are Admin-only
        defaultActions: { create: { adminOnly: true }, createMany: { adminOnly: true }, update: {}, delete: {} },
        customActions: {
            build_threads: {
                op: "custom", access: 'create', method: "post",
                name: 'Build Threads',
                path: '/inbox-threads/build',
                description: "Builds/hydrates InboxThreads for messages across different channels",
                parameters: {
                    from: { validator: validation_1.dateValidatorOptional },
                    to: { validator: validation_1.dateValidatorOptional },
                },
                returns: {
                    alreadyBuilt: { validator: validation_1.booleanValidator, required: true },
                },
            },
            load_threads: {
                op: "custom", access: 'read', method: "get",
                name: 'Load Threads',
                path: '/inbox-threads/load',
                description: "Loads inbox threads with optional filtering. mdbFilter accepts the careTeamUserIds pseudo-field for composing a care team condition with other clauses; see the mdbFilter parameter",
                parameters: {
                    ids: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    excludeIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    limit: { validator: validation_1.numberValidatorOptional },
                    lastTimestamp: { validator: validation_1.dateValidatorOptional },
                    enduserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    userIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    careTeamUserIds: { validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk },
                    phoneNumber: { validator: validation_1.phoneValidatorOptional },
                    returnCount: { validator: validation_1.booleanValidatorOptional },
                    mdbFilter: {
                        validator: validation_1.objectAnyFieldsAnyValuesValidator,
                        description: "A MongoDB filter over inbox threads. May also use the careTeamUserIds pseudo-field anywhere a field clause can appear, including under $and, $or and $nor: a user id, { $eq: id }, { $in: [ids] } or { $all: [ids] }, matching threads with an enduser whose care team (assignedTo) contains that user, any of the users, or all of the users respectively. The server expands each occurrence into an indexed enduserIds clause before querying. Negation ($nin, $ne, $not) and every other operator are rejected with a 400, as are non-id values. At most 5 distinct careTeamUserIds conditions per request; each resolves at most 25,000 endusers, beyond which results are truncated.",
                    },
                    sortBy: { validator: (0, validation_1.exactMatchValidatorOptional)(['timestamp', 'outboundTimestamp']) },
                    autobuild: { validator: validation_1.booleanValidatorOptional },
                    search: { validator: validation_1.stringValidatorOptional },
                    minSearchScore: { validator: validation_1.nonNegNumberValidatorOptional },
                    minimumShouldMatch: { validator: validation_1.minimumShouldMatchValidatorOptional },
                },
                returns: {
                    threads: { validator: 'inbox_threads' },
                    count: { validator: validation_1.numberValidatorOptional },
                },
            },
            reset_threads: {
                op: "custom", access: 'delete', method: "post",
                adminOnly: true,
                name: 'Reset Threads',
                path: '/inbox-threads/reset',
                description: "Deletes all built inbox threads and resets organization thread building dates",
                parameters: {},
                returns: {
                    deletedCount: { validator: validation_1.numberValidator, required: true },
                },
            },
        },
        fields: {
            ...BuiltInFields,
            type: { validator: (0, validation_1.exactMatchValidator)(['Chat', 'Email', 'GroupMMS', 'Phone', 'SMS', 'Zendesk']), required: true, examples: ['Email'] },
            assignedTo: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            enduserIds: { validator: validation_1.listOfMongoIdStringValidator, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            userIds: { validator: validation_1.listOfMongoIdStringValidatorEmptyOk, required: true, examples: [[constants_1.PLACEHOLDER_ID]] },
            inboxStatus: { validator: validation_1.stringValidator, required: true, examples: ['In Progress'] },
            preview: { validator: validation_1.stringValidator25000, required: true, examples: ['Preview of the message'] },
            threadId: { validator: validation_1.stringValidator, required: true, examples: ['Thread ID'] },
            timestamp: { validator: validation_1.dateValidator, required: true, examples: [new Date().toISOString()] },
            title: { validator: validation_1.stringValidator, required: true, examples: ['Title or Subject Here'] },
            tags: { validator: validation_1.listOfStringsValidatorUniqueOptionalOrEmptyOkay },
            readBy: { validator: validation_1.idStringToDateValidator },
            outboundTimestamp: { validator: validation_1.dateValidator },
            outboundPreview: { validator: validation_1.stringValidator25000 },
            phoneNumber: { validator: validation_1.phoneValidator },
            enduserPhoneNumber: { validator: validation_1.phoneValidator },
            archivedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            trashedAt: { validator: validation_1.dateOptionalOrEmptyStringValidator },
            recentOutboundUserId: { validator: validation_1.mongoIdStringOptional },
            recentInboundEnduserId: { validator: validation_1.mongoIdStringOptional },
            draftMessageIds: {
                validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk,
                dependencies: [{
                        dependsOn: ['chats', 'sms_messages', 'emails'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'pull',
                    }]
            },
            scheduledMessageIds: {
                validator: validation_1.listOfMongoIdStringValidatorOptionalOrEmptyOk,
                dependencies: [{
                        dependsOn: ['chats', 'sms_messages', 'emails'],
                        dependencyField: '_id',
                        relationship: 'foreignKey',
                        onDependencyDelete: 'pull',
                    }]
            },
            searchKeywords: { validator: validation_1.listOfStringsValidatorOptionalOrEmptyOk, readonly: true },
        }
    }
});
/**
 * `organizationIds` is declared as a foreignKey on EVERY model (it lives in BuiltInFields), and
 * its "join" would be an array-to-array match on a tenancy field rather than an analytic
 * relationship. Including it would add a meaningless pair to all ~90 models and, worse, make the
 * `organizations` allowlist ~90 entries long — which is the list surfaced in rejection errors.
 */
const AGGREGATION_JOIN_EXCLUDED_FIELDS = ['organizationIds'];
/**
 * Models whose foreign keys yield only the FORWARD join (this model joining out), never the
 * reverse (the pointed-at model joining in). The API refuses these as $lookup targets — an
 * ai_conversation's token counts are converted to credits only when it is the base collection —
 * so offering the reverse pair would only advertise a join that is always refused.
 */
const AGGREGATION_JOIN_FORWARD_ONLY_MODELS = ['ai_conversations'];
/**
 * Foreign keys that carry no `dependencies` entry but are worth joining on. Hand-written because a
 * dependency cannot sit on a nested path (attendees.id), and on a scalar field it would add
 * create/update validation (ensureValidDependentKeys) that existing stale ids would start failing.
 *
 * FORWARD ONLY: the reverse of a list or nested key can only be matched by membership, which no
 * index serves (a scan of the joined collection per outer document), and the reverse of a scalar
 * key here has no index we rely on. The same question can be asked from the other base model.
 */
const AGGREGATION_JOIN_EXTRA_PAIRS = [
    { model: 'calendar_events', localField: 'attendees.id', from: ['endusers', 'users'] },
    { model: 'calendar_events', localField: 'locationIds', from: ['appointment_locations'] },
    { model: 'calendar_events', localField: 'bookingPageId', from: ['appointment_booking_pages'] },
    { model: 'endusers', localField: 'assignedTo', from: ['users'] },
    { model: 'endusers', localField: 'primaryAssignee', from: ['users'] },
    { model: 'endusers', localField: 'customTypeId', from: ['enduser_custom_types'] },
    { model: 'tickets', localField: 'owner', from: ['users'] },
    { model: 'tickets', localField: 'closedBy', from: ['users'] },
    { model: 'tickets', localField: 'journeyId', from: ['journeys'] },
    { model: 'tickets', localField: 'queueId', from: ['ticket_queues'] },
    { model: 'tickets', localField: 'calendarEventId', from: ['calendar_events'] },
    { model: 'form_responses', localField: 'submittedBy', from: ['users', 'endusers'] },
    { model: 'form_responses', localField: 'calendarEventId', from: ['calendar_events'] },
    { model: 'emails', localField: 'userId', from: ['users'] },
    { model: 'emails', localField: 'journeyId', from: ['journeys'] },
    { model: 'emails', localField: 'templateId', from: ['templates'] },
    { model: 'sms_messages', localField: 'journeyId', from: ['journeys'] },
    { model: 'sms_messages', localField: 'templateId', from: ['templates'] },
    { model: 'purchases', localField: 'productIds', from: ['products'] },
    { model: 'phone_calls', localField: 'userId', from: ['users'] },
];
let cachedAggregationJoins;
const buildAggregationJoins = () => {
    var _a, _b;
    var _c, _d, _e;
    // Null-prototype, so a model name like 'constructor' or '__proto__' misses instead of resolving
    // to an inherited value. These helpers are public API (the webapp calls them), and returning a
    // function where an array is expected would be an uncaught TypeError in a render.
    const byModel = Object.create(null);
    const push = (model, join) => {
        var _a;
        const existing = (_a = byModel[model]) !== null && _a !== void 0 ? _a : (byModel[model] = []);
        if (existing.some(e => (e.from === join.from && e.localField === join.localField && e.foreignField === join.foreignField)))
            return; // same pair declared by more than one dependency
        existing.push(join);
    };
    const allModels = exports.schema;
    for (const model of Object.keys(allModels)) {
        const fields = (_c = (_a = allModels[model]) === null || _a === void 0 ? void 0 : _a.fields) !== null && _c !== void 0 ? _c : {};
        for (const field of Object.keys(fields)) {
            if (AGGREGATION_JOIN_EXCLUDED_FIELDS.includes(field))
                continue;
            for (const dependency of ((_d = (_b = fields[field]) === null || _b === void 0 ? void 0 : _b.dependencies) !== null && _d !== void 0 ? _d : [])) {
                if (dependency.relationship !== 'foreignKey')
                    continue;
                // `getDependentValues` / `filterByDependency` exist precisely because the field's own value
                // is NOT the join key (e.g. endusers.journeys is a map keyed by journey id). An equality
                // join on such a field can never match, so it is not offered.
                if (dependency.getDependentValues || dependency.filterByDependency)
                    continue;
                const foreignField = dependency.dependencyField;
                if (!foreignField)
                    continue;
                for (const foreignModel of ((_e = dependency.dependsOn) !== null && _e !== void 0 ? _e : [])) {
                    if (!allModels[foreignModel])
                        continue;
                    push(model, { from: foreignModel, localField: field, foreignField, direction: 'forward' });
                    if (AGGREGATION_JOIN_FORWARD_ONLY_MODELS.includes(model))
                        continue;
                    push(foreignModel, { from: model, localField: foreignField, foreignField: field, direction: 'reverse' });
                }
            }
        }
    }
    for (const { model, localField, from } of AGGREGATION_JOIN_EXTRA_PAIRS) {
        for (const foreignModel of from) {
            push(model, { from: foreignModel, localField, foreignField: '_id', direction: 'forward' });
        }
    }
    return byModel;
};
/** Every join legal for `modelName` as the base collection of an aggregation. Unknown model => []. */
const getAggregationJoinsForModel = (modelName) => {
    cachedAggregationJoins = cachedAggregationJoins !== null && cachedAggregationJoins !== void 0 ? cachedAggregationJoins : buildAggregationJoins();
    const joins = cachedAggregationJoins[modelName];
    return Array.isArray(joins) ? joins : [];
};
exports.getAggregationJoinsForModel = getAggregationJoinsForModel;
/** The matching allowlist entry, or undefined when the requested join is not legal. */
const getAggregationJoin = (modelName, from, localField, foreignField) => ((0, exports.getAggregationJoinsForModel)(modelName).find(j => (j.from === from && j.localField === localField && j.foreignField === foreignField)));
exports.getAggregationJoin = getAggregationJoin;
/** Human-readable enumeration of the legal joins, for rejection messages and prompt building. */
const describeAggregationJoinsForModel = (modelName) => {
    const joins = (0, exports.getAggregationJoinsForModel)(modelName);
    if (joins.length === 0)
        return `${modelName} has no joinable relationships`;
    return joins
        .map(j => `${modelName}.${j.localField} -> ${j.from}.${j.foreignField}`)
        .join(', ');
};
exports.describeAggregationJoinsForModel = describeAggregationJoinsForModel;
//# sourceMappingURL=schema.js.map