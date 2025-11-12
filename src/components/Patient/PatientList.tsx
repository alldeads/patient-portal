import React, { useState, useMemo, useCallback } from 'react';
import { 
  Patient, 
  PatientFilterInput, 
  PaginationInput
} from '../../types/patient.types';
import { filterPatients } from '../../apollo/client';
import {
  LoadingSpinner,
  ErrorMessage,
  SearchFilterBar,
  PatientCard,
  Pagination,
  EmptyState
} from '../index';

// Mock data for development (since we don't have a real GraphQL server)
const mockPatientsData = {
  patients: {
    patients: [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-0101',
        dateOfBirth: '1985-03-15',
        gender: 'male' as const,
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
        gender: 'female' as const,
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
        gender: 'male' as const,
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
        gender: 'female' as const,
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
      }
    ],
    totalCount: 4,
    hasNextPage: false,
    hasPreviousPage: false,
    currentPage: 1,
    totalPages: 1
  }
};

interface PatientListProps {
  onPatientSelect?: (patient: Patient) => void;
  className?: string;
}

const PatientList: React.FC<PatientListProps> = ({ 
  onPatientSelect, 
  className = '' 
}) => {
  const [filter, setFilter] = useState<PatientFilterInput>({});
  const [pagination, setPagination] = useState<PaginationInput>({ page: 1, limit: 10 });

  // For demo purposes, we'll use mock data instead of the actual GraphQL query
  // In a real application, you would uncomment the following lines:
  /*
  const { data, loading, error, refetch } = useQuery<GetPatientsData, GetPatientsVariables>(
    GET_PATIENTS,
    {
      variables: { filter, pagination },
      errorPolicy: 'all'
    }
  );
  */

  // Mock implementation for demo
  const loading = false;
  const error = null;
  const data = useMemo(() => {
    return {
      patients: filterPatients(mockPatientsData.patients.patients, filter, pagination)
    };
  }, [filter, pagination]);

  const handleSearch = useCallback((searchTerm: string) => {
    setFilter(prev => ({ ...prev, searchTerm }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const handleFilterChange = useCallback((newFilter: PatientFilterInput) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setPagination(prev => ({ ...prev, page }));
  }, []);

  if (loading) {
    return (
      <LoadingSpinner 
        text="Loading patients..." 
        className={`${className} p-8`}
      />
    );
  }

  if (error) {
    return (
      <ErrorMessage
        title="Error loading patients"
        message="Failed to load patient data. Please try refreshing the page."
        className={className}
      />
    );
  }

  const patients = data?.patients?.patients || [];
  const totalCount = data?.patients?.totalCount || 0;
  const hasNextPage = data?.patients?.hasNextPage || false;
  const hasPreviousPage = data?.patients?.hasPreviousPage || false;
  const currentPage = data?.patients?.currentPage || 1;
  const totalPages = data?.patients?.totalPages || 1;

  return (
    <div className={`${className} space-y-6`}>
      {/* Search and Filter Section */}
      <SearchFilterBar
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        currentFilter={filter}
        totalCount={totalCount}
        filteredCount={patients.length}
      />

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            onClick={() => onPatientSelect?.(patient)}
          />
        ))}
      </div>

      {/* Empty State */}
      {patients.length === 0 && (
        <EmptyState
          title="No patients found"
          message="Try adjusting your search criteria or add a new patient."
        />
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        totalCount={totalCount}
      />
    </div>
  );
};

export default React.memo(PatientList);