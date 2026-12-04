import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Button, CircularProgress, FileBlob, FileUploadHandler, Flex, LinearProgress, LoadingButton, Modal, Paper, Styled, Typography, WithTheme, form_display_text_for_language, useFileUpload, useFormResponses, useSession } from "../index"
import { field_with_templated_text, useListForFormFields, useOrganizationTheme, useTellescopeForm, WithOrganizationTheme, Response, FileResponse, NextFieldLogicOptions } from "./hooks"
import { ChangeHandler, FormInputs } from "./types"
import { AddToDatabaseProps, AddressInput, AllergiesInput, AppointmentBookingInput, BelugaPatientPreferenceInput, BridgeEligibilityInput, CandidEligibilityInput, StediEligibilityInput, ChargeebeeInput, ConditionsInput, DatabaseSelectInput, DateInput, DateStringInput, DropdownInput, EmailInput, EmotiiInput, FileInput, FilesInput, HeightInput, HiddenValueInput, InsuranceInput, LanguageSelect, MedicationsInput, MultipleChoiceInput, NumberInput, PharmacySearchInput, PhoneInput, Progress, RankingInput, RatingInput, RedirectInput, RelatedContactsInput, RichTextInput, SignatureInput, StringInput, StringLongInput, StripeInput, TableInput, TimeInput, TimezoneInput, defaultButtonStyles } from "./inputs.v2"
import { PRIMARY_HEX } from "@tellescope/constants"
import { FormResponse, FormField, Form, Enduser } from "@tellescope/types-client"
import { FormResponseAnswerFileValue, OrganizationTheme } from "@tellescope/types-models"
import { calculate_form_scoring, chargebee_answer_is_confirmed, field_can_autosubmit, form_response_value_to_string, insurance_relationships_for_field, formatted_date, object_is_empty, objects_equivalent, read_local_storage, read_public_form_restart_url, sanitize_user_html, sanitize_user_html_with_iframes, responses_satisfy_conditions, truncate_string } from "@tellescope/utilities"
import { Divider } from "@mui/material"

export const TellescopeFormContainerV2 = ({ businessId, organizationIds, ...props } : {
  businessId?: string,
  organizationIds?: string[],
  dontAddContext?: boolean,
  children: React.ReactNode,
  hideBg?: boolean,
  backgroundColor?: string,
  hideLogo?: boolean,
  showLogo?: boolean,
  logoURL?: string,
  logoHeight?: number,
  logoAlignment?: 'left' | 'center' | 'right',
  language?: string,
  onChangeLanguage?: (l: string) => void,
  languageOptions?: { code: string, label: string }[], // code-based selector for AI form translations; omitted = legacy English/Español
  paperMinHeight?: React.CSSProperties['minHeight'],
  maxWidth?: number,
} & Styled) => {
  // if context already is provided, no need to duplicate
  if (props.dontAddContext) return (
    <TellescopeFormContainerWithThemeV2 {...props} />
  )

  return (
    <WithOrganizationTheme businessId={businessId} organizationIds={organizationIds}>
      <TellescopeFormContainerWithThemeV2 {...props} />
    </WithOrganizationTheme>
  )
}

const TellescopeFormContainerWithThemeV2: typeof TellescopeFormContainerV2 = ({ paperMinHeight=575, children, language, onChangeLanguage, languageOptions, style, hideBg, backgroundColor, hideLogo, showLogo, logoURL, logoHeight, logoAlignment, maxWidth }) => {
  const theme = useOrganizationTheme()

  // V2: No paper background by default, cleaner layout with light blue background
  // Ignore theme colors or white backgrounds - use our V2 default light blue
  const shouldUseCustomBg = backgroundColor && backgroundColor !== theme.themeColor && backgroundColor !== '#ffffff'
  const finalBgColor = shouldUseCustomBg ? backgroundColor : '#F4F3FA'

  const resolvedLogoURL = logoURL || theme?.logoURL

  return (
    <Flex flex={1} column alignItems="center" style={{
      backgroundColor: hideBg ? 'transparent' : finalBgColor,
      overflow: 'auto',
      boxSizing: 'border-box',
      paddingTop: window.innerWidth < 600 ? 20 : 40,
      paddingBottom: window.innerWidth < 600 ? 20 : 40,
      ...style
    }}>
      <Flex flex={1} column style={{
        padding: window.innerWidth < 600 ? '0 12px' : '0 20px',
        maxWidth: maxWidth ?? 650,
        minWidth: 250,
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        ...(window.innerWidth < 600 ? {
          paddingBottom: '80px' // Extra bottom padding on mobile to keep button above Safari navigation
        } : {})
      }}>
        {language && onChangeLanguage &&
          <Flex style={{ marginTop: 22, marginBottom: 20 }}>
            <LanguageSelect value={language} onChange={onChangeLanguage} options={languageOptions} />
          </Flex>
        }
        {showLogo && !hideLogo && (
          resolvedLogoURL
            ? (
              <Flex style={{ justifyContent: LOGO_JUSTIFY[logoAlignment || 'left'], marginBottom: '20px', marginTop: '10px' }}>
                <img src={resolvedLogoURL} alt={theme?.name} style={{ height: logoHeight || LOGO_HEIGHT, maxWidth: 225 }} />
              </Flex>
            )
            : theme?.name
              ? (
                <Typography style={{ fontSize: 22, marginBottom: '20px', marginTop: '10px', textAlign: logoAlignment || 'left', fontWeight: 600 }}>
                  {theme.name}
                </Typography>
              )
              : null
        )}
        {children}
      </Flex>
    </Flex>
  )
}

export interface TellescopeFormProps extends ReturnType<typeof useTellescopeForm> {
  form?: Form,
  isPreview?: boolean,
  onSuccess?: (r: FormResponse) => void,
  customInputs?: FormInputs
  submitted?: boolean,
  thanksMessage?: string,
  htmlThanksMessage?: string,
  showSaveDraft?: boolean,
  formTitle?: string,
  repeats: Record<string, string | number>
  backgroundColor?: string,
  rootResponseId?: string,
  parentResponseId?: string,
  downloadComponent?: React.ReactNode,
  enduser?: Partial<Enduser>,
  groupId?: string,
  groupInstance?: string,
  logoHeight?: number,
  // language selector on the question page (AI form translations); value is a TranslationLanguageCode
  language?: string,
  onChangeLanguage?: (l: string) => void,
  languageOptions?: { code: string, label: string }[],
}

const LOGO_HEIGHT = 40
const LOGO_JUSTIFY = { left: 'flex-start', center: 'center', right: 'flex-end' } as const
export const TellescopeFormV2 = (props : TellescopeFormProps & Styled & { hideBg?: boolean, theme?: OrganizationTheme, inputStyle?: React.CSSProperties }) => (
  <WithOrganizationTheme>
    <TellescopeFormWithContextV2 {...props} logoHeight={props?.logoHeight || props?.form?.customization?.logoHeight} />
  </WithOrganizationTheme>
)

export const QuestionForField = ({
  form,
  value,
  field,
  file,
  responses,
  selectedFiles,
  onAddFile,
  onFieldChange,
  customInputs,
  fields,
  validateField,
  repeats,
  onRepeatsChange,
  setCustomerId,
  handleDatabaseSelect,
  enduser,
  goToPreviousField,
  isPreviousDisabled,
  enduserId,
  formResponseId,
  submit,
  groupId,
  groupInstance,
  goToNextField,
  spacing,
  isSinglePage,
  rootResponseId,
  isInQuestionGroup,
  logicOptions,
  uploadingFiles, setUploadingFiles, handleFileUpload,
  groupFields,
  AddToDatabase,
  lastNavigationDirectionRef,
  setBookedAppointmentJoinLink,
} : {
  spacing?: number,
  form?: Form,
  repeats: Record<string, string | number>,
  onRepeatsChange: (v: Record<string, string | number>) => void,
  value: Response,
  file: FileResponse,
  field: FormField,
  setCustomerId: React.Dispatch<React.SetStateAction<string | undefined>>,
  isSinglePage?: boolean,
  isInQuestionGroup?: boolean,
  questionGroupSize?: number,
  logicOptions?: NextFieldLogicOptions,
  handleFileUpload: (blob: FileBlob, fieldId: string) => Promise<any>,
  uploadingFiles: { fieldId: string }[]
  setUploadingFiles: React.Dispatch<React.SetStateAction<{ fieldId: string }[]>>,
  groupFields?: FormField[],
  AddToDatabase?: React.JSXElementConstructor<AddToDatabaseProps>,
} & Pick<TellescopeFormProps, "rootResponseId" | "goToNextField" | "groupId" | "groupInstance" | "submit" | "formResponseId" | 'enduserId' | 'isPreviousDisabled' | 'goToPreviousField' | 'enduser' | 'handleDatabaseSelect' | 'onAddFile' | 'onFieldChange' | 'fields' | 'customInputs' | 'responses' | 'selectedFiles' | 'validateField' | 'lastNavigationDirectionRef' | 'setBookedAppointmentJoinLink'>) => {
  const String = customInputs?.['string'] ?? StringInput
  const StringLong = customInputs?.['stringLong'] ?? StringLongInput
  const Email = customInputs?.['email'] ?? EmailInput
  const Number = customInputs?.['number'] ?? NumberInput
  const Phone = customInputs?.['phone'] ?? PhoneInput 
  const ResolvedDateInput = customInputs?.['date'] ?? DateInput 
  const Signature = customInputs?.['signature'] ?? SignatureInput 
  const MultipleChoice = customInputs?.['multiple_choice'] ?? MultipleChoiceInput 
  const Stripe = customInputs?.['Stripe'] ?? StripeInput 
  const Chargebee = customInputs?.['Chargebee'] ?? ChargeebeeInput 
  const File = customInputs?.['file'] ?? FileInput 
  const Files = customInputs?.['files'] ?? FilesInput 
  const Ranking = customInputs?.['ranking'] ?? RankingInput
  const Rating = customInputs?.['rating'] ?? RatingInput
  const Address = customInputs?.['Address'] ?? AddressInput
  const Time = customInputs?.['Time'] ?? TimeInput
  const TimeZone = customInputs?.['Timezone'] ?? TimezoneInput
  const Dropdown = customInputs?.['Dropdown'] ?? DropdownInput
  const DatabaseSelect = customInputs?.['Database Select'] ?? DatabaseSelectInput
  const Medications = customInputs?.['Medications'] ?? MedicationsInput
  const RelatedContacts = customInputs?.['Related Contacts'] ?? RelatedContactsInput
  const Insurance = customInputs?.['Insurance'] ?? InsuranceInput
  const BridgeEligibility = customInputs?.['Bridge Eligibility'] ?? BridgeEligibilityInput
  const CandidEligibility = customInputs?.['Candid Eligibility'] ?? CandidEligibilityInput
  const StediEligibility = customInputs?.['Stedi Eligibility'] ?? StediEligibilityInput
  const AppointmentBooking = customInputs?.['Appointment Booking'] ?? AppointmentBookingInput
  const Height = customInputs?.['Height'] ?? HeightInput
  const Redirect = customInputs?.['Redirect'] ?? RedirectInput
  const HiddenValue = customInputs?.['Hidden Value'] ?? HiddenValueInput
  const Emotii = customInputs?.['Emotii'] ?? EmotiiInput
  const Allergies = customInputs?.['Allergies'] ?? AllergiesInput
  const Conditions = customInputs?.['Conditions'] ?? ConditionsInput
  const RichText = customInputs?.['Rich Text'] ?? RichTextInput
  const BelugaPatientPreference = customInputs?.['Beluga Patient Preference'] ?? BelugaPatientPreferenceInput
  const PharmacySearch = customInputs?.['Pharmacy Search'] ?? PharmacySearchInput

  const validationMessage = validateField(field)

  const feedback = useMemo(() => (
    (field.feedback || [])
    .filter(({ display, ifEquals }) => (
      ifEquals === value.answer.value
      || (Array.isArray(value.answer.value) && value.answer.value.includes(ifEquals as any))
    ))
    .map(v => v.display)
  ), [field.feedback, value])

  if (!value) return null
  if (
    isInQuestionGroup 
    && field.groupShowCondition && !object_is_empty(field.groupShowCondition)
    && !responses_satisfy_conditions(responses, field.groupShowCondition, logicOptions)
  ) {
      return null
  }
  return (
    // margin leaves room for error message in Question Group
    <Flex column flex={1} style={{ marginBottom: spacing ?? 25 }} id={field.id}>
      {field.type !== 'Redirect' && field.title &&
        <Typography component="h4" style={{
          marginTop: 15, // ensures PDF display doesn't push description into overlap with logo / title at top of form
          marginBottom: 14,
          fontSize: field.titleFontSize || (field.type === 'Question Group' ? 22 : 20),
          fontWeight: field.type === 'Question Group' ? 'bold' : undefined,
        }}>
          {form_display_text_for_language(form, field.title)}{!(field.isOptional || field.type === 'description' || field.type === 'Question Group' || field.type === 'Insurance' || field.type === 'Bridge Eligibility' || field.type === 'Candid Eligibility' || field.type === 'Stedi Eligibility') ? '*' : ''}
        </Typography>
      }
      {!field.title && (field.type === 'Question Group' || field.type === 'signature') && !form?.customization?.hideLogo &&
        // ensures PDF display doesn't push description into overlap with logo / title at top of form
        // also ensures spacing between logo and question group
        <div style={{ marginTop: 15 }}></div>
      }

      <Description field={field} form={form} style={{ fontSize: 14, color: '#00000099', marginBottom: 11 }} />

      {feedback.length > 0 &&
        <Flex column style={{ marginBottom: 11, marginTop: 3, }}>
          {feedback.map((f, i) => (
            <Typography key={i} color="error" style={{ fontSize: 20 }}>
              {f && form_display_text_for_language(form, f)}
            </Typography>
          ))}
        </Flex>
      }

      {
        // If field has pre-populated value and is set to be disabled when pre-populated, show as underlined text
        field.disabledWhenPrepopulated && value.answer.value !== undefined && value.answer.value !== null && value.answer.value !== '' ? (
          <div
            style={{ 
              padding: '8px 0',
              borderBottom: '1px solid rgba(0, 0, 0, 0.42)',
              width: '100%'
            }}
          >
            <Typography 
              style={{ 
                fontSize: '1rem',
                color: 'rgba(0, 0, 0, 0.87)',
                whiteSpace: 'pre-wrap'
              }}
            >
              {form_response_value_to_string(value.answer.value)}
            </Typography>
          </div>
        )
        : field.type === 'file' ? (
          <File field={field} value={file.blobs?.[0] as any} onChange={onAddFile as any} form={form}
            enduserId={enduserId}
            existingFileName={
              value.answer.type === 'file'
                ? value.answer.value?.name
                : ''
            }
            handleFileUpload={handleFileUpload} uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
            onSelectExistingFile={v => onFieldChange(v as any, field.id)}
          />
        )
        : field.type === 'files' ? (
          <Files field={field} value={file.blobs as any} onChange={onAddFile as any} form={form}
            enduserId={enduserId}
            // existingFileName={
            //   value.answer.type === 'files'
            //     ? value.answer.value?.name
            //     : ''
            // }
            handleFileUpload={handleFileUpload} uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
            existingSelections={
              value.answer.type === 'files' && Array.isArray(value.answer.value)
                ? value.answer.value.filter(av => !file.blobs?.some(b => b.name === av.name))
                : undefined
            }
            onSelectExistingFile={v => {
              const current = value.answer.type === 'files' && Array.isArray(value.answer.value) ? value.answer.value : []
              onFieldChange([...current, v] as any, field.id)
            }}
            onRemoveExistingFile={secureName => {
              const current = value.answer.type === 'files' && Array.isArray(value.answer.value) ? value.answer.value : []
              onFieldChange(current.filter(f => f.secureName !== secureName) as any, field.id)
            }}
          />
        )
        : field.type === 'dateString' ? (
          <DateStringInput field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'string'>} form={form} />
        )
        : field.type === 'Hidden Value' ? (
          <HiddenValue groupFields={groupFields} isSinglePage={isSinglePage} goToNextField={goToNextField} goToPreviousField={goToPreviousField} field={field} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<any>} form={form} lastNavigationDirectionRef={lastNavigationDirectionRef} />
        )
        : field.type === 'Address' ? (
          <Address field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Emotii' ? (
          <Emotii enduser={enduser} enduserId={enduserId} field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Allergies' ? (
          <Allergies enduser={enduser} enduserId={enduserId} field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Conditions' ? (
          <Conditions enduser={enduser} enduserId={enduserId} field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Height' ? (
          <Height field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Redirect' ? (
          <Redirect enduserId={enduserId} rootResponseId={rootResponseId} formResponseId={formResponseId} responses={responses} enduser={enduser} groupId={groupId} groupInsance={groupInstance} submit={submit} field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'Related Contacts' ? (
          <RelatedContacts field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form} />
        )
        : field.type === 'string' ? (
          <String field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'string'>} form={form} error={!!validationMessage && (!['A response is required', 'A value must be checked', 'A file is required', 'Enter a valid phone number', 'Insurer is required'].includes(validationMessage) || value.touched)} />
        )
        : field.type === 'Appointment Booking' ? (
          <AppointmentBooking key={field.id} untemplatedTitle={fields.find(f => f.id === field.id)?.title} formResponseId={formResponseId} enduserId={enduserId} goToPreviousField={goToPreviousField} isPreviousDisabled={isPreviousDisabled} responses={responses} field={field} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'Appointment Booking'>} form={form} setBookedAppointmentJoinLink={setBookedAppointmentJoinLink} />
        )
        : field.type === 'Stripe' ? (
          <Stripe enduserId={enduserId} field={field} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<any>} setCustomerId={setCustomerId} form={form} responses={responses} enduser={enduser} />
        )
        : field.type === 'Chargebee' ? (
          <Chargebee enduserId={enduserId} field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Chargebee'>} setCustomerId={setCustomerId} form={form} responses={responses} />
        )
        : field.type === 'stringLong' ? (
          <StringLong field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'string' | 'stringLong'>} form={form} error={!!validationMessage && (!['A response is required', 'A value must be checked', 'A file is required', 'Enter a valid phone number', 'Insurer is required'].includes(validationMessage) || value.touched)} />
        )
        : field.type === 'Rich Text' ? (
          <RichText key={field.id} field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'Rich Text'>} form={form} />
        )
        : field.type === 'email' ? (
          <Email field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'email'>} form={form} error={!!validationMessage && (!['A response is required', 'A value must be checked', 'A file is required', 'Enter a valid phone number', 'Insurer is required'].includes(validationMessage) || value.touched)} />
        )
        : field.type === 'number' ? (
          <Number field={field} disabled={value.disabled} value={value.answer.value as number} onChange={onFieldChange as ChangeHandler<'number'>} form={form} error={!!validationMessage && (!['A response is required', 'A value must be checked', 'A file is required', 'Enter a valid phone number', 'Insurer is required'].includes(validationMessage) || value.touched)} />
        )
        : field.type === 'phone' ? (
          <Phone field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'phone'>} form={form} error={!!validationMessage && (!['A response is required', 'A value must be checked', 'A file is required', 'Enter a valid phone number', 'Insurer is required'].includes(validationMessage) || value.touched)} />
        )
        : field.type === 'date' ? (
          <ResolvedDateInput field={field} disabled={value.disabled} value={value.answer.value ? new Date(value.answer.value as string | Date) : undefined} onChange={onFieldChange as ChangeHandler<'date'>} form={form} />
        )
        : field.type === 'signature' ? (
          <Signature enduser={enduser} field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'signature'>} form={form}/>
        )
        : field.type === 'multiple_choice' ? (
          <MultipleChoice field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'multiple_choice'>} form={form} responses={responses} enduser={enduser}/>
        )
        : field.type === 'Dropdown' ? (
          <Dropdown field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Dropdown'>} form={form}/>
        )
        : field.type === 'Database Select' ? (
          <DatabaseSelect field={field} disabled={value.disabled} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Database Select'>} 
            onDatabaseSelect={handleDatabaseSelect}
            responses={responses} form={form}
            AddToDatabase={AddToDatabase}
          />
        )
        : field.type === 'Medications' ? (
          <Medications field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Medications'>} form={form}/>
        )
        : field.type === 'Beluga Patient Preference' ? (
          <BelugaPatientPreference field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Beluga Patient Preference'>} form={form}/>
        )
        : field.type === 'Insurance' ? (
          <Insurance field={field} value={value.answer.value as any} form={form}
            onDatabaseSelect={handleDatabaseSelect}
            enduser={enduser} responses={responses} // for filtering insurers by state
            onChange={(v, fieldId) => (onFieldChange as ChangeHandler<'Insurance'>)({
              ...v,
              // Initializes the relationship when the patient fills any other insurance input without
              // touching the selector. Reads the SAME derived default the selector displays and
              // validateBasicField enforces (CU-1dfjxwuyxmg): with a configured list that excludes
              // Self, hard-coding 'Self' here stored Self while the screen said Spouse.
              relationship: v?.relationship || insurance_relationships_for_field(field).defaultRelationship,
            }, fieldId)}
          />
        )
        : field.type === 'Bridge Eligibility' ? (
          <BridgeEligibility field={field} value={value.answer.value as any} form={form}
            enduser={enduser} responses={responses} enduserId={enduserId}
            onChange={onFieldChange as ChangeHandler<'Bridge Eligibility'>}
          />
        )
        : field.type === 'Candid Eligibility' ? (
          <CandidEligibility field={field} value={value.answer.value as any} form={form}
            enduser={enduser} responses={responses} enduserId={enduserId}
            onChange={onFieldChange as ChangeHandler<'Candid Eligibility'>}
          />
        )
        : field.type === 'Stedi Eligibility' ? (
          <StediEligibility field={field} value={value.answer.value as any} form={form}
            enduser={enduser} responses={responses} enduserId={enduserId} formResponseId={formResponseId}
            onChange={onFieldChange as ChangeHandler<'Stedi Eligibility'>}
          />
        )
        : field.type === 'Pharmacy Search' ? (
          <PharmacySearch field={field} value={value.answer.value as any} form={form}
            enduser={enduser} responses={responses}
            onChange={onFieldChange as ChangeHandler<'Pharmacy Search'>}
          />
        )
        : field.type === 'rating' ? (
          <Rating field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'rating'>} form={form}/>
        )
        : field.type === 'ranking' ? (
          <Ranking field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'ranking'>} form={form}/>
        )
        : field.type === 'Table Input' ? (
          <TableInput field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form}/>
        )
        : field.type === 'Timezone' ? (
          <TimezoneInput field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'Timezone'>} form={form}/>
        )
        : field.type === 'Time' ? (
          <Time field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<any>} form={form}/>
        )
        : field.type === 'Question Group' ? (
          <Flex column flex={1}>
          {(field.options?.subFields ?? []).map(({ id }, indexInGroup) => {
            const match = fields.find(f => f.id === id)
            if (!match) return null

            const value = responses.find(r => r.fieldId === match.id)
            const file = selectedFiles.find(r => r.fieldId === match.id)
            if (!value) return null
            if (!file) return null

            return (
              <Flex key={id} flex={1}>
                <QuestionForField groupId={groupId} groupInstance={groupInstance} customInputs={customInputs} field={field_with_templated_text(match, value)} fields={fields} handleDatabaseSelect={handleDatabaseSelect}
                  enduser={enduser} goToPreviousField={goToPreviousField} isPreviousDisabled={isPreviousDisabled} goToNextField={goToNextField}
                  form={form} formResponseId={formResponseId} rootResponseId={rootResponseId} submit={submit}
                  repeats={repeats} onRepeatsChange={onRepeatsChange} setCustomerId={setCustomerId}
                  value={value} file={file}
                  onAddFile={onAddFile} onFieldChange={onFieldChange}
                  responses={responses} selectedFiles={selectedFiles}
                  validateField={validateField} enduserId={enduserId}
                  spacing={field.options?.groupPadding}
                  logicOptions={logicOptions}
                  isInQuestionGroup
                  groupFields={
                    fields.filter(f => field.options?.subFields?.find(s => s.id === f.id))
                  }
                  questionGroupSize={field.options?.subFields?.length}
                  uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
                  handleFileUpload={handleFileUpload}
                  AddToDatabase={AddToDatabase}
                  lastNavigationDirectionRef={lastNavigationDirectionRef}
                  setBookedAppointmentJoinLink={setBookedAppointmentJoinLink}
                />
              </Flex>
            )
          })}
          </Flex>
        )
        : null
      }

      {field.options?.repeat && (
        <Flex style={{ marginTop: '8px' }}>
        {
          field.type === 'string' ? (
            <String field={field} label="Repeat" value={repeats[field.id] as string ?? ''} onChange={u => onRepeatsChange({ ...repeats, [field.id]: u! })} form={form} />
          )
          : field.type === 'stringLong' ? (
            <StringLong field={field} label="Repeat" value={repeats[field.id] as string ?? ''} onChange={u => onRepeatsChange({ ...repeats, [field.id]: u! })} form={form} />
          )
          : field.type === 'number' ? (
            <Number field={field} label="Repeat" value={repeats[field.id] as number ?? ''} onChange={u => onRepeatsChange({ ...repeats, [field.id]: u! })} form={form} />
          )
          : null
        }
        </Flex>
      )}

      {field.type !== 'Question Group' &&
        <Typography color="error" style={{ marginTop: 3, height: 10, fontSize: 14, marginBottom: -10 }}>
          {(validationMessage === 'A response is required' || validationMessage === 'A value must be checked' || validationMessage === 'A file is required' || 'Enter a valid phone number' || 'Insurer is required')
            ? value.touched
              ? form_display_text_for_language(form, validationMessage)
              : null
            : form_display_text_for_language(form, validationMessage)
          }
        </Typography>
      }
    </Flex>
  )
}

export const TellescopeSingleQuestionFlowV2: typeof TellescopeFormV2 = ({
  form,
  activeField,
  currentFileValue,
  customInputs,
  currentValue,
  submitErrorMessage,
  onAddFile,
  onFieldChange,
  goToNextField,
  goToPreviousField,
  isAutoAdvancing,
  isNextDisabled,
  isPreviousDisabled,
  submit,
  showSubmit,
  submittingStatus,
  validateField,

  thanksMessage="Your response was successfully recorded",
  htmlThanksMessage,
  submitted,
  onSuccess,
  isPreview,
  theme,

  fields,
  responses,
  selectedFiles,
  inputStyle,
  repeats,
  setRepeats,

  currentPageIndex,
  getNumberOfRemainingPages,
  validateCurrentField,
  handleDatabaseSelect,

  setCustomerId,
  customization,
  enduserId,
  enduser,
  formResponseId,
  groupId,
  groupInstance,
  logicOptions,
  uploadingFiles, setUploadingFiles, handleFileUpload,
  cancelPendingAutoAdvance,
  lastNavigationDirectionRef,
  setBookedAppointmentJoinLink,
}) => {
  const beforeunloadHandler = React.useCallback((e: BeforeUnloadEvent) => {
    try {
      e.preventDefault()
      e.returnValue = 'You have unsaved changes'
    } catch(err) { }

    return ''
  }, [])

  const [uploading, setUploading] = useState(false)
  const [autosubmitting, setAutoSubmitting] = useState(false)

  useEffect(() => {
    // ensure redirect question doesn't trip this alert
    if (activeField.value.type === 'Redirect') { return }

    window.addEventListener('beforeunload', beforeunloadHandler)
    return () => { window.removeEventListener('beforeunload', beforeunloadHandler) }
  }, [beforeunloadHandler, activeField])

  const handleSubmit = useCallback(async (options?: { onFileUploadsDone?: () => void }) => {
    if (isPreview) {
      return onSuccess?.({} as any)
    } 


    await submit({ 
      onSuccess,
      ...options,
      onPreRedirect: () => {
        // submission may trigger a redirect, so don't block with warning message
        try {
          window.removeEventListener('beforeunload', beforeunloadHandler) 
        } catch(err) {}
      }
    })
  }, [isPreview, onSuccess, submit, beforeunloadHandler])

  const autoSubmitRef = useRef(false)
  // Which question auto-submit fired for. A later answer on that same question -- a second payment
  // confirmation completing, say -- re-arms auto-advance through onFieldChange, and the early
  // return below would otherwise leave it armed: the submit is already in flight, so nothing else
  // cancels it and the next question flashes up mid-submission. Scoped to the field rather than
  // folded into autoSubmitRef so no OTHER question's legitimate auto-advance is cancelled.
  //
  // Neither ref is reset by a FAILED submission, so a further answer on that question no longer
  // auto-advances where it used to. That is the intended reading of "auto-submit wins" and is not a
  // dead end -- the error is shown and Next stays enabled for the patient to press themselves.
  const autoSubmittedFieldIdRef = useRef<string | null>(null)
  useEffect(() => {
    if (!activeField.value.options?.autoSubmit) {
      return  
    }
    if (autoSubmitRef.current) {
      if (autoSubmittedFieldIdRef.current === activeField.value.id) cancelPendingAutoAdvance()
      return
    }

    // chargebee_answer_is_confirmed: a collect-payment-method-only Chargebee answer only counts once
    // the server has confirmed a payment source on the customer (value.url === 'verified').
    if (responses.find(r => (
         r.fieldId === activeField.value.id
      && field_can_autosubmit(activeField.value)
      && r.answer.value
      && chargebee_answer_is_confirmed(activeField.value, r.answer.value)
    ))) {
      autoSubmitRef.current = true
      autoSubmittedFieldIdRef.current = activeField.value.id
      // A field may have BOTH autoSubmit and autoAdvance set. Auto-submit wins: drop the pending
      // 250ms advance (and the request behind it) so the next question never flashes up, and
      // so the submitted response is the one the patient actually reached.
      // Called unconditionally on purpose: the prop is required (TellescopeFormProps extends the
      // hook's return), so a parent that stops spreading the hook result is a compile error here
      // rather than a silent return of the flash.
      cancelPendingAutoAdvance()
      setAutoSubmitting(true)
      handleSubmit()
      .finally(() => setAutoSubmitting(false))
    }
  }, [handleSubmit, responses, activeField, cancelPendingAutoAdvance])

  const validationMessage = validateField(activeField.value)

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (
      e.key === 'Enter'
    && !(activeField.value.type === 'Dropdown' && activeField.value.options?.other && !activeField.value.options?.radio)
    ) {
      if (activeField.value.type === 'stringLong') return // 
      if (activeField.value.type === 'Question Group') return // ensure enter is allowed in stringLong at end of a question group before next
      if (isNextDisabled()) return
      goToNextField(undefined)
    } 
  }, [activeField, isNextDisabled, goToNextField, isPreviousDisabled, goToPreviousField])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => { window.removeEventListener('keydown', handleKeyPress)}
  }, [handleKeyPress])

  const numRemainingPages = getNumberOfRemainingPages()

  // Calculate current score if real-time scoring is enabled
  const currentScores = useMemo(() => {
    if (!form?.realTimeScoring || !form.scoring?.length) return null

    return calculate_form_scoring({
      response: { responses },
      form: { scoring: form.scoring }
    })
  }, [form?.realTimeScoring, form?.scoring, responses])

  if (!(currentValue && currentFileValue)) return <></>

  // Show loading state while auto-advancing to target question
  if (isAutoAdvancing) {
    return (
      <Flex column alignItems="center" style={{ minHeight: 200, justifyContent: 'center' }}>
        <CircularProgress size={40} />
        <Typography style={{ marginTop: 16, textAlign: 'center' }}>
          Picking up where you left off...
        </Typography>
      </Flex>
    )
  }

  return (
    submitted
      ? <ThanksMessage htmlThanksMessage={htmlThanksMessage} thanksMessage={thanksMessage} form={form}
          showRestartAtEnd={customization?.showRestartAtEnd}
        />
      : (
        <Flex column flex={1} style={{ justifyContent: 'space-between' }}>
          {/* V2: Top section - progress, logo, and content */}
          <Flex column>
            {/* V2: Progress bar at top */}
            {!customization?.hideProgressBar &&
              <Progress
                numerator={currentPageIndex + (validateCurrentField() ? 0 : 1)}
                denominator={currentPageIndex + 1 + numRemainingPages}
                style={{ marginBottom: '20px' }}
                color={customization?.primaryColor ?? theme?.themeColor ?? '#798ED0'}
              />
            }

            {/* V2: Logo below progress bar, alignment controlled by customization (default left) */}
            {!customization?.hideLogo && (
              (customization?.logoURL || theme?.logoURL)
                ? (
                  <Flex style={{ justifyContent: LOGO_JUSTIFY[customization?.logoAlignment || 'left'], marginBottom: '20px' }}>
                    <img src={customization?.logoURL || theme?.logoURL} alt={theme?.name} style={{ height: customization?.logoHeight || LOGO_HEIGHT, maxWidth: 225 }} />
                  </Flex>
                )
                : (
                  <Typography style={{ fontSize: 22, marginBottom: '20px', textAlign: customization?.logoAlignment || 'left', fontWeight: 600 }}>
                    {theme?.name}
                  </Typography>
                )
            )}

            <Flex column>
              <Flex style={inputStyle}>
                <QuestionForField form={form} fields={fields} field={activeField.value} submit={submit}
                  enduserId={enduserId} formResponseId={formResponseId}
                  enduser={enduser} goToPreviousField={goToPreviousField} isPreviousDisabled={isPreviousDisabled} goToNextField={goToNextField}
                  handleDatabaseSelect={handleDatabaseSelect}
                  setCustomerId={setCustomerId}
                  repeats={repeats} onRepeatsChange={setRepeats}
                  value={currentValue} file={currentFileValue}
                  customInputs={customInputs}
                  onAddFile={onAddFile} onFieldChange={onFieldChange}
                  responses={responses} selectedFiles={selectedFiles}
                  validateField={validateField}
                  groupId={groupId} groupInstance={groupInstance}
                  logicOptions={logicOptions}
                  uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
                  handleFileUpload={handleFileUpload}
                  lastNavigationDirectionRef={lastNavigationDirectionRef}
                  setBookedAppointmentJoinLink={setBookedAppointmentJoinLink}
                />
              </Flex>
            </Flex>
          </Flex>

          {/* V2: Buttons aligned to bottom */}
          <Flex flex={1} alignItems={'flex-end'} justifyContent="space-between" style={{ gap: 10, marginTop: '20px' }}>
          {!isPreviousDisabled() && (
            <Button variant="outlined" color="secondary" disabled={isPreviousDisabled()} onClick={goToPreviousField}
              style={{
                ...defaultButtonStyles,
                flex: 1,
              }}
            >
              {form_display_text_for_language(form, "Previous")}
            </Button>
          )}
          {uploading &&
            <Modal open setOpen={() => undefined}>
              <Flex style={{  }} justifyContent="center">
                <Typography style={{ fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }}>
                  Uploading files...
                </Typography>

                <CircularProgress size={75} style={{ marginTop: 10, marginBottom: 10 }} />

                <Typography style={{ fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }}>
                  Please stay on this page until your submission is complete!
                </Typography>
              </Flex>
            </Modal>
          }
          {showSubmit
            ? (
              <LoadingButton muiColor="secondary"
                onClick={() => {
                  setUploading(!!selectedFiles.find(r => !!r.blobs?.length))
                  return handleSubmit({ onFileUploadsDone: () => setUploading(false) })
                }}
                disabled={!!validationMessage || currentValue.field?.options?.disableNext === true || autosubmitting}
                submitText={form_display_text_for_language(form, "Submit")}
                submittingText={
                  submittingStatus === 'uploading-files'
                    ? 'Uploading files...'
                    : "Submitting..."
                }
                style={{
                  ...defaultButtonStyles,
                  flex: 1,
                }}
              />
            )
            : (
              <Button variant="contained" disabled={isNextDisabled()} onClick={() => goToNextField(undefined)}
                color="secondary"
                style={{
                  ...defaultButtonStyles,
                  flex: 1,
                }}
              >
                {form_display_text_for_language(form, "Continue")}
              </Button>
            )
          }
        </Flex>

        {/* Real-time scoring display */}
        {currentScores && currentScores.length > 0 && (
          <Flex style={{ marginTop: 10, marginBottom: 5, width: '100%' }}>
            {currentScores.map((score, index) => {
              const primaryColor = customization?.primaryColor ?? theme?.themeColor ?? '#798ED0'
              return (
              <Flex key={index} style={{
                padding: '10px 14px',
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
                border: `1px solid ${primaryColor}20`,
                marginRight: index < currentScores.length - 1 ? 12 : 0,
                minWidth: 120,
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <Typography style={{
                  fontSize: 12,
                  fontWeight: 'medium',
                  textAlign: 'center',
                  lineHeight: 1.2,
                  marginBottom: 4
                }}>
                  {score.title}
                </Typography>
                <Typography style={{
                  fontWeight: 'bold',
                  color: primaryColor,
                  fontSize: 18
                }}>
                  {score.value}
                </Typography>
              </Flex>
            )})}
          </Flex>
        )}

        <Typography color="error" style={{ alignText: 'center', marginTop: 3 }}>
          {submitErrorMessage}
        </Typography>
      </Flex>
    )
  )
}

export const DEFAULT_THANKS_MESSAGE = "Your response was successfully recorded";
export const ThanksMessage = ({
  thanksMessage,
  htmlThanksMessage,
  showRestartAtEnd,
  downloadComponent,
  form,
} : {
  thanksMessage?: string,
  htmlThanksMessage?: string,
  showRestartAtEnd?: boolean,
  downloadComponent?: React.ReactNode,
  form?: Form,
}) => {
  // read (which also deletes the legacy key) on every thanks screen, before the showRestartAtEnd test
  const restartURL = read_public_form_restart_url()

  return (
  <Flex column>
    {htmlThanksMessage
      ? (
        <div style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{
          __html: sanitize_user_html(form_display_text_for_language(form, htmlThanksMessage))
        }} />
      ) : (
        <Typography style={{ marginTop: 25, alignSelf: 'center' }}>{form_display_text_for_language(form, thanksMessage || DEFAULT_THANKS_MESSAGE)}</Typography>
      )
    }
    {read_local_storage('redirecting_public_group') === 'true' &&
      <>
      <Typography style={{ marginTop: 25, alignSelf: 'center' }}>
        Redirecting to next form... <CircularProgress size={20} color="primary" />
      </Typography>
      </>
    }
    {downloadComponent &&
      <Flex justifyContent="center" style={{ marginTop: 15, marginBottom: 15 }}>
        {downloadComponent}
      </Flex>
    }
    {showRestartAtEnd && restartURL &&
      <Button variant="outlined" style={{ ...defaultButtonStyles, maxWidth: 200, marginTop: 25, alignSelf: 'center' }}
        onClick={() => window.location.href = restartURL}
      >
        Submit Again
      </Button>
    }
  </Flex>
  )
}

const TellescopeFormWithContextV2: typeof TellescopeFormV2 = (props) => {
  const theme = useOrganizationTheme()

  // V2: Override MUI theme with customization colors
  const primaryColor = props.customization?.primaryColor ?? theme?.themeColor ?? '#798ED0'
  const secondaryColor = props.customization?.secondaryColor ?? theme?.themeColorSecondary ?? '#585E72'

  return (
    <WithTheme theme={{ primary: primaryColor, secondary: secondaryColor }}>
      <TellescopeFormContainerV2 style={props.style} dontAddContext
        hideBg={props.hideBg || props.form?.customization?.hideBg}
        logoHeight={props.logoHeight}
        logoAlignment={props?.customization?.logoAlignment}
        backgroundColor={props.backgroundColor}
        hideLogo={props?.customization?.hideLogo}
        maxWidth={props.form?.customization?.maxWidth}
        language={props.language}
        onChangeLanguage={props.onChangeLanguage}
        languageOptions={props.languageOptions}
      >
        {props.submitted
          ? <ThanksMessage {...props} showRestartAtEnd={props?.customization?.showRestartAtEnd} />
          : (<TellescopeSingleQuestionFlowV2 {...props} theme={theme} />)
        }
      </TellescopeFormContainerV2>
    </WithTheme>
  )
}

export const SaveDraft = ({ 
  selectedFiles,
  enduserId,
  responses,
  existingResponses,
  fields,
  onSuccess,
  formResponseId,
  includedFieldIds,
  formId,
  style,
  disabled,
  getResponsesWithQuestionGroupAnswers,
  isInternalNote,
  formTitle,
  rootResponseId,
  parentResponseId,
} : Styled & Pick<TellescopeFormProps, 'existingResponses' | 'fields' | 'onSuccess' | 'selectedFiles' | 'responses' | 'enduserId' | 'getResponsesWithQuestionGroupAnswers'> & { 
  disabled?: boolean,
  formResponseId?: string, 
  formId: string,
  includedFieldIds: string[]
  isInternalNote?: boolean,
  formTitle?: string,
  rootResponseId?: string,
  parentResponseId?: string,
}) => {
  const [, { updateElement: updateFormResponse }] = useFormResponses({ dontFetch: true })
  const session = useSession()
  const { handleUpload } = useFileUpload({  })
  
  return (
    <LoadingButton style={style} disabled={disabled} variant='outlined'
      onClick={async () => {
        const hasFile = selectedFiles.find(f => !!f.blobs?.length) !== undefined

        if (hasFile) {
          try { // convert FileBlobs to FileResponses
            for (const blobInfo of selectedFiles) {
              const { blobs, fieldId } = blobInfo
              if (!blobs) continue
      
              for (const blob of blobs) {
                const result: FormResponseAnswerFileValue = { name: blob.name, secureName: '' }
                const { secureName } = await handleUpload(
                  {
                    name: blob.name,
                    size: blob.size,
                    type: blob.type,
                    enduserId,
                  }, 
                  blob
                )
    
                const responseIndex = responses.findIndex(f => f.fieldId === fieldId)
    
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
              }    
            }
          } catch(err: any) {
          } finally {
          }
        }

        try {
          const response = await updateFormResponse(
            (
              formResponseId 
              ?? (await session.api.form_responses.prepare_form_response({ rootResponseId, parentResponseId, isInternalNote, formId, enduserId, title: formTitle })).response.id
            ),
            { 
              draftSavedAt: new Date(),
              draftSavedBy: session?.userInfo?.id,
              responses: [
                ...(existingResponses ?? []).filter(r => !fields.find(f => f.id === r.fieldId)),
                ...getResponsesWithQuestionGroupAnswers(includedFieldIds.map(id => responses.find(r => r.fieldId === id)!))
              ]
            },
            { replaceObjectFields: true }
          )

          onSuccess?.(response)
        } catch(err: any) {
          // setSubmitErrorMessage(err?.message ?? 'Failed to upload file')
        } finally {
          // setSubmittingStatus(undefined)
        }
      }}
      submitText="Save Draft"
      submittingText="Saving..."
    />
  )
}

export const UpdateResponse = ({ 
  selectedFiles,
  enduserId,
  responses,
  onSuccess,
  formResponseId,
  includedFieldIds,
  formId,
  style,
  disabled,
  getResponsesWithQuestionGroupAnswers,
  existingResponses,
  fields,
} : Styled & Pick<TellescopeFormProps, 'existingResponses' | 'fields' | 'onSuccess' | 'selectedFiles' | 'responses' | 'enduserId' | 'getResponsesWithQuestionGroupAnswers'> & { 
  disabled?: boolean,
  formResponseId?: string, 
  formId: string,
  includedFieldIds: string[]
}) => {
  const [, { updateElement: updateFormResponse }] = useFormResponses({ dontFetch: true })
  const session = useSession()
  const { handleUpload } = useFileUpload({  })
  
  return (
    <LoadingButton style={style} disabled={disabled} variant='contained'
      onClick={async () => {
        const hasFile = selectedFiles.find(f => !!f.blobs?.length) !== undefined

        if (hasFile) {
          try { // convert FileBlobs to FileResponses
            for (const blobInfo of selectedFiles) {
              const { blobs, fieldId } = blobInfo
              if (!blobs) continue
      
              for (const blob of blobs) {
                const result: FormResponseAnswerFileValue = { name: blob.name, secureName: '' }
                const { secureName } = await handleUpload(
                  {
                    name: blob.name,
                    size: blob.size,
                    type: blob.type,
                    enduserId,
                  }, 
                  blob
                )
    
                const responseIndex = responses.findIndex(f => f.fieldId === fieldId)
    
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
              }    
            }

          } catch(err: any) {
          } finally {
          }
        }

        const response = await updateFormResponse(
          (
            formResponseId 
            ?? (await session.api.form_responses.prepare_form_response({ formId, enduserId })).response.id
          ),
          { 
            responses: [
              ...(existingResponses ?? []).filter(r => !fields.find(f => f.id === r.fieldId)),
              ...getResponsesWithQuestionGroupAnswers(includedFieldIds.map(id => responses.find(r => r.fieldId === id)!))
            ]
          },
          { replaceObjectFields: true }
        )

        onSuccess?.(response)
      }}
      submitText="Update"
      submittingText="Saving..."
    />
  )
}

export const Description = ({ field, form, color="primary", style } : { field: FormField, form?: Form, color?: string } & Styled) => {
  if (!field.htmlDescription && field.description) {
    return (
      <Typography color={color as any} style={style}>
        {form_display_text_for_language(form, field.description)}
      </Typography>
    )
  }
  if (!field.htmlDescription) return null

  return (
    <span style={style} dangerouslySetInnerHTML={{
      // _with_iframes so admins can embed video/scheduling widgets in a question's description.
      // Safe here because the description is admin-authored: any {{enduser.*}} value templated
      // into it is entity-escaped first (escapeHTMLValues in Forms/hooks.tsx).
      // Translated HTML (display-only, keyed by the full English HTML string) flows through the same sanitizer.
      __html: sanitize_user_html_with_iframes(form_display_text_for_language(form, field.htmlDescription))
    }} />
  )
}

export const TellescopeSinglePageForm: React.JSXElementConstructor<TellescopeFormProps & Styled & { 
  updating?: boolean, 
  isInternalNote?: boolean,
  submittedAt?: Date,
  updatedAt?: Date,
  otherEnduserIds?: string[],
  onBulkErrors?: (errors: { enduserId: string, message: string }[]) => void,
  AddToDatabase?: React.JSXElementConstructor<AddToDatabaseProps>,
}> = ({
  customInputs, 
  submitErrorMessage,
  onAddFile,
  onFieldChange, 
  goToNextField,
  goToPreviousField,
  isNextDisabled,
  isPreviousDisabled,
  submit,
  showSubmit,
  showSaveDraft,
  submittingStatus,
  updating,
  validateField,
  validateResponsesForFields,
  formTitle,

  thanksMessage=DEFAULT_THANKS_MESSAGE,
  htmlThanksMessage,
  submitted,
  style,
  onSuccess,
  isPreview,

  fields,
  selectedFiles,
  responses,

  isInternalNote,
  existingResponses,

  repeats,
  setRepeats,

  setCustomerId,

  rootResponseId,
  parentResponseId,

  handleDatabaseSelect,

  submittedAt,
  updatedAt,

  otherEnduserIds,
  onBulkErrors,
  enduser,
  groupId,
  groupInstance,
  uploadingFiles, setUploadingFiles, handleFileUpload,
  AddToDatabase,
  lastNavigationDirectionRef,
  setBookedAppointmentJoinLink,
  ...props
}) => {
  const list = useListForFormFields(fields, responses, { form: props.form, gender: enduser?.gender })

  const includedFieldIds = (
    Array.from(new Set([
      ...list.map(f => f.id), 
      ...(existingResponses ?? []).filter(e => !e.isPrepopulatedFromEnduserField).map(e => e.fieldId)
    ]))
  )

  const handleSubmit = useCallback(async () => {
    if (isPreview) {
      return onSuccess?.({} as any)
    } 
    await submit({ 
      onSuccess, 
      includedFieldIds, /* ensures all answers are included and in the correct order */ 
      otherEnduserIds, onBulkErrors,
    })
  }, [isPreview, onSuccess, submit, otherEnduserIds, onBulkErrors])

  const errors = useMemo(() => {
    const es: { id: string, title: string, error: string }[] = []
    
    try { 
      list.forEach(field => {
        const error = validateField(field)
        if (error && typeof error === 'string') es.push({
          id: field.id,
          title: field.title,
          error,
        })
      })
    } catch(err) {
      console.error(err)
    }

    return es
  }, [list, validateField])

  let updatesDisabled = true
  for (const r of responses ?? []) {
    const match = existingResponses?.find(_r => _r.fieldId === r.fieldId)
    if (!match) {
      updatesDisabled = false
      break;
    }
    if (!objects_equivalent(r.answer, match.answer)) {
      updatesDisabled = false
      break;
    }
  }

  // Calculate current score if real-time scoring is enabled
  const currentScores = useMemo(() => {
    if (!props.form?.realTimeScoring || !props.form.scoring?.length) return null

    return calculate_form_scoring({
      response: { responses },
      form: { scoring: props.form.scoring }
    })
  }, [props.form?.realTimeScoring, props.form?.scoring, responses])

  return (
    <Flex flex={1} column>
      {submitted
      ? <ThanksMessage htmlThanksMessage={htmlThanksMessage} thanksMessage={thanksMessage} form={props.form}
          showRestartAtEnd={props?.customization?.showRestartAtEnd}
        />
      : (
        <>
        {/* Real-time scoring display - pinned to top */}
        {currentScores && currentScores.length > 0 && (
          <Flex style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backgroundColor: 'white',
            borderBottom: '1px solid #e0e0e0',
            padding: '12px 0',
            marginBottom: '16px',
            width: '100%',
            justifyContent: 'center'
          }}>
            {currentScores.map((score, index) => (
              <Flex key={index} style={{
                padding: '10px 14px',
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
                border: `1px solid ${PRIMARY_HEX}20`,
                marginRight: index < currentScores.length - 1 ? 12 : 0,
                minWidth: 120,
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <Typography style={{
                  fontSize: 12,
                  fontWeight: 'medium',
                  textAlign: 'center',
                  lineHeight: 1.2,
                  marginBottom: 4
                }}>
                  {score.title}
                </Typography>
                <Typography style={{
                  fontWeight: 'bold',
                  color: PRIMARY_HEX,
                  fontSize: 18
                }}>
                  {score.value}
                </Typography>
              </Flex>
            ))}
          </Flex>
        )}

        <Flex flex={1} justifyContent={"center"} column style={{ marginBottom: 15 }}>
        {list.map((activeField) => {
          const value = responses.find(r => r.fieldId === activeField.id)!
          const file = selectedFiles.find(r => r.fieldId === activeField.id)!

          return (
            <Flex key={activeField.id} style={{ marginBottom: 5 }}>
              <Flex column flex={1}>
                <QuestionForField isSinglePage fields={fields} field={activeField} handleDatabaseSelect={handleDatabaseSelect}
                  enduserId={props.enduserId} formResponseId={props.formResponseId} rootResponseId={rootResponseId} submit={submit}
                  enduser={enduser} goToPreviousField={goToPreviousField} isPreviousDisabled={isPreviousDisabled} goToNextField={goToNextField}
                  repeats={repeats} onRepeatsChange={setRepeats} setCustomerId={setCustomerId}
                  value={value} file={file}
                  customInputs={customInputs}
                  onAddFile={onAddFile} onFieldChange={onFieldChange}
                  responses={responses} selectedFiles={selectedFiles}
                  validateField={validateField}
                  groupId={groupId} groupInstance={groupInstance}
                  uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
                  handleFileUpload={handleFileUpload}
                  AddToDatabase={AddToDatabase}
                  lastNavigationDirectionRef={lastNavigationDirectionRef}
                  setBookedAppointmentJoinLink={setBookedAppointmentJoinLink}
                />
              </Flex>
            </Flex>
          )
        })}
        </Flex>

        <Flex flex={1} wrap="nowrap">
          {updating
            ? (
              <Flex flex={1} column>
                <UpdateResponse 
                  {...props} fields={fields} existingResponses={existingResponses}
                  includedFieldIds={includedFieldIds}
                  // style={{ width: 200, marginRight: 5, height: 42 }}
                  formId={fields[0].formId}
                  responses={responses}
                  selectedFiles={selectedFiles}
                  onSuccess={onSuccess}
                  disabled={updatesDisabled}
                />

                {submittedAt &&
                  <Typography style={{ marginTop: 5 }}>
                    Originally Submitted: {formatted_date(new Date(submittedAt))}
                  </Typography>
                }
                {updatedAt &&
                  <Typography>
                    Last Updated: {formatted_date(new Date(updatedAt))}
                  </Typography>
                }
              </Flex>
            ) : (
              <>
              {showSaveDraft && 
                <SaveDraft existingResponses={existingResponses} fields={fields}
                  {...props} formTitle={formTitle} isInternalNote={isInternalNote}
                  includedFieldIds={includedFieldIds}
                  style={{ width: 200, marginRight: 5, height: 42 }}
                  formId={fields[0].formId}
                  responses={responses}
                  selectedFiles={selectedFiles}
                  onSuccess={onSuccess}
                  rootResponseId={rootResponseId} parentResponseId={parentResponseId}
                />
              }

              <LoadingButton onClick={handleSubmit} 
                disabled={!!validateResponsesForFields(list)}
                style={{ height: 42, width: '100%' }}
                submitText="Submit Response" 
                submittingText={
                  submittingStatus === 'uploading-files' 
                    ? 'Uploading files...'
                    : "Submitting..."
                } 
              />
              </>
            )
          }
        </Flex>

        <Typography color="error" style={{ alignText: 'center', marginTop: 3 }}>
          {submitErrorMessage}
        </Typography>

        {errors.length > 0 &&
          <>
          <Divider flexItem sx={{ my: 1 }} />

          <Flex alignItems="center" wrap="nowrap">
            <Typography noWrap style={{ width: 200 }}>
              Question
            </Typography>
            <Typography noWrap style={{  }}>
              Error
            </Typography>
          </Flex>
          </>
        }
        {errors.map(e => (
          <Flex key={e.id} alignItems="center" wrap="nowrap">
            <Typography noWrap style={{ width: 200, textDecoration: 'underline', cursor: 'pointer' }} 
              onClick={() => {
                try {
                  document.getElementById(e.id)?.scrollIntoView({ behavior: 'smooth' });
                } catch(err) {
                  console.error(err)
                }
              }}
            >
              {truncate_string(e.title, { length: 50 })}
            </Typography>

            <Typography color="error" style={{ width: 300 }}>
              {e.error}
            </Typography>
          </Flex>
        ))}
        </>
      )}
    </Flex>
  )
}