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
exports.useEnduserProfileViews = exports.useGroupMMSConversations = exports.useEngagementEvents = exports.useCalendarEvents = exports.useVitalConfigurations = exports.useEnduserEncounters = exports.useFlowchartNotes = exports.useFormGroups = exports.useWebhookLogs = exports.useOrganizationPayments = exports.useIntegrationLogs = exports.useEnduserOrders = exports.useEnduserMedications = exports.useEnduserProblems = exports.useDiagnosisCodes = exports.useAllergyCodes = exports.usePortalBrandings = exports.useMessageTemplateSnippets = exports.useFaxLogs = exports.useSuggestedContacts = exports.useAIConversations = exports.useEnduserEligibilityResults = exports.useUserAndEnduserDisplayInfo = exports.useChatRoomDisplayInfo = exports.useListStateHook = exports.useSyncContext = exports.WithDataSync = exports.useDataSync____internal = exports.lastDataSync = exports.lastActiveForSync = exports.FAST_SYNC_INTERVAL = exports.MEDIUM_SYNC_INTERAVL = exports.DEFAULT_SYNC_INTERVAL_IN_MS = exports.INACTIVE_SYNC_INTERVAL_IN_MS = exports.ExtendedEnduserProvider = exports.EnduserProvider = exports.ExtendedUserProvider = exports.UserProvider = exports.useResetState = exports.sharedConfig = exports.createSliceForList = exports.remove_elements_in_array = exports.replace_elements_in_array = exports.update_elements_in_array = exports.add_elements_to_array = exports.toLoadedData = exports.WithFetchContext = exports.createTellescopeSelector = exports.TellescopeStoreContext = exports.resetStateAction = void 0;
exports.useIntegrations = exports.useOrganization = exports.useOrganizations = exports.usePhoneCalls = exports.useEmailSyncDenials = exports.useTableViews = exports.useSuperbillProviders = exports.useSuperbills = exports.useTicketThreadComments = exports.useTicketThreads = exports.useRoleBasedAccessPermissions = exports.useCalendarEventRSVPs = exports.useCommentLikes = exports.usePostLikes = exports.usePostComments = exports.useForumPosts = exports.useForums = exports.useManagedContentRecordAssignments = exports.useManagedContentRecords = exports.useEnduserObservations = exports.useUserDisplayInfo = exports.useFormResponses = exports.useFormFields = exports.useForms = exports.useTemplates = exports.useAvailabilityBlocks = exports.useNotes = exports.useAutomationSteps = exports.useUsers = exports.useJourneys = exports.useFiles = exports.useMeetings = exports.useTickets = exports.useTimeTracks = exports.useEndusers = exports.useChats = exports.useChatRooms = exports.useEnduserCustomTypes = exports.useAnalyticsFrames = exports.useUserLogs = exports.useNotifications = exports.useSmsMessages = exports.useEmails = exports.useAutomatedActions = exports.useAutomationTriggers = exports.usePhoneTrees = exports.useConfigurations = exports.useTicketTemplates = exports.useTicketQueues = exports.useCallHoldQueues = void 0;
exports.useWaitlists = exports.useCalendarEventsForUser = exports.usePrescriptionRoutes = exports.useBlockedPhones = exports.usePurchaseCredits = exports.usePurchases = exports.useProducts = exports.useDatabaseRecords = exports.useDatabases = exports.useAppointmentLocations = exports.useBackgroundErrors = exports.useEnduserViews = exports.useAppointmentBookingPages = exports.useCalendarEventTemplates = exports.useEnduserTasks = exports.useCarePlans = exports.usePortalCustomizations = exports.useRedactedIntegrations = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_redux_1 = require("react-redux");
const toolkit_1 = require("@reduxjs/toolkit");
const types_utilities_1 = require("@tellescope/types-utilities");
const index_1 = require("./index");
const loading_1 = require("./loading");
const utilities_1 = require("@tellescope/utilities");
const RESET_CACHE_TYPE = "cache/reset";
exports.resetStateAction = (0, toolkit_1.createAction)(RESET_CACHE_TYPE);
exports.TellescopeStoreContext = react_1.default.createContext(null);
const createTellescopeSelector = () => (0, react_redux_1.createSelectorHook)(exports.TellescopeStoreContext);
exports.createTellescopeSelector = createTellescopeSelector;
const FetchContext = (0, react_1.createContext)({});
const WithFetchContext = ({ children }) => {
    const lookupRef = react_1.default.useRef({});
    const lastIdRef = react_1.default.useRef({});
    const lastDateRef = react_1.default.useRef({});
    const reset = () => lookupRef.current = {};
    return ((0, jsx_runtime_1.jsx)(FetchContext.Provider, { value: {
            didFetch: (s, force, refetchInMS = 5000) => {
                var _a;
                const { status, lastFetch } = (_a = lookupRef.current[s]) !== null && _a !== void 0 ? _a : {};
                if (lastFetch + refetchInMS >= Date.now())
                    return true; // prevent more frequent reloads
                if (force)
                    return false; // trigger fetch when forced
                return status; // return true status
            },
            setFetched: (s, b, timestamp = true) => {
                var _a;
                lookupRef.current[s] = (_a = lookupRef.current[s]) !== null && _a !== void 0 ? _a : {};
                lookupRef.current[s].status = b;
                lookupRef.current[s].lastFetch = timestamp ? Date.now() : 0;
            },
            reset,
            getLastId: (m) => { var _a; return (_a = lastIdRef.current) === null || _a === void 0 ? void 0 : _a[m]; },
            setLastId: (m, id) => lastIdRef.current[m] = id,
            getLastDate: (m) => { var _a; return (_a = lastDateRef.current) === null || _a === void 0 ? void 0 : _a[m]; },
            setLastDate: (m, d) => lastDateRef.current[m] = d,
        }, children: children }));
};
exports.WithFetchContext = WithFetchContext;
// doesn't throw
const toLoadedData = async (p, o) => {
    try {
        return { status: types_utilities_1.LoadingStatus.Loaded, value: await p() };
    }
    catch (err) {
        if (o === null || o === void 0 ? void 0 : o.valueOnError) {
            return { status: types_utilities_1.LoadingStatus.Loaded, value: o.valueOnError };
        }
        return { status: types_utilities_1.LoadingStatus.Error, value: err };
    }
};
exports.toLoadedData = toLoadedData;
// default add to start
const add_elements_to_array = (a, elements, options) => {
    if (a.status !== types_utilities_1.LoadingStatus.Loaded)
        return { status: types_utilities_1.LoadingStatus.Loaded, value: elements };
    // original / default behavior
    if (!(options === null || options === void 0 ? void 0 : options.replaceIfMatch)) {
        const newValues = elements.filter(e => a.value.find(v => v.id === e.id) === undefined);
        return {
            status: types_utilities_1.LoadingStatus.Loaded,
            value: (options === null || options === void 0 ? void 0 : options.addTo) === 'end' ? [...a.value, ...newValues] : [...newValues, ...a.value]
        };
    }
    const newValues = elements.filter(e => a.value.find(v => v.id === e.id) === undefined);
    const existingOrUpdatedValues = a.value.map(a => { var _a; return (_a = elements.find(e => e.id === a.id)) !== null && _a !== void 0 ? _a : a; } // return a match, deferring to the new element, or keep existing when no match
    );
    return {
        status: types_utilities_1.LoadingStatus.Loaded,
        value: (options === null || options === void 0 ? void 0 : options.addTo) === 'end' ? [...existingOrUpdatedValues, ...newValues] : [...newValues, ...existingOrUpdatedValues]
    };
};
exports.add_elements_to_array = add_elements_to_array;
const update_elements_in_array = (a, updates) => {
    if (a.status !== types_utilities_1.LoadingStatus.Loaded)
        return a;
    return { status: types_utilities_1.LoadingStatus.Loaded, value: a.value.map(e => !!updates[e.id] ? { ...e, ...updates[e.id] } : e) };
};
exports.update_elements_in_array = update_elements_in_array;
const replace_elements_in_array = (a, updated) => {
    if (a.status !== types_utilities_1.LoadingStatus.Loaded)
        return a;
    return { status: types_utilities_1.LoadingStatus.Loaded, value: a.value.map(e => !!updated[e.id] ? updated[e.id] : e) };
};
exports.replace_elements_in_array = replace_elements_in_array;
const remove_elements_in_array = (a, ids) => {
    if (a.status !== types_utilities_1.LoadingStatus.Loaded)
        return a;
    return { status: types_utilities_1.LoadingStatus.Loaded, value: a.value.filter(v => !ids.includes(v.id)) };
};
exports.remove_elements_in_array = remove_elements_in_array;
const createSliceForList = (name) => (0, toolkit_1.createSlice)({
    name,
    initialState: types_utilities_1.UNLOADED,
    reducers: {
        set: (_, action) => action.payload.value,
        setFetching: (s) => s.status === types_utilities_1.LoadingStatus.Unloaded ? { status: types_utilities_1.LoadingStatus.Fetching, value: undefined } : s,
        add: (state, action) => (0, exports.add_elements_to_array)(state, [action.payload.value], action.payload.options),
        addSome: (state, action) => (0, exports.add_elements_to_array)(state, action.payload.value, action.payload.options),
        update: (state, action) => {
            var _a;
            return (0, exports.update_elements_in_array)(state, {
                [action.payload.value.id]: {
                    ...action.payload.value.updates,
                    updatedAt: (_a = action.payload.updatedAt) !== null && _a !== void 0 ? _a : new Date().toString()
                }
            });
        },
        replace: (state, action) => (0, exports.replace_elements_in_array)(state, { [action.payload.value.id]: action.payload.value.updated }),
        updateSome: (state, action) => (0, exports.update_elements_in_array)(state, action.payload.value),
        modifyElements: (state, action) => {
            if (state.status !== types_utilities_1.LoadingStatus.Loaded)
                return state;
            for (let i = 0; i < state.value.length; i++) {
                const element = state.value[i];
                if (action.payload.value.filter(element)) {
                    state.value[i] = action.payload.value.modifier(element);
                }
            }
            return state;
        },
        remove: (s, a) => (0, exports.remove_elements_in_array)(s, [a.payload.value.id]),
        removeSome: (s, a) => (0, exports.remove_elements_in_array)(s, a.payload.value.ids),
    },
    extraReducers: (builder) => {
        builder.addCase(exports.resetStateAction, () => {
            return types_utilities_1.UNLOADED;
        });
    },
});
exports.createSliceForList = createSliceForList;
const appointmentBookingPagesSlice = (0, exports.createSliceForList)('appointment_booking_pages');
const appointmentLocationsSlice = (0, exports.createSliceForList)('appointment_locations');
const chatRoomsSlice = (0, exports.createSliceForList)('chat_rooms');
const calendarEventsSlice = (0, exports.createSliceForList)('calendar_events');
const calendarEventTemplatesSlice = (0, exports.createSliceForList)('calendar_event_templates');
const chatsSlice = (0, exports.createSliceForList)('chats');
const chatRoomDisplayInfoslice = (0, exports.createSliceForList)('chat-room-display-info');
const engagementEventsSlice = (0, exports.createSliceForList)('engagement_events');
const emailsSlice = (0, exports.createSliceForList)('email');
const smsMessagesSlice = (0, exports.createSliceForList)('sms_messages');
const userNotifcationsSlice = (0, exports.createSliceForList)('user_notifications');
const endusersSlice = (0, exports.createSliceForList)('endusers');
const timeTracksSlice = (0, exports.createSliceForList)('time_tracks');
const ticketsSlice = (0, exports.createSliceForList)('tickets');
const meetingsSlice = (0, exports.createSliceForList)('meetings');
const filesSlice = (0, exports.createSliceForList)('files');
const notesSlice = (0, exports.createSliceForList)('notes');
const templatesSlice = (0, exports.createSliceForList)('templates');
const formsSlice = (0, exports.createSliceForList)('forms');
const formsFieldsSlice = (0, exports.createSliceForList)('form_fields');
const formResponsesSlice = (0, exports.createSliceForList)('form_response');
const journeysSlice = (0, exports.createSliceForList)('journeys');
const usersSlice = (0, exports.createSliceForList)('users');
const automationStepsSlice = (0, exports.createSliceForList)('automations_steps');
const usersDisplaySlice = (0, exports.createSliceForList)('users');
const integrationsSlice = (0, exports.createSliceForList)('integrations');
const databasesSlice = (0, exports.createSliceForList)('databases');
const databaseRecordsSlice = (0, exports.createSliceForList)('database_records');
const portalCustomizationsSlice = (0, exports.createSliceForList)('portal_customizations');
const carePlansSlice = (0, exports.createSliceForList)('care_plans');
const enduserTasksSlice = (0, exports.createSliceForList)('enduser_tasks');
const productsSlice = (0, exports.createSliceForList)('products');
const purchasesSlice = (0, exports.createSliceForList)('purchases');
const purchaseCreditsSlice = (0, exports.createSliceForList)('purchase_credits');
const phoneCallsSlice = (0, exports.createSliceForList)('phone_calls');
const analyticsFramesSlice = (0, exports.createSliceForList)('analytics_frames');
const enduserViewsSlice = (0, exports.createSliceForList)('enduser_views');
const backgroundErrorsSlice = (0, exports.createSliceForList)('background_errors');
const automationTriggersSlice = (0, exports.createSliceForList)('automation_triggers');
const superbillsSlice = (0, exports.createSliceForList)('superbills');
const superbillProvidersSlice = (0, exports.createSliceForList)('superbill_providers');
const enduserProfileViewsSlice = (0, exports.createSliceForList)('enduser_profile_views');
const phoneTreesSlice = (0, exports.createSliceForList)('phone_trees');
const tableViewsSlice = (0, exports.createSliceForList)('table_views');
const emailSyncDenialsSlice = (0, exports.createSliceForList)('email_sync_denials');
const automatedActionsSlice = (0, exports.createSliceForList)('automated_actions');
const groupMMSConversationsSlice = (0, exports.createSliceForList)('group_mms_conversations');
const blockedPhonesSlice = (0, exports.createSliceForList)('blocked_phones');
const prescriptionRoutesSlice = (0, exports.createSliceForList)('prescription_routes');
const enduserProblemsSlice = (0, exports.createSliceForList)('enduser_problems');
const enduserObservationsSlice = (0, exports.createSliceForList)('enduser_observations');
const forumsSlice = (0, exports.createSliceForList)('forums');
const forumPostsSlice = (0, exports.createSliceForList)('forum_posts');
const managedContentRecoredsSlice = (0, exports.createSliceForList)('managed_content_records');
const managedContentRecoredAssignmentsSlice = (0, exports.createSliceForList)('managed_content_record_assignments');
const postCommentsSlice = (0, exports.createSliceForList)('post_comments');
const postLikesSlice = (0, exports.createSliceForList)('post_likes');
const commentLikesSlice = (0, exports.createSliceForList)('comment_likes');
const organizationsSlice = (0, exports.createSliceForList)('organizations');
const availabilityBlocksSlice = (0, exports.createSliceForList)('availability_blocks');
const enduserMedicationsSlice = (0, exports.createSliceForList)('enduser_medications');
const enduserCustomTypesSlice = (0, exports.createSliceForList)('enduser_custom_types');
const ticketThreadsSlice = (0, exports.createSliceForList)('ticket_threads');
const ticketThreadCommentsSlice = (0, exports.createSliceForList)('ticket_thread_comments');
const configurationsSlice = (0, exports.createSliceForList)('configurations');
const ticketQueuesSlice = (0, exports.createSliceForList)('ticket_queues');
const ticketTemplatesSlice = (0, exports.createSliceForList)('ticket_templates');
const callHoldQueuesSlice = (0, exports.createSliceForList)('call_hold_queues');
const enduserOrdersSlice = (0, exports.createSliceForList)('enduser_orders');
const enduserEncountersSlice = (0, exports.createSliceForList)('enduser_encounters');
const vitalConfigurationsSlice = (0, exports.createSliceForList)('vital_configurations');
const flowchartNotesSlice = (0, exports.createSliceForList)('flowchart_notes');
const webhookLogsSlice = (0, exports.createSliceForList)('webhook_logs');
const formGroupsSlice = (0, exports.createSliceForList)('form_groups');
const portalBrandingsSlice = (0, exports.createSliceForList)('portal_brandings');
const messageTemplateSnippetsSlice = (0, exports.createSliceForList)('message_template_snippets');
const faxLogsSlice = (0, exports.createSliceForList)('fax_logs');
const suggestedContactsSlice = (0, exports.createSliceForList)('suggested_contacts');
const diagnosisCodesSlice = (0, exports.createSliceForList)('diagnosis_codes');
const allergyCodesSlice = (0, exports.createSliceForList)('allergy_codes');
const integrationLogsSlice = (0, exports.createSliceForList)('integration_logs');
const organizationPaymentsSlice = (0, exports.createSliceForList)('organization_payments');
const enduserEligibilityResultsSlice = (0, exports.createSliceForList)('enduser_eligibility_results');
const waitlistsSlice = (0, exports.createSliceForList)('waitlists');
const aiConversationsSlice = (0, exports.createSliceForList)('ai_conversations');
const roleBasedAccessPermissionsSlice = (0, exports.createSliceForList)('role_based_access_permissions');
const calendarEventRSVPsSlice = (0, exports.createSliceForList)('calendar_event_rsvps');
const userLogsSlice = (0, exports.createSliceForList)('user_logs');
exports.sharedConfig = {
    reducer: {
        ai_conversations: aiConversationsSlice.reducer,
        enduser_eligibility_results: enduserEligibilityResultsSlice.reducer,
        integration_logs: integrationLogsSlice.reducer,
        organization_payments: organizationPaymentsSlice.reducer,
        ticket_queues: ticketQueuesSlice.reducer,
        ticket_templates: ticketTemplatesSlice.reducer,
        automation_triggers: automationTriggersSlice.reducer,
        automated_actions: automatedActionsSlice.reducer,
        enduser_views: enduserViewsSlice.reducer,
        background_errors: backgroundErrorsSlice.reducer,
        availability_blocks: availabilityBlocksSlice.reducer,
        chat_rooms: chatRoomsSlice.reducer,
        chats: chatsSlice.reducer,
        chatRoomDisplayInfo: chatRoomDisplayInfoslice.reducer,
        calendar_events: calendarEventsSlice.reducer,
        calendar_event_templates: calendarEventTemplatesSlice.reducer,
        configurations: configurationsSlice.reducer,
        engagement_events: engagementEventsSlice.reducer,
        emails: emailsSlice.reducer,
        sms_messages: smsMessagesSlice.reducer,
        user_notifications: userNotifcationsSlice.reducer,
        endusers: endusersSlice.reducer,
        time_tracks: timeTracksSlice.reducer,
        tickets: ticketsSlice.reducer,
        meetings: meetingsSlice.reducer,
        files: filesSlice.reducer,
        notes: notesSlice.reducer,
        templates: templatesSlice.reducer,
        forms: formsSlice.reducer,
        form_fields: formsFieldsSlice.reducer,
        form_responses: formResponsesSlice.reducer,
        journeys: journeysSlice.reducer,
        users: usersSlice.reducer,
        users_display: usersDisplaySlice.reducer,
        automation_steps: automationStepsSlice.reducer,
        enduser_observations: enduserObservationsSlice.reducer,
        forum_posts: forumPostsSlice.reducer,
        forums: forumsSlice.reducer,
        managed_content_records: managedContentRecoredsSlice.reducer,
        managed_content_record_assignments: managedContentRecoredAssignmentsSlice.reducer,
        post_comments: postCommentsSlice.reducer,
        post_likes: postLikesSlice.reducer,
        comment_likes: commentLikesSlice.reducer,
        integrations: integrationsSlice.reducer,
        organizations: organizationsSlice.reducer,
        calendar_event_RSVPs: calendarEventRSVPsSlice.reducer,
        databases: databasesSlice.reducer,
        database_records: databaseRecordsSlice.reducer,
        portal_customizations: portalCustomizationsSlice.reducer,
        enduser_tasks: enduserTasksSlice.reducer,
        care_plans: carePlansSlice.reducer,
        role_based_access_permissions: roleBasedAccessPermissionsSlice.reducer,
        appointment_booking_pages: appointmentBookingPagesSlice.reducer,
        appointment_locations: appointmentLocationsSlice.reducer,
        products: productsSlice.reducer,
        purchases: purchasesSlice.reducer,
        purchase_credits: purchaseCreditsSlice.reducer,
        phone_calls: phoneCallsSlice.reducer,
        phone_trees: phoneTreesSlice.reducer,
        analytics_frames: analyticsFramesSlice.reducer,
        superbills: superbillsSlice.reducer,
        superbill_providers: superbillProvidersSlice.reducer,
        enduser_profile_views: enduserProfileViewsSlice.reducer,
        enduser_medications: enduserMedicationsSlice.reducer,
        enduser_custom_types: enduserCustomTypesSlice.reducer,
        user_logs: userLogsSlice.reducer,
        table_views: tableViewsSlice.reducer,
        email_sync_denials: emailSyncDenialsSlice.reducer,
        ticket_threads: ticketThreadsSlice.reducer,
        ticket_thread_comments: ticketThreadCommentsSlice.reducer,
        group_mms_conversations: groupMMSConversationsSlice.reducer,
        enduser_orders: enduserOrdersSlice.reducer,
        enduser_encounters: enduserEncountersSlice.reducer,
        vital_configurations: vitalConfigurationsSlice.reducer,
        blocked_phones: blockedPhonesSlice.reducer,
        prescription_routes: prescriptionRoutesSlice.reducer,
        enduser_problems: enduserProblemsSlice.reducer,
        flowchart_notes: flowchartNotesSlice.reducer,
        webhook_logs: webhookLogsSlice.reducer,
        form_groups: formGroupsSlice.reducer,
        portal_brandings: portalBrandingsSlice.reducer,
        message_template_snippets: messageTemplateSnippetsSlice.reducer,
        fax_logs: faxLogsSlice.reducer,
        call_hold_queues: callHoldQueuesSlice.reducer,
        suggested_contacts: suggestedContactsSlice.reducer,
        diagnosis_codes: diagnosisCodesSlice.reducer,
        allergy_codes: allergyCodesSlice.reducer,
        waitlists: waitlistsSlice.reducer,
    },
};
const _store = (0, toolkit_1.configureStore)(exports.sharedConfig);
const useResetState = () => {
    const dispatch = useTellescopeDispatch();
    const { reset: resetContext } = react_1.default.useContext(FetchContext);
    return () => {
        resetContext(); // resets fetch cache context
        dispatch({ type: RESET_CACHE_TYPE }); // resets Redux state
    };
    // _store.dispatch({ type: RESET_CACHE_TYPE })
};
exports.useResetState = useResetState;
const useTypedSelector = (0, exports.createTellescopeSelector)();
const useTellescopeDispatch = (0, react_redux_1.createDispatchHook)(exports.TellescopeStoreContext);
const UserProvider = (props) => ((0, jsx_runtime_1.jsx)(exports.WithFetchContext, { children: (0, jsx_runtime_1.jsx)(exports.WithDataSync, { children: (0, jsx_runtime_1.jsx)(react_redux_1.Provider, { store: _store, context: exports.TellescopeStoreContext, children: props.children }) }) }));
exports.UserProvider = UserProvider;
const ExtendedUserProvider = (props) => ((0, jsx_runtime_1.jsx)(exports.WithFetchContext, { children: (0, jsx_runtime_1.jsx)(react_redux_1.Provider, { context: exports.TellescopeStoreContext, store: props.store, children: props.children }) }));
exports.ExtendedUserProvider = ExtendedUserProvider;
const EnduserProvider = (props) => ((0, jsx_runtime_1.jsx)(exports.WithFetchContext, { children: (0, jsx_runtime_1.jsx)(react_redux_1.Provider, { store: _store, context: exports.TellescopeStoreContext, children: props.children }) }));
exports.EnduserProvider = EnduserProvider;
const ExtendedEnduserProvider = (props) => ((0, jsx_runtime_1.jsx)(exports.WithFetchContext, { children: (0, jsx_runtime_1.jsx)(react_redux_1.Provider, { store: props.store, context: exports.TellescopeStoreContext, children: props.children }) }));
exports.ExtendedEnduserProvider = ExtendedEnduserProvider;
exports.INACTIVE_SYNC_INTERVAL_IN_MS = 30000;
exports.DEFAULT_SYNC_INTERVAL_IN_MS = 15000;
exports.MEDIUM_SYNC_INTERAVL = 10000;
exports.FAST_SYNC_INTERVAL = 5000;
exports.lastActiveForSync = { at: new Date(0), hasFocus: true };
exports.lastDataSync = { current: { numResults: 0, at: new Date(0), from: new Date(0), latency: 0, duration: 0 } };
const useDataSync____internal = () => {
    const session = (0, index_1.useSession)();
    const lastFetch = react_1.default.useRef(new Date());
    const lastError = react_1.default.useRef(0);
    const loadTimings = react_1.default.useRef({});
    const loaded = react_1.default.useRef({});
    const deleted = react_1.default.useRef({});
    const handlers = react_1.default.useRef({});
    (0, react_1.useEffect)(() => {
        try {
            // not compatible with React Native
            if (typeof window === 'undefined') {
                return;
            }
            // typeof-guarded `navigator`, not `global`: webpack 4 polyfilled `global` in the browser, Vite and
            // Rollup do not, and a bare undeclared identifier throws even behind optional chaining. `typeof`
            // works in every runtime (browsers, React Native, Node) without relying on `global` or `globalThis`.
            if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
                return;
            }
            const onMouseMove = () => { exports.lastActiveForSync.at = new Date(); };
            window.addEventListener('mousemove', onMouseMove);
            const onFocus = () => { exports.lastActiveForSync.hasFocus = true; };
            window.addEventListener('focus', onFocus);
            const onBlur = () => { exports.lastActiveForSync.hasFocus = false; };
            window.addEventListener('blur', onBlur);
            return () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('focus', onFocus);
                window.removeEventListener('blur', onBlur);
            };
        }
        catch (err) {
            console.error(err);
        }
    }, []);
    (0, react_1.useEffect)(() => {
        if (!session.authToken)
            return;
        const i = setInterval(() => {
            const isActive = exports.lastActiveForSync.hasFocus && exports.lastActiveForSync.at.getTime() > (Date.now() - 1000 * 15);
            const pollDurationInMS = Math.min(isActive ? exports.DEFAULT_SYNC_INTERVAL_IN_MS : exports.INACTIVE_SYNC_INTERVAL_IN_MS, ...Object.values(loadTimings.current).filter(v => v > 999));
            const handleLoadedData = () => {
                for (const handler of Object.values(handlers.current)) {
                    try {
                        handler === null || handler === void 0 ? void 0 : handler();
                    }
                    catch (err) {
                        console.error(err);
                    }
                }
            };
            if (lastFetch.current.getTime() + pollDurationInMS > Date.now()) {
                return;
            }
            // 5 second delay when hitting errors intead of immediate retry
            if (lastError.current > Date.now() - 1000 * 5) {
                return;
            }
            // ensure we don't miss updates due to latency
            const from = new Date(lastFetch.current.getTime() - 3000); // large leeway could result in same data being fetched twice, but helps ensure nothing is dropped
            lastFetch.current = new Date(); // update before syncing, not after it returns
            session
                .sync({ from })
                .then(({ results }) => {
                exports.lastDataSync.current = {
                    numResults: results.length, at: lastFetch.current, from,
                    latency: Date.now() - lastFetch.current.getTime(),
                    duration: pollDurationInMS,
                };
                for (const r of results) {
                    if (r.data === 'deleted') {
                        if (!deleted.current[r.modelName]) {
                            deleted.current[r.modelName] = [];
                        }
                        deleted.current[r.modelName].push(r.recordId);
                    }
                    else {
                        if (!loaded.current[r.modelName]) {
                            loaded.current[r.modelName] = [];
                        }
                        try {
                            loaded.current[r.modelName].push(JSON.parse(r.data));
                        }
                        catch (err) {
                            console.error(err);
                        }
                    }
                }
            })
                .then(handleLoadedData)
                .catch(err => {
                console.error('Sync error', err);
                lastFetch.current = from; // don't skip this interval yet
                lastError.current = Date.now();
            });
        }, 1000);
        return () => { clearInterval(i); };
    }, [session]);
    const getLoaded = (0, react_1.useCallback)((modelName) => loaded.current[modelName] || [], []);
    const getDeleted = (0, react_1.useCallback)((modelName) => deleted.current[modelName] || [], []);
    const popLoaded = (0, react_1.useCallback)((modelName) => {
        const toReturn = loaded.current[modelName] || [];
        loaded.current[modelName] = [];
        return toReturn;
    }, []);
    const popDeleted = (0, react_1.useCallback)((modelName) => {
        const toReturn = deleted.current[modelName] || [];
        deleted.current[modelName] = [];
        return toReturn;
    }, []);
    const setLoadTiming = (0, react_1.useCallback)((key, loadTimeInMS) => {
        loadTimings.current[key] = loadTimeInMS;
    }, []);
    const setHandler = (0, react_1.useCallback)((key, handler) => {
        // call handler when initially set in case results were loaded when there was no handler
        if (!handlers.current[key] && handler) {
            try {
                // console.log("handle on add", key)
                handler === null || handler === void 0 ? void 0 : handler();
            }
            catch (err) {
                console.error(err);
            }
        }
        // console.log('setting handler', key)
        handlers.current[key] = handler;
    }, []);
    const removeHandler = (0, react_1.useCallback)((key, handler) => {
        if (handlers.current[key] !== handler)
            return; // if a handler was overwritten, don't remove it
        // console.log('removing handler', key)
        delete handlers.current[key];
    }, []);
    return {
        setLoadTiming,
        setHandler, removeHandler,
        getLoaded, getDeleted,
        popLoaded, popDeleted,
    };
};
exports.useDataSync____internal = useDataSync____internal;
const SyncContext = react_1.default.createContext({});
const WithDataSync = ({ children }) => ((0, jsx_runtime_1.jsx)(SyncContext.Provider, { value: (0, exports.useDataSync____internal)(), children: children }));
exports.WithDataSync = WithDataSync;
const useSyncContext = () => (0, react_1.useContext)(SyncContext);
exports.useSyncContext = useSyncContext;
const DEFAULT_FETCH_LIMIT = 500;
const BULK_READ_DEFAULT_LIMIT = 1000; // 1000 is max
const DONE_LOADING_TOKEN = 'doneLoading';
const useListStateHook = (modelName, state, session, slice, apiCalls, options) => {
    var _a, _b, _c;
    var _d;
    const { setHandler, popDeleted, popLoaded, removeHandler } = (_d = (0, exports.useSyncContext)()) !== null && _d !== void 0 ? _d : {};
    const { loadQuery, findOne, findByIds, addOne, addSome, updateOne, deleteOne } = apiCalls;
    if ((options === null || options === void 0 ? void 0 : options.refetchInMS) !== undefined && options.refetchInMS < 5000) {
        throw new Error("refetchInMS must be greater than 5000");
    }
    const batchRef = (0, react_1.useRef)({
        fetching: false,
        ids: [],
        nextBatch: [],
    });
    const dispatch = useTellescopeDispatch();
    const { didFetch, setFetched, getLastId, setLastId, getLastDate, setLastDate } = (0, react_1.useContext)(FetchContext);
    const now = new Date();
    const recentlyCreatedFetch = (0, react_1.useRef)(getLastDate(`${modelName}-recentlyCreatedFetch`) || now);
    if (now.getTime() === recentlyCreatedFetch.current.getTime()) {
        setLastDate(`${modelName}-recentlyCreatedFetch`, now);
    }
    const recentlyUpdatedFetch = (0, react_1.useRef)(getLastDate(`${modelName}-recentlyUpdatedFetch`) || now);
    if (now.getTime() === recentlyUpdatedFetch.current.getTime()) {
        setLastDate(`${modelName}-recentlyUpdatedFetch`, now);
    }
    const addLocalElement = (0, react_1.useCallback)((e, o) => {
        var _a;
        dispatch(slice.actions.add({ value: e, options: o }));
        (_a = options === null || options === void 0 ? void 0 : options.onAdd) === null || _a === void 0 ? void 0 : _a.call(options, [e]);
        return e;
    }, [dispatch, options, slice]);
    const addLocalElements = (0, react_1.useCallback)((es, o) => {
        var _a;
        dispatch(slice.actions.addSome({ value: es, options: o }));
        (_a = options === null || options === void 0 ? void 0 : options.onAdd) === null || _a === void 0 ? void 0 : _a.call(options, es);
        return es;
    }, [dispatch, options, slice]);
    const createElement = (0, react_1.useCallback)(async (e, options) => {
        if (!addOne)
            throw new Error(`Add element by API is not supported`);
        return addLocalElement(await addOne(e), options);
    }, [addLocalElement, addOne]);
    const createElements = (0, react_1.useCallback)(async (es, options) => {
        if (!addSome)
            throw new Error(`Add elements by API is not supported`);
        const { created, errors } = await addSome(es);
        if (errors.length) {
            console.error(errors);
        }
        return addLocalElements(created, options);
    }, [addLocalElements, addSome]);
    const updateLocalElement = (0, react_1.useCallback)((id, updates) => {
        var _a;
        dispatch(slice.actions.update({ value: { id, updates } }));
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, [{ id, ...updates }]);
    }, [dispatch, options, slice]);
    const updateLocalElements = (0, react_1.useCallback)((updates) => {
        var _a;
        dispatch(slice.actions.updateSome({ value: updates }));
        const updated = [];
        for (const id in updates) {
            updated.push({ id, ...updates[id] });
        }
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, updated);
    }, [dispatch, options, slice]);
    const modifyLocalElements = (0, react_1.useCallback)((filter, modifier) => {
        dispatch(slice.actions.modifyElements({ value: { filter, modifier } }));
    }, [dispatch, options, slice]);
    const replaceLocalElement = (0, react_1.useCallback)((id, updated) => {
        var _a;
        dispatch(slice.actions.replace({ value: { id, updated } }));
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, [{ ...updated, id }]);
        return updated;
    }, [dispatch, options, slice]);
    const updateElement = (0, react_1.useCallback)(async (id, e, o, _overrideUnique) => {
        if (!updateOne)
            throw new Error(`Update element by API is not supported`);
        return replaceLocalElement(id, await updateOne(id, e, o, _overrideUnique)); // API returns updated model, avoids needing to merge object fields client-side, so just replace
    }, [replaceLocalElement, updateOne]);
    const removeLocalElement = (0, react_1.useCallback)(id => {
        var _a;
        dispatch(slice.actions.remove({ value: { id } }));
        (_a = options === null || options === void 0 ? void 0 : options.onDelete) === null || _a === void 0 ? void 0 : _a.call(options, [id]);
    }, [dispatch, options, slice]);
    const removeLocalElements = (0, react_1.useCallback)(ids => {
        var _a;
        dispatch(slice.actions.removeSome({ value: { ids } }));
        (_a = options === null || options === void 0 ? void 0 : options.onDelete) === null || _a === void 0 ? void 0 : _a.call(options, ids);
    }, [dispatch, options, slice]);
    const removeElement = (0, react_1.useCallback)(async (id) => {
        if (!deleteOne)
            throw new Error(`Add element by API is not supported`);
        await deleteOne(id);
        removeLocalElement(id);
    }, [removeLocalElement, deleteOne]);
    (0, react_1.useEffect)(() => {
        // context not provided
        if (!setHandler)
            return;
        const handler = () => {
            if (state.status !== types_utilities_1.LoadingStatus.Loaded)
                return;
            const deleted = popDeleted(modelName);
            const loaded = popLoaded(modelName);
            if (deleted === null || deleted === void 0 ? void 0 : deleted.length) {
                removeLocalElements(deleted);
            }
            if (loaded === null || loaded === void 0 ? void 0 : loaded.length) {
                addLocalElements(loaded, { replaceIfMatch: true });
            }
        };
        setHandler(modelName, handler);
        return () => { removeHandler(modelName, handler); };
    }, [modelName, state.status, setHandler, removeHandler, addLocalElements, removeLocalElements, popDeleted, popLoaded]);
    const findById = (0, react_1.useCallback)((id, options) => {
        if (!id)
            return undefined;
        const value = (state.status === types_utilities_1.LoadingStatus.Loaded
            ? state.value.find(v => v.id.toString() === id.toString())
            : undefined);
        if (didFetch('recordNotFound' + modelName + id)
            && !value // if value is added after an initial failure to find, or an error happened on refresh, make sure we don't return null
        ) {
            return null;
        }
        // prevent frequent refetches 
        if (value && (options === null || options === void 0 ? void 0 : options.reload) && didFetch('findById' + modelName + id, true))
            return value;
        // Handle batch requests separately - always allow queueing for batch
        if (options === null || options === void 0 ? void 0 : options.batch) {
            if (!batchRef.current.nextBatch.includes(id.toString()) && !batchRef.current.ids.includes(id.toString())) {
                if (batchRef.current.fetching) {
                    batchRef.current.nextBatch.push(id.toString()); // fetch in next batch if currently fetching
                }
                else {
                    batchRef.current.ids.push(id.toString());
                }
            }
        }
        else if ((options === null || options === void 0 ? void 0 : options.reload) || (value === undefined && !didFetch('findById' + modelName + id))) {
            setFetched('findById' + modelName + id, true); // prevent multiple API calls
            findOne === null || findOne === void 0 ? void 0 : findOne(id.toString()).then(found => {
                // prevent unnecessary re-renders by calling addLocalElement, when the exact value already exists
                const existingUnchanged = (0, loading_1.value_is_loaded)(state) && state.value.find(v => v.id === id && (0, utilities_1.objects_equivalent)(v, found));
                if (existingUnchanged)
                    return;
                addLocalElement(found, { replaceIfMatch: true });
            }).catch(e => {
                setFetched('recordNotFound' + modelName + id, true); // mark record not found for id
                console.error(e);
            });
        }
        return value;
    }, [addLocalElement, findOne, state, modelName, setFetched, didFetch]);
    (0, react_1.useEffect)(() => {
        if (!findByIds)
            return;
        const i = window.setInterval(() => {
            if (batchRef.current.fetching)
                return; // already fetching
            if (batchRef.current.ids.length === 0)
                return;
            // can only load max of 1000, ensure other ids are included in nextBatch
            if (batchRef.current.ids.length > BULK_READ_DEFAULT_LIMIT) {
                batchRef.current.nextBatch.unshift(...batchRef.current.ids.slice(BULK_READ_DEFAULT_LIMIT));
            }
            batchRef.current.fetching = true;
            const currentBatchIds = batchRef.current.ids.slice(0, BULK_READ_DEFAULT_LIMIT);
            // Filter out IDs that are already loaded to prevent unnecessary fetching
            const idsToFetch = currentBatchIds.filter(id => {
                const alreadyLoaded = state.status === types_utilities_1.LoadingStatus.Loaded &&
                    state.value.find(v => v.id.toString() === id.toString());
                return !alreadyLoaded;
            });
            // Only make API call if there are actually IDs to fetch
            if (idsToFetch.length === 0) {
                // Mark all IDs as processed even though they were already loaded
                currentBatchIds.forEach(id => {
                    setFetched('findById' + modelName + id, true);
                });
                // Continue to next batch
                batchRef.current.ids = batchRef.current.nextBatch;
                batchRef.current.nextBatch = [];
                batchRef.current.fetching = false;
                return;
            }
            findByIds({
                ids: idsToFetch,
            })
                .then(({ matches }) => {
                var _a;
                if (matches.length) {
                    addLocalElements(matches, { replaceIfMatch: true });
                    (_a = options === null || options === void 0 ? void 0 : options.onBulkRead) === null || _a === void 0 ? void 0 : _a.call(options, matches);
                }
                // Mark all fetched IDs as complete (both successful and failed)
                currentBatchIds.forEach(id => {
                    setFetched('findById' + modelName + id, true);
                });
            })
                .catch(err => {
                console.error(err);
                // Mark failed IDs as not found
                currentBatchIds.forEach(id => {
                    setFetched('recordNotFound' + modelName + id, true);
                });
            })
                .finally(() => {
                // ensure we make progress to prevent looping on an error
                batchRef.current.ids = batchRef.current.nextBatch;
                batchRef.current.nextBatch = [];
                // allow next fetch
                batchRef.current.fetching = false;
            });
        }, 333);
        return () => { clearInterval(i); };
    }, [findByIds, addLocalElements, options === null || options === void 0 ? void 0 : options.onBulkRead, setFetched, modelName]);
    const findByFilter = (0, react_1.useCallback)((filter, options) => {
        var _a;
        const loadFilter = options === null || options === void 0 ? void 0 : options.loadFilter;
        const queryKey = modelName + JSON.stringify((_a = options === null || options === void 0 ? void 0 : options.loadFilter) !== null && _a !== void 0 ? _a : {});
        const value = (state.status === types_utilities_1.LoadingStatus.Loaded
            ? state.value.find(filter)
            : undefined);
        // if value is added after an initial failure to find, make sure we return it in instead of null
        if (didFetch('recordNotFound' + queryKey)) { // return null if record not found for id
            return value || null;
        }
        // prevent frequent refetches 
        if (value && (options === null || options === void 0 ? void 0 : options.reload) && didFetch('findOne' + queryKey, true))
            return value;
        if (loadFilter && ((options === null || options === void 0 ? void 0 : options.reload) || (value === undefined && !didFetch('findOne' + queryKey)))) {
            setFetched('findOne' + queryKey, true); // prevent multiple API calls
            findOne === null || findOne === void 0 ? void 0 : findOne(loadFilter).then(found => {
                // prevent unnecessary re-renders by calling addLocalElement, when the exact value already exists
                const existingUnchanged = (0, loading_1.value_is_loaded)(state) && state.value.find(v => filter(v) && (0, utilities_1.objects_equivalent)(v, found));
                if (existingUnchanged)
                    return;
                addLocalElement(found, { replaceIfMatch: true });
            }).catch(e => {
                setFetched('recordNotFound' + queryKey, true); // mark record not found for id
                console.error(e);
            });
        }
        return value;
    }, [addLocalElement, findOne, state, modelName, setFetched, didFetch]);
    // make consistent with search function in Webapp search.tsx
    const searchLocalElements = (0, react_1.useCallback)(query => {
        const matches = [];
        if (state.status !== types_utilities_1.LoadingStatus.Loaded)
            return matches;
        const queryLC = query.toLowerCase();
        for (const element of state.value) {
            // todo: recursive search matches on array / object fields
            for (const field in element) {
                if (['createdAt', 'updatedAt', 'businessId', 'creator'].includes(field))
                    continue;
                const value = element[field];
                if (field === 'id') {
                    if (value.toString().toLowerCase() === queryLC) {
                        matches.push(element);
                    }
                }
                else if (typeof value === 'string' && value.toLowerCase().includes(queryLC)) {
                    matches.push(element);
                    break;
                }
            }
        }
        return matches;
    }, [state]);
    const filtered = (0, react_1.useCallback)(filter => {
        if ((0, loading_1.value_is_loaded)(state)) {
            return {
                status: state.status,
                value: state.value.filter(filter)
            };
        }
        return state;
    }, [state]);
    const cantRead = (session.type === 'user' && !((_c = (_b = (_a = session === null || session === void 0 ? void 0 : session.userInfo) === null || _a === void 0 ? void 0 : _a.access) === null || _b === void 0 ? void 0 : _b[modelName]) === null || _c === void 0 ? void 0 : _c.read));
    const load = (0, react_1.useCallback)((force, loadOptions) => {
        var _a;
        var _b, _c, _d;
        if (cantRead)
            return;
        const _loadFilter = (_b = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.loadFilter) !== null && _b !== void 0 ? _b : options === null || options === void 0 ? void 0 : options.loadFilter;
        const loadFilter = (_loadFilter && (0, utilities_1.object_is_empty)(_loadFilter)) ? undefined : _loadFilter;
        const sort = (_c = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.sort) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = (_d = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.sortBy) !== null && _d !== void 0 ? _d : options === null || options === void 0 ? void 0 : options.sortBy;
        const _mdbFilter = (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.mdbFilter) || (options === null || options === void 0 ? void 0 : options.mdbFilter);
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        if (!loadQuery)
            return;
        if ((options === null || options === void 0 ? void 0 : options.dontFetch) && !force)
            return;
        const fetchKey = (mdbFilter || loadFilter || sort || sortBy) ? JSON.stringify({ ...mdbFilter, ...loadFilter, sort, sortBy }) + modelName : modelName;
        if (didFetch(fetchKey, force, options === null || options === void 0 ? void 0 : options.refetchInMS))
            return;
        setFetched(fetchKey, true);
        const limit = (options === null || options === void 0 ? void 0 : options.limit) || DEFAULT_FETCH_LIMIT;
        (0, exports.toLoadedData)(() => loadQuery({ mdbFilter, filter: loadFilter, limit, sort, sortBy }), { valueOnError: mdbFilter ? [] : undefined }).then(es => {
            var _a, _b;
            if (es.status === types_utilities_1.LoadingStatus.Loaded) {
                if (es.value.length < limit && !loadFilter && !mdbFilter) {
                    setFetched('id' + modelName + DONE_LOADING_TOKEN, true);
                }
                else if (es.value.length < limit) {
                    setFetched(fetchKey + DONE_LOADING_TOKEN, true);
                }
                if (es.value.length) { // don't store oldest record from a filter, may skip some pages
                    setLastId(fetchKey, (_b = (_a = es.value[es.value.length - 1]) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString());
                    const createdAt = es.value[es.value.length - 1].createdAt;
                    if (typeof createdAt === 'string' || createdAt instanceof Date) {
                        setLastDate(modelName, new Date(createdAt));
                    }
                }
                dispatch(slice.actions.addSome({ value: es.value, options: { replaceIfMatch: true } }));
            }
            else {
                // don't overwrite previously loaded data when an error occurs on reload
                if (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.reloading) {
                    return console.error(es);
                }
                dispatch(slice.actions.set({ value: es }));
            }
        });
    }, [cantRead, setFetched, didFetch, modelName, options, loadQuery, options === null || options === void 0 ? void 0 : options.dontFetch, dispatch]);
    const getOldestLoadedId = () => getLastId(modelName);
    const setOldestLoadedId = (id) => setLastId(modelName, id);
    const setOldestLoadedDate = (d) => setLastDate(modelName, d);
    const getOldestLoadedDate = () => getLastDate(modelName);
    const reload = (0, react_1.useCallback)(options => load(true, { ...options, reloading: true }), [load]);
    (0, react_1.useEffect)(() => {
        if (options === null || options === void 0 ? void 0 : options.unbounceMS) {
            const i = setTimeout(() => load(false), options.unbounceMS);
            return () => { clearTimeout(i); };
        }
        load(false);
    }, [load, options === null || options === void 0 ? void 0 : options.unbounceMS]);
    const doneLoading = (0, react_1.useCallback)((key = "id") => {
        var _a;
        const unfileteredCase = didFetch(key + modelName + DONE_LOADING_TOKEN);
        if (unfileteredCase)
            return true;
        const sort = options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = options === null || options === void 0 ? void 0 : options.sortBy;
        const _filter = options === null || options === void 0 ? void 0 : options.loadFilter;
        const filter = (_filter && (0, utilities_1.object_is_empty)(_filter)) ? undefined : _filter;
        const _mdbFilter = options === null || options === void 0 ? void 0 : options.mdbFilter;
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        const filterKey = ((mdbFilter || filter || sort || sortBy)
            ? JSON.stringify({ ...mdbFilter, ...filter, sort, sortBy }) + modelName
            : modelName);
        if (didFetch(filterKey + DONE_LOADING_TOKEN))
            return true;
        return false;
    }, [didFetch, modelName, options === null || options === void 0 ? void 0 : options.loadFilter, options === null || options === void 0 ? void 0 : options.mdbFilter, options === null || options === void 0 ? void 0 : options.sort, options === null || options === void 0 ? void 0 : options.sortBy]);
    const loadMore = (0, react_1.useCallback)(async (loadOptions) => {
        var _a, _b;
        var _c, _d, _e, _f;
        const sort = options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = options === null || options === void 0 ? void 0 : options.sortBy;
        const _filter = (_c = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.filter) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.loadFilter;
        const filter = (_filter && (0, utilities_1.object_is_empty)(_filter)) ? undefined : _filter;
        const _mdbFilter = (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.mdbFilter) || (options === null || options === void 0 ? void 0 : options.mdbFilter);
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        const mdbFilterIsActive = (mdbFilter && ((_b = mdbFilter === null || mdbFilter === void 0 ? void 0 : mdbFilter.$and) === null || _b === void 0 ? void 0 : _b.length));
        const filterKey = ((mdbFilter || filter || sort || sortBy)
            ? JSON.stringify({ ...mdbFilter, ...filter, sort, sortBy }) + modelName
            : modelName);
        const lastId = getLastId(filterKey);
        if (!lastId)
            return;
        if (!loadQuery)
            return;
        if (didFetch(filterKey + 'lastId' + lastId))
            return;
        setFetched(filterKey + 'lastId' + lastId, true);
        // todo: support for updatedAt as well, and more?
        const key = (_d = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.key) !== null && _d !== void 0 ? _d : 'id';
        if (key !== 'id')
            console.warn("Unrecognized key provided");
        const limit = (_f = (_e = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.limit) !== null && _e !== void 0 ? _e : options === null || options === void 0 ? void 0 : options.limit) !== null && _f !== void 0 ? _f : DEFAULT_FETCH_LIMIT;
        return (0, exports.toLoadedData)(() => loadQuery({
            // lastId: !options?.filter ? oldestRecord?.id?.toString() : undefined,  // don't provide a lastId when there's a filter, filter could include that on its own
            lastId,
            limit,
            filter,
            mdbFilter: mdbFilterIsActive ? mdbFilter : undefined,
        })).then(es => {
            var _a, _b;
            if (es.status === types_utilities_1.LoadingStatus.Loaded) {
                if (es.value.length < limit && !mdbFilter && (!filter || (0, utilities_1.object_is_empty)(filter))) {
                    setFetched(key + modelName + DONE_LOADING_TOKEN, true);
                }
                else if (es.value.length < limit) {
                    setFetched(filterKey + DONE_LOADING_TOKEN, true);
                }
                const newLastId = (_b = (_a = es.value[es.value.length - 1]) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString();
                if (newLastId) {
                    setLastId(filterKey, newLastId);
                }
                dispatch(slice.actions.addSome({ value: es.value, options: { replaceIfMatch: true, addTo: 'end' } }));
            }
            else if (es.status === types_utilities_1.LoadingStatus.Error) {
                console.error('error loading more', es.value);
            }
        });
    }, [getLastId, modelName, loadQuery, didFetch, setFetched, options === null || options === void 0 ? void 0 : options.mdbFilter, options === null || options === void 0 ? void 0 : options.loadFilter, options === null || options === void 0 ? void 0 : options.sort, options === null || options === void 0 ? void 0 : options.sortBy, options === null || options === void 0 ? void 0 : options.limit, dispatch]);
    const loadRecentlyCreated = react_1.default.useCallback(async () => {
        if (!loadQuery)
            return [];
        const from = recentlyCreatedFetch.current;
        if (from.getTime() + 1000 > Date.now())
            return []; // throttle by 1 sec
        recentlyCreatedFetch.current = new Date();
        setLastDate(`${modelName}-recentlyCreatedFetch`, recentlyCreatedFetch.current);
        try {
            const created = await loadQuery({ from });
            if (created.length === 0)
                return [];
            return addLocalElements(created, { replaceIfMatch: true });
        }
        catch (err) {
            console.error(err);
        }
        return [];
    }, [session.api, modelName, addLocalElements, loadQuery, setLastDate]);
    const loadRecentlyUpdated = react_1.default.useCallback(async () => {
        if (!loadQuery)
            return [];
        const fromUpdated = recentlyUpdatedFetch.current;
        if (fromUpdated.getTime() + 1000 > Date.now())
            return []; // throttle by 1 sec
        recentlyUpdatedFetch.current = new Date();
        setLastDate(`${modelName}-recentlyUpdatedFetch`, recentlyUpdatedFetch.current);
        try {
            const created = await loadQuery({ fromUpdated });
            if (created.length === 0)
                return [];
            return addLocalElements(created, { replaceIfMatch: true });
        }
        catch (err) {
            console.error(err);
        }
        return [];
    }, [session.api, modelName, addLocalElements, loadQuery, setLastDate]);
    return [
        state,
        {
            addLocalElement, addLocalElements, replaceLocalElement, modifyLocalElements, searchLocalElements,
            createElement, createElements, updateElement, updateLocalElement, updateLocalElements, findByFilter, findById, removeElement, removeLocalElements,
            reload, loadMore, doneLoading, filtered,
            getOldestLoadedDate, setOldestLoadedDate, setOldestLoadedId, getOldestLoadedId,
            loadRecentlyCreated, loadRecentlyUpdated,
            recentlyCreatedFetch: recentlyCreatedFetch.current,
        }
    ];
};
exports.useListStateHook = useListStateHook;
const useChatRoomDisplayInfo = (roomId, options = {}) => {
    var _a;
    const session = (0, index_1.useResolvedSession)();
    const state = useTypedSelector(s => s.chatRoomDisplayInfo);
    const [lookup] = (0, exports.useListStateHook)('chat-room-display-info', state, session, chatRoomDisplayInfoslice, {
        loadQuery: async () => {
            const { id, display_info } = await session.api.chat_rooms.display_info({ id: roomId });
            return [{ id, ...display_info }];
        }
    }, { ...options });
    return ((0, loading_1.value_is_loaded)(lookup)
        ? [{ status: types_utilities_1.LoadingStatus.Loaded, value: (_a = lookup.value.find(v => v.id === roomId)) !== null && _a !== void 0 ? _a : {} }]
        : [{ status: lookup.status, value: {} }]);
};
exports.useChatRoomDisplayInfo = useChatRoomDisplayInfo;
const useUserAndEnduserDisplayInfo = () => {
    const [usersLoading] = (0, exports.useUsers)();
    const [endusersLoading] = (0, exports.useEndusers)();
    const displayInfo = {};
    if ((0, loading_1.value_is_loaded)(usersLoading)) {
        for (const u of usersLoading.value) {
            displayInfo[u.id] = {
                id: u.id,
                avatar: u.avatar,
                fname: u.fname,
                lname: u.lname,
                createdAt: u.createdAt,
                lastActive: new Date(u.lastActive || 0),
                lastLogout: new Date(u.lastLogout || 0),
            };
        }
    }
    if ((0, loading_1.value_is_loaded)(endusersLoading)) {
        for (const u of endusersLoading.value) {
            displayInfo[u.id] = {
                id: u.id,
                avatar: u.avatar,
                fname: u.fname,
                lname: u.lname,
                createdAt: u.createdAt,
                lastActive: new Date(u.lastActive || 0),
                lastLogout: new Date(u.lastLogout || 0),
            };
        }
    }
    return displayInfo;
};
exports.useUserAndEnduserDisplayInfo = useUserAndEnduserDisplayInfo;
const useEnduserEligibilityResults = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_eligibility_results', useTypedSelector(s => s.enduser_eligibility_results), session, enduserEligibilityResultsSlice, {
        loadQuery: session.api.enduser_eligibility_results.getSome,
        findOne: session.api.enduser_eligibility_results.getOne,
        findByIds: session.api.enduser_eligibility_results.getByIds,
        addOne: session.api.enduser_eligibility_results.createOne,
        addSome: session.api.enduser_eligibility_results.createSome,
        deleteOne: session.api.enduser_eligibility_results.deleteOne,
        updateOne: session.api.enduser_eligibility_results.updateOne,
    }, {
        ...options,
    });
};
exports.useEnduserEligibilityResults = useEnduserEligibilityResults;
const useAIConversations = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('ai_conversations', useTypedSelector(s => s.ai_conversations), session, aiConversationsSlice, {
        loadQuery: session.api.ai_conversations.getSome,
        findOne: session.api.ai_conversations.getOne,
        findByIds: session.api.ai_conversations.getByIds,
        addOne: session.api.ai_conversations.createOne,
        addSome: session.api.ai_conversations.createSome,
        deleteOne: session.api.ai_conversations.deleteOne,
        updateOne: session.api.ai_conversations.updateOne,
    }, {
        ...options,
    });
};
exports.useAIConversations = useAIConversations;
const useSuggestedContacts = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('suggested_contacts', useTypedSelector(s => s.suggested_contacts), session, suggestedContactsSlice, {
        loadQuery: session.api.suggested_contacts.getSome,
        findOne: session.api.suggested_contacts.getOne,
        findByIds: session.api.suggested_contacts.getByIds,
        addOne: session.api.suggested_contacts.createOne,
        addSome: session.api.suggested_contacts.createSome,
        deleteOne: session.api.suggested_contacts.deleteOne,
        updateOne: session.api.suggested_contacts.updateOne,
    }, {
        ...options,
    });
};
exports.useSuggestedContacts = useSuggestedContacts;
const useFaxLogs = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('fax_logs', useTypedSelector(s => s.fax_logs), session, faxLogsSlice, {
        loadQuery: session.api.fax_logs.getSome,
        findOne: session.api.fax_logs.getOne,
        findByIds: session.api.fax_logs.getByIds,
        addOne: session.api.fax_logs.createOne,
        addSome: session.api.fax_logs.createSome,
        deleteOne: session.api.fax_logs.deleteOne,
        updateOne: session.api.fax_logs.updateOne,
    }, {
        ...options,
    });
};
exports.useFaxLogs = useFaxLogs;
const useMessageTemplateSnippets = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('message_template_snippets', useTypedSelector(s => s.message_template_snippets), session, messageTemplateSnippetsSlice, {
        loadQuery: session.api.message_template_snippets.getSome,
        findOne: session.api.message_template_snippets.getOne,
        findByIds: session.api.message_template_snippets.getByIds,
        addOne: session.api.message_template_snippets.createOne,
        addSome: session.api.message_template_snippets.createSome,
        deleteOne: session.api.message_template_snippets.deleteOne,
        updateOne: session.api.message_template_snippets.updateOne,
    }, {
        ...options,
    });
};
exports.useMessageTemplateSnippets = useMessageTemplateSnippets;
const usePortalBrandings = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('portal_brandings', useTypedSelector(s => s.portal_brandings), session, portalBrandingsSlice, {
        loadQuery: session.api.portal_brandings.getSome,
        findOne: session.api.portal_brandings.getOne,
        findByIds: session.api.portal_brandings.getByIds,
        addOne: session.api.portal_brandings.createOne,
        addSome: session.api.portal_brandings.createSome,
        deleteOne: session.api.portal_brandings.deleteOne,
        updateOne: session.api.portal_brandings.updateOne,
    }, {
        ...options,
    });
};
exports.usePortalBrandings = usePortalBrandings;
const useAllergyCodes = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('allergy_codes', useTypedSelector(s => s.allergy_codes), session, allergyCodesSlice, {
        loadQuery: session.api.allergy_codes.getSome,
        findOne: session.api.allergy_codes.getOne,
        findByIds: session.api.allergy_codes.getByIds,
        addOne: session.api.allergy_codes.createOne,
        addSome: session.api.allergy_codes.createSome,
        deleteOne: session.api.allergy_codes.deleteOne,
        updateOne: session.api.allergy_codes.updateOne,
    }, {
        ...options,
    });
};
exports.useAllergyCodes = useAllergyCodes;
const useDiagnosisCodes = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('diagnosis_codes', useTypedSelector(s => s.diagnosis_codes), session, diagnosisCodesSlice, {
        loadQuery: session.api.diagnosis_codes.getSome,
        findOne: session.api.diagnosis_codes.getOne,
        findByIds: session.api.diagnosis_codes.getByIds,
        addOne: session.api.diagnosis_codes.createOne,
        addSome: session.api.diagnosis_codes.createSome,
        deleteOne: session.api.diagnosis_codes.deleteOne,
        updateOne: session.api.diagnosis_codes.updateOne,
    }, {
        ...options,
    });
};
exports.useDiagnosisCodes = useDiagnosisCodes;
const useEnduserProblems = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_problems', useTypedSelector(s => s.enduser_problems), session, enduserProblemsSlice, {
        loadQuery: session.api.enduser_problems.getSome,
        findOne: session.api.enduser_problems.getOne,
        findByIds: session.api.enduser_problems.getByIds,
        addOne: session.api.enduser_problems.createOne,
        addSome: session.api.enduser_problems.createSome,
        deleteOne: session.api.enduser_problems.deleteOne,
        updateOne: session.api.enduser_problems.updateOne,
    }, {
        ...options,
    });
};
exports.useEnduserProblems = useEnduserProblems;
const useEnduserMedications = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_medications', useTypedSelector(s => s.enduser_medications), session, enduserMedicationsSlice, {
        loadQuery: session.api.enduser_medications.getSome,
        findOne: session.api.enduser_medications.getOne,
        findByIds: session.api.enduser_medications.getByIds,
        addOne: session.api.enduser_medications.createOne,
        addSome: session.api.enduser_medications.createSome,
        deleteOne: session.api.enduser_medications.deleteOne,
        updateOne: session.api.enduser_medications.updateOne,
    }, {
        ...options,
    });
};
exports.useEnduserMedications = useEnduserMedications;
const useEnduserOrders = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_orders', useTypedSelector(s => s.enduser_orders), session, enduserOrdersSlice, {
        loadQuery: session.api.enduser_orders.getSome,
        findOne: session.api.enduser_orders.getOne,
        findByIds: session.api.enduser_orders.getByIds,
        addOne: session.api.enduser_orders.createOne,
        addSome: session.api.enduser_orders.createSome,
        deleteOne: session.api.enduser_orders.deleteOne,
        updateOne: session.api.enduser_orders.updateOne,
    }, { ...options });
};
exports.useEnduserOrders = useEnduserOrders;
const useIntegrationLogs = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('integration_logs', useTypedSelector(s => s.integration_logs), session, integrationLogsSlice, {
        loadQuery: session.api.integration_logs.getSome,
        findOne: session.api.integration_logs.getOne,
        findByIds: session.api.integration_logs.getByIds,
        addOne: session.api.integration_logs.createOne,
        addSome: session.api.integration_logs.createSome,
        deleteOne: session.api.integration_logs.deleteOne,
        updateOne: session.api.integration_logs.updateOne,
    }, { ...options });
};
exports.useIntegrationLogs = useIntegrationLogs;
const useOrganizationPayments = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('organization_payments', useTypedSelector(s => s.organization_payments), session, organizationPaymentsSlice, {
        loadQuery: session.api.organization_payments.getSome,
        findOne: session.api.organization_payments.getOne,
        findByIds: session.api.organization_payments.getByIds,
        // Read-only collection - no create, update, delete
    }, { ...options });
};
exports.useOrganizationPayments = useOrganizationPayments;
const useWebhookLogs = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('webhook_logs', useTypedSelector(s => s.webhook_logs), session, webhookLogsSlice, {
        loadQuery: session.api.webhook_logs.getSome,
        findOne: session.api.webhook_logs.getOne,
        findByIds: session.api.webhook_logs.getByIds,
        addOne: session.api.webhook_logs.createOne,
        addSome: session.api.webhook_logs.createSome,
        deleteOne: session.api.webhook_logs.deleteOne,
        updateOne: session.api.webhook_logs.updateOne,
    }, { ...options });
};
exports.useWebhookLogs = useWebhookLogs;
const useFormGroups = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('form_groups', useTypedSelector(s => s.form_groups), session, formGroupsSlice, {
        loadQuery: session.api.form_groups.getSome,
        findOne: session.api.form_groups.getOne,
        findByIds: session.api.form_groups.getByIds,
        addOne: session.api.form_groups.createOne,
        addSome: session.api.form_groups.createSome,
        deleteOne: session.api.form_groups.deleteOne,
        updateOne: session.api.form_groups.updateOne,
    }, { ...options });
};
exports.useFormGroups = useFormGroups;
const useFlowchartNotes = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('flowchart_notes', useTypedSelector(s => s.flowchart_notes), session, flowchartNotesSlice, {
        loadQuery: session.api.flowchart_notes.getSome,
        findOne: session.api.flowchart_notes.getOne,
        findByIds: session.api.flowchart_notes.getByIds,
        addOne: session.api.flowchart_notes.createOne,
        addSome: session.api.flowchart_notes.createSome,
        deleteOne: session.api.flowchart_notes.deleteOne,
        updateOne: session.api.flowchart_notes.updateOne,
    }, { ...options });
};
exports.useFlowchartNotes = useFlowchartNotes;
const useEnduserEncounters = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('enduser_encounters', useTypedSelector(s => s.enduser_encounters), session, enduserEncountersSlice, {
        loadQuery: session.api.enduser_encounters.getSome,
        findOne: session.api.enduser_encounters.getOne,
        findByIds: session.api.enduser_encounters.getByIds,
        addOne: session.api.enduser_encounters.createOne,
        addSome: session.api.enduser_encounters.createSome,
        deleteOne: session.api.enduser_encounters.deleteOne,
        updateOne: session.api.enduser_encounters.updateOne,
    }, { ...options });
};
exports.useEnduserEncounters = useEnduserEncounters;
const useVitalConfigurations = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('vital_configurations', useTypedSelector(s => s.vital_configurations), session, vitalConfigurationsSlice, {
        loadQuery: session.api.vital_configurations.getSome,
        findOne: session.api.vital_configurations.getOne,
        findByIds: session.api.vital_configurations.getByIds,
        addOne: session.api.vital_configurations.createOne,
        addSome: session.api.vital_configurations.createSome,
        deleteOne: session.api.vital_configurations.deleteOne,
        updateOne: session.api.vital_configurations.updateOne,
    }, { ...options });
};
exports.useVitalConfigurations = useVitalConfigurations;
const useCalendarEvents = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('calendar_events', useTypedSelector(s => s.calendar_events), session, calendarEventsSlice, {
        loadQuery: session.api.calendar_events.getSome,
        findOne: session.api.calendar_events.getOne,
        findByIds: session.api.calendar_events.getByIds,
        addOne: session.api.calendar_events.createOne,
        addSome: session.api.calendar_events.createSome,
        deleteOne: session.api.calendar_events.deleteOne,
        updateOne: session.api.calendar_events.updateOne,
    }, {
        ...options,
    });
};
exports.useCalendarEvents = useCalendarEvents;
const useEngagementEvents = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('engagement_events', useTypedSelector(s => s.engagement_events), session, engagementEventsSlice, {
        loadQuery: session.api.engagement_events.getSome,
        findOne: session.api.engagement_events.getOne,
        findByIds: session.api.engagement_events.getByIds,
        addOne: session.api.engagement_events.createOne,
        addSome: session.api.engagement_events.createSome,
        deleteOne: session.api.engagement_events.deleteOne,
        updateOne: session.api.engagement_events.updateOne,
    }, {
        ...options,
    });
};
exports.useEngagementEvents = useEngagementEvents;
const useGroupMMSConversations = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('group_mms_conversations', useTypedSelector(s => s.group_mms_conversations), session, groupMMSConversationsSlice, {
        loadQuery: session.api.group_mms_conversations.getSome,
        findOne: session.api.group_mms_conversations.getOne,
        findByIds: session.api.group_mms_conversations.getByIds,
        addOne: session.api.group_mms_conversations.createOne,
        addSome: session.api.group_mms_conversations.createSome,
        deleteOne: session.api.group_mms_conversations.deleteOne,
        updateOne: session.api.group_mms_conversations.updateOne,
    }, {
        ...options,
    });
};
exports.useGroupMMSConversations = useGroupMMSConversations;
const useEnduserProfileViews = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('enduser_profile_views', useTypedSelector(s => s.enduser_profile_views), session, enduserProfileViewsSlice, {
        loadQuery: session.api.enduser_profile_views.getSome,
        findOne: session.api.enduser_profile_views.getOne,
        findByIds: session.api.enduser_profile_views.getByIds,
        addOne: session.api.enduser_profile_views.createOne,
        addSome: session.api.enduser_profile_views.createSome,
        deleteOne: session.api.enduser_profile_views.deleteOne,
        updateOne: session.api.enduser_profile_views.updateOne,
    }, {
        ...options,
    });
};
exports.useEnduserProfileViews = useEnduserProfileViews;
const useCallHoldQueues = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('call_hold_queues', useTypedSelector(s => s.call_hold_queues), session, callHoldQueuesSlice, {
        loadQuery: session.api.call_hold_queues.getSome,
        findOne: session.api.call_hold_queues.getOne,
        findByIds: session.api.call_hold_queues.getByIds,
        addOne: session.api.call_hold_queues.createOne,
        addSome: session.api.call_hold_queues.createSome,
        deleteOne: session.api.call_hold_queues.deleteOne,
        updateOne: session.api.call_hold_queues.updateOne,
    }, {
        ...options,
    });
};
exports.useCallHoldQueues = useCallHoldQueues;
const useTicketQueues = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('ticket_queues', useTypedSelector(s => s.ticket_queues), session, ticketQueuesSlice, {
        loadQuery: session.api.ticket_queues.getSome,
        findOne: session.api.ticket_queues.getOne,
        findByIds: session.api.ticket_queues.getByIds,
        addOne: session.api.ticket_queues.createOne,
        addSome: session.api.ticket_queues.createSome,
        deleteOne: session.api.ticket_queues.deleteOne,
        updateOne: session.api.ticket_queues.updateOne,
    }, {
        ...options,
    });
};
exports.useTicketQueues = useTicketQueues;
const useTicketTemplates = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('ticket_templates', useTypedSelector(s => s.ticket_templates), session, ticketTemplatesSlice, {
        loadQuery: session.api.ticket_templates.getSome,
        findOne: session.api.ticket_templates.getOne,
        findByIds: session.api.ticket_templates.getByIds,
        addOne: session.api.ticket_templates.createOne,
        addSome: session.api.ticket_templates.createSome,
        deleteOne: session.api.ticket_templates.deleteOne,
        updateOne: session.api.ticket_templates.updateOne,
    }, {
        ...options,
    });
};
exports.useTicketTemplates = useTicketTemplates;
const useConfigurations = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('configurations', useTypedSelector(s => s.configurations), session, configurationsSlice, {
        loadQuery: session.api.configurations.getSome,
        findOne: session.api.configurations.getOne,
        findByIds: session.api.configurations.getByIds,
        addOne: session.api.configurations.createOne,
        addSome: session.api.configurations.createSome,
        deleteOne: session.api.configurations.deleteOne,
        updateOne: session.api.configurations.updateOne,
    }, {
        ...options,
    });
};
exports.useConfigurations = useConfigurations;
const usePhoneTrees = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('phone_trees', useTypedSelector(s => s.phone_trees), session, phoneTreesSlice, {
        loadQuery: session.api.phone_trees.getSome,
        findOne: session.api.phone_trees.getOne,
        findByIds: session.api.phone_trees.getByIds,
        addOne: session.api.phone_trees.createOne,
        addSome: session.api.phone_trees.createSome,
        deleteOne: session.api.phone_trees.deleteOne,
        updateOne: session.api.phone_trees.updateOne,
    }, {
        ...options,
    });
};
exports.usePhoneTrees = usePhoneTrees;
const useAutomationTriggers = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('automation_triggers', useTypedSelector(s => s.automation_triggers), session, automationTriggersSlice, {
        loadQuery: session.api.automation_triggers.getSome,
        findOne: session.api.automation_triggers.getOne,
        findByIds: session.api.automation_triggers.getByIds,
        addOne: session.api.automation_triggers.createOne,
        addSome: session.api.automation_triggers.createSome,
        deleteOne: session.api.automation_triggers.deleteOne,
        updateOne: session.api.automation_triggers.updateOne,
    }, {
        ...options,
    });
};
exports.useAutomationTriggers = useAutomationTriggers;
const useAutomatedActions = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('automated_actions', useTypedSelector(s => s.automated_actions), session, automatedActionsSlice, {
        loadQuery: session.api.automated_actions.getSome,
        findOne: session.api.automated_actions.getOne,
        findByIds: session.api.automated_actions.getByIds,
        addOne: session.api.automated_actions.createOne,
        addSome: session.api.automated_actions.createSome,
        deleteOne: session.api.automated_actions.deleteOne,
        updateOne: session.api.automated_actions.updateOne,
    }, {
        ...options,
    });
};
exports.useAutomatedActions = useAutomatedActions;
const useEmails = (options = {}) => {
    const session = (0, index_1.useSession)(); // endusers cannot send emails for now
    return (0, exports.useListStateHook)('emails', useTypedSelector(s => s.emails), session, emailsSlice, {
        loadQuery: session.api.emails.getSome,
        findOne: session.api.emails.getOne,
        findByIds: session.api.emails.getByIds,
        addOne: session.api.emails.createOne,
        addSome: session.api.emails.createSome,
        deleteOne: session.api.emails.deleteOne,
        updateOne: session.api.emails.updateOne,
    }, {
        ...options,
    });
};
exports.useEmails = useEmails;
const useSmsMessages = (options = {}) => {
    const session = (0, index_1.useSession)(); // endusers cannot send sms messages for now
    return (0, exports.useListStateHook)('sms_messages', useTypedSelector(s => s.sms_messages), session, smsMessagesSlice, {
        loadQuery: session.api.sms_messages.getSome,
        findOne: session.api.sms_messages.getOne,
        findByIds: session.api.sms_messages.getByIds,
        addOne: session.api.sms_messages.createOne,
        addSome: session.api.sms_messages.createSome,
        deleteOne: session.api.sms_messages.deleteOne,
        updateOne: session.api.sms_messages.updateOne,
    }, {
        ...options,
    });
};
exports.useSmsMessages = useSmsMessages;
const useNotifications = (options = {}) => {
    const session = (0, index_1.useSession)(); // endusers do not have notifications
    return (0, exports.useListStateHook)('user_notifications', useTypedSelector(s => s.user_notifications), session, userNotifcationsSlice, {
        loadQuery: session.api.user_notifications.getSome,
        findOne: session.api.user_notifications.getOne,
        findByIds: session.api.user_notifications.getByIds,
        addOne: session.api.user_notifications.createOne,
        addSome: session.api.user_notifications.createSome,
        deleteOne: session.api.user_notifications.deleteOne,
        updateOne: session.api.user_notifications.updateOne,
    }, {
        ...options,
    });
};
exports.useNotifications = useNotifications;
const useUserLogs = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('user_logs', useTypedSelector(s => s.user_logs), session, userLogsSlice, {
        loadQuery: session.api.user_logs.getSome,
        findOne: session.api.user_logs.getOne,
        findByIds: session.api.user_logs.getByIds,
        addOne: session.api.user_logs.createOne,
        addSome: session.api.user_logs.createSome,
        deleteOne: session.api.user_logs.deleteOne,
        updateOne: session.api.user_logs.updateOne,
    }, {
        ...options,
    });
};
exports.useUserLogs = useUserLogs;
const useAnalyticsFrames = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('analytics_frames', useTypedSelector(s => s.analytics_frames), session, analyticsFramesSlice, {
        loadQuery: session.api.analytics_frames.getSome,
        findOne: session.api.analytics_frames.getOne,
        findByIds: session.api.analytics_frames.getByIds,
        addOne: session.api.analytics_frames.createOne,
        addSome: session.api.analytics_frames.createSome,
        deleteOne: session.api.analytics_frames.deleteOne,
        updateOne: session.api.analytics_frames.updateOne,
    }, {
        ...options,
    });
};
exports.useAnalyticsFrames = useAnalyticsFrames;
const useEnduserCustomTypes = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('enduser_custom_types', useTypedSelector(s => s.enduser_custom_types), session, enduserCustomTypesSlice, {
        loadQuery: session.api.enduser_custom_types.getSome,
        findOne: session.api.enduser_custom_types.getOne,
        findByIds: session.api.enduser_custom_types.getByIds,
        addOne: session.api.enduser_custom_types.createOne,
        addSome: session.api.enduser_custom_types.createSome,
        deleteOne: session.api.enduser_custom_types.deleteOne,
        updateOne: session.api.enduser_custom_types.updateOne,
    }, {
        ...options,
    });
};
exports.useEnduserCustomTypes = useEnduserCustomTypes;
const useChatRooms = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    // const dispatch = useTellescopeDispatch()
    const rooms = useTypedSelector(s => s.chat_rooms);
    // const onUpdate = useCallback((updated: ({ id: string | number } & Partial<ChatRoom>)[]) => {
    //   for (const u of updated) {
    //     // fetch updated display info if enduserIds or userIds have changed
    //     if (!(value_is_loaded(rooms) && rooms.value.find(v => v.id === u.id && v.updatedAt === u.updatedAt))) {
    //       session.api.chat_rooms.display_info({ id: u.id })
    //       .then(({ id, display_info }) => {
    //         dispatch(chatRoomDisplayInfoslice.actions.update({ value: { id, updates: display_info }}))
    //       })
    //       .catch(e => console.error('Error fetching chatRoomDisplayInfo in useChatRooms onUpdate', e))
    //     }
    //   }
    // }, [session, dispatch])
    return (0, exports.useListStateHook)('chat_rooms', rooms, session, chatRoomsSlice, {
        loadQuery: session.api.chat_rooms.getSome,
        findOne: session.api.chat_rooms.getOne,
        findByIds: session.api.chat_rooms.getByIds,
        addOne: session.api.chat_rooms.createOne,
        addSome: session.api.chat_rooms.createSome,
        deleteOne: session.api.chat_rooms.deleteOne,
        updateOne: session.api.chat_rooms.updateOne,
    }, {
        // onUpdate, 
        ...options,
    });
};
exports.useChatRooms = useChatRooms;
const useChats = (roomId, options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    const state = useTypedSelector(s => s.chats);
    const [_, { updateLocalElement: updateLocalChatRoom }] = (0, exports.useChatRooms)();
    // don't rely on socket update for new messages
    const onAdd = (0, react_1.useCallback)((ms) => {
        var _a;
        if (ms.length === 0)
            return;
        const newest = ms[0];
        updateLocalChatRoom(newest.roomId, {
            recentMessage: newest.message,
            recentSender: (_a = newest.senderId) !== null && _a !== void 0 ? _a : '',
            recentMessageSentAt: Date.now(),
        });
    }, [updateLocalChatRoom]);
    const toReturn = (0, exports.useListStateHook)('chats', state, session, chatsSlice, {
        loadQuery: session.api.chats.getSome, // !roomId ? undefined : session.api.chats.getSome,
        findOne: session.api.chats.getOne,
        findByIds: session.api.chats.getByIds,
        addOne: session.api.chats.createOne,
        addSome: session.api.chats.createSome,
        deleteOne: session.api.chats.deleteOne,
        updateOne: session.api.chats.updateOne,
    }, {
        ...options,
        loadFilter: { ...options.loadFilter, roomId },
        // returnFilter: v => (options.returnFilter ?? (v => true))(v) && v.roomId === roomId,
        onAdd,
    });
    if (roomId) {
        return [toReturn[1].filtered(c => c.roomId === roomId), toReturn[1]];
    }
    return toReturn;
};
exports.useChats = useChats;
const useEndusers = (options = {}) => {
    var _a;
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('endusers', useTypedSelector(s => s.endusers), session, endusersSlice, {
        loadQuery: session.api.endusers.getSome,
        findOne: session.api.endusers.getOne,
        findByIds: session.api.endusers.getByIds,
        addOne: session.api.endusers.createOne,
        addSome: session.api.endusers.createSome,
        deleteOne: session.api.endusers.deleteOne,
        updateOne: session.api.endusers.updateOne,
    }, {
        ...options,
        // A patient session may not list patients: the API refuses the request. Everything that reads
        // this hook under a patient session (chat senders, room previews, community posts) goes
        // through here, so this stops the load each of them made on mount. Reading one patient by id
        // still works. A component that waits on this list must not wait under a patient session
        // (UserAndEnduserSelector), and the search inputs call the list directly, not through here.
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : session.type === 'enduser',
    });
};
exports.useEndusers = useEndusers;
const useTimeTracks = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('time_tracks', useTypedSelector(s => s.time_tracks), session, timeTracksSlice, {
        loadQuery: session.api.time_tracks.getSome,
        findOne: session.api.time_tracks.getOne,
        addOne: session.api.time_tracks.createOne,
        deleteOne: session.api.time_tracks.deleteOne,
        updateOne: session.api.time_tracks.updateOne,
    }, { ...options });
};
exports.useTimeTracks = useTimeTracks;
const useTickets = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('tickets', useTypedSelector(s => s.tickets), session, ticketsSlice, {
        loadQuery: session.api.tickets.getSome,
        findOne: session.api.tickets.getOne,
        findByIds: session.api.tickets.getByIds,
        addOne: session.api.tickets.createOne,
        addSome: session.api.tickets.createSome,
        deleteOne: session.api.tickets.deleteOne,
        updateOne: session.api.tickets.updateOne,
    }, { ...options });
};
exports.useTickets = useTickets;
const useMeetings = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('meetings', useTypedSelector(s => s.meetings), session, meetingsSlice, {
        loadQuery: session.api.meetings.my_meetings,
        findOne: session.api.meetings.getOne,
        findByIds: session.api.meetings.getByIds,
        addOne: session.api.meetings.createOne,
        addSome: session.api.meetings.createSome,
        deleteOne: session.api.meetings.deleteOne,
        updateOne: session.api.meetings.updateOne,
    }, { ...options });
};
exports.useMeetings = useMeetings;
const useFiles = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('files', useTypedSelector(s => s.files), session, filesSlice, {
        loadQuery: session.api.files.getSome,
        findOne: session.api.files.getOne,
        findByIds: session.api.files.getByIds,
        deleteOne: session.api.files.deleteOne,
        updateOne: session.api.files.updateOne,
    }, { ...options });
};
exports.useFiles = useFiles;
const useJourneys = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('journeys', useTypedSelector(s => s.journeys), session, journeysSlice, {
        loadQuery: session.api.journeys.getSome,
        findOne: session.api.journeys.getOne,
        findByIds: session.api.journeys.getByIds,
        addOne: session.api.journeys.createOne,
        addSome: session.api.journeys.createSome,
        deleteOne: session.api.journeys.deleteOne,
        updateOne: session.api.journeys.updateOne,
    }, { ...options });
};
exports.useJourneys = useJourneys;
const useUsers = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('users', useTypedSelector(s => s.users), session, usersSlice, {
        loadQuery: session.api.users.getSome,
        findOne: session.api.users.getOne,
        findByIds: session.api.users.getByIds,
        addOne: session.api.users.createOne,
        addSome: session.api.users.createSome,
        deleteOne: session.api.users.deleteOne,
        updateOne: session.api.users.updateOne,
    }, { ...options });
};
exports.useUsers = useUsers;
const useAutomationSteps = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('automation_steps', useTypedSelector(s => s.automation_steps), session, automationStepsSlice, {
        loadQuery: session.api.automation_steps.getSome,
        findOne: session.api.automation_steps.getOne,
        findByIds: session.api.automation_steps.getByIds,
        addOne: session.api.automation_steps.createOne,
        addSome: session.api.automation_steps.createSome,
        deleteOne: session.api.automation_steps.deleteOne,
        updateOne: session.api.automation_steps.updateOne,
    }, { ...options });
};
exports.useAutomationSteps = useAutomationSteps;
const useNotes = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('notes', useTypedSelector(s => s.notes), session, notesSlice, {
        loadQuery: session.api.notes.getSome,
        findOne: session.api.notes.getOne,
        findByIds: session.api.notes.getByIds,
        addOne: session.api.notes.createOne,
        addSome: session.api.notes.createSome,
        deleteOne: session.api.notes.deleteOne,
        updateOne: session.api.notes.updateOne,
    }, { ...options });
};
exports.useNotes = useNotes;
const useAvailabilityBlocks = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('availability_blocks', useTypedSelector(s => s.availability_blocks), session, availabilityBlocksSlice, {
        loadQuery: session.api.availability_blocks.getSome,
        findOne: session.api.availability_blocks.getOne,
        findByIds: session.api.availability_blocks.getByIds,
        addOne: session.api.availability_blocks.createOne,
        addSome: session.api.availability_blocks.createSome,
        deleteOne: session.api.availability_blocks.deleteOne,
        updateOne: session.api.availability_blocks.updateOne,
    }, { ...options });
};
exports.useAvailabilityBlocks = useAvailabilityBlocks;
const useTemplates = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('templates', useTypedSelector(s => s.templates), session, templatesSlice, {
        loadQuery: session.api.templates.getSome,
        findOne: session.api.templates.getOne,
        findByIds: session.api.templates.getByIds,
        addOne: session.api.templates.createOne,
        addSome: session.api.templates.createSome,
        deleteOne: session.api.templates.deleteOne,
        updateOne: session.api.templates.updateOne,
    }, { ...options });
};
exports.useTemplates = useTemplates;
const useForms = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('forms', useTypedSelector(s => s.forms), session, formsSlice, {
        loadQuery: session.api.forms.getSome,
        findOne: session.api.forms.getOne,
        findByIds: session.api.forms.getByIds,
        addOne: session.api.forms.createOne,
        addSome: session.api.forms.createSome,
        deleteOne: session.api.forms.deleteOne,
        updateOne: session.api.forms.updateOne,
    }, { ...options });
};
exports.useForms = useForms;
const useFormFields = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('form_fields', useTypedSelector(s => s.form_fields), session, formsFieldsSlice, {
        loadQuery: session.api.form_fields.getSome,
        findOne: session.api.form_fields.getOne,
        findByIds: session.api.form_fields.getByIds,
        addOne: session.api.form_fields.createOne,
        addSome: session.api.form_fields.createSome,
        deleteOne: session.api.form_fields.deleteOne,
        updateOne: session.api.form_fields.updateOne,
    }, { ...options });
};
exports.useFormFields = useFormFields;
const useFormResponses = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('form_responses', useTypedSelector(s => s.form_responses), session, formResponsesSlice, {
        loadQuery: session.api.form_responses.getSome,
        findOne: session.api.form_responses.getOne,
        findByIds: session.api.form_responses.getByIds,
        addOne: session.api.form_responses.createOne,
        addSome: session.api.form_responses.createSome,
        deleteOne: session.api.form_responses.deleteOne,
        updateOne: session.api.form_responses.updateOne,
    }, {
        ...options,
    });
};
exports.useFormResponses = useFormResponses;
/** @deprecated */
const useUserDisplayInfo = (options = {}) => {
    const session = (0, index_1.useEnduserSession)();
    const state = useTypedSelector(s => s.users_display);
    return (0, exports.useListStateHook)('users', state, session, usersDisplaySlice, {
        loadQuery: session.api.users.display_info,
    }, { ...options });
};
exports.useUserDisplayInfo = useUserDisplayInfo;
const useEnduserObservations = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_observations', useTypedSelector(s => s.enduser_observations), session, enduserObservationsSlice, {
        loadQuery: session.api.enduser_observations.getSome,
        findOne: session.api.enduser_observations.getOne,
        findByIds: session.api.enduser_observations.getByIds,
        addOne: session.api.enduser_observations.createOne,
        addSome: session.api.enduser_observations.createSome,
        deleteOne: session.api.enduser_observations.deleteOne,
        updateOne: session.api.enduser_observations.updateOne,
    }, { ...options });
};
exports.useEnduserObservations = useEnduserObservations;
const useManagedContentRecords = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('managed_content_records', useTypedSelector(s => s.managed_content_records), session, managedContentRecoredsSlice, {
        loadQuery: session.api.managed_content_records.getSome,
        findOne: session.api.managed_content_records.getOne,
        findByIds: session.api.managed_content_records.getByIds,
        addOne: session.api.managed_content_records.createOne,
        addSome: session.api.managed_content_records.createSome,
        deleteOne: session.api.managed_content_records.deleteOne,
        updateOne: session.api.managed_content_records.updateOne,
    }, { ...options });
};
exports.useManagedContentRecords = useManagedContentRecords;
const useManagedContentRecordAssignments = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('managed_content_record_assignments', useTypedSelector(s => s.managed_content_record_assignments), session, managedContentRecoredAssignmentsSlice, {
        loadQuery: session.api.managed_content_record_assignments.getSome,
        findOne: session.api.managed_content_record_assignments.getOne,
        findByIds: session.api.managed_content_record_assignments.getByIds,
        addOne: session.api.managed_content_record_assignments.createOne,
        addSome: session.api.managed_content_record_assignments.createSome,
        deleteOne: session.api.managed_content_record_assignments.deleteOne,
        updateOne: session.api.managed_content_record_assignments.updateOne,
    }, { ...options });
};
exports.useManagedContentRecordAssignments = useManagedContentRecordAssignments;
const useForums = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('forums', useTypedSelector(s => s.forums), session, forumsSlice, {
        loadQuery: session.api.forums.getSome,
        findOne: session.api.forums.getOne,
        findByIds: session.api.forums.getByIds,
        addOne: session.api.forums.createOne,
        addSome: session.api.forums.createSome,
        deleteOne: session.api.forums.deleteOne,
        updateOne: session.api.forums.updateOne,
    }, { ...options });
};
exports.useForums = useForums;
const useForumPosts = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('forum_posts', useTypedSelector(s => s.forum_posts), session, forumPostsSlice, {
        loadQuery: session.api.forum_posts.getSome,
        findOne: session.api.forum_posts.getOne,
        findByIds: session.api.forum_posts.getByIds,
        addOne: session.api.forum_posts.createOne,
        addSome: session.api.forum_posts.createSome,
        deleteOne: session.api.forum_posts.deleteOne,
        updateOne: session.api.forum_posts.updateOne,
    }, { ...options });
};
exports.useForumPosts = useForumPosts;
const usePostComments = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('post_comments', useTypedSelector(s => s.post_comments), session, postCommentsSlice, {
        loadQuery: session.api.post_comments.getSome,
        findOne: session.api.post_comments.getOne,
        findByIds: session.api.post_comments.getByIds,
        addOne: session.api.post_comments.createOne,
        addSome: session.api.post_comments.createSome,
        deleteOne: session.api.post_comments.deleteOne,
        updateOne: session.api.post_comments.updateOne,
    }, { ...options });
};
exports.usePostComments = usePostComments;
const usePostLikes = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('post_likes', useTypedSelector(s => s.post_likes), session, postLikesSlice, {
        loadQuery: session.api.post_likes.getSome,
        findOne: session.api.post_likes.getOne,
        findByIds: session.api.post_likes.getByIds,
        addOne: session.api.post_likes.createOne,
        addSome: session.api.post_likes.createSome,
        deleteOne: session.api.post_likes.deleteOne,
        updateOne: session.api.post_likes.updateOne,
    }, { ...options });
};
exports.usePostLikes = usePostLikes;
const useCommentLikes = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('comment_likes', useTypedSelector(s => s.comment_likes), session, commentLikesSlice, {
        loadQuery: session.api.comment_likes.getSome,
        findOne: session.api.comment_likes.getOne,
        findByIds: session.api.comment_likes.getByIds,
        addOne: session.api.comment_likes.createOne,
        addSome: session.api.comment_likes.createSome,
        deleteOne: session.api.comment_likes.deleteOne,
        updateOne: session.api.comment_likes.updateOne,
    }, { ...options });
};
exports.useCommentLikes = useCommentLikes;
const useCalendarEventRSVPs = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('calendar_event_RSVPs', useTypedSelector(s => s.calendar_event_RSVPs), session, calendarEventRSVPsSlice, {
        loadQuery: session.api.calendar_event_RSVPs.getSome,
        findOne: session.api.calendar_event_RSVPs.getOne,
        findByIds: session.api.calendar_event_RSVPs.getByIds,
        addOne: session.api.calendar_event_RSVPs.createOne,
        addSome: session.api.calendar_event_RSVPs.createSome,
        deleteOne: session.api.calendar_event_RSVPs.deleteOne,
        updateOne: session.api.calendar_event_RSVPs.updateOne,
    }, { ...options });
};
exports.useCalendarEventRSVPs = useCalendarEventRSVPs;
const useRoleBasedAccessPermissions = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('role_based_access_permissions', useTypedSelector(s => s.role_based_access_permissions), session, roleBasedAccessPermissionsSlice, {
        loadQuery: session.api.role_based_access_permissions.getSome,
        findOne: session.api.role_based_access_permissions.getOne,
        findByIds: session.api.role_based_access_permissions.getByIds,
        addOne: session.api.role_based_access_permissions.createOne,
        addSome: session.api.role_based_access_permissions.createSome,
        deleteOne: session.api.role_based_access_permissions.deleteOne,
        updateOne: session.api.role_based_access_permissions.updateOne,
    }, 
    // @ts-ignore
    { ...options });
};
exports.useRoleBasedAccessPermissions = useRoleBasedAccessPermissions;
const useTicketThreads = (options = {}) => {
    var _a;
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('ticket_threads', useTypedSelector(s => s.ticket_threads), session, ticketThreadsSlice, {
        loadQuery: session.api.ticket_threads.getSome,
        findOne: session.api.ticket_threads.getOne,
        findByIds: session.api.ticket_threads.getByIds,
        addOne: session.api.ticket_threads.createOne,
        addSome: session.api.ticket_threads.createSome,
        deleteOne: session.api.ticket_threads.deleteOne,
        updateOne: session.api.ticket_threads.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !session.userInfo.ticketThreadsEnabled,
    });
};
exports.useTicketThreads = useTicketThreads;
const useTicketThreadComments = (options = {}) => {
    var _a;
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('ticket_thread_comments', useTypedSelector(s => s.ticket_thread_comments), session, ticketThreadCommentsSlice, {
        loadQuery: session.api.ticket_thread_comments.getSome,
        findOne: session.api.ticket_thread_comments.getOne,
        findByIds: session.api.ticket_thread_comments.getByIds,
        addOne: session.api.ticket_thread_comments.createOne,
        addSome: session.api.ticket_thread_comments.createSome,
        deleteOne: session.api.ticket_thread_comments.deleteOne,
        updateOne: session.api.ticket_thread_comments.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !session.userInfo.ticketThreadsEnabled,
    });
};
exports.useTicketThreadComments = useTicketThreadComments;
const useSuperbills = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('superbills', useTypedSelector(s => s.superbills), session, superbillsSlice, {
        loadQuery: session.api.superbills.getSome,
        findOne: session.api.superbills.getOne,
        findByIds: session.api.superbills.getByIds,
        addOne: session.api.superbills.createOne,
        addSome: session.api.superbills.createSome,
        deleteOne: session.api.superbills.deleteOne,
        updateOne: session.api.superbills.updateOne,
    }, { ...options });
};
exports.useSuperbills = useSuperbills;
const useSuperbillProviders = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('superbill_providers', useTypedSelector(s => s.superbill_providers), session, superbillProvidersSlice, {
        loadQuery: session.api.superbill_providers.getSome,
        findOne: session.api.superbill_providers.getOne,
        findByIds: session.api.superbill_providers.getByIds,
        addOne: session.api.superbill_providers.createOne,
        addSome: session.api.superbill_providers.createSome,
        deleteOne: session.api.superbill_providers.deleteOne,
        updateOne: session.api.superbill_providers.updateOne,
    }, { ...options });
};
exports.useSuperbillProviders = useSuperbillProviders;
const useTableViews = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('table_views', useTypedSelector(s => s.table_views), session, tableViewsSlice, {
        loadQuery: session.api.table_views.getSome,
        findOne: session.api.table_views.getOne,
        findByIds: session.api.table_views.getByIds,
        addOne: session.api.table_views.createOne,
        addSome: session.api.table_views.createSome,
        deleteOne: session.api.table_views.deleteOne,
        updateOne: session.api.table_views.updateOne,
    }, { ...options });
};
exports.useTableViews = useTableViews;
const useEmailSyncDenials = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('email_sync_denials', useTypedSelector(s => s.email_sync_denials), session, emailSyncDenialsSlice, {
        loadQuery: session.api.email_sync_denials.getSome,
        findOne: session.api.email_sync_denials.getOne,
        findByIds: session.api.email_sync_denials.getByIds,
        addOne: session.api.email_sync_denials.createOne,
        addSome: session.api.email_sync_denials.createSome,
        deleteOne: session.api.email_sync_denials.deleteOne,
        updateOne: session.api.email_sync_denials.updateOne,
    }, { ...options });
};
exports.useEmailSyncDenials = useEmailSyncDenials;
const usePhoneCalls = (options = {}) => {
    var _a;
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('phone_calls', useTypedSelector(s => s.phone_calls), session, phoneCallsSlice, {
        loadQuery: session.api.phone_calls.getSome,
        findOne: session.api.phone_calls.getOne,
        findByIds: session.api.phone_calls.getByIds,
        addOne: session.api.phone_calls.createOne,
        addSome: session.api.phone_calls.createSome,
        deleteOne: session.api.phone_calls.deleteOne,
        updateOne: session.api.phone_calls.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !(session.userInfo.orgTwilioNumber || session.userInfo.twilioNumber)
    });
};
exports.usePhoneCalls = usePhoneCalls;
const useOrganizations = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('organizations', useTypedSelector(s => s.organizations), session, organizationsSlice, {
        loadQuery: session.api.organizations.getSome,
        findOne: session.api.organizations.getOne,
        findByIds: session.api.organizations.getByIds,
        // addOne: session.api.organizations.createOne,
        // addSome: session.api.organizations.createSome,
        deleteOne: session.api.organizations.deleteOne,
        updateOne: session.api.organizations.updateOne,
    }, { ...options });
};
exports.useOrganizations = useOrganizations;
const useOrganization = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    const [organizationsLoading, actions] = (0, exports.useOrganizations)(options);
    return [
        {
            status: organizationsLoading.status,
            value: ((0, loading_1.value_is_loaded)(organizationsLoading)
                ? organizationsLoading.value.find(o => (0, utilities_1.matches_organization)(session.userInfo, o))
                : undefined)
        },
        actions,
    ];
};
exports.useOrganization = useOrganization;
const useIntegrations = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('integrations', useTypedSelector(s => s.integrations), session, integrationsSlice, {
        loadQuery: session.api.integrations.getSome,
        findOne: session.api.integrations.getOne,
        findByIds: session.api.integrations.getByIds,
        addOne: session.api.integrations.createOne,
        addSome: session.api.integrations.createSome,
        deleteOne: session.api.integrations.deleteOne,
        updateOne: session.api.integrations.updateOne,
    }, { ...options });
};
exports.useIntegrations = useIntegrations;
const useRedactedIntegrations = () => {
    const session = (0, index_1.useSession)();
    const [loadingState, setLoadingState] = (0, react_1.useState)({ status: types_utilities_1.LoadingStatus.Fetching, value: [] });
    const fetchedRef = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (fetchedRef.current)
            return;
        fetchedRef.current = true;
        let cancelled = false;
        session.api.integrations.load_redacted({})
            .then((result) => {
            if (!cancelled)
                setLoadingState({ status: types_utilities_1.LoadingStatus.Loaded, value: result.integrations });
        })
            .catch((err) => {
            if (!cancelled)
                setLoadingState({ status: types_utilities_1.LoadingStatus.Error, value: err });
        });
        return () => { cancelled = true; };
    }, [session]);
    const updateIntegration = (0, react_1.useCallback)(async (id, updates) => {
        const result = await session.api.integrations.update_settings({ id, updates });
        setLoadingState((prev) => {
            if (prev.status !== types_utilities_1.LoadingStatus.Loaded)
                return prev;
            return {
                ...prev,
                value: prev.value.map((i) => i.id === id ? { ...i, ...result.integration } : i),
            };
        });
    }, [session]);
    return [
        loadingState,
        { updateIntegration },
    ];
};
exports.useRedactedIntegrations = useRedactedIntegrations;
const usePortalCustomizations = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('portal_customizations', useTypedSelector(s => s.portal_customizations), session, portalCustomizationsSlice, {
        loadQuery: session.api.portal_customizations.getSome,
        findOne: session.api.portal_customizations.getOne,
        findByIds: session.api.portal_customizations.getByIds,
        addOne: session.api.portal_customizations.createOne,
        addSome: session.api.portal_customizations.createSome,
        deleteOne: session.api.portal_customizations.deleteOne,
        updateOne: session.api.portal_customizations.updateOne,
    }, { ...options });
};
exports.usePortalCustomizations = usePortalCustomizations;
const useCarePlans = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('care_plans', useTypedSelector(s => s.care_plans), session, carePlansSlice, {
        loadQuery: session.api.care_plans.getSome,
        findOne: session.api.care_plans.getOne,
        findByIds: session.api.care_plans.getByIds,
        addOne: session.api.care_plans.createOne,
        addSome: session.api.care_plans.createSome,
        deleteOne: session.api.care_plans.deleteOne,
        updateOne: session.api.care_plans.updateOne,
    }, { ...options });
};
exports.useCarePlans = useCarePlans;
const useEnduserTasks = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('enduser_tasks', useTypedSelector(s => s.enduser_tasks), session, enduserTasksSlice, {
        loadQuery: session.api.enduser_tasks.getSome,
        findOne: session.api.enduser_tasks.getOne,
        findByIds: session.api.enduser_tasks.getByIds,
        addOne: session.api.enduser_tasks.createOne,
        addSome: session.api.enduser_tasks.createSome,
        deleteOne: session.api.enduser_tasks.deleteOne,
        updateOne: session.api.enduser_tasks.updateOne,
    }, { ...options });
};
exports.useEnduserTasks = useEnduserTasks;
const useCalendarEventTemplates = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('calendar_event_templates', useTypedSelector(s => s.calendar_event_templates), session, calendarEventTemplatesSlice, {
        loadQuery: session.api.calendar_event_templates.getSome,
        findOne: session.api.calendar_event_templates.getOne,
        findByIds: session.api.calendar_event_templates.getByIds,
        addOne: session.api.calendar_event_templates.createOne,
        addSome: session.api.calendar_event_templates.createSome,
        deleteOne: session.api.calendar_event_templates.deleteOne,
        updateOne: session.api.calendar_event_templates.updateOne,
    }, { ...options });
};
exports.useCalendarEventTemplates = useCalendarEventTemplates;
const useAppointmentBookingPages = (options = {}) => {
    const session = (0, index_1.useResolvedSession)(); // enduser should be able to load for self-scheduling
    return (0, exports.useListStateHook)('appointment_booking_pages', useTypedSelector(s => s.appointment_booking_pages), session, appointmentBookingPagesSlice, {
        loadQuery: session.api.appointment_booking_pages.getSome,
        findOne: session.api.appointment_booking_pages.getOne,
        findByIds: session.api.appointment_booking_pages.getByIds,
        addOne: session.api.appointment_booking_pages.createOne,
        addSome: session.api.appointment_booking_pages.createSome,
        deleteOne: session.api.appointment_booking_pages.deleteOne,
        updateOne: session.api.appointment_booking_pages.updateOne,
    }, { ...options });
};
exports.useAppointmentBookingPages = useAppointmentBookingPages;
const useEnduserViews = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('enduser_views', useTypedSelector(s => s.enduser_views), session, enduserViewsSlice, {
        loadQuery: session.api.enduser_views.getSome,
        findOne: session.api.enduser_views.getOne,
        findByIds: session.api.enduser_views.getByIds,
        addOne: session.api.enduser_views.createOne,
        addSome: session.api.enduser_views.createSome,
        deleteOne: session.api.enduser_views.deleteOne,
        updateOne: session.api.enduser_views.updateOne,
    }, { ...options });
};
exports.useEnduserViews = useEnduserViews;
const useBackgroundErrors = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('background_errors', useTypedSelector(s => s.background_errors), session, backgroundErrorsSlice, {
        loadQuery: session.api.background_errors.getSome,
        findOne: session.api.background_errors.getOne,
        findByIds: session.api.background_errors.getByIds,
        addOne: session.api.background_errors.createOne,
        addSome: session.api.background_errors.createSome,
        deleteOne: session.api.background_errors.deleteOne,
        updateOne: session.api.background_errors.updateOne,
    }, { ...options });
};
exports.useBackgroundErrors = useBackgroundErrors;
const useAppointmentLocations = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('appointment_locations', useTypedSelector(s => s.appointment_locations), session, appointmentLocationsSlice, {
        loadQuery: session.api.appointment_locations.getSome,
        findOne: session.api.appointment_locations.getOne,
        findByIds: session.api.appointment_locations.getByIds,
        addOne: session.api.appointment_locations.createOne,
        addSome: session.api.appointment_locations.createSome,
        deleteOne: session.api.appointment_locations.deleteOne,
        updateOne: session.api.appointment_locations.updateOne,
    }, { ...options });
};
exports.useAppointmentLocations = useAppointmentLocations;
const useDatabases = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('databases', useTypedSelector(s => s.databases), session, databasesSlice, {
        loadQuery: session.api.databases.getSome,
        findOne: session.api.databases.getOne,
        findByIds: session.api.databases.getByIds,
        addOne: session.api.databases.createOne,
        addSome: session.api.databases.createSome,
        deleteOne: session.api.databases.deleteOne,
        updateOne: session.api.databases.updateOne,
    }, { ...options });
};
exports.useDatabases = useDatabases;
const useDatabaseRecords = (options = {}) => {
    var _a;
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('database_records', useTypedSelector(s => s.database_records), session, databaseRecordsSlice, {
        loadQuery: (((_a = options.loadFilter) === null || _a === void 0 ? void 0 : _a.databaseId)
            ? session.api.database_records.getSome
            : undefined),
        findOne: session.api.database_records.getOne,
        findByIds: session.api.database_records.getByIds,
        addOne: session.api.database_records.createOne,
        addSome: session.api.database_records.createSome,
        deleteOne: session.api.database_records.deleteOne,
        updateOne: session.api.database_records.updateOne,
    }, { ...options });
};
exports.useDatabaseRecords = useDatabaseRecords;
const useProducts = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('products', useTypedSelector(s => s.products), session, productsSlice, {
        loadQuery: session.api.products.getSome,
        findOne: session.api.products.getOne,
        findByIds: session.api.products.getByIds,
        addOne: session.api.products.createOne,
        addSome: session.api.products.createSome,
        deleteOne: session.api.products.deleteOne,
        updateOne: session.api.products.updateOne,
    }, {
        ...options,
    });
};
exports.useProducts = useProducts;
const usePurchases = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('purchases', useTypedSelector(s => s.purchases), session, purchasesSlice, {
        loadQuery: session.api.purchases.getSome,
        findOne: session.api.purchases.getOne,
        findByIds: session.api.purchases.getByIds,
        addOne: session.api.purchases.createOne,
        addSome: session.api.purchases.createSome,
        deleteOne: session.api.purchases.deleteOne,
        updateOne: session.api.purchases.updateOne,
    }, {
        ...options,
    });
};
exports.usePurchases = usePurchases;
const usePurchaseCredits = (options = {}) => {
    const session = (0, index_1.useResolvedSession)();
    return (0, exports.useListStateHook)('purchase_credits', useTypedSelector(s => s.purchase_credits), session, purchaseCreditsSlice, {
        loadQuery: session.api.purchase_credits.getSome,
        findOne: session.api.purchase_credits.getOne,
        findByIds: session.api.purchase_credits.getByIds,
        addOne: session.api.purchase_credits.createOne,
        addSome: session.api.purchase_credits.createSome,
        deleteOne: session.api.purchase_credits.deleteOne,
        updateOne: session.api.purchase_credits.updateOne,
    }, {
        ...options,
    });
};
exports.usePurchaseCredits = usePurchaseCredits;
const useBlockedPhones = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('blocked_phones', useTypedSelector(s => s.blocked_phones), session, blockedPhonesSlice, {
        loadQuery: session.api.blocked_phones.getSome,
        findOne: session.api.blocked_phones.getOne,
        findByIds: session.api.blocked_phones.getByIds,
        addOne: session.api.blocked_phones.createOne,
        addSome: session.api.blocked_phones.createSome,
        deleteOne: session.api.blocked_phones.deleteOne,
        updateOne: session.api.blocked_phones.updateOne,
    }, {
        ...options,
    });
};
exports.useBlockedPhones = useBlockedPhones;
const usePrescriptionRoutes = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('prescription_routes', useTypedSelector(s => s.prescription_routes), session, prescriptionRoutesSlice, {
        loadQuery: session.api.prescription_routes.getSome,
        findOne: session.api.prescription_routes.getOne,
        findByIds: session.api.prescription_routes.getByIds,
        addOne: session.api.prescription_routes.createOne,
        addSome: session.api.prescription_routes.createSome,
        deleteOne: session.api.prescription_routes.deleteOne,
        updateOne: session.api.prescription_routes.updateOne,
    }, {
        ...options,
    });
};
exports.usePrescriptionRoutes = usePrescriptionRoutes;
const useCalendarEventsForUser = (options = {}) => {
    const session = (0, index_1.useSession)();
    const loadedRef = (0, react_1.useRef)({});
    const fetchEvents = react_1.default.useCallback(async (calledOptions) => {
        var _a, _b, _c, _d, _e;
        return (await session.api.calendar_events.get_events_for_user({
            userId: (_b = (_a = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.userId) !== null && _a !== void 0 ? _a : options === null || options === void 0 ? void 0 : options.userId) !== null && _b !== void 0 ? _b : session.userInfo.id,
            userIds: calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.userIds,
            limit: (_c = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.limit) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.limit,
            from: (_e = (_d = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.from) !== null && _d !== void 0 ? _d : options === null || options === void 0 ? void 0 : options.from) !== null && _e !== void 0 ? _e : new Date(),
        })).events.filter((e) => e.title !== '[Tellescope Event Placeholder]');
    }, [options, session]);
    const [eventsLoading, { addLocalElements, filtered }] = (0, exports.useCalendarEvents)();
    const loadEvents = (0, react_1.useCallback)(async (options) => {
        const key = JSON.stringify(options !== null && options !== void 0 ? options : {});
        if (loadedRef.current[key])
            return;
        loadedRef.current[key] = Date.now();
        const load = (from) => (console.log('Loading events from', from, 'to', options === null || options === void 0 ? void 0 : options.to),
            fetchEvents({ ...options, from })
                .then(es => addLocalElements(es, { replaceIfMatch: true }))
                .catch(console.error));
        let i = 0;
        let from = options === null || options === void 0 ? void 0 : options.from;
        while (i < 10) {
            i++;
            const loaded = await load(from);
            const to = options === null || options === void 0 ? void 0 : options.to;
            if (!to) {
                break;
            }
            if (!loaded) {
                break;
            }
            if (loaded.length === 0) {
                break;
            }
            if ((options === null || options === void 0 ? void 0 : options.limit) && loaded.length < (options === null || options === void 0 ? void 0 : options.limit)) {
                break;
            }
            // default limit on backend is 500 per user included, so this is a very safe default
            if (!(options === null || options === void 0 ? void 0 : options.limit) && loaded.length < 100) {
                break;
            }
            if (loaded.find(e => new Date(e.startTimeInMS).getTime() > to.getTime())) {
                break;
            }
            // else continue to loop (up to 10 times) until we find events after the to date
            from = new Date(Math.max(...loaded.map(e => e.startTimeInMS)));
        }
    }, [session, loadedRef, fetchEvents, addLocalElements]);
    return [eventsLoading, { loadEvents, filtered }];
};
exports.useCalendarEventsForUser = useCalendarEventsForUser;
const useWaitlists = (options = {}) => {
    const session = (0, index_1.useSession)();
    return (0, exports.useListStateHook)('waitlists', useTypedSelector(s => s.waitlists), session, waitlistsSlice, {
        loadQuery: session.api.waitlists.getSome,
        findOne: session.api.waitlists.getOne,
        findByIds: session.api.waitlists.getByIds,
        addOne: session.api.waitlists.createOne,
        addSome: session.api.waitlists.createSome,
        deleteOne: session.api.waitlists.deleteOne,
        updateOne: session.api.waitlists.updateOne,
    }, {
        ...options,
    });
};
exports.useWaitlists = useWaitlists;
//# sourceMappingURL=state.js.map