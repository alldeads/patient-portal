import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { Patient, PatientConnection } from '../types/patient.types';
import { GET_PATIENTS, CREATE_PATIENT } from '../graphql/patient.queries';

// Mock data for development
const mockPatients: Patient[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0101',
    dateOfBirth: '1985-03-15',
    gender: 'male',
    address: {
      street: '123 Main St',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101',
      country: 'USA'
    },
    medicalRecordNumber: 'MRN001',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Spouse',
      phone: '+1-555-0102'
    },
    createdAt: '2023-01-15T10:30:00Z',
    updatedAt: '2023-01-15T10:30:00Z'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1-555-0201',
    dateOfBirth: '1990-07-22',
    gender: 'female',
    address: {
      street: '456 Oak Ave',
      city: 'Cambridge',
      state: 'MA',
      zipCode: '02139',
      country: 'USA'
    },
    medicalRecordNumber: 'MRN002',
    emergencyContact: {
      name: 'Michael Johnson',
      relationship: 'Father',
      phone: '+1-555-0202'
    },
    createdAt: '2023-01-16T14:20:00Z',
    updatedAt: '2023-01-16T14:20:00Z'
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@example.com',
    phone: '+1-555-0301',
    dateOfBirth: '1978-11-08',
    gender: 'male',
    address: {
      street: '789 Elm St',
      city: 'Somerville',
      state: 'MA',
      zipCode: '02144',
      country: 'USA'
    },
    medicalRecordNumber: 'MRN003',
    emergencyContact: {
      name: 'Lisa Chen',
      relationship: 'Spouse',
      phone: '+1-555-0302'
    },
    createdAt: '2023-01-17T09:15:00Z',
    updatedAt: '2023-01-17T09:15:00Z'
  },
  {
    id: '4',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@example.com',
    phone: '+1-555-0401',
    dateOfBirth: '1995-05-12',
    gender: 'female',
    address: {
      street: '321 Pine St',
      city: 'Newton',
      state: 'MA',
      zipCode: '02458',
      country: 'USA'
    },
    medicalRecordNumber: 'MRN004',
    emergencyContact: {
      name: 'Robert Davis',
      relationship: 'Father',
      phone: '+1-555-0402'
    },
    createdAt: '2023-01-18T16:45:00Z',
    updatedAt: '2023-01-18T16:45:00Z'
  },
  {
    id: '5',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@example.com',
    phone: '+1-555-0501',
    dateOfBirth: '1982-09-30',
    gender: 'male',
    address: {
      street: '654 Cedar Rd',
      city: 'Brookline',
      state: 'MA',
      zipCode: '02445',
      country: 'USA'
    },
    medicalRecordNumber: 'MRN005',
    emergencyContact: {
      name: 'Amy Wilson',
      relationship: 'Spouse',
      phone: '+1-555-0502'
    },
    createdAt: '2023-01-19T11:30:00Z',
    updatedAt: '2023-01-19T11:30:00Z'
  }
];

// Mock Apollo Client for development
let patientsData = [...mockPatients];

const generateMRN = () => {
  return `MRN${String(Math.random() * 10000).padStart(3, '0')}`;
};

export const mocks = [
  {
    request: {
      query: GET_PATIENTS,
      variables: {
        filter: {},
        pagination: { page: 1, limit: 10 }
      }
    },
    result: {
      data: {
        patients: {
          patients: patientsData,
          totalCount: patientsData.length,
          hasNextPage: false,
          hasPreviousPage: false,
          currentPage: 1,
          totalPages: 1
        }
      }
    }
  },
  {
    request: {
      query: CREATE_PATIENT,
      variables: {
        input: {} // This will be dynamically matched
      }
    },
    result: (variables: any) => {
      const newPatient: Patient = {
        id: String(patientsData.length + 1),
        ...variables.input,
        medicalRecordNumber: generateMRN(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      patientsData.push(newPatient);
      return {
        data: {
          createPatient: newPatient
        }
      };
    }
  }
];

// HTTP Link (for production)
const httpLink = new HttpLink({
  uri: process.env.REACT_APP_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql'
});

// Apollo Client instance
export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          patients: {
            keyArgs: ['filter'],
            merge(existing, incoming) {
              return incoming;
            }
          }
        }
      }
    }
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all'
    },
    query: {
      errorPolicy: 'all'
    }
  }
});

// Helper function to filter patients (for mock implementation)
export const filterPatients = (
  patients: Patient[], 
  filter: any, 
  pagination: any
): PatientConnection => {
  let filteredPatients = [...patients];

  // Apply search filter
  if (filter?.searchTerm) {
    const searchTerm = filter.searchTerm.toLowerCase();
    filteredPatients = filteredPatients.filter(patient =>
      patient.firstName.toLowerCase().includes(searchTerm) ||
      patient.lastName.toLowerCase().includes(searchTerm) ||
      patient.email.toLowerCase().includes(searchTerm) ||
      patient.phone.includes(searchTerm) ||
      patient.medicalRecordNumber.toLowerCase().includes(searchTerm)
    );
  }

  // Apply gender filter
  if (filter?.gender && filter.gender !== 'all') {
    filteredPatients = filteredPatients.filter(patient => patient.gender === filter.gender);
  }

  // Apply age range filter
  if (filter?.ageRange) {
    const currentDate = new Date();
    filteredPatients = filteredPatients.filter(patient => {
      const birthDate = new Date(patient.dateOfBirth);
      const age = currentDate.getFullYear() - birthDate.getFullYear();
      
      if (filter.ageRange.min && age < filter.ageRange.min) return false;
      if (filter.ageRange.max && age > filter.ageRange.max) return false;
      
      return true;
    });
  }

  // Apply pagination
  const page = pagination?.page || 1;
  const limit = pagination?.limit || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedPatients = filteredPatients.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredPatients.length / limit);

  return {
    patients: paginatedPatients,
    totalCount: filteredPatients.length,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
    currentPage: page,
    totalPages
  };
};