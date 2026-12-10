import { ChangeHandler, FormFieldNode } from "./types";
import { DatabaseRecord, Enduser, Form, FormField, FormResponse } from "@tellescope/types-client";
import { FileBlob } from "@tellescope/types-utilities";
import { CompoundFilter, FormCustomization, FormFieldOptionDetails, FormResponseValue, FormResponseValueAnswer, OrganizationTheme, PreviousFormFieldType } from "@tellescope/types-models";
export declare const language_code_for_legacy_form_language: (value?: string) => string;
export type FormDisplayLanguageOption = {
    code: string;
    label: string;
};
export declare const useFormDisplayLanguage: ({ form, initialLanguage, detectBrowserLanguage, fetchTranslations }: {
    form?: Form;
    initialLanguage?: string;
    detectBrowserLanguage?: boolean;
    fetchTranslations?: (configurationId: string, languageCode: string) => Promise<Record<string, string>>;
}) => {
    languageCode: string;
    setLanguageCode: import("react").Dispatch<import("react").SetStateAction<string | undefined>>;
    formForDisplay: {
        businessId: string;
        updatedAt: Date;
        creator: string;
        organizationIds?: string[];
        sharedWithOrganizations?: string[][];
        originalId?: string;
        id: string;
        numFields: number;
        title: string;
        accessTags?: string[];
        gtmTag?: string;
        sendProductNamesToGTM?: boolean;
        ipAddressCustomField: string;
        archivedAt?: Date | '';
        displayTitle?: string;
        description?: string;
        customSubject?: string;
        customGreeting?: string;
        customSignature?: string;
        allowPublicURL?: boolean;
        intakeEmailRequired?: boolean;
        intakeEmailHidden?: boolean;
        intakePhone?: 'required' | 'optional' | 'hidden';
        intakeDateOfBirth?: 'required' | 'optional' | 'hidden';
        intakeState?: 'required' | 'optional' | 'hidden';
        intakeGender?: 'required' | 'optional' | 'hidden';
        intakeGenderIsSex?: boolean;
        thanksMessage?: string;
        htmlThanksMessage?: string;
        type?: import("@tellescope/types-models").FormType;
        scoring?: import("@tellescope/types-models").FormScoring[];
        realTimeScoring?: boolean;
        externalId?: string;
        ga4measurementId?: string;
        backgroundColor?: string;
        productIds?: string[];
        redirectToBookedAppointmentOnSubmit?: boolean;
        submitRedirectURL?: string;
        publicFormIdRedirect?: string;
        publicShowLanguage?: boolean;
        publicShowDownload?: boolean;
        customization?: FormCustomization;
        disabled?: boolean;
        disableAutomaticIntegrationPush?: boolean;
        customTypeIds?: string[];
        lockResponsesOnSubmission?: boolean;
        tags?: string[];
        translationConfigurations?: {
            language: string;
            configurationId: string;
        }[];
        isNonVisitElationNote?: boolean;
        elationVisitNotePractitionerIds?: string[];
        elationVisitNoteType?: string;
        elationSkipBlankResponses?: boolean;
        canvasId?: string;
        canvasQuestionId?: string;
        syncToOLH?: boolean;
        syncToOLHPartnersAPI?: boolean;
        syncWithResponsesFromFormIds?: string[];
        scoresSync?: {
            score: string;
            externalId: string;
        }[];
        syncEnduserFieldsToEHR?: boolean;
        enduserFieldsSync?: {
            field: string;
            externalId: string;
        }[];
        syncAnswersAsHtml?: boolean;
        syncAddressAsPlainText?: boolean;
        hideAfterUnsubmittedInMS?: number;
        hideUnsubmittedCreatedAtRange?: import("@tellescope/types-models").DateRange;
        hideFromCompose?: boolean;
        hideFromBulkSubmission?: boolean;
        enduserFieldsToAppendForSync?: string[];
        allowPortalSubmission?: boolean;
        allowPortalSubmissionEnduserCondition?: Record<string, any>;
        canvasNoteCoding?: Partial<import("@tellescope/types-models").CanvasCoding>;
        syncToCanvasAsDataImport?: boolean;
        matchCareTeamTagsForCanvasPractitionerResolution?: import("@tellescope/types-models").ListOfStringsWithQualifier;
        dontSyncToCanvasOnSubmission?: boolean;
        dontAssociateCanvasResponsesWithAppointments?: boolean;
        belugaVisitType?: string;
        belugaVerificationId?: string;
        belugaPharmacyMappings?: import("@tellescope/types-models").BelugaPharmacyMapping[];
        belugaCombineMatchingPharmacyMappings?: boolean;
        showByUserTags?: string[];
        version?: 'v1' | 'v2';
        mdiCaseOfferings?: {
            offering_id: string;
            conditions?: CompoundFilter<string>;
        }[];
        autoMergeOnSubmission?: boolean;
        aiSummaryConfiguration?: import("@tellescope/types-models").AISummaryConfiguration;
        responseAISummaryConfiguration?: import("@tellescope/types-models").AISummaryConfiguration;
        procedureCodes?: import("@tellescope/types-models").FormResponseProcedureCode[];
        diagnosisCodes?: import("@tellescope/types-models").FormResponseDiagnosisCode[];
        createdAt: Date;
        language: string;
        dynamicTranslations: Record<string, string> | undefined;
    } | undefined;
    languageOptions: FormDisplayLanguageOption[];
};
export declare const dateFromOffsetMs: (offsetMs: number) => Date;
export declare const useFlattenedTree: (root?: FormFieldNode) => (import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[];
export declare const useNodeInTree: (root: FormFieldNode, nodeId: string) => FormFieldNode | undefined;
type BasicEdge = {
    source: string;
    target: string;
};
export declare const loopDetected: (edges: (BasicEdge & {
    id: string;
})[], startId: string, endId: string) => boolean;
export declare const default_label_for_compound_logic: (f: CompoundFilter<string>) => string;
export declare const COMPOUND_LOGIC_LABEL_SENTINEL = "___compound___";
export declare const useGraphForFormFields: (fields: FormField[]) => {
    nodes: (import("@tellescope/types-models").FormField & {
        id: string;
        createdAt: Date;
    })[];
    edges: {
        id: string;
        source: string;
        target: string;
        type: PreviousFormFieldType;
        label?: React.ReactNode;
    }[];
};
export declare const useTreeForFormFields: (_fields: FormField[]) => FormFieldNode;
export type NextFieldLogicOptions = {
    urlLogicValue?: string;
    dateOfBirth?: string;
    gender?: string;
    state?: string;
    form?: Form;
    activeResponses?: FormResponseValue[];
};
export declare const getNextField: (activeField: FormFieldNode, currentValue: Response, responses: FormResponseValue[], options?: NextFieldLogicOptions) => import("@tellescope/types-utilities").TreeNode<import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
}> | undefined;
/**
 * The display copy of a field: the raw field, with only its three text strings taken from the
 * templated response produced by useTellescopeForm's templatedResponses memo.
 *
 * Only the text is taken. `response.field` is a snapshot captured once in initializeFields and
 * refreshed only when formId changes, so it can be stale for `options`, `type`, `previousFields`,
 * `flowLogic` and the rest — which is exactly why templatedResponses re-resolves the text from the
 * current `fields` array before templating it. The raw field stays authoritative for everything the
 * renderer uses to navigate, validate or pick an input component.
 *
 * Needed wherever a renderer reaches into the raw `fields` array instead of rendering the hook's
 * templated `activeField`: Question Group children and the single-page field list. Without it,
 * {{form_response.score.*}} and {{enduser.*}} render literally in those two layouts, and dynamic
 * translations do not apply to them.
 */
export declare const field_with_templated_text: (field: FormField, response?: Response) => FormField;
export declare const useListForFormFields: (fields: FormField[], responses: Response[], options?: {
    dateOfBirth?: string;
    urlLogicValue?: string;
    gender?: string;
    form?: Form;
}) => (import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[];
export declare const useLoadTreeForFormFields: (formId: string) => FormFieldNode | undefined;
export declare const useFieldsForForm: (formId?: string) => import("@tellescope/types-utilities").LoadedData<(import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[]>;
export type SubmitStatus = 'uploading-files' | 'submitting' | undefined;
interface UseTellescopeFormOptions {
    enduserId: string;
    accessCode: string;
    automationStepId?: string;
    form?: Form;
    fields: FormField[];
    existingResponses?: (FormResponseValue & {
        isPrepopulatedFromEnduserField?: boolean;
    })[];
    formResponseId?: string;
    isInternalNote?: boolean;
    formTitle?: string;
    customization?: FormCustomization;
    startingFieldId?: string;
    ga4measurementId?: string;
    submitRedirectURL?: string;
    rootResponseId?: string;
    parentResponseId?: string;
    carePlanId?: string;
    calendarEventId?: string;
    context?: string;
    urlLogicValue?: string;
    enduser?: Partial<Enduser>;
    isPublicForm?: boolean;
    dontAutoadvance?: boolean;
    groupId?: string;
    groupInstance?: string;
    groupPosition?: number;
    getEnduserAISummary?: () => string | undefined;
    viewedInLanguage?: string;
    dynamicTranslations?: Record<string, string>;
}
export declare const WithOrganizationTheme: ({ businessId, organizationIds, children }: {
    children: React.ReactNode;
    businessId?: string;
    organizationIds?: string[];
}) => JSX.Element;
export declare const useOrganizationTheme: () => OrganizationTheme;
/** @deprecated Use is_valid_mm_dd_yyyy from @tellescope/validation instead — it validates days-in-month and leap years */
export declare const isDateString: (_s?: string) => boolean;
export type Response = FormResponseValue & {
    touched: boolean;
    includeInSubmit: boolean;
    field: FormField;
};
export type FileResponse = {
    fieldId: string;
    fieldTitle: string;
    blobs?: FileBlob[];
};
export declare const useTellescopeForm: ({ dontAutoadvance, isPublicForm, form, urlLogicValue, customization, carePlanId, calendarEventId, context, ga4measurementId, rootResponseId, parentResponseId, accessCode, existingResponses, automationStepId, enduserId, formResponseId, fields, isInternalNote, formTitle, submitRedirectURL, enduser, groupId, groupInstance, groupPosition, startingFieldId, getEnduserAISummary, viewedInLanguage, dynamicTranslations }: UseTellescopeFormOptions) => {
    enduserId: string;
    formResponseId: string | undefined;
    activeField: FormFieldNode;
    currentValue: {
        fieldId: string;
        answer: FormResponseValueAnswer;
        answerIsHTML?: boolean;
        externalId?: string;
        sharedWithEnduser?: boolean;
        isCalledOut?: boolean;
        disabled?: boolean;
        isHighlightedOnTimeline?: boolean;
        computedValueKey?: 'Height' | 'Weight' | 'Date of Birth' | "Gender" | "State";
        intakeField?: string;
        openLoopCodings?: import("@tellescope/types-models").CanvasCoding[];
        openLoopValueType?: 'integer' | 'decimal';
        touched: boolean;
        includeInSubmit: boolean;
        fieldTitle: string;
        fieldDescription: string;
        fieldHtmlDescription: string;
        field: {
            businessId: string;
            updatedAt: Date;
            creator: string;
            organizationIds?: string[];
            sharedWithOrganizations?: string[][];
            originalId?: string;
            id: string;
            formId: string;
            type: import("@tellescope/types-models").FormFieldType;
            previousFields: import("@tellescope/types-models").PreviousFormField[];
            internalNote?: string;
            placeholder?: string;
            isOptional?: boolean;
            fullZIP?: boolean;
            headerText?: string;
            options?: import("@tellescope/types-models").FormFieldOptions;
            settings?: {
                [key: string]: string | number | boolean | string[];
            };
            intakeField?: string | null;
            flowchartUI?: import("@tellescope/types-models").FlowchartUI;
            isInGroup?: boolean;
            externalId?: string;
            sharedWithEnduser?: boolean;
            prepopulateFromFields?: boolean;
            disabledWhenPrepopulated?: boolean;
            calloutConditions?: import("@tellescope/types-models").FormFieldCalloutCondition[];
            mdiImportantValues?: string[];
            mdiCriticalValues?: string[];
            mdiIgnore?: boolean;
            feedback?: import("@tellescope/types-models").FormFieldFeedback[];
            highlightOnTimeline?: boolean;
            prepopulateFromDatabase?: {
                databaseId?: string;
                field?: string;
                overwrite?: boolean;
            };
            titleFontSize?: number;
            groupShowCondition: Record<string, any>;
            createdAt: Date;
            title: string;
            description: string;
            htmlDescription: string;
        };
    } | undefined;
    currentFileValue: FileResponse | undefined;
    getResponsesWithQuestionGroupAnswers: (responsesToSubmit: Response[]) => Response[];
    fields: (import("@tellescope/types-models").FormField & {
        id: string;
        createdAt: Date;
    })[];
    responses: {
        fieldId: string;
        answer: FormResponseValueAnswer;
        answerIsHTML?: boolean;
        externalId?: string;
        sharedWithEnduser?: boolean;
        isCalledOut?: boolean;
        disabled?: boolean;
        isHighlightedOnTimeline?: boolean;
        computedValueKey?: 'Height' | 'Weight' | 'Date of Birth' | "Gender" | "State";
        intakeField?: string;
        openLoopCodings?: import("@tellescope/types-models").CanvasCoding[];
        openLoopValueType?: 'integer' | 'decimal';
        touched: boolean;
        includeInSubmit: boolean;
        fieldTitle: string;
        fieldDescription: string;
        fieldHtmlDescription: string;
        field: {
            businessId: string;
            updatedAt: Date;
            creator: string;
            organizationIds?: string[];
            sharedWithOrganizations?: string[][];
            originalId?: string;
            id: string;
            formId: string;
            type: import("@tellescope/types-models").FormFieldType;
            previousFields: import("@tellescope/types-models").PreviousFormField[];
            internalNote?: string;
            placeholder?: string;
            isOptional?: boolean;
            fullZIP?: boolean;
            headerText?: string;
            options?: import("@tellescope/types-models").FormFieldOptions;
            settings?: {
                [key: string]: string | number | boolean | string[];
            };
            intakeField?: string | null;
            flowchartUI?: import("@tellescope/types-models").FlowchartUI;
            isInGroup?: boolean;
            externalId?: string;
            sharedWithEnduser?: boolean;
            prepopulateFromFields?: boolean;
            disabledWhenPrepopulated?: boolean;
            calloutConditions?: import("@tellescope/types-models").FormFieldCalloutCondition[];
            mdiImportantValues?: string[];
            mdiCriticalValues?: string[];
            mdiIgnore?: boolean;
            feedback?: import("@tellescope/types-models").FormFieldFeedback[];
            highlightOnTimeline?: boolean;
            prepopulateFromDatabase?: {
                databaseId?: string;
                field?: string;
                overwrite?: boolean;
            };
            titleFontSize?: number;
            groupShowCondition: Record<string, any>;
            createdAt: Date;
            title: string;
            description: string;
            htmlDescription: string;
        };
    }[];
    selectedFiles: FileResponse[];
    onFieldChange: ChangeHandler<any>;
    onAddFile: (blobs?: FileBlob | FileBlob[], fieldId?: any) => void;
    isNextDisabled: () => boolean;
    isPreviousDisabled: () => boolean;
    goToPreviousField: () => void;
    goToNextField: (answer: FormResponseValue['answer'] | undefined) => void;
    submit: (options?: {
        onPreRedirect?: () => void;
        onFileUploadsDone?: () => void;
        onSuccess?: (r: FormResponse) => void;
        includedFieldIds?: string[];
        otherEnduserIds?: string[];
        onBulkErrors?: (errors: {
            enduserId: string;
            message: string;
        }[]) => void;
    }) => Promise<void>;
    showSubmit: boolean;
    submitErrorMessage: string;
    submittingStatus: SubmitStatus;
    validateField: (field: FormField) => any;
    validateResponsesForFields: (_fields?: any) => any;
    validateCurrentField: () => any;
    existingResponses: (FormResponseValue & {
        isPrepopulatedFromEnduserField?: boolean;
    })[] | undefined;
    repeats: Record<string, string | number>;
    setRepeats: import("react").Dispatch<import("react").SetStateAction<Record<string, string | number>>>;
    currentPageIndex: number;
    getNumberOfRemainingPages: (field?: FormField, explored?: string[]) => number;
    setCustomerId: import("react").Dispatch<import("react").SetStateAction<string | undefined>>;
    customization: FormCustomization | undefined;
    handleDatabaseSelect: (databaseRecords: Pick<DatabaseRecord, "values" | "databaseId">[]) => void;
    logicOptions: NextFieldLogicOptions;
    uploadingFiles: {
        fieldId: string;
    }[];
    setUploadingFiles: import("react").Dispatch<import("react").SetStateAction<{
        fieldId: string;
    }[]>>;
    handleFileUpload: (blob: FileBlob, fieldId: string) => Promise<void>;
    isAutoAdvancing: boolean;
    cancelPendingAutoAdvance: () => void;
    lastNavigationDirectionRef: import("react").MutableRefObject<"backward" | "forward" | null>;
    setBookedAppointmentJoinLink: (link: string) => void;
};
/**
 * Hook for conditional visibility of multiple choice options.
 * Computes visible choices based on showCondition and provides an onChange wrapper
 * that auto-filters hidden choices from selections (event-driven, not useEffect).
 */
export declare const useConditionalChoices: ({ choices, optionDetails, responses, enduser, form, onChange, fieldId, otherString, }: {
    choices?: string[];
    optionDetails?: FormFieldOptionDetails[];
    responses?: Response[];
    enduser?: Partial<Enduser>;
    form?: Form;
    onChange: (value: string[], fieldId: string) => void;
    fieldId: string;
    otherString: string;
}) => {
    visibleChoices: string[];
    handleChange: (newValue: string[], fieldId: string) => void;
};
export {};
//# sourceMappingURL=hooks.d.ts.map