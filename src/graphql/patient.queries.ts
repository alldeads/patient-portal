import { gql } from '@apollo/client';

// GraphQL Queries
export const GET_PATIENTS = gql`
  query GetPatients($filter: PatientFilterInput, $pagination: PaginationInput) {
    patients(filter: $filter, pagination: $pagination) {
      patients {
        id
        firstName
        lastName
        email
        phone
        dateOfBirth
        gender
        address {
          street
          city
          state
          zipCode
          country
        }
        medicalRecordNumber
        emergencyContact {
          name
          relationship
          phone
        }
        createdAt
        updatedAt
      }
      totalCount
      hasNextPage
      hasPreviousPage
      currentPage
      totalPages
    }
  }
`;

// GraphQL Mutations
export const CREATE_PATIENT = gql`
  mutation CreatePatient($input: CreatePatientInput!) {
    createPatient(input: $input) {
      id
      firstName
      lastName
      email
      phone
      dateOfBirth
      gender
      address {
        street
        city
        state
        zipCode
        country
      }
      medicalRecordNumber
      emergencyContact {
        name
        relationship
        phone
      }
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_PATIENT = gql`
  mutation UpdatePatient($id: ID!, $input: UpdatePatientInput!) {
    updatePatient(id: $id, input: $input) {
      id
      firstName
      lastName
      email
      phone
      dateOfBirth
      gender
      address {
        street
        city
        state
        zipCode
        country
      }
      medicalRecordNumber
      emergencyContact {
        name
        relationship
        phone
      }
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_PATIENT = gql`
  mutation DeletePatient($id: ID!) {
    deletePatient(id: $id) {
      id
    }
  }
`;