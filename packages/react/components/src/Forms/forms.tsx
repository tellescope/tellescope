import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { Button, CircularProgress, FileBlob, FileUploadHandler, Flex, LinearProgress, LoadingButton, Modal, Paper, Styled, Typography, form_display_text_for_language, useFileUpload, useFormResponses, useSession } from "../index"
import { field_with_templated_text, useListForFormFields, useOrganizationTheme, useTellescopeForm, WithOrganizationTheme, Response, FileResponse, NextFieldLogicOptions } from "./hooks"
import { ChangeHandler, FormInputs } from "./types"
import { AddToDatabaseProps, AddressInput, AllergiesInput, AppointmentBookingInput, BelugaPatientPreferenceInput, BridgeEligibilityInput, CandidEligibilityInput, StediEligibilityInput, ChargeebeeInput, ConditionsInput, DatabaseSelectInput, DateInput, DateStringInput, DropdownInput, EmailInput, EmotiiInput, FileInput, FilesInput, HeightInput, HiddenValueInput, InsuranceInput, LanguageSelect, MedicationsInput, MultipleChoiceInput, NumberInput, PharmacySearchInput, PhoneInput, Progress, RankingInput, RatingInput, RedirectInput, RelatedContactsInput, RichTextInput, SignatureInput, StringInput, StringLongInput, StripeInput, TableInput, TimeInput, TimezoneInput, defaultButtonStyles } from "./inputs"
import { PRIMARY_HEX, DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT } from "@tellescope/constants"
import { FormResponse, FormField, Form, Enduser } from "@tellescope/types-client"
import { FormResponseAnswerFileValue, OrganizationTheme, HistoricalDataSource } from "@tellescope/types-models"
import { calculate_form_scoring, chargebee_answer_is_confirmed, field_can_autosubmit, form_response_value_to_string, insurance_relationships_for_field, formatted_date, object_is_empty, objects_equivalent, read_local_storage, read_public_form_restart_url, sanitize_user_html, sanitize_user_html_with_iframes, responses_satisfy_conditions, truncate_string } from "@tellescope/utilities"
import { Divider } from "@mui/material"

export const TellescopeFormContainer = ({ businessId, organizationIds, ...props } : {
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
  logoAlignment?: 'left' | 'center' | 'right', // V1 ignores this (logo is already centered); declared so the shared FormContainer union type accepts it
  language?: string,
  onChangeLanguage?: (l: string) => void,
  languageOptions?: { code: string, label: string }[], // V1 ignores this (AI form translations are v2-only); declared so the shared FormContainer union type accepts it
  paperMinHeight?: React.CSSProperties['minHeight'],
  maxWidth?: number,
} & Styled) => {
  // if context already is provided, no need to duplicate
  if (props.dontAddContext) return (
    <TellescopeFormContainerWithTheme {...props} />
  )

  return (
    <WithOrganizationTheme businessId={businessId} organizationIds={organizationIds}>
      <TellescopeFormContainerWithTheme {...props} />
    </WithOrganizationTheme>
  )
}

const TellescopeFormContainerWithTheme: typeof TellescopeFormContainer = ({ paperMinHeight=575, children, language, onChangeLanguage, style, hideBg, backgroundColor, hideLogo, logoURL, logoHeight, maxWidth }) => {
  const theme = useOrganizationTheme()

  const resolvedLogoURL = logoURL || theme.logoURL

  const formContent = (
    <Flex flex={1} column>
      {hideLogo
        ? null
        : resolvedLogoURL
          ? (
            <Flex alignItems="center" justifyContent={"center"} style={{ height: logoHeight || LOGO_HEIGHT, marginTop: 10 }}>
              <img src={resolvedLogoURL} alt={theme.name} style={{ height: logoHeight || LOGO_HEIGHT, maxWidth: 225 }} /> {/* todo: replace with something that resolves better for native */}
            </Flex>
          )
          : (
            <Typography style={{ fontSize: 22, marginTop: 10, textAlign: 'center', fontWeight: 600 }}>
              {theme.name}
            </Typography>
          )
      }
      {language && onChangeLanguage && 
        <Flex style={{ marginTop: 22 }}>
          <LanguageSelect value={language} onChange={onChangeLanguage} />
        </Flex>
      }
      {children}
    </Flex>
  )
  if (hideBg) {
    return (
      <Flex flex={1} alignItems="center" justifyContent="center" style={style}>
      <Flex flex={1} style={{ padding: 20, maxWidth: maxWidth ?? 650, minWidth: 250, minHeight: 475 }}>
        {formContent}
      </Flex>
      </Flex>
    )
  }
  return (
    <Flex flex={1} alignItems="center" justifyContent="center" style={{ backgroundColor: backgroundColor ?? theme.themeColor ?? '#ffffff', ...style }}>
    <Paper flex elevation={3} style={{ marginTop: 50, marginBottom: 50, padding: 20, maxWidth: maxWidth ?? 650, minWidth: 250, minHeight: paperMinHeight }}>
      {formContent}
    </Paper>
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
  // V1 ignores these (AI form translations are v2-only); declared so the shared FormComponent union type accepts them
  language?: string,
  onChangeLanguage?: (l: string) => void,
  languageOptions?: { code: string, label: string }[],
}

const LOGO_HEIGHT = 40
export const TellescopeForm = (props : TellescopeFormProps & Styled & { hideBg?: boolean, theme?: OrganizationTheme, inputStyle?: React.CSSProperties }) => (
  <WithOrganizationTheme>
    <TellescopeFormWithContext {...props} logoHeight={props?.logoHeight || props?.form?.customization?.logoHeight} /> 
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
          fontSize: field.titleFontSize || (field.type === 'Question Group' ? 22 : 20), 
          fontWeight: field.type === 'Question Group' ? 'bold' : undefined,
        }}>
          {field.title}{!(field.isOptional || field.type === 'description' || field.type === 'Question Group' || field.type === 'Insurance' || field.type === 'Bridge Eligibility' || field.type === 'Candid Eligibility' || field.type === 'Stedi Eligibility') ? '*' : ''}
        </Typography>
      }
      {!field.title && (field.type === 'Question Group' || field.type === 'signature') && !form?.customization?.hideLogo &&
        // ensures PDF display doesn't push description into overlap with logo / title at top of form
        // also ensures spacing between logo and question group
        <div style={{ marginTop: 15 }}></div> 
      }

      <Description field={field} style={{ fontSize: 16 }} enduserId={enduserId} onFieldChange={onFieldChange} />

      {feedback.length > 0 && 
        <Flex column style={{ marginBottom: 11, marginTop: 3, }}>
          {feedback.map((f, i) => (
            <Typography key={i} color="error" style={{ fontSize: 20 }}>
              {f}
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
          <String field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'string'>} form={form} />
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
          <StringLong field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'string' | 'stringLong'>} form={form} />
        )
        : field.type === 'Rich Text' ? (
          <RichText key={field.id} field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'Rich Text'>} form={form} />
        )
        : field.type === 'email' ? (
          <Email field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'email'>} form={form} />
        )
        : field.type === 'number' ? (
          <Number isSinglePage={isSinglePage} field={field} disabled={value.disabled} value={value.answer.value as number} onChange={onFieldChange as ChangeHandler<'number'>} form={form} />
        )
        : field.type === 'phone' ? (
          <Phone field={field} disabled={value.disabled} value={value.answer.value as string} onChange={onFieldChange as ChangeHandler<'phone'>} form={form} />
        )
        : field.type === 'date' ? (
          <ResolvedDateInput field={field} disabled={value.disabled} value={value.answer.value ? new Date(value.answer.value as string | Date) : undefined} onChange={onFieldChange as ChangeHandler<'date'>} form={form} />
        )
        : field.type === 'signature' ? (
          <Signature isSinglePage={isSinglePage} enduser={enduser} field={field} value={value.answer.value as any} onChange={onFieldChange as ChangeHandler<'signature'>} form={form}/>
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
                <QuestionForField isSinglePage={isSinglePage} groupId={groupId} groupInstance={groupInstance} customInputs={customInputs} field={field_with_templated_text(match, value)} fields={fields} handleDatabaseSelect={handleDatabaseSelect}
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
            <Number isSinglePage={isSinglePage} field={field} label="Repeat" value={repeats[field.id] as number ?? ''} onChange={u => onRepeatsChange({ ...repeats, [field.id]: u! })} form={form} />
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

export const TellescopeSingleQuestionFlow: typeof TellescopeForm = ({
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
      ? <ThanksMessage htmlThanksMessage={htmlThanksMessage} thanksMessage={thanksMessage} 
          showRestartAtEnd={customization?.showRestartAtEnd}
        />
      : (
        <Flex column flex={1}>
          <Flex flex={1} justifyContent={"center"} column>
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

        <Flex alignItems={'center'} justifyContent="space-between">
          {!isPreviousDisabled()
            ? (
              <Button variant="outlined" disabled={isPreviousDisabled()} onClick={goToPreviousField}
                style={defaultButtonStyles}
              >
                {form_display_text_for_language(form, "Previous")}
              </Button>
            )
            : <Flex />
          }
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
              <LoadingButton 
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
                style={{ ...defaultButtonStyles, minWidth: 150, width: '50%', maxWidth: 250 }}
                // @ts-ignore
                color={theme.themeColor ?? PRIMARY_HEX}
              />
            )
            : (
              <Button variant="contained" disabled={isNextDisabled()} onClick={() => goToNextField(undefined)} 
                style={{ ...defaultButtonStyles, width: 100 }}
              >
                {form_display_text_for_language(form, "Next")}
              </Button>
            )
          }
        </Flex>

        {!customization?.hideProgressBar &&
          <Progress
            numerator={currentPageIndex + (validateCurrentField() ? 0 : 1)}
            denominator={currentPageIndex + 1 + numRemainingPages}
            style={{ marginTop: '15px' }}
          />
        }

        {/* Real-time scoring display */}
        {currentScores && currentScores.length > 0 && (
          <Flex style={{ marginTop: 10, marginBottom: 5, width: '100%' }}>
            {currentScores.map((score, index) => (
              <Flex key={index} style={{
                padding: '10px 14px',
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
                border: `1px solid ${theme?.themeColor || PRIMARY_HEX}20`,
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
                  color: theme?.themeColor || PRIMARY_HEX,
                  fontSize: 18
                }}>
                  {score.value}
                </Typography>
              </Flex>
            ))}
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
} : { 
  thanksMessage?: string, 
  htmlThanksMessage?: string,
  showRestartAtEnd?: boolean,
  downloadComponent?: React.ReactNode,
}) => {
  // read (which also deletes the legacy key) on every thanks screen, before the showRestartAtEnd test
  const restartURL = read_public_form_restart_url()

  return (
  <Flex column>
    {htmlThanksMessage
      ? (
        <div style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{
          __html: sanitize_user_html(htmlThanksMessage)
        }} />
      ) : (
        <Typography style={{ marginTop: 25, alignSelf: 'center' }}>{thanksMessage || DEFAULT_THANKS_MESSAGE}</Typography>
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

const TellescopeFormWithContext: typeof TellescopeForm = (props) => {
  const theme = useOrganizationTheme()

  return (
    <TellescopeFormContainer style={props.style} dontAddContext
      hideBg={props.hideBg || props.form?.customization?.hideBg}
      logoURL={props.form?.customization?.logoURL}
      logoHeight={props.logoHeight}
      backgroundColor={props.backgroundColor}
      hideLogo={props?.customization?.hideLogo}
      maxWidth={props.form?.customization?.maxWidth}
    >
      {props.submitted
        ? <ThanksMessage {...props} showRestartAtEnd={props?.customization?.showRestartAtEnd} />
        : (<TellescopeSingleQuestionFlow {...props} theme={theme} />)
      }
    </TellescopeFormContainer>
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

export const HistoricalDataSection = ({ sources, enduserId, onDataLoaded, hideHeaders } : { sources: HistoricalDataSource[], enduserId: string, onDataLoaded?: (json: string) => void, hideHeaders?: boolean }) => {
  const session = useSession({ throwIfMissingContext: false })
  const [observations, setObservations] = useState<any[]>([])
  const [medications, setMedications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadedKeyRef = useRef('')

  useEffect(() => {
    if (!session) return

    // Build a stable key from enduserId + sources to avoid re-fetching on object reference changes
    const key = enduserId + ':' + JSON.stringify(sources)
    if (loadedKeyRef.current === key) return
    loadedKeyRef.current = key

    const loadData = async () => {
      setLoading(true)
      setError('')
      try {
        const promises: Promise<void>[] = []
        let loadedObservations: any[] = []
        let loadedMedications: any[] = []

        for (const source of sources) {
          if (source.type === 'Observations') {
            promises.push(
              session.api.enduser_observations.getSome({
                filter: { enduserId, ...source.filter },
                limit: source.limit ?? DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
                sortBy: 'timestamp',
                sort: 'newFirst',
              })
              .then((obs: any[]) => { loadedObservations = obs; setObservations(obs) })
            )
          } else if (source.type === 'Medications') {
            promises.push(
              session.api.enduser_medications.getSome({
                filter: { enduserId, status: { _ne: 'draft' }, ...source.filter },
                limit: source.limit ?? DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
              })
              .then((meds: any[]) => { loadedMedications = meds; setMedications(meds) })
            )
          }
        }

        await Promise.all(promises)

        const obsLabel = (o: any) => {
          const name = o.type || o.code || ''
          const val = o.measurement ? `${o.measurement.value} ${o.measurement.unit}` : o.qualitativeResult || ''
          return `${name}${val ? ' ' + val : ''}`.slice(0, 50)
        }
        const medLabel = (m: any) => {
          const dose = m.dosage?.quantity ? ` ${m.dosage.quantity}${m.dosage.unit ? m.dosage.unit : ''}` : ''
          return `${m.title || ''}${dose}`.slice(0, 50)
        }

        const MAX_SNAPSHOT_LENGTH = 24000
        let obsRefs = loadedObservations.map((o: any) => ({ id: o.id, label: obsLabel(o) }))
        let medRefs = loadedMedications.map((m: any) => ({ id: m.id, label: medLabel(m) }))

        let json = JSON.stringify({ observations: obsRefs, medications: medRefs, snapshotAt: new Date().toISOString() })
        while (json.length > MAX_SNAPSHOT_LENGTH && (obsRefs.length + medRefs.length) > 0) {
          if (obsRefs.length >= medRefs.length) { obsRefs.pop() }
          else { medRefs.pop() }
          json = JSON.stringify({ observations: obsRefs, medications: medRefs, snapshotAt: new Date().toISOString() })
        }

        onDataLoaded?.(json)
      } catch (err: any) {
        setError(err?.message || 'Failed to load historical data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [session, enduserId, sources])

  if (!session) return null

  if (loading) {
    return (
      <Flex style={{ padding: 10, justifyContent: 'center' }}>
        <CircularProgress size={24} />
      </Flex>
    )
  }

  if (error) {
    return (
      <Typography color="error" style={{ padding: 10 }}>
        {error}
      </Typography>
    )
  }

  const hasObservations = sources.some(s => s.type === 'Observations')
  const hasMedications = sources.some(s => s.type === 'Medications')

  return (
    <div style={{ marginTop: 10 }}>
      {hasObservations && (
        <div style={{ marginBottom: 15 }}>
          {!hideHeaders && <Typography style={{ fontWeight: 'bold', marginBottom: 5 }}>Observations</Typography>}
          {observations.length === 0 ? (
            <Typography style={{ fontStyle: 'italic', color: '#888' }}>No observations found</Typography>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ccc', textAlign: 'left' }}>
                  <th style={{ padding: '6px 8px' }}>Date</th>
                  <th style={{ padding: '6px 8px' }}>Type</th>
                  <th style={{ padding: '6px 8px' }}>Value</th>
                  <th style={{ padding: '6px 8px' }}>Category</th>
                  <th style={{ padding: '6px 8px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {observations.map((obs: any) => (
                  <tr key={obs.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '6px 8px' }}>{obs.timestamp ? formatted_date(new Date(obs.timestamp)) : '-'}</td>
                    <td style={{ padding: '6px 8px' }}>{obs.type || obs.code || '-'}</td>
                    <td style={{ padding: '6px 8px' }}>
                      {obs.measurement ? `${obs.measurement.value} ${obs.measurement.unit}` : obs.qualitativeResult || '-'}
                    </td>
                    <td style={{ padding: '6px 8px' }}>{obs.category || '-'}</td>
                    <td style={{ padding: '6px 8px' }}>{obs.status || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {hasMedications && (
        <div style={{ marginBottom: 15 }}>
          {!hideHeaders && <Typography style={{ fontWeight: 'bold', marginBottom: 5 }}>Medications</Typography>}
          {medications.length === 0 ? (
            <Typography style={{ fontStyle: 'italic', color: '#888' }}>No medications found</Typography>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ccc', textAlign: 'left' }}>
                  <th style={{ padding: '6px 8px' }}>Medication</th>
                  <th style={{ padding: '6px 8px' }}>Dosage</th>
                  <th style={{ padding: '6px 8px' }}>Dispensing</th>
                  <th style={{ padding: '6px 8px' }}>Pharmacy</th>
                  <th style={{ padding: '6px 8px' }}>Prescriber</th>
                  <th style={{ padding: '6px 8px' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {medications.map((med: any) => (
                  <tr key={med.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '6px 8px' }}>
                      {med.title || '-'}
                      {med.allergyNote ? <div style={{ color: 'red', fontSize: 12 }}>Allergies: {med.allergyNote}</div> : null}
                      {med.directions ? <div style={{ color: '#888', fontSize: 12 }}>Directions: {med.directions}</div> : null}
                    </td>
                    <td style={{ padding: '6px 8px' }}>
                      {med.dosage
                        ? med.dosage.description
                          ? med.dosage.description
                          : `${med.dosage.value || ''}${med.dosage.unit ? ` ${med.dosage.unit}` : ''}${med.dosage.quantity ? ` ${med.dosage.quantity} units` : ''}${med.dosage.frequency ? ` ${!isNaN(parseInt(med.dosage.frequency)) ? `${med.dosage.frequency}x ${med.dosage?.frequencyDescriptor ? `Per ${med.dosage.frequencyDescriptor}` : 'daily'}` : med.dosage.frequency}` : ''}`
                        : '-'}
                    </td>
                    <td style={{ padding: '6px 8px' }}>
                      {med.dispensing ? `${med.dispensing.quantity || ''} ${med.dispensing.unit || ''}`.trim() || '-' : '-'}
                    </td>
                    <td style={{ padding: '6px 8px' }}>{med.pharmacyName || med.pharmacyId || '-'}</td>
                    <td style={{ padding: '6px 8px' }}>
                      {med.prescriberName || '-'}
                      {med.source ? <div style={{ fontStyle: 'italic', fontSize: 12 }}>{med.source}</div> : null}
                      {med.notes ? <div style={{ fontSize: 12 }}>{med.notes}</div> : null}
                    </td>
                    <td style={{ padding: '6px 8px' }}>
                      {formatted_date(new Date(med.startedTakingAt || med.prescribedAt || med.createdAt))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}

export const Description = ({ field, color="primary", style, enduserId, onFieldChange } : { field: FormField, color?: string, enduserId?: string, onFieldChange?: (value: any, fieldId: string) => void } & Styled) => {
  const existingContent = (
    !field.htmlDescription && field.description ? (
      <Typography color={color as any} style={style}>
        {field.description}
      </Typography>
    ) : field.htmlDescription ? (
      <span dangerouslySetInnerHTML={{
        // _with_iframes so admins can embed video/scheduling widgets in a question's description.
        // Safe here because the description is admin-authored: any {{enduser.*}} value templated
        // into it is entity-escaped first (escapeHTMLValues in Forms/hooks.tsx).
        __html: sanitize_user_html_with_iframes(field.htmlDescription)
      }} />
    ) : null
  )

  return (
    <>
      {existingContent}
      {field.type === 'description' && field.options?.historicalDataSources?.length && enduserId ? (
        <HistoricalDataSection
          sources={field.options.historicalDataSources}
          enduserId={enduserId}
          onDataLoaded={onFieldChange ? (jsonString) => onFieldChange(jsonString, field.id) : undefined}
        />
      ) : null}
    </>
  )
}

const SCROLLABLE_OVERFLOW = /auto|scroll/

/**
 * The nearest scrolling ancestor of `node`, resolved with the same rule as fbjs `Style.getScrollParent`
 * (the helper draft-js uses when it snapshots and restores scroll around focus()/restoreEditorDOM()):
 * the first ancestor whose computed `overflow` or `overflow-y` is `auto` or `scroll`. Resolving it the
 * same way means the scroll guard below and draft-js agree on which element is the scroll container.
 * fbjs falls back to the window; the document's scrolling element is the element form of that.
 */
const get_scroll_parent = (node: HTMLElement | null): HTMLElement | null => {
  const ownerDocument = node?.ownerDocument
  const view = ownerDocument?.defaultView
  if (!node || !ownerDocument || !view) return null

  let current: HTMLElement | null = node
  while (current && current !== ownerDocument.body) {
    let style: CSSStyleDeclaration | null = null
    try { style = view.getComputedStyle(current) } catch(err) { return null }

    if (style && (SCROLLABLE_OVERFLOW.test(style.overflow) || SCROLLABLE_OVERFLOW.test(style.overflowY))) {
      return current
    }
    current = current.parentElement
  }

  return (ownerDocument.scrollingElement as HTMLElement | null) ?? ownerDocument.documentElement ?? null
}

/** scroll events for the root scroller are dispatched at the Document, not at the element itself */
const scroll_event_target_for = (element: HTMLElement): HTMLElement | Document => (
  element === element.ownerDocument.scrollingElement || element === element.ownerDocument.documentElement
    ? element.ownerDocument
    : element
)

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

  // Conditional logic recomputes the rendered field list as answers change, so fields mount and unmount
  // below (and above) the caret while the user is still typing - which moves the content under the
  // viewport and scrolls the note on its own. Hold the scroll container still across those list changes.
  const fieldListRef = useRef<HTMLDivElement | null>(null)
  const scrollParentRef = useRef<HTMLElement | null>(null)
  const scrollTopRef = useRef(0)
  const fieldIdsKey = list.map(f => f.id).join('|')
  const previousFieldIdsKeyRef = useRef<string | null>(null)

  // The position to restore has to be tracked as it changes: by the time the field list has changed, the
  // DOM is already committed and the container's own scrollTop may no longer be where the user left it.
  const detachScrollTrackingRef = useRef<(() => void) | null>(null)
  const trackScrollParent = useCallback(() => {
    detachScrollTrackingRef.current?.()
    detachScrollTrackingRef.current = null

    const parent = get_scroll_parent(fieldListRef.current)
    scrollParentRef.current = parent
    if (!parent) return null

    scrollTopRef.current = parent.scrollTop

    const eventTarget = scroll_event_target_for(parent)
    const onScroll = () => { scrollTopRef.current = parent.scrollTop }
    eventTarget.addEventListener('scroll', onScroll, { passive: true })
    detachScrollTrackingRef.current = () => eventTarget.removeEventListener('scroll', onScroll)

    return parent
  }, [])

  useLayoutEffect(() => {
    trackScrollParent()
    return () => {
      detachScrollTrackingRef.current?.()
      detachScrollTrackingRef.current = null
      scrollParentRef.current = null
    }
  }, [trackScrollParent, submitted])

  useLayoutEffect(() => {
    const previousKey = previousFieldIdsKeyRef.current
    previousFieldIdsKeyRef.current = fieldIdsKey
    if (previousKey === null) return // first mount - nothing moved, and nothing to restore
    if (previousKey === fieldIdsKey) return // not a field-list change

    const parent = scrollParentRef.current
    if (parent && !parent.isConnected) {
      // the container was replaced while the form stayed mounted: re-resolve it and start tracking the new
      // one, whose position is its own baseline - the snapshot from the old container means nothing here
      trackScrollParent()
      return
    }
    if (!parent) return

    // clamp to the new content height instead of forcing the container to grow: when the list got
    // shorter, settle at the new bottom rather than pinning to a position that no longer exists
    const maxScrollTop = Math.max(0, parent.scrollHeight - parent.clientHeight)
    const target = Math.min(Math.max(0, scrollTopRef.current), maxScrollTop)
    if (Math.abs(parent.scrollTop - target) < 1) return

    parent.scrollTop = target
    scrollTopRef.current = target
  }, [fieldIdsKey, trackScrollParent])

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
      ? <ThanksMessage htmlThanksMessage={htmlThanksMessage} thanksMessage={thanksMessage}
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

        {/* a plain div (rather than Flex, which does not forward refs) so the scroll guard above can
            resolve the scroll container from the field list; the style is what Flex would have rendered */}
        <div ref={fieldListRef}
          style={{
            display: 'flex', flex: 1, flexDirection: 'column', flexWrap: 'wrap',
            alignContent: 'stretch', justifyContent: 'center', flexShrink: 1, marginBottom: 15,
          }}
        >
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
        </div>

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