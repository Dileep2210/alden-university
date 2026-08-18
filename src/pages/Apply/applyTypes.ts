export interface ApplicationData {
  firstName: string
  lastName: string
  email: string
  phone: string
  dob: string
  programId: string
  entryTerm: string
  priorSchool: string
  gpa: string
  statement: string
}

export const EMPTY_APPLICATION: ApplicationData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dob: '',
  programId: '',
  entryTerm: '',
  priorSchool: '',
  gpa: '',
  statement: '',
}

export const ENTRY_TERMS = ['Fall 2027', 'Spring 2028', 'Fall 2028']

export type ApplyErrors = Partial<Record<keyof ApplicationData, string>>

export function validateStep(step: number, data: ApplicationData): ApplyErrors {
  const errors: ApplyErrors = {}

  if (step === 1) {
    if (!data.firstName.trim()) errors.firstName = 'First name is required.'
    if (!data.lastName.trim()) errors.lastName = 'Last name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address.'
    if (!data.phone.trim()) errors.phone = 'Phone number is required.'
    if (!data.dob) errors.dob = 'Date of birth is required.'
  }

  if (step === 2) {
    if (!data.programId) errors.programId = 'Choose a program.'
    if (!data.entryTerm) errors.entryTerm = 'Choose an entry term.'
  }

  if (step === 3) {
    if (!data.priorSchool.trim()) errors.priorSchool = 'Prior school is required.'
    const gpaNum = Number(data.gpa)
    if (!data.gpa.trim() || Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4) {
      errors.gpa = 'Enter a GPA between 0.0 and 4.0.'
    }
    if (data.statement.trim().length < 50) errors.statement = `At least 50 characters (${data.statement.trim().length}/50).`
  }

  return errors
}
