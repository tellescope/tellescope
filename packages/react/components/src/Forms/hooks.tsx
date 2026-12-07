import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { Session } from "@tellescope/sdk"
import { ChangeHandler, FormFieldNode } from "./types"
import { DatabaseRecord, Enduser, Form, FormField, FormResponse } from "@tellescope/types-client"
import { phoneValidator, is_valid_mm_dd_yyyy } from "@tellescope/validation"
import { FileBlob, Indexable } from "@tellescope/types-utilities"
import { CompoundFilter, EnduserRelationship, FormCustomization, FormFieldOptionDetails, FormResponseAnswerAddress, FormResponseAnswerFileValue, FormResponseValue, FormResponseValueAnswer, OrganizationTheme, PreviousFormCompoundLogic, PreviousFormFieldType, Timezone, TIMEZONES } from "@tellescope/types-models"
import { WithTheme, contact_is_valid, initialize_sanitized_ga4, useAddGTMTag, useFileUpload, useFormFields, useFormResponses, useResolvedSession, value_is_loaded } from "../index"
import ReactGA from "react-ga4";

import isEmail from "validator/lib/isEmail"
import { MM_DD_YYYY_to_YYYY_MM_DD, TRANSLATION_LANGUAGES, append_current_utm_params, insurance_relationships_for_field, emit_gtm_event, chargebee_answer_is_confirmed, field_can_autoadvance, getLocalTimezone, get_time_values, get_utm_params, is_object, languageLabelForCode, mm_dd_yyyy, object_is_empty, replace_form_field_template_values, responses_satisfy_conditions, translationLanguageCodeForLanguage, update_local_storage } from "@tellescope/utilities"

// Bridges legacy form-language display names ('English', 'Spanish', 'Español') and raw codes to a
// TranslationLanguageCode, defaulting to English
export const language_code_for_legacy_form_language = (value?: string): string => {
  if (!value) return 'en'
  if (value === 'Español' || value === 'Spanish') return 'es'
  if (TRANSLATION_LANGUAGES.some(l => l.code === value)) return value
  return TRANSLATION_LANGUAGES.find(l => l.label.toLowerCase() === value.trim().toLowerCase())?.code ?? 'en'
}

// Resolves the patient's browser language to a supported translation code. Returns undefined when the
// browser is English, unsupported, or unavailable (SSR / React Native), i.e. "no auto-detection".
const browser_translation_language_code = (): string | undefined => {
  const iso6391 = typeof navigator !== 'undefined' ? navigator.language : undefined
  if (!iso6391) return undefined

  // reuses the shared resolver: strips the region ('es-MX' -> 'es') and checks TRANSLATION_LANGUAGES
  const code = translationLanguageCodeForLanguage({ iso6391 }, { fallback: 'en' })
  return code === 'en' ? undefined : code
}

const resolve_default_language_code = (
  form?: Form, initialLanguage?: string, detectBrowserLanguage?: boolean,
): string => {
  if (initialLanguage) return language_code_for_legacy_form_language(initialLanguage)

  const detected = detectBrowserLanguage !== false ? browser_translation_language_code() : undefined
  // only auto-select a language with a full translation map configured — never the legacy chrome-only
  // Spanish option (publicShowLanguage), which would render a half-translated form
  if (detected && form?.translationConfigurations?.some(t => t.language === detected)) return detected

  return language_code_for_legacy_form_language(form?.language)
}

export type FormDisplayLanguageOption = { code: string, label: string }

// Drives the AI form-translation display language for a form-filling page. The default is resolved in
// priority order: an explicit initialLanguage (?lang= param or a patient's stated preference), then the
// browser's navigator.language when the form has a full translation configured for it, then form.language.
// Lazily loads the translation map for the selected language via the injected fetchTranslations (each surface provides
// its own transport: configurations.getOne for authenticated pages, public_form_details for the
// unauthenticated intake page). The returned formForDisplay carries `dynamicTranslations`, which
// form_display_text_for_language resolves at RENDER TIME ONLY — stored response values, conditional
// logic, and templatedResponses always operate on the original English strings.
export const useFormDisplayLanguage = ({ form, initialLanguage, detectBrowserLanguage, fetchTranslations } : {
  form?: Form,
  initialLanguage?: string, // legacy display name or TranslationLanguageCode
  detectBrowserLanguage?: boolean, // defaults to true, falling back to navigator.language when no initialLanguage
  fetchTranslations?: (configurationId: string, languageCode: string) => Promise<Record<string, string>>,
}) => {
  // Only the patient's explicit toggle is state; the default is derived, so it resolves correctly on the
  // surfaces where `form` loads after mount (the public intake page) with no effect syncing it back.
  // Once the patient picks a language it pins, and no later form/prop change can override it.
  const [selectedLanguageCode, setLanguageCode] = useState<string>()
  const languageCode = useMemo(() => (
    selectedLanguageCode ?? resolve_default_language_code(form, initialLanguage, detectBrowserLanguage)
  ), [selectedLanguageCode, form, initialLanguage, detectBrowserLanguage])
  const [maps, setMaps] = useState({} as Record<string, Record<string, string>>)

  const translationConfigurations = useMemo(() => form?.translationConfigurations ?? [], [form?.translationConfigurations])

  const languageOptions: FormDisplayLanguageOption[] = useMemo(() => {
    const options: FormDisplayLanguageOption[] = [{ code: 'en', label: 'English' }]
    for (const { language } of translationConfigurations) {
      if (language === 'en' || options.some(o => o.code === language)) continue
      options.push({ code: language, label: language === 'es' ? 'Español' : languageLabelForCode(language) })
    }
    // preserve the legacy chrome-only Spanish option when the form shows a selector without a configured map
    if (form?.publicShowLanguage && !options.some(o => o.code === 'es')) {
      options.push({ code: 'es', label: 'Español' })
    }
    return options
  }, [form?.publicShowLanguage, translationConfigurations])

  useEffect(() => {
    if (languageCode === 'en' || maps[languageCode]) return

    const configurationId = translationConfigurations.find(t => t.language === languageCode)?.configurationId
    if (!configurationId || !fetchTranslations) return

    fetchTranslations(configurationId, languageCode)
    .then(map => setMaps(ms => ({ ...ms, [languageCode]: map })))
    .catch(console.error) // missing/unreadable map falls back to English gracefully
  }, [languageCode, maps, translationConfigurations, fetchTranslations])

  // pass as the `form` prop so every form_display_text_for_language call site resolves translations
  const formForDisplay = useMemo(() => (
    form && {
      ...form,
      language: languageOptions.find(o => o.code === languageCode)?.label ?? languageCode,
      dynamicTranslations: languageCode === 'en' ? undefined : maps[languageCode],
    }
  ), [form, languageCode, maps, languageOptions])

  return { languageCode, setLanguageCode, formForDisplay, languageOptions }
}

export const dateFromOffsetMs = (offsetMs: number): Date => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return new Date(d.getTime() + offsetMs)
}

export const useFlattenedTree = (root?: FormFieldNode) => {
  const flat: FormField[] = []

  const processing = [root]
  while (processing.length) {
    const node = processing.pop()
    if (!node) break;

    flat.push(node.value)

    for (const child of node.children ?? []) {
      // continue DFS with unprocessed children
      if (flat.find(e => e.id === child.value.id)) continue
      processing.push(child)
    }
  }

  return flat
}

export const useNodeInTree = (root: FormFieldNode, nodeId: string) => {
  const processed: string[] = [root.value.id]
  const processing = [root]

  while (processing.length) {
    const node = processing.pop()
    if (!node) break;

    if (node.value.id === nodeId) return node

    for (const child of node.children ?? []) {
      // continue DFS with unprocessed children
      if (processed.includes(child.value.id)) continue
      processing.push(child)
      processed.push(child.value.id)
    }
  }

  return undefined
}

type BasicEdge = {
  source: string,
  target: string,
}

// only need to consider a newly added edge if run on every newly added edge
export const loopDetected = (edges: (BasicEdge & { id: string })[], startId: string, endId: string): boolean => {
  const startEdge = edges.find(e => e.source === startId && e.target === endId)

  const processed: string[] = []
  const processing = [startEdge]

  while (processing.length) {
    const edge = processing.pop()
    if (!edge) break;

    if (edge.target === startId) return true

    for (const adjacentEdge of edges.filter(e => e.source === edge.target)) {
      // continue DFS with unprocessed children
      if (processed.includes(adjacentEdge.id)) continue
      processing.push(adjacentEdge)
      processed.push(adjacentEdge.id)
    }
  }
  
  return false
}

export const default_label_for_compound_logic = (f: CompoundFilter<string>): string => {
  try {
    if (f.$and) {
      return `[${f.$and.map(default_label_for_compound_logic).join(' AND ')}]`
    }
    if (f.$or) {
      return `(${f.$or.map(default_label_for_compound_logic).join(' OR ')})`
    }
    if (f.condition) {
      if (typeof f.condition === 'string') return f.condition
      if (typeof f.condition === 'object') {
        const key = Object.keys(f.condition).pop()
        if (!key) return ''
        if (key === '$exists') return ''
  
        const value = f.condition[key]
        if (value && typeof value === 'object') {
          const objectKey = Object.keys(value)[0]
          if (objectKey === '$ne') {
            return `${key} Does Not Equal ${value[objectKey as keyof typeof value]}`
          }
          if (objectKey === '$gt') {
            return `${key} Greater Than ${value[objectKey as keyof typeof value]}`
          }
          if (objectKey === '$lt') {
            return `${key} Less Than ${value[objectKey as keyof typeof value]}`
          }
        }

        if (typeof value !== 'string') return ''
  
        return value
      }
    }
  } catch(err) {
    console.error(err)
    return ''
  }
  

  return ''
}

export const COMPOUND_LOGIC_LABEL_SENTINEL = "___compound___"
export const useGraphForFormFields = (fields: FormField[]) => {
  const edges = [] as {
    id: string,
    source: string,
    target: string,
    type: PreviousFormFieldType,
    label?: React.ReactNode
  }[]

  for (const field of fields) {
    for (const parent of field.previousFields ?? []) {
      if ((parent.info as any).fieldId) {
        edges.push({
          source: (parent.info as any).fieldId,
          target: field.id, 
          type: parent.type,
          id: `${(parent.info as any).fieldId}-${field.id}`,
          label: (
            parent.type === 'previousEquals' 
              ? parent.info.equals // if adding text, make sure that the edge editor is able to remove it first
          : parent.type === 'compoundLogic'
              ? (parent.info.label || default_label_for_compound_logic(parent.info.condition)) // 'Advanced Logic')
              : "Default"
          ),
        })
      }
    }
  }

  return {
    nodes: ( // important that this is a copy, filter achieves this
      fields.filter(f => !(
        (
          f.isInGroup
          && fields.find(p => p.options?.subFields?.find(s => s.id === f.id))
        )
        // "Copy Field" inside a Question Group used to create the copy without isInGroup, leaving it
        // both in the group and as a disconnected box. Hide such a copy only while it is unwired
        // (no incoming or outgoing logic), so no live logic disappears from the flowchart.
        // Only a Question Group parent counts: options.subFields survives a change of type.
        || (
          !f.isInGroup
          && (f.previousFields ?? []).length === 0
          && fields.find(p => p.type === 'Question Group' && p.options?.subFields?.find(s => s.id === f.id))
          && !fields.find(c => (c.previousFields ?? []).find(pf => (pf.info as any)?.fieldId === f.id))
        )
      ))
    ),
    edges 
  }
}

export const useTreeForFormFields = (_fields: FormField[]) => {
  // ensure all fields actually belong to the same form
  const fields = _fields.filter(f => f.formId === _fields[0].formId)

  const nodesForId = {} as Indexable<FormFieldNode>
  for (const step of fields) {
    nodesForId[step.id] = {
      value: step,
      children: [],
    }
  }

  for (const parentId in nodesForId) {
    const parent = nodesForId[parentId]

    for (const childId in nodesForId) {
      if (childId === parentId) continue
      const child = nodesForId[childId]

      if ((child.value.previousFields ?? []).find(p => (p.info as any)?.fieldId === parentId)) {
        parent.children.push(child)
      }
    }
  }

  // find and return root
  return nodesForId[fields.find(s => (s.previousFields ?? []).find(p => p.type === 'root'))?.id ?? '']
}

export type NextFieldLogicOptions = {
  urlLogicValue?: string,
  dateOfBirth?: string,
  gender?: string,
  state?: string,
  form?: Form,
  activeResponses?: FormResponseValue[], // current and previous answers (not future answers)
}

export const getNextField = (activeField: FormFieldNode, currentValue: Response, responses: FormResponseValue[], options?: NextFieldLogicOptions) => {
  if (activeField.children.length === 0) {
    return
  } 
  
  // if the one child isn't valid, we can show an early submission now, so don't return it by default
  // if (activeField.children.length === 1) {
  //   return activeField.children[0]
  // } 

  try {
    const advancedLogic = (
      activeField.children
      .filter(c => !!c.value.previousFields.find(p => p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId))
      .map(c => ({ node: c, logic: c.value.previousFields.find(p => p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId) as PreviousFormCompoundLogic }))
      .sort((v1, v2) => v2.logic.info.priority - v1.logic.info.priority) // sort descending (highest priority at index 0)
    )

    for (const { node, logic } of advancedLogic) {
      if (responses_satisfy_conditions(responses, logic.info.condition, options)) {
        return node 
      }
    }
  }
  catch(err) {
    console.error(err)
  }

  return (
    activeField.children.find(c => c.value.previousFields.find(p => 
      p.type === 'previousEquals' 
      && p.info.fieldId === currentValue.fieldId
      && (
        (
          (currentValue.answer.type === 'multiple_choice' || currentValue.answer.type === 'Dropdown') 
          && currentValue.answer.value?.includes(p.info.equals)
        )
        || (p.info.equals === currentValue.answer.value)
        || (
          currentValue.answer.type === 'Address' && (
            p.info.equals === currentValue.answer.value?.state
            || p.info.equals === currentValue.answer.value?.zipCode
            || p.info.equals === currentValue.answer.value?.city
          )
        )
        || (
          currentValue.answer.type === 'Database Select' && (
            currentValue.answer.value?.find(v => v.text === p.info.equals)
          )
        )
        || (
          currentValue.answer.type === 'Insurance' && (
            currentValue.answer.value?.payerName === p.info.equals
          )
        )
      )
  ))
  ) || (
    activeField
    .children.find(c => (c.value.previousFields.find(p => 
        p.type === 'after' 
    && p.info.fieldId === activeField.value.id
    )))!
  )
}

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
export const field_with_templated_text = (field: FormField, response?: Response): FormField => {
  const templated = response?.field
  if (!templated) return field

  // A Hidden Value field's title is not display copy -- HiddenValueInput renders nothing and submits
  // the title AS the answer -- so templating or translating it would rewrite stored data rather than
  // what the patient reads, and a translated form would persist the translated string. (The
  // one-question-at-a-time flow does template it, via templatedActiveField; that is a separate
  // pre-existing bug and not a reason to spread the behaviour to two more layouts.)
  if (field.type === 'Hidden Value') return field

  // templatedResponses templates `field.x || ''`, so an absent string comes back as ''. `undefined`
  // and '' are not interchangeable to every consumer, so preserve whichever the raw field had.
  // generic so `title`, which FormField types as required, stays `string`
  const templated_text = <T extends string | undefined>(value: string | undefined, raw: T): T => (
    (raw === undefined ? undefined : (value ?? '')) as T
  )

  const title = templated_text(templated.title, field.title)
  const description = templated_text(templated.description, field.description)
  const htmlDescription = templated_text(templated.htmlDescription, field.htmlDescription)

  // This is a React prop, and the overwhelming majority of fields carry neither a token nor a
  // translation, so hand back the same object rather than a fresh copy on every render.
  if (
    title === field.title
    && description === field.description
    && htmlDescription === field.htmlDescription
  ) return field

  return { ...field, title, description, htmlDescription }
}

export const useListForFormFields = (fields: FormField[], responses: Response[], options?: {
  dateOfBirth?: string,
  urlLogicValue?: string,
  gender?: string,
  form?: Form,
}) => {
  const list: FormField[] = []

  const root = fields.find(f => f.previousFields.find(p => p.type === 'root'))
  if (!root) return []

  list.push(root)
  while (true) {
    const lastField = list[list.length - 1]
    if (!lastField) break;

    const currentValue = responses.find(r => r.fieldId === lastField.id)
    if (!currentValue) break;

    const nextField = getNextField(
      {
        value: lastField,
        children: (
          fields.filter(
            f => f.previousFields.find(p => p.type !== 'root' && p.info.fieldId === lastField.id)
          )
          .map(value => ({
            value, 
            children: []
          }))
        )
      }, 
      currentValue,
      responses,
      {
        ...options,
        activeResponses: responses.filter(r => r.fieldId === currentValue.fieldId || list.find(l => l.id === r.fieldId))
      },
    )
    if (!nextField) break;

    if (list.find(f => f.id === nextField.value.id)) break; // prevent infinite looping in safe case
    list.push(nextField.value)
  }

  // The list is built from the raw fields (navigation must not depend on templated text), but it is
  // also what the single-page renderers render, so hand back the display copy of each field. Both
  // forms.tsx and forms.v2.tsx single-page flows go through here.
  const responseForFieldId = new Map(responses.map(r => [r.fieldId, r]))
  return list.map(f => field_with_templated_text(f, responseForFieldId.get(f.id)))
}

// load and build a tree of questions for a form
// only useful for clients who have broad access to forms and form resonses (e.g. users)
export const useLoadTreeForFormFields = (formId: string): FormFieldNode | undefined => {
  const [, { filtered }] = useFormFields({ loadFilter: { formId }})
  const formFieldsLoading = filtered(f => f.formId === formId)
  if (!value_is_loaded(formFieldsLoading)) return undefined

  return useTreeForFormFields(formFieldsLoading.value)
}

export const useFieldsForForm = (formId?: string) => {
  const [, { filtered, reload }] = useFormFields({ loadFilter: { formId: formId ?? '' }})

  useEffect(() => {
    if (!formId) return
    
    // ensure formResponses are loaded for a given form
    reload({ loadFilter: { formId } })
  }, [formId, reload])

  return filtered(f => f.formId === formId)
}

export type SubmitStatus = 'uploading-files' | 'submitting' | undefined

interface UseTellescopeFormOptions {
  enduserId: string,
  accessCode: string,
  automationStepId?: string,
  form?: Form,
  fields: FormField[],
  existingResponses?: (FormResponseValue & { isPrepopulatedFromEnduserField?: boolean })[],
  formResponseId?: string,
  isInternalNote?: boolean,
  formTitle?: string,
  customization?: FormCustomization,
  startingFieldId?: string,
  ga4measurementId?: string,
  submitRedirectURL?: string,
  rootResponseId?: string,
  parentResponseId?: string,
  carePlanId?: string,
  calendarEventId?: string,
  context?: string,
  urlLogicValue?: string,
  enduser?: Partial<Enduser>,
  isPublicForm?: boolean,
  dontAutoadvance?: boolean,
  groupId?: string,
  groupInstance?: string,
  groupPosition?: number,
  getEnduserAISummary?: () => string | undefined,
  viewedInLanguage?: string, // TranslationLanguageCode the form is displayed in; recorded on submit, never applied to stored values
  // English-source -> translated display map for the selected language (from useFormDisplayLanguage).
  // Applied to the DISPLAY copies of field text BEFORE {{...}} template replacement — map keys are the
  // raw English strings (placeholders intact), so lookup must happen while the text is still raw.
  dynamicTranslations?: Record<string, string>,
}

const OrganizationThemeContext = createContext(null as any as {
  theme: OrganizationTheme, 
  setTheme: (theme: OrganizationTheme) => void,
  businessId?: string,
  organizationIds?: string[],
})
export const WithOrganizationTheme = ({ businessId, organizationIds, children } : { children: React.ReactNode, businessId?: string, organizationIds?: string[] }) => {
  const [theme, setTheme] = useState({} as OrganizationTheme)

  return (
    <OrganizationThemeContext.Provider value={{ businessId, organizationIds, theme, setTheme }}>
    <WithTheme theme={{
      primary: theme.themeColor,
      secondary: theme.themeColorSecondary
    }}>
      {children}
    </WithTheme>
    </OrganizationThemeContext.Provider>
  )
}


// uses context if provided, otherwise fetches separately for each hook call (but doesn't fail)
export const useOrganizationTheme = () => {
  const context = useContext(OrganizationThemeContext)
  if (context === null) {
    console.warn("useOrganizationTheme should be called in a child of WithOrganizationTheme")
  }

  const session = useResolvedSession()
  const [theme, setTheme] = useState(context.theme ?? {} as OrganizationTheme)

  useEffect(() => {
    if (theme.name) return // indicates already loaded

    session.api.organizations.get_theme({ 
      businessId: context?.businessId ?? session.userInfo.businessId,
      organizationIds: context?.organizationIds ?? session.userInfo.organizationIds,
    })
    .then(({ theme } ) => {
      setTheme(theme)
      context?.setTheme(theme)
    })
    .catch(console.error)
  }, [theme, session])

  return context?.theme ?? theme
}

/** @deprecated Use is_valid_mm_dd_yyyy from @tellescope/validation instead — it validates days-in-month and leap years */
export const isDateString = (_s='') => {
  const s = _s.trim()

  if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
    return false
  }

  const [mm, dd] = s.split('-').map(v => parseInt(v)) // dont use shorthand map(parseInt), causes radix mess

  if (mm === 0 || mm > 12) return false
  if (dd === 0 || dd > 31) return false

  // this seems to have inconsistent behavior in some mobile browsers, leave out for now
  // // ensure mm-dd-yyyy is actually valid
  // const [mm,dd,yyyy] = s.split('-').map(v => parseInt(v)) // don't shorthand, for radix argument of parseInt gets messed up
  // const d = Date.parse(`${yyyy}-${mm}-${dd}`) // this format should be explicitly supported by all implementations
  // if (isNaN(d)) return false

  return true
}
const isZIPString = (s='') =>  /^\d{5}$/.test(s) || /^\d{5}-\d{4}$/.test(s)

// return the existing value to initialie a field, but only if the field type is consistent with the existing response
const existing_response_if_compatible = (existingResponses: FormResponseValue[] | undefined, field: FormField) => {
  if (!existingResponses) return undefined

  const match = existingResponses?.find(_f => _f.fieldId === field.id)?.answer
  if (!match) return

  // fix for mismatch in loading stored responses
  // should come before 'if type is same, this is fine'
  if (typeof match.value === 'string' && (
    field.type === 'Dropdown'
    || field.type === 'multiple_choice'
  )) {
    return [match.value]
  }

  // if type is same, this is fine
  if (match.type === field.type) {
    return match.value
  }

  // multiple types correspond to string values
  if (typeof match.value === 'string' && (
     field.type === 'string'
  || field.type === 'stringLong'
  || field.type === 'dateString'
  || field.type === 'email'
  || field.type === 'phone'
  || field.type === 'Stripe'
  )) {
    return match.value
  }
 
  // multiple types correspond to number values
  if (typeof match.value === 'number' && (
    field.type === 'number'
  || field.type === 'rating'
  )) {
    return match.value
  }

  // multiple types correspond to string list values
  if (Array.isArray(match.value) && (
    field.type === 'Dropdown'
    || field.type === 'multiple_choice'
  )) {
    return match.value
  }


  return undefined // no valid match, write off as data loss due to incompatible type of new question
}

// Filter stale multiple-choice/dropdown selections whose options are now hidden by showCondition
const filter_stale_choices = (
  value: string[] | undefined,
  field: FormField,
  responseContext: FormResponseValue[],
  enduser?: Partial<Enduser>,
  form?: Form,
): string[] | undefined => {
  if (!value || !Array.isArray(value)) return value
  if (field.type !== 'multiple_choice' && field.type !== 'Dropdown') return value

  const options = field.options as { choices?: string[], optionDetails?: FormFieldOptionDetails[] } | undefined
  if (!options?.optionDetails?.length) return value // no option-level conditions to check

  const choices = options.choices ?? []

  return value.filter(v => {
    // preserve values not in the choices array (e.g. "other" free-text)
    if (!choices.includes(v)) return true

    const optionDetail = options.optionDetails?.find(d => d.option === v)
    if (!optionDetail?.showCondition || object_is_empty(optionDetail.showCondition)) {
      return true // no condition means always visible
    }

    return responses_satisfy_conditions(responseContext, optionDetail.showCondition, {
      dateOfBirth: enduser?.dateOfBirth,
      gender: enduser?.gender,
      state: enduser?.state,
      form,
      activeResponses: responseContext,
    })
  })
}

const shouldCallout = (field: FormField | undefined, value: FormResponseValueAnswer['value']) => {
  if (!field) return false
  if (!value) return false 

  try {
    if (!field.calloutConditions?.length) return false

    for (const condition of field.calloutConditions) {
      if (Array.isArray(value) && (value as string[]).find(v => v === condition.value)) {
        return true
      }
      if (value === condition.value) {
        return true
      }
    }
  } catch(err) {}

  return false
}

export type Response = FormResponseValue & { touched: boolean, includeInSubmit: boolean, field: FormField }
export type FileResponse = { fieldId: string, fieldTitle: string, blobs?: FileBlob[] }
const LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY = 'tellescope_last_booking_page_join_link'

export const useTellescopeForm = ({ dontAutoadvance, isPublicForm, form, urlLogicValue, customization, carePlanId, calendarEventId, context, ga4measurementId, rootResponseId, parentResponseId, accessCode, existingResponses, automationStepId, enduserId, formResponseId, fields, isInternalNote, formTitle, submitRedirectURL, enduser, groupId, groupInstance, groupPosition, startingFieldId, getEnduserAISummary, viewedInLanguage, dynamicTranslations }: UseTellescopeFormOptions) => {
  const { amPm, hoursAmPm, minutes } = get_time_values(new Date())

  const root = useTreeForFormFields(fields)
  if (!root) {
    console.error(fields)
    throw new Error("Root not found for given fields") // don't change this message, error handlers expect it
  }
  const formId = root.value.formId

  const session = useResolvedSession()
  const sessionType = session.type
  const { handleUpload } = useFileUpload({ enduserId: session.type === 'enduser' ? session.userInfo.id : enduserId })
  const [, { updateElement: updateFormResponse, updateLocalElement: updateLocalFormResponse }] = useFormResponses({ dontFetch: true })

  const [customerId, setCustomerId] = useState<string>()

  const [activeField, setActiveField] = useState(root)
  const [submittingStatus, setSubmittingStatus] = useState<SubmitStatus>(undefined)
  const [submitErrorMessage, setSubmitErrorMessage] = useState('')
  const [currentPageIndex, setCurrentPageIndex] = useState(0)
  const [uploadingFiles, setUploadingFiles] = useState<{ fieldId: string }[]>([])
  const prevFieldStackRef = useRef<typeof root[]>([])
  const lastNavigationDirectionRef = useRef<'forward' | 'backward' | null>(null)

  // Join link of an appointment booked in this form since the page loaded (redirectToBookedAppointmentOnSubmit).
  // Held in memory only: it is never written to or read from browser storage.
  const bookedAppointmentJoinLinkRef = useRef<string | undefined>(undefined)
  const setBookedAppointmentJoinLink = useCallback((link: string) => {
    bookedAppointmentJoinLinkRef.current = link
  }, [])
  // retire the value earlier versions kept in localStorage
  useEffect(() => {
    try { window.localStorage.removeItem(LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY) } catch(err) {}
  }, [])

  // Auto-advance state for form continuation
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false)
  const autoAdvanceCompletedRef = useRef(false)
  const autoAdvanceStartTimeRef = useRef<number | null>(null)

  const [repeats, setRepeats] = useState({} as Record<string, string | number>)

  const gaEventRef = useRef({} as Record<string, boolean>)
  const gtmEventRef = useRef({} as Record<string, boolean>)
  const fieldViewCacheRef = useRef({} as Record<string, number>) // fieldId -> timestamp

  let goBackURL = ''
  try {
    goBackURL = new URL(window.location.href).searchParams.get('back') || ''
  } catch(err) {}

  useAddGTMTag(form?.gtmTag)

  useEffect(() => {
    try {
      window.location.hash = activeField.value.id
    } catch(err) {}
  }, [activeField])

  const getNumberOfRemainingPages: (field?: FormField, explored?: string[]) => number = useCallback((field=activeField.value, explored=[]) => {
    // prevents recursing on an already explored node (there shouldn't be loops anyway, but just in case)
    if (explored.includes(field.id)) return 0
    explored.push(field.id) // make sure to push this node to prevent future exploration

    const children = fields.filter(
      f => (
        f.previousFields.find(f => f.type !== 'root' && f.info.fieldId === field.id)
      )
    )
    if (children.length === 0) return 0

    return (
      1 + Math.max(
        ...children.map(c => getNumberOfRemainingPages(c, explored))
      )
    )
  }, [activeField, fields])
 
  useEffect(() => {
    if (!ga4measurementId) return 

    if (!gaEventRef.current['initialize']) {
      initialize_sanitized_ga4(ga4measurementId)
      gaEventRef.current['initialize'] = true
    }

    if (gaEventRef.current[activeField.value.id]) return
    gaEventRef.current[activeField.value.id] = true

    ReactGA.event({
      category: `form_${activeField.value.formId}`,
      action: "Form Progress",
      label: activeField.value.title,
      transport: "beacon", 
      value: 1,
    });
  }, [ga4measurementId, activeField])

  useEffect(() => {
    if (gtmEventRef.current[activeField.value.id]) return
    gtmEventRef.current[activeField.value.id] = true

    emit_gtm_event({
      event: 'form_progress',
      formId: activeField.value.formId,
      fieldId: activeField.value.id,
      title: activeField.value.title,
      previousTitle: prevFieldStackRef.current[prevFieldStackRef.current.length - 1]?.value?.title || '',
      status: ''
    })
  }, [activeField])

  // Track field views for analytics
  useEffect(() => {
    if (!accessCode && !formResponseId) return // Need either accessCode or formResponseId

    const fieldId = activeField.value.id
    const now = Date.now()
    const lastLogged = fieldViewCacheRef.current[fieldId]

    // Only log if field hasn't been logged before, or more than 60 seconds have passed
    const shouldLog = !lastLogged || (now - lastLogged > 60000) // 60 seconds

    if (shouldLog) {
      fieldViewCacheRef.current[fieldId] = now

      // Call API to log the view (fire and forget, don't block UI)
      session.api.form_responses.save_field_response({
        accessCode,
        formResponseId,
        viewOnly: true,
        fieldId,
      }).catch(err => {
        // Silent fail - view tracking is non-critical
        console.debug('Failed to log field view:', err)
      })
    }
  }, [activeField, accessCode, formResponseId, session])

  // placeholders for initial fields, reset when fields prop changes, since questions are now different (e.g. different form selected) 
  const fieldInitRef = useRef('')
  const initializeFields = useCallback(() => (
    fields.map(f => {
      const existingValue = existing_response_if_compatible(existingResponses, f)
      const filteredValue = (
        existingValue != null && Array.isArray(existingValue) && (f.type === 'multiple_choice' || f.type === 'Dropdown')
          ? filter_stale_choices(existingValue as string[], f, existingResponses ?? [], enduser, form)
          : existingValue
      )

      return {
      fieldId: f.id,
      fieldTitle: f.title,
      fieldDescription: f.description,
      fieldHtmlDescription: f.htmlDescription,
      externalId: f.externalId,
      intakeField: f.intakeField || undefined,
      touched: false,
      includeInSubmit: false,
      sharedWithEnduser: f.sharedWithEnduser,
      isCalledOut: existingResponses?.find(r => r.fieldId === f.id)?.isCalledOut,
      isHighlightedOnTimeline: existingResponses?.find(r => r.fieldId === f.id)?.isHighlightedOnTimeline,
      disabled: !!(existingResponses?.find(r => r.fieldId === f.id)?.answer?.value && f.disabledWhenPrepopulated),
      // keep consistent with onFieldChange
      computedValueKey: (
        // the height typeof is unnecessary (no actual type comparison), but don't change without testing both number and height question types
        f?.intakeField === 'height' && typeof existingResponses?.find(r => r.fieldId === f.id)?.answer?.value
          ? 'Height'
      : f?.intakeField === 'weight' && typeof existingResponses?.find(r => r.fieldId === f.id)?.answer?.value === 'number'
          ? 'Weight'
      : f?.intakeField === 'dateOfBirth' && existingResponses?.find(r => r.fieldId === f.id)?.answer?.type === 'dateString'
          ? 'Date of Birth'
      : f?.intakeField === 'gender' && ['multiple_choice', 'Dropdown'].includes(existingResponses?.find(r => r.fieldId === f.id)?.answer?.type || '')
          ? 'Gender'
      : f?.intakeField === 'Address' && existingResponses?.find(r => r.fieldId === f.id && r.answer.type === 'Address')
          ? 'State'
          : undefined
      ) as any,
      answer: {
        type: f.type,
        value: (
          filteredValue ?? (
            (f.type === 'Insurance' || f.type === 'Address' || f.type === 'file' || f.type === 'signature' || f.type === 'multiple_choice' || f.type === 'Dropdown' || f.type === 'Table Input' || f.type === 'Database Select' || f.type === 'Medications' || f.type === 'Pharmacy Search')
              ? undefined  
                : f.type === 'Question Group'
                  ? f.options?.subFields
                  : f.type === 'ranking'
                    ? f.options?.choices
                    : f.type === 'Time'
                      ? `${`${hoursAmPm < 10 ? '0' : ''}${hoursAmPm}`}:${minutes} ${amPm.toUpperCase()} ${getLocalTimezone()}`
                      : f.type === 'rating'
                        ? (
                            (f.options?.default && !isNaN(parseInt(f.options.default)))
                              ? parseInt(f.options.default)
                              : undefined // shows no selection on slider
                          )
                        : f.type === 'Related Contacts'
                          ? (f.isOptional ? [] : [{ relationships: f?.options?.relatedContactTypes?.length === 1 ? [{ type: f.options.relatedContactTypes[0] as EnduserRelationship['type'], id: ''! } ] : [] }])
                          : (f.type === 'date' && f.options?.prefillCurrentDate)
                            ? new Date()
                          : (f.type === 'dateString' && f.options?.prefillCurrentDate)
                            ? mm_dd_yyyy(new Date())
                          : '' as any // null flag that the response was not filled out
          )
        ),
      } as FormResponseValueAnswer,
      field: f,
    }})
  ), [fields, existingResponses, enduser, form])

  const [responses, setResponses] = useState<(Response)[]>(initializeFields())
  useEffect(() => {
    // Be very careful about refreshing data to avoid losing progress -- only in the case the selected form has changed
    if (fieldInitRef.current === formId) return
    fieldInitRef.current = formId

    // a join link belongs to the form it was received in
    bookedAppointmentJoinLinkRef.current = undefined
    setResponses(initializeFields())
  }, [formId, initializeFields])

  // Create templated versions of responses for UI display
  // This applies template value replacements (e.g., {{enduser.BMI}}) to field titles/descriptions
  // The templated responses are used ONLY for display and submission, not for navigation logic
  const templatedResponses = useMemo(() => {
    // Display translation must run BEFORE template replacement: the map is keyed by the raw English
    // source (with {{...}} placeholders intact — the translation prompt preserves them byte-for-byte),
    // so once values are spliced in the key no longer matches.
    const translateDisplay = (text: string) => dynamicTranslations?.[text] || text

    // Enables {{form_response.score.<title>}} in field text. Resolved against the answers given so
    // far, exactly like the real-time scoring banner, and independently of form.realTimeScoring.
    const scoring = form?.scoring

    return responses.map(response => {
      const originalField = fields.find(f => f.id === response.fieldId) || response.field

      return {
        ...response,
        // The top-level fieldTitle/fieldDescription/fieldHtmlDescription snapshots are persisted with
        // the submission and must remain the (templated) ENGLISH source — never translated.
        fieldTitle: replace_form_field_template_values(originalField.title || '', { enduser, responses, scoring }),
        fieldDescription: replace_form_field_template_values(originalField.description || '', { enduser, responses, scoring }),
        // No escapeHTMLValues here: this value is persisted with the submission and is only ever
        // read back by sanitize_user_html (staff + portal submitted-response views), which strips
        // iframes, so patient-supplied markup cannot become a frame.
        fieldHtmlDescription: replace_form_field_template_values(originalField.htmlDescription || '', { enduser, responses, scoring, escapeNewlinesAsHTMLBreaks: true }),
        // the nested field copy is what the live form renders — display-only, so translation is safe here
        field: {
          ...response.field,
          title: replace_form_field_template_values(translateDisplay(originalField.title || ''), { enduser, responses, scoring }),
          description: replace_form_field_template_values(translateDisplay(originalField.description || ''), { enduser, responses, scoring }),
          // escapeHTMLValues is required here: this is what the live form renders via
          // sanitize_user_html_with_iframes, so an unescaped patient answer spliced in from
          // {{enduser.*}} could otherwise inject an iframe into an admin-authored description.
          htmlDescription: replace_form_field_template_values(translateDisplay(originalField.htmlDescription || ''), { enduser, responses, scoring, escapeNewlinesAsHTMLBreaks: true, escapeHTMLValues: true }),
        }
      }
    })
  }, [responses, fields, enduser, dynamicTranslations, form?.scoring])

  // placeholders for initial files, reset when fields prop changes, since questions are now different (e.g. different form selected) 
  const fileInitRef = useRef('')
  const initializeFiles = useCallback(() => (
    fields.map(f => ({
      fieldId: f.id,
      fieldTitle: f.title,
      externalId: f.externalId,
      blob: undefined,
    }))
  ), [fields])
  const [selectedFiles, setSelectedFiles] = useState<FileResponse[]>(initializeFiles())
  useEffect(() => {
    // Be very careful about refreshing data to avoid losing progress -- only in the case the selected form has changed
    if (fileInitRef.current === formId) return
    fileInitRef.current = formId

    setSelectedFiles(initializeFiles())
  }, [formId, initializeFiles])

  const currentValue =  (
    templatedResponses.find(f => f.fieldId === activeField.value.id)
  )
  const currentFileValue = (
    selectedFiles.find(f => f.fieldId === activeField.value.id)
  )

  // Create templated version of activeField for UI display
  // This applies template replacements to the field's title/description
  const templatedActiveField = useMemo(() => {
    const templatedResponse = templatedResponses.find(r => r.fieldId === activeField.value.id)
    if (templatedResponse) {
      return {
        ...activeField,
        value: templatedResponse.field
      }
    }
    return activeField
  }, [activeField, templatedResponses])

  const activeResponses = templatedResponses.filter(r => r.includeInSubmit)

  // Include Question Group sub-field responses for scoring
  for (const r of activeResponses) {
    if (r?.answer?.type !== 'Question Group') continue
    for (const f of (r.answer.value ?? []) as { id: string }[]) {
      const match = templatedResponses.find(tr => tr.fieldId === f?.id)
      if (!match || activeResponses.find(ar => ar.fieldId === match.fieldId)) continue
      activeResponses.push(match)
    }
  }

  const logicOptions: NextFieldLogicOptions = {
    urlLogicValue,
    activeResponses,
    dateOfBirth: enduser?.dateOfBirth,
    gender: enduser?.gender,
    state: enduser?.state,
    form,
  }

  // Auto-advance to target field when startingFieldId is provided
  useEffect(() => {
    if (!startingFieldId || responses.length === 0 || autoAdvanceCompletedRef.current) return

    // Start timing on first run
    if (autoAdvanceStartTimeRef.current === null) {
      autoAdvanceStartTimeRef.current = Date.now()
      setIsAutoAdvancing(true)
    }

    const finishAutoAdvance = () => {
      const elapsed = Date.now() - (autoAdvanceStartTimeRef.current || 0)
      const remainingTime = Math.max(0, 1000 - elapsed) // Ensure at least 1 second

      setTimeout(() => {
        setIsAutoAdvancing(false)
        autoAdvanceCompletedRef.current = true
      }, remainingTime)
    }

    // Check if we're already at the target
    if (activeField.value.id === startingFieldId) {
      finishAutoAdvance()
      return
    }

    // Find current response
    const currentResponse = responses.find(r => r.fieldId === activeField.value.id)

    // If no response or no answer, we've reached the first unanswered question
    if (!currentResponse || !currentResponse.answer?.value) {
      finishAutoAdvance()
      return
    }

    // Auto-advance to next field using existing logic
    if (!prevFieldStackRef.current.find(v => v.value.id === activeField?.value.id)) {
      prevFieldStackRef.current.push(activeField)
      setCurrentPageIndex(i => i + 1)
    }

    const nextNode = getNextField(activeField, currentResponse, responses, logicOptions)
    if (nextNode) {
      setActiveField(nextNode)
      // The useEffect will run again with the new activeField
    } else {
      finishAutoAdvance()
    }
  }, [startingFieldId, responses.length, activeField, logicOptions])

  const handleDatabaseSelect = useCallback((databaseRecords: Pick<DatabaseRecord, "values" | "databaseId">[]) => {
    try {
      // no need to update if there's no prepopulation
      if (!fields?.find(f => f.prepopulateFromDatabase?.databaseId && f.prepopulateFromDatabase?.field)) return

      setResponses(rs => rs.map(r => {
        const field = fields.find(f => f.id === r.fieldId)

        // don't overwrite an existing value by default
        if (!field?.prepopulateFromDatabase?.overwrite) {
          if (r.answer.type === 'Address') {
            if (!object_is_empty(r.answer.value ?? {})) {
              return r
            }
          } else if (r.answer?.value) {
            return r 
          }
        }

        if (
          !(
             field?.prepopulateFromDatabase?.databaseId 
          && field?.prepopulateFromDatabase?.field
          )
        ) {
          return r
        }

        const databaseValues = (
          databaseRecords
          .map(r => (
            (r.values || []).find(v => (
                v.label === field.prepopulateFromDatabase?.field
              && databaseRecords[0]?.databaseId === field.prepopulateFromDatabase?.databaseId
            ))!
          ))
          .filter(v => v)
        )
        if (databaseValues.length === 0) return r

        const stringValues: string[] = []
        for (const databaseValue of databaseValues) {
          if (r.answer.type === 'Timezone') {
            if (typeof databaseValue.value !== 'string') { continue }
            if (!TIMEZONES.includes(databaseValue.value as Timezone)) { continue }
            
            return { ...r, answer: { ...r.answer, value: databaseValue.value } }
          }
          if (databaseValue.type === 'Address') {
            if (r.answer.type !== 'Address') return r
  
            return {
              ...r,
              answer: {
                ...r.answer,
                value: {
                  ...databaseValue.value,
                  addressLineOne: databaseValue.value?.lineOne || '',
                  addressLineTwo: databaseValue.value?.lineTwo || '',
                }
              } as FormResponseAnswerAddress
            }
          }

          if (r.answer.type === 'string' || r.answer.type === 'stringLong') {
            if (
              (databaseValue.type === 'Text' || databaseValue.type === 'Text Long')
              && databaseValue.value
            ) {
              stringValues.push(databaseValue.value)
            }
            if (databaseValue.type === 'Number' && typeof databaseValue.value === 'number') {
              stringValues.push((databaseValue.value || '').toString())
            }
            if (databaseValue.type === 'Multiple Select' || databaseValue.type === 'Text List' ) {
              if ((databaseValue.value || []).length) {
                stringValues.push((databaseValue.value || []).join(", "))
              }
            }
          }
        }
        if (stringValues.length && (r.answer.type === 'string' || r.answer.type === 'stringLong')) {
          return {
            ...r,
            answer: {
              ...r.answer,
              value: stringValues.join(' \n\n')
            }
          } 
        }

        return r
      }))

    } catch(err) {
      console.error(err) 
    }
  }, [fields])

  const updateInclusion = useCallback((includeInSubmit: boolean) => {
    setResponses(rs => {
      const current = rs.find(r => r.fieldId === currentValue?.fieldId)
      if (!current) return rs

      return ([
        ...rs.filter(r => r.fieldId !== current.fieldId), 
        {
          ...current,
          includeInSubmit,
        }
      ])
    })
  }, [currentValue])

  useEffect(() => {
    if (currentValue?.includeInSubmit) return
    updateInclusion(true)
  }, [updateInclusion, currentValue])

  const validateBasicField = useCallback((field: FormField) => {
    const value = responses.find(r => r.fieldId === field.id)
    const file = selectedFiles.find(r => r.fieldId === field.id)
    if (!value) return "Value not provided"
    if (!file) return "File not provided"

    // if question is in group, and question is hidden in group, don't validate
    if (
      field.isInGroup
      && field.groupShowCondition && !object_is_empty(field.groupShowCondition)
      && !responses_satisfy_conditions(responses, field.groupShowCondition, logicOptions)
    ) {
      return null
    }

    if (value.answer?.type === 'Rich Text' && value.answer?.value?.trim() === '<p></p>' && !field.isOptional) {
      return "Answer is required"
    }

    if (value.answer.type === 'Insurance') {
      if (value.answer.value?.relationshipDetails?.dateOfBirth && !is_valid_mm_dd_yyyy(value.answer.value.relationshipDetails.dateOfBirth)) {
        return "Enter date of birth in MM-DD-YYYY format"
      }
      if (field.isOptional) return null

      if (!value.answer.value?.payerName) {
        return "Insurer is required"
      }
      if (!value.answer.value?.memberId) {
        return "Member ID is required"
      }

      // The relationship in effect, which is NOT always Self when the answer leaves it blank: a field
      // configuring settings.insuranceRelationships defaults to its first entry, which the selector
      // already displays and which forms.tsx stamps onto the answer (CU-1dfjxwuyxmg). Reading the
      // same derived default here is what makes Policy Owner Details required when the screen shows
      // them — gating on `relationship && ...` let a blank answer skip all four checks.
      const relationship = value.answer.value?.relationship || insurance_relationships_for_field(field).defaultRelationship

      if (relationship !== 'Self' && !value.answer.value?.relationshipDetails?.fname) {
        return "First name is required"
      }
      if (relationship !== 'Self' && !value.answer.value?.relationshipDetails?.lname) {
        return "Last name is required"
      }
      if (relationship !== 'Self' && !value.answer.value?.relationshipDetails?.gender) {
        return "Gender is required"
      }
      if (relationship !== 'Self' && !value.answer.value?.relationshipDetails?.dateOfBirth) {
        return "Date of birth is required"
      }
    }

    // even when optional, name is required when signed is checked
    if (value.answer.type === 'signature' && value.answer.value?.signed && !value.answer.value.fullName) {
      return "Please enter your full name"
    }

    // event when optional, phone should be valid phone number if partially entered
    if (value.answer.type === 'phone') {
      if (field.isOptional && !value.answer.value) return null

      try {
        phoneValidator.validate()(value.answer.value)
      } catch(err: any) {
        return err?.message ?? "Enter a valid phone number"
      }
    }

    if (field.type === 'description') return null

    if (field.type === 'string' || field.type === 'stringLong' || field.type === 'number') {
      if (field.options?.maxLength && field.options.maxLength !== -1) {        
        if ((value.answer.value ?? '').toString().length > field.options.maxLength) {
          return `Answer must be no more than ${field.options.maxLength} characters`
        }
      }
      if (field.options?.minLength && field.options.minLength !== -1) {
        // allow optional when min length is greater than 0, only show error when value is entered
        if (field.isOptional && !value.answer.value) return null

        if ((value.answer.value ?? '').toString().length < field.options.minLength) {
          return `Answer must be at least ${field.options.minLength} characters`
        }
      }

      if (field.options?.repeat && (!field.isOptional || value.answer.value || repeats[field.id])) {
        if (value.answer.value !== repeats[field.id]) {
          return `Answers must match`
        }
      }

      if (value.answer.type === 'string' && (value.answer.value || '').length >= 5000) {
        return `Must be under 5000 characters, got ${value.answer.value?.length}`
      }
      if (value.answer.type === 'stringLong' && (value.answer.value || '').length >= 20000) {
        return `Must be under 20000 characters, got ${value.answer.value?.length}`
      }
    }
    if (value.answer.type === 'number' && value.answer.value) {
      if ((field.options?.min ?? -Infinity) >= value.answer.value) {
        return `Must be greater than ${field.options?.min}`
      }
      if ((field.options?.max ?? Infinity) <= value.answer.value) {
        return `Must be less than ${field.options?.max}`
      }
    }

    if (value.answer.type === 'dateString' && value.answer.value) {
      const dateStr = value.answer.value
      if (field.options?.minDateOffsetMs !== undefined) {
        const minDate = dateFromOffsetMs(field.options.minDateOffsetMs)
        const parsed = new Date(MM_DD_YYYY_to_YYYY_MM_DD(dateStr))
        parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset())
        parsed.setHours(0, 0, 0, 0)
        if (parsed < minDate) {
          return `Date must not be earlier than ${mm_dd_yyyy(minDate)}`
        }
      }
      if (field.options?.maxDateOffsetMs !== undefined) {
        const maxDate = dateFromOffsetMs(field.options.maxDateOffsetMs)
        const parsed = new Date(MM_DD_YYYY_to_YYYY_MM_DD(dateStr))
        parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset())
        parsed.setHours(0, 0, 0, 0)
        if (parsed > maxDate) {
          return `Date must not be later than ${mm_dd_yyyy(maxDate)}`
        }
      }
    }

    if (value.answer.type === 'date' && value.answer.value) {
      const dateVal = new Date(value.answer.value)
      if (field.options?.minDateOffsetMs !== undefined) {
        const minDate = dateFromOffsetMs(field.options.minDateOffsetMs)
        if (dateVal < minDate) {
          return `Date must not be earlier than ${mm_dd_yyyy(minDate)}`
        }
      }
      if (field.options?.maxDateOffsetMs !== undefined) {
        const maxDate = dateFromOffsetMs(field.options.maxDateOffsetMs)
        maxDate.setHours(23, 59, 59, 999)
        if (dateVal > maxDate) {
          return `Date must not be later than ${mm_dd_yyyy(maxDate)}`
        }
      }
    }

    if (field.isOptional || (sessionType === 'user' && field.type === 'Appointment Booking' && !enduserId)) {
      return null 
    }

    if (value.answer.type === 'Height') {
      if (typeof value.answer.value?.feet !== 'number' || isNaN(value.answer.value?.feet)) {
        return "Feet must be provided"
      }
      if (typeof value.answer.value?.inches !== 'number' || isNaN(value.answer.value?.inches)) {
        return "Inches must be provided (enter 0 for no inches)"
      }

      // Convert height to total inches for min/max validation
      const totalInches = ((value.answer.value?.feet || 0) * 12) + (value.answer.value?.inches || 0)
      if (field.options?.min !== undefined && field.options.min !== -Infinity && totalInches < field.options.min) {
        const minFeet = Math.floor(field.options.min / 12)
        const minInches = field.options.min % 12
        return `Height must be at least ${minFeet}' ${minInches}"`
      }
      if (field.options?.max !== undefined && field.options.max !== Infinity && totalInches > field.options.max) {
        const maxFeet = Math.floor(field.options.max / 12)
        const maxInches = field.options.max % 12
        return `Height must be no more than ${maxFeet}' ${maxInches}"`
      }
    }

    if (value.answer.type === 'Related Contacts') {
      for (let i=0; i < (value.answer.value ?? []).length; i++) {
        const contact = value.answer.value![i]

        const errorMessage = contact_is_valid(contact)
        if (errorMessage) {
          return `Contact ${i+1}: ${errorMessage}`
        }
        if (Object.values(contact).every(v => !v)) {
          return `Contact ${i+1}: At least one field is required`
        }
      }
    }

    if (value.answer.type === 'Medications') {
      if (!value.answer?.value?.length) {
        return "At least one medication is required"
      }
      for (const m of value.answer.value ?? []) {
        if (!(m.drugName || m.otherDrug)) {
          return "A drug selection is required for each medication"
        }
      }
    }
    // remaining are required, non-empty

    if (field.type === 'file' || field.type === 'files') {
      const blobCount = file.blobs?.length ?? 0

      let existingCount = 0
      if (field.type === 'files' && value.answer.type === 'files' && Array.isArray(value.answer.value)) {
        existingCount = value.answer.value.filter(av => !file.blobs?.some(b => b.name === av.name)).length
      } else if (field.type === 'file' && value.answer.type === 'file' && value.answer.value?.secureName) {
        const existingFileName = value.answer.value.name
        const hasMatchingBlob = file.blobs?.some(b => b.name === existingFileName)
        existingCount = hasMatchingBlob ? 0 : 1
      }

      const totalCount = blobCount + existingCount

      if (totalCount === 0) {
        return "A file is required"
      }
      if (typeof field.options?.min === 'number' && totalCount < field.options.min) {
        return `At least ${field.options?.min} file(s) are required`
      }
      if (typeof field.options?.max === 'number' && totalCount > field.options.max) {
        return `At most ${field.options?.max} file(s) are allowed`
      }
      return null // no need to check against other stuff
    }
    // remaining can refer to currentValue, not currentFileValue

    // don't treat 0 as missing
    if (
         (value.answer.type === 'number' || value.answer.type === 'rating')
      && typeof value.answer.value === 'number' && !isNaN(value.answer.value)
    ) {
      return 
    }

    if (value.answer.type === 'Hidden Value') return
    if (!value.answer.value) {
      return "A response is required"
    }
    // remaining values exist and need to be validated by type

    if (value.answer.type === 'Address') {
      const stateOnly = field.options?.addressFields?.includes('state')

      if (!value.answer.value.addressLineOne && !stateOnly) {
        return "Address Line 1 is required"
      }
      if (!value.answer.value.city && !stateOnly) {
        return "City is required"
      }
      if (!value.answer.value.state) {
        return "State is required"
      }
      if (!value.answer.value.zipCode && !stateOnly) {
        return "ZIP code is required"
      }
      if (!isZIPString(value.answer.value?.zipCode) && !stateOnly) {
        return "Enter a valid ZIP code"
      }
      if (!value.answer.value?.zipPlusFour && field.fullZIP && !stateOnly) {
        return "ZIP+4 is required"
      }
      if (value.answer.value?.zipPlusFour && !stateOnly) {
        const zipPlus4 = value.answer.value?.zipPlusFour || ''
        if (zipPlus4.length !== 4 || !/\d{4}$/.test(zipPlus4)) {
          return "ZIP+4 must be 4 digits"
        }
      }
    }

    // string type is validated by being non-empty, file is already validated
    if (value.answer.type === 'email') {
      if (!isEmail(value.answer.value)) {
        return "Enter a valid email"
      }
    } 
    else if (value.answer.type === 'Table Input') {
      let rowNumber = 0
      for (const row of value.answer.value || []) {
        rowNumber++
        for (const cell of row) {
          if (!cell.entry) {
            return `Enter a value for ${cell.label} in row ${rowNumber}`
          }
        }
      } 
    } else if (value.answer.type === 'dateString') {
      if (!is_valid_mm_dd_yyyy(value.answer.value)) {
        return "Enter a date in MM-DD-YYYY format"
      }
    } else if (value.answer.type === 'multiple_choice' || value.answer.type === 'Dropdown') {
      if (value.answer.value.length === 0) {
        return `A value must be ${value.answer.type === 'multiple_choice' ? 'checked' : 'selected'}`
      }
    } else if (value.answer.type === 'number') {
      if (typeof value.answer.value !== 'number') {
        return "Please enter a number"
      }
    } else if (value.answer.type === 'rating') {
      if ((field?.options?.from && value.answer.value < field.options.from)
          || field?.options?.to && value.answer.value > field.options.to
        ) {
          return `Please enter a number between ${field?.options?.from} and ${field?.options?.to}`
        }
    } else if (value.answer.type === 'signature') {
      if (!value.answer.value.fullName) {
        return "Please enter your full name"
      }
      if (!value.answer.value.signed) {
        return "Please accept the terms of this signature"
      }
    } 

    return null
  }, [responses, selectedFiles, currentValue, activeField, repeats, sessionType, logicOptions])

  // nested Question Group fields are disabled, so it's safe to avoid recursion multiple times
  const validateField = useCallback((field: FormField) => {
    const value = responses.find(r => r.fieldId === field.id)
    if (!value) return "Value is missing"

    if (value.answer.type === 'Question Group') {
      for (const f of field.options?.subFields ?? []) {
        const match = fields.find(_f => _f.id === f.id)
        if (!match) continue

        const message = validateBasicField(match)
        if (message) return message
      }
    }

    const message = validateBasicField(field)
    if (message) return message

    if (value.answer.type === 'Table Input') {
      for (const row of value.answer.value ?? []) {
        for (const cell of row) {
          const type = field.options?.tableChoices?.find(t => t.label === cell.label)?.type
          if (type === 'Date' && !is_valid_mm_dd_yyyy(cell.entry)) {
            return `Enter a date in MM-DD-YYYY format for ${cell.label} in row ${(value.answer.value?.indexOf(row) ?? 0) + 1}`
          }
        }
      }
    }
  }, [responses, fields, validateBasicField])

  const validateCurrentField = () => validateField(activeField.value)

  const validateResponsesForFields = useCallback((_fields = fields) => {
    for (const f of _fields) {
      const errorMessage = validateField(f)
      if (errorMessage) return errorMessage
    }
  }, [validateField, fields, responses])

  const nextField = (
    !currentValue ? undefined 
    : (
      getNextField(activeField, currentValue, responses, logicOptions)
    )
  )

  const showSubmit = activeField.children.length === 0 || !nextField

  const getResponsesWithQuestionGroupAnswers = useCallback((responsesToSubmit: Response[]) => {
    // ensure Question Group responses are included

    for (const r of responsesToSubmit) {
      if (r?.answer?.type !== 'Question Group') continue

      for (const f of r.answer.value ?? []) {
        const match = responses.find(r => r.fieldId === f?.id)
        if (!match || responsesToSubmit.find(r => r.fieldId === match.fieldId)) continue

        responsesToSubmit.push(match)
      }
    }

    return responsesToSubmit
  }, [responses])

  const handleFileUpload = useCallback(async (blob: FileBlob, fieldId: string) => {
    const responseIndex = responses.findIndex(f => f.fieldId === fieldId)
    const field = fields.find(f => f.id === fieldId)
    const result: FormResponseAnswerFileValue = { name: blob.name, secureName: '' }
    const { secureName } = await handleUpload(
      {
        name: blob.name,
        size: blob.size,
        type: blob.type,
        enduserId,
        hiddenFromEnduser: field?.options?.hideFromPortal,
      },
      blob
    )

    if (responses[responseIndex].answer.type === 'files') {
      if (!responses[responseIndex].answer.value) {
        responses[responseIndex].answer.value = []
      }
      (responses[responseIndex].answer.value as any[]).push({ 
        ...result, type: blob.type, secureName, name: result.name ?? ''
      })
    } else {
      responses[responseIndex].answer.value = { ...result, type: blob.type, secureName, name: result.name ?? '' } 
    }
  }, [responses, handleUpload, fields])

  const submit = useCallback(async (options?: { onPreRedirect?: () => void, onFileUploadsDone?: () => void, onSuccess?: (r: FormResponse) => void, includedFieldIds?: string[], otherEnduserIds?: string[], onBulkErrors?: (errors: { enduserId: string, message: string }[]) => void }) => {
    setSubmitErrorMessage('')
    const hasFile = selectedFiles.find(f => !!f.blobs?.length) !== undefined

    setSubmittingStatus(hasFile ? 'submitting' : 'uploading-files')

    if (hasFile) {
      try { // convert FileBlobs to FileResponses
        for (const blobInfo of selectedFiles) {
          const { blobs, fieldId } = blobInfo
          if (!blobs) continue

          const responseIndex = responses.findIndex(f => f.fieldId === fieldId)

          const response = responses[responseIndex]
          if (response.field?.options?.autoUploadFiles) { continue } // must have uploaded prior to submission

          for (const blob of blobs) {
            await handleFileUpload(blob, fieldId)
          }          
        }

        setSubmittingStatus("submitting")
      } catch(err: any) {
        console.error(err)
        setSubmitErrorMessage(err?.message ?? 'Failed to upload file')
      } finally {
        setSubmittingStatus(undefined)
      }
    }

    options?.onFileUploadsDone?.()

    if (!accessCode && session.type === 'enduser') throw new Error('enduser session without accessCode')
    try {
      // Use templatedResponses for submission to ensure template values are resolved
      const responsesToSubmit = (
        options?.includedFieldIds
          ? options.includedFieldIds.map(id => templatedResponses.find(r => r.fieldId === id)!)
          : templatedResponses.filter(r => r.includeInSubmit)
      )

      // ensure Question Group responses are included
      // see getResponsesWithQuestionGroupAnswers
      for (const r of responsesToSubmit) {
        if (r.answer.type !== 'Question Group') continue

        for (const f of r.answer.value ?? []) {
          const match = templatedResponses.find(r => r.fieldId === f?.id)
          if (!match || responsesToSubmit.find(r => r.fieldId === match.fieldId)) continue

          // hidden in group by conditional logic
          if ((
            match.field.groupShowCondition && !object_is_empty(match.field.groupShowCondition)
            && !responses_satisfy_conditions(responses, match.field.groupShowCondition, logicOptions)
          )) continue

          responsesToSubmit.push(match)
        }
      }

      const errors: { enduserId: string, message: string }[] = []
      for (const eId of [enduserId, ...(options?.otherEnduserIds ?? [])]) {
        try {
          update_local_storage('redirecting_public_group', '')
          const { formResponse, nextFormGroupPublicURL, redirectTo } = await session.api.form_responses.submit_form_response({ 
            accessCode : (
              accessCode 
              || (await (
                session as any as Session).api.form_responses.prepare_form_response({
                  formId, enduserId: eId, isInternalNote, title: formTitle,
                  parentResponseId, rootResponseId,

                  carePlanId,
                  context,
                  calendarEventId,
                  groupId,
                  groupInstance,
                  groupPosition,
                })
              ).accessCode
            ),
            responses: [
              ...responsesToSubmit,
              // include existing responses in case previously saved as draft
              ...(existingResponses ?? []).filter(r =>
                !responsesToSubmit.find(_r => r.fieldId === _r.fieldId)
                // but don't include responses which were populated from a patient field and not a prior response
                // if these are edited, they would be included in responsesToSubmit
                && !r.isPrepopulatedFromEnduserField
              )
              // initializeFields leverages filter_stale_choices to strip answers whose options are no longer visible in multiple choice type questions
              // existingResponses may still carry stale values for fields the user didn't interact with this session, but preserving them as-is avoids unexpected data loss
            ],
            automationStepId,
            customerId,
            productIds: responsesToSubmit.flatMap(r => r.field?.options?.productIds ?? []),
            utm: get_utm_params(),
            // only the primary enduser's response may carry the AI summary — otherEnduserIds
            // (bulk-for-event / bulk submit) are DIFFERENT patients, and the summary was
            // generated for `enduserId` only.
            ...(getEnduserAISummary && eId === enduserId ? { enduserAISummary: getEnduserAISummary() } : {}),
            // flags the display language only — the responses above are always the English source values
            ...(viewedInLanguage && viewedInLanguage !== 'en' ? { viewedInLanguage } : {}),
          })

          // do actual redirect later to prevent popup
          if (isPublicForm && nextFormGroupPublicURL) { 
            update_local_storage('redirecting_public_group', 'true')
          }

          if (!options?.otherEnduserIds?.length) { // only track for signle submission
            if (ga4measurementId) {
              ReactGA.event({
                category: `form_${formResponse.formId}`,
                action: "Form Submitted",
                label: "Form Submitted",
                transport: "beacon",
                value: 2,
              });
            }
            emit_gtm_event({ event: 'form_submitted', formId: formResponse.formId, fieldId: '', title: '', status: '', previousTitle: '', })
            updateLocalFormResponse(formResponse.id, formResponse)
            options?.onPreRedirect?.() // in case redirect on success
            options?.onSuccess?.(formResponse)
          } else {
            if (eId === options.otherEnduserIds[options.otherEnduserIds.length -1]) {
              updateLocalFormResponse(formResponse.id, formResponse)
              options?.onPreRedirect?.() // in case redirect on success
              options?.onSuccess?.(formResponse)
            }
          }

          // Handle backend-provided redirect (e.g., Beluga booking link) with highest priority
          if (redirectTo) {
            window.location.href = redirectTo
          }
          // Handle form group continuation redirect
          else if (isPublicForm && nextFormGroupPublicURL) {
            window.location.href = nextFormGroupPublicURL
          }
        } catch(err: any) {
          if (options?.onBulkErrors) { // only track for signle submission
            errors.push({ enduserId: eId, message: err?.message || err?.toString() })
          }
        }
      }
      if (errors.length) {
        options?.onBulkErrors?.(errors)
      }

      try {
        window.parent?.postMessage({ type: 'Form Submitted' }, "*")
      } catch(err) {}

      if (goBackURL) {
        (window?.top ?? window).location.href = append_current_utm_params(goBackURL);
      }
      if (submitRedirectURL) {
        (window?.top ?? window).location.href = append_current_utm_params(submitRedirectURL);
      }
      if (form?.redirectToBookedAppointmentOnSubmit) {
        const url = bookedAppointmentJoinLinkRef.current
        if (url) {
          (window?.top ?? window).location.href = append_current_utm_params(url);
        }
      }
    } catch(err: any) {
      console.error(err)
      setSubmitErrorMessage(err?.message ?? 'An error occurred')
    } finally {
      setSubmittingStatus(undefined)
    }
  }, [accessCode, automationStepId, enduserId, responses, templatedResponses, selectedFiles, session, handleUpload, existingResponses, ga4measurementId, rootResponseId, parentResponseId, calendarEventId, goBackURL, logicOptions, handleFileUpload, viewedInLanguage])

  const isNextDisabled = useCallback(() => {
    if (uploadingFiles.length) { return true }

    if (activeField.children.length === 0) {
      return true
    }

    if (validateField(activeField.value)) {
      return true
    }

    return false
  }, [activeField, validateField, uploadingFiles])

  // The id of the field whose answer requested an auto-advance, or null for none pending. A field
  // id rather than a bare flag because the answer that requests the advance can land long after it
  // was given -- a Stripe payment succeeding, an Appointment Booking postMessage, a Chargebee
  // payment-source check coming back -- by which time the patient may have pressed Previous and be
  // sitting on a different question. A flag carried no way to tell, so a late answer advanced
  // whichever question happened to be active when it arrived, silently undoing that navigation.
  const autoAdvanceRequestRef = useRef<string | null>(null)
  // Holds the pending auto-advance timer. It lives outside the effect below (rather than in the
  // effect's closure, cleared by its cleanup) so that a re-render during the 250ms wait neither
  // cancels the advance nor schedules a second one.
  const autoAdvanceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Drops BOTH halves of a pending auto-advance: the armed timer and the not-yet-consumed request
  // set by onFieldChange. Clearing only the timer is not enough for a caller outside the hook:
  // child effects flush before the parent's, so TellescopeSingleQuestionFlow's auto-submit effect
  // runs before the effect below. With the request left set, the parent would schedule a fresh
  // advance immediately after the child cancelled it, and a form with both autoSubmit and
  // autoAdvance would flash the next question while submitting.
  const cancelPendingAutoAdvance = useCallback(() => {
    autoAdvanceRequestRef.current = null

    if (autoAdvanceTimeoutRef.current === null) return
    clearTimeout(autoAdvanceTimeoutRef.current)
    autoAdvanceTimeoutRef.current = null
  }, [])
  // don't make option, to avoid user passing invalid data, like an onclick event
  const goToNextField = useCallback((answer: FormResponseValue['answer'] | undefined) => {
    if (!currentValue) return
    if (isNextDisabled() && currentValue?.answer.type !== 'Hidden Value') return

    // We are leaving this question, so any auto-advance timer scheduled for it is stale. Drop it:
    // left pending it would both fail its own fire-time check and, worse, make the pending-timer
    // guard swallow the next question's auto-advance request. When the timer itself is what called
    // us it has already cleared the ref, so this is a no-op.
    cancelPendingAutoAdvance()

    lastNavigationDirectionRef.current = 'forward'
    console.log('going to next field')
    if (currentValue.answer.type === 'Question Group') {
      const responsesToSave = (
        (currentValue.field.options?.subFields || [])
        .map(({ id }) => responses.find(f => f.fieldId === id)!)
        .filter(f => f && f?.answer.type !== 'file' && f?.answer.type !== 'files')
      )
      if (responsesToSave.length) {
        session.api.form_responses.save_field_response({
          accessCode,
          formResponseId,
          responses: responsesToSave,
        })
        .catch(console.error)
      }
    } 
    else if (currentValue?.answer?.type !== 'file' && currentValue?.answer?.type !== 'files' && (formResponseId || accessCode)) {
      session.api.form_responses.save_field_response({
        accessCode,
        formResponseId,
        response: {
          ...currentValue,
          answer: answer || currentValue.answer
        },
      })
      .catch(console.error)
    }

    try { window.scrollTo({ top: 0 }) } catch(err) {} // scroll to top if needed
    setActiveField(activeField => {
      let newField = getNextField(activeField, currentValue, responses, logicOptions)

      // when autoadvancing, prevent adding duplicates by checking whether already on stack
      if (newField !== undefined && !prevFieldStackRef.current.find(v => v.value.id === activeField?.value.id)) {
        prevFieldStackRef.current.push(activeField)
        setCurrentPageIndex(i => i + 1)
      }
      
      return newField || activeField
    })
  }, [prevFieldStackRef, currentValue, isNextDisabled, updateFormResponse, session, responses, logicOptions, accessCode, formResponseId, setActiveField, setCurrentPageIndex, cancelPendingAutoAdvance])

  // The timer below calls whatever goToNextField is current when it fires, not the one captured when
  // it was scheduled, so the advance sees the latest responses and re-checks isNextDisabled() at fire
  // time. activeFieldId comes along so the timer can tell whether the form already moved on.
  // useLayoutEffect, not useEffect: this runs inside the commit, so no timer can fire between a
  // render that moved the form on and the ref catching up to it.
  const latestAutoAdvanceRef = useRef({ goToNextField, activeFieldId: activeField?.value?.id })
  useLayoutEffect(() => {
    latestAutoAdvanceRef.current = { goToNextField, activeFieldId: activeField?.value?.id }
  }, [goToNextField, activeField])

  useEffect(() => {
    if (dontAutoadvance) {
      // a form that can't auto-advance must not fire a timer scheduled before the flag flipped
      // (cancelPendingAutoAdvance drops the pending request too)
      cancelPendingAutoAdvance()
      return
    }
    const requestedFieldId = autoAdvanceRequestRef.current
    if (requestedFieldId === null) return
    // Consume the request before any guard below, never after one: leaving it set would schedule a
    // fresh timer on the render that follows the pending one firing, skipping a question.
    autoAdvanceRequestRef.current = null

    const scheduledForFieldId = activeField?.value?.id

    // Only an answer to the question the patient is actually on may advance the form. Anything else
    // is a late async answer for a question already left behind (see autoAdvanceRequestRef), and
    // advancing on it would move the form off a question the patient has not answered -- undoing a
    // Previous they pressed while the answer was still in flight.
    //
    // Sub-fields of the active Question Group count as the active question. A group is never itself
    // autoadvance-eligible (field_can_autoadvance returns false for 'Question Group'), so a group's
    // request can ONLY ever arrive carrying a sub-field id, and an exact-match test would remove
    // Question Group auto-advance altogether. goToNextField still validates the whole group first.
    if (
         requestedFieldId !== scheduledForFieldId
      && !(
           activeField?.value?.type === 'Question Group'
        && activeField?.value?.options?.subFields?.some(s => s.id === requestedFieldId)
      )
    ) return

    // An advance is already pending (a second answer on the same question inside the window, e.g. a
    // changed radio choice or a double click). Keep the first timer and drop this request: two timers
    // would advance twice.
    if (autoAdvanceTimeoutRef.current !== null) return

    // add slight delay so it's obvious which answer was selected before proceeding
    autoAdvanceTimeoutRef.current = setTimeout(() => {
      autoAdvanceTimeoutRef.current = null

      const { goToNextField: latestGoToNextField, activeFieldId } = latestAutoAdvanceRef.current
      // The form already moved off the answered question while we waited; advancing now would skip a
      // question. goToNextField/goToPreviousField cancel this timer themselves, so in practice this
      // covers the one path that moves activeField without them: the startingFieldId
      // "pick up where you left off" effect above, which calls setActiveField directly.
      if (activeFieldId !== scheduledForFieldId) return

      latestGoToNextField(undefined)
    }, 250)

    // Deliberately no cleanup that clears the timer. This effect re-runs on any change to responses,
    // goToNextField (which itself changes with currentValue, isNextDisabled, logicOptions and
    // formResponseId) or dontAutoadvance. Clearing the timer there and bailing out of the re-run
    // (the request having already been consumed) silently dropped the advance whenever the form
    // re-rendered inside the 250ms window -- which is exactly what a Stripe payment succeeding does.
    // The pending timer is cancelled only when the form actually leaves the question it was
    // scheduled for (goToNextField / goToPreviousField) and on unmount, by the effect below.
  }, [responses, goToNextField, dontAutoadvance, cancelPendingAutoAdvance, activeField])

  useEffect(() => cancelPendingAutoAdvance, [cancelPendingAutoAdvance])

  const isPreviousDisabled = useCallback(() => (
      prevFieldStackRef.current.length === 0 
   || activeField?.value?.options?.disableGoBack === true
  ), [prevFieldStackRef, activeField?.value?.options?.disableGoBack])

  const goToPreviousField = useCallback(() => {
    if (isPreviousDisabled()) return

    cancelPendingAutoAdvance() // leaving this question: see goToNextField

    lastNavigationDirectionRef.current = 'backward'
    updateInclusion(false)

    const previous = prevFieldStackRef.current.pop()
    if (previous) { 
      try { window.scrollTo({ top: 0 }) } catch(err) {} // scroll to top if needed
      setActiveField(previous)
      setCurrentPageIndex(i => i - 1)
    }
  }, [isPreviousDisabled, updateInclusion, prevFieldStackRef, cancelPendingAutoAdvance])

  const onFieldChange: ChangeHandler<any> = useCallback((value: FormResponseValueAnswer['value'], fieldId: string, touched=true) => {
    const field = fields.find(f => f.id === fieldId)

    // chargebee_answer_is_confirmed: a collect-payment-method-only Chargebee field records an answer
    // on iframe load that the server has not confirmed yet. Only the verified one may advance.
    if (field?.options?.autoAdvance && field_can_autoadvance(field) && chargebee_answer_is_confirmed(field, value)) {
      autoAdvanceRequestRef.current = fieldId
    }

    setResponses(rs => {
      const updated = rs.map(r => r.fieldId !== fieldId ? r : ({
        ...r,
        touched,
        isCalledOut: shouldCallout(fields?.find(f => f?.id === fieldId), value),
        isHighlightedOnTimeline: fields?.find(f => f?.id === fieldId)?.highlightOnTimeline,
        // description fields are never "active", so the normal updateInclusion effect won't fire for them
        // explicitly mark as included when they receive a non-empty string value (historical data snapshot)
        ...(field?.type === 'description' && typeof value === 'string' && value ? { includeInSubmit: true } : {}),
        answer: {
          ...r.answer,
          value: value as any,
        },
        // keep consistent with initialize existing responses
        computedValueKey: (
          field?.intakeField === 'height'
            ? 'Height' as const
        : field?.intakeField === 'weight' && typeof value === 'number'
            ? 'Weight' as const
        : field?.intakeField === 'dateOfBirth' && r.answer.type === 'dateString'
            ? 'Date of Birth' as const
        : field?.intakeField === 'gender' && (r.answer.type === 'Dropdown' || r.answer.type === 'multiple_choice')
            ? 'Gender' as const
        : field?.intakeField === 'Address' && r.answer.type === 'Address'
            ? 'State' as const
            : undefined
        )
      }))

      // Re-apply filter_stale_choices to every other multiple_choice/Dropdown response now that an upstream
      // answer may have changed which option-level showCondition results have flipped. Without this cascade,
      // selections made earlier in the session for options that are no longer visible would silently persist
      // and pass validation since the stored array remains non-empty.
      return updated.map(r => {
        if (r.fieldId === fieldId) return r
        if (r.answer.type !== 'multiple_choice' && r.answer.type !== 'Dropdown') return r
        const otherField = fields.find(f => f.id === r.fieldId)
        if (!otherField) return r
        if (otherField.type !== 'multiple_choice' && otherField.type !== 'Dropdown') return r

        const prior = r.answer.value as string[] | undefined
        if (!Array.isArray(prior)) return r

        const filtered = filter_stale_choices(prior, otherField, updated, enduser, form)
        if (!Array.isArray(filtered)) return r

        // shallow array comparison — preserve reference if unchanged so memoized derivations don't churn
        if (filtered.length === prior.length && filtered.every((v, i) => v === prior[i])) {
          return r
        }

        const isEmpty = filtered.length === 0
        return {
          ...r,
          ...(isEmpty ? { touched: false, includeInSubmit: false } : {}),
          answer: {
            ...r.answer,
            value: filtered as any,
          },
        }
      })
    })

    // ensure stripe payment is stored as saved immediately
    const saveField = fields.find(f => f.id === fieldId && (f.type === 'Stripe' || f.type === 'Appointment Booking'))
    if (saveField && typeof value === 'string' && (formResponseId || accessCode)) {
      session.api.form_responses.save_field_response({
        accessCode,
        formResponseId,
        response: {
          answer: {
            type: saveField.type as "Stripe" | "Appointment Booking",
            value,
          },
          fieldId: saveField.id,
          fieldTitle: saveField.title,
          externalId: saveField.externalId,
          fieldDescription: saveField.description,
          fieldHtmlDescription: saveField.htmlDescription,
        },
      })
      .catch(console.error)
    }

    const cbSaveField = fields.find(f => f.id === fieldId && (f.type === 'Chargebee'))
    if (cbSaveField && typeof value === 'object' && (formResponseId || accessCode)) {
      session.api.form_responses.save_field_response({
        accessCode,
        formResponseId,
        response: {
          answer: {
            type: cbSaveField.type as "Chargebee",
            value,
          } as any,
          fieldId: cbSaveField.id,
          fieldTitle: cbSaveField.title,
          externalId: cbSaveField.externalId,
          fieldDescription: cbSaveField.description,
          fieldHtmlDescription: cbSaveField.htmlDescription,
        },
      })
      .catch(console.error)
    }
  }, [fields, enduser, form])

  const onAddFile = useCallback((blobs?: FileBlob | FileBlob[], fieldId=activeField.value.id) => {
    setSelectedFiles(fs => fs.map(f => f.fieldId !== fieldId ? f : ({
      ...f,
      blobs: (
        blobs === undefined 
          ? undefined 
          : Array.isArray(blobs) 
            ? blobs
            : [blobs]
      ),
    })))
  }, [activeField, fields])

  return {
    enduserId,
    formResponseId,
    activeField: templatedActiveField, // Use templated activeField for UI display
    currentValue,
    currentFileValue,
    getResponsesWithQuestionGroupAnswers,
    fields,
    responses: templatedResponses, // Use templated responses - only display fields differ, answer values unchanged
    selectedFiles,
    onFieldChange,
    onAddFile,
    isNextDisabled,
    isPreviousDisabled,
    goToPreviousField,
    goToNextField,
    submit,
    showSubmit,
    // submitDisabled,
    submitErrorMessage,
    submittingStatus,
    validateField,
    validateResponsesForFields,
    validateCurrentField,
    existingResponses,
    repeats,
    setRepeats,
    currentPageIndex,
    getNumberOfRemainingPages,
    setCustomerId,
    customization,
    handleDatabaseSelect,
    logicOptions,
    uploadingFiles, setUploadingFiles,
    handleFileUpload,
    isAutoAdvancing,
    cancelPendingAutoAdvance,
    lastNavigationDirectionRef,
    setBookedAppointmentJoinLink,
  }
}

/**
 * Hook for conditional visibility of multiple choice options.
 * Computes visible choices based on showCondition and provides an onChange wrapper
 * that auto-filters hidden choices from selections (event-driven, not useEffect).
 */
export const useConditionalChoices = ({
  choices,
  optionDetails,
  responses,
  enduser,
  form,
  onChange,
  fieldId,
  otherString,
}: {
  choices?: string[]
  optionDetails?: FormFieldOptionDetails[]
  responses?: Response[]
  enduser?: Partial<Enduser>
  form?: Form
  onChange: (value: string[], fieldId: string) => void
  fieldId: string
  otherString: string
}) => {
  // Compute visible choices based on showCondition
  const visibleChoices = useMemo(() => {
    if (!choices) return []
    return choices.filter((choice, index) => {
      const optionDetail = optionDetails?.find(d => d.option === choice) ?? optionDetails?.[index]
      if (!optionDetail?.showCondition || object_is_empty(optionDetail.showCondition)) {
        return true
      }
      return responses_satisfy_conditions(responses || [], optionDetail.showCondition, {
        dateOfBirth: enduser?.dateOfBirth,
        gender: enduser?.gender,
        state: enduser?.state,
        form,
        activeResponses: responses,
      })
    })
  }, [choices, optionDetails, responses, enduser, form])

  // Wrap onChange to auto-filter hidden choices (event-driven)
  const handleChange = useCallback((newValue: string[], fieldId: string) => {
    // Filter out any hidden choices from the new value
    // Allow through: visible choices, the "other" string, and values not in the choices array (custom "other" text)
    const filteredValue = newValue.filter(v =>
      visibleChoices.includes(v) || v === otherString || !choices?.includes(v)
    )
    onChange(filteredValue, fieldId)
  }, [visibleChoices, otherString, choices, onChange])

  return { visibleChoices, handleChange }
}
