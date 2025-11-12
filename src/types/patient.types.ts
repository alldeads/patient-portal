// Types for Patient Management System

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: Address;
  medicalRecordNumber: string;
  emergencyContact: EmergencyContact;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface CreatePatientInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: Address;
  emergencyContact: EmergencyContact;
}

export interface PatientFilterInput {
  searchTerm?: string;
  gender?: 'male' | 'female' | 'other' | 'all';
  ageRange?: {
    min?: number;
    max?: number;
  };
}

export interface PaginationInput {
  page: number;
  limit: number;
}

export interface PatientConnection {
  patients: Patient[];
  totalCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  currentPage: number;
  totalPages: number;
}

// GraphQL Schema Types
export interface GetPatientsVariables {
  filter?: PatientFilterInput;
  pagination?: PaginationInput;
}

export interface GetPatientsData {
  patients: PatientConnection;
}

export interface CreatePatientVariables {
  input: CreatePatientInput;
}

export interface CreatePatientData {
  createPatient: Patient;
}

// Form validation types
export interface PatientFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

// Component props types
export interface PatientListProps {
  onPatientSelect?: (patient: Patient) => void;
  className?: string;
}

export interface PatientCardProps {
  patient: Patient;
  onClick?: () => void;
  className?: string;
}

export interface AddPatientFormProps {
  onSuccess?: (patient: Patient) => void;
  onCancel?: () => void;
  className?: string;
}

export interface SearchAndFilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filter: PatientFilterInput) => void;
  currentFilter: PatientFilterInput;
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  className?: string;
}

// Error types
export interface FormErrors {
  [key: string]: string | undefined;
}

export interface ApiError {
  message: string;
  code?: string;
  field?: string;
}