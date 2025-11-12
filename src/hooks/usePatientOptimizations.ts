import { useMemo, useCallback, useState, useEffect } from 'react';
import { Patient, PatientFilterInput } from '../types/patient.types';

/**
 * Custom hook for optimized patient filtering and searching
 * Uses memoization to prevent unnecessary re-computations
 */
export const usePatientFilter = (
  patients: Patient[],
  filter: PatientFilterInput
) => {
  // Memoized filtering logic to prevent expensive operations on every render
  const filteredPatients = useMemo(() => {
    let result = [...patients];

    // Apply search filter
    if (filter.searchTerm) {
      const searchTerm = filter.searchTerm.toLowerCase();
      result = result.filter(patient =>
        patient.firstName.toLowerCase().includes(searchTerm) ||
        patient.lastName.toLowerCase().includes(searchTerm) ||
        patient.email.toLowerCase().includes(searchTerm) ||
        patient.phone.includes(searchTerm) ||
        patient.medicalRecordNumber.toLowerCase().includes(searchTerm)
      );
    }

    // Apply gender filter
    if (filter.gender && filter.gender !== 'all') {
      result = result.filter(patient => patient.gender === filter.gender);
    }

    // Apply age range filter
    if (filter.ageRange) {
      const currentDate = new Date();
      result = result.filter(patient => {
        const birthDate = new Date(patient.dateOfBirth);
        const age = currentDate.getFullYear() - birthDate.getFullYear();
        
        if (filter.ageRange!.min && age < filter.ageRange!.min) return false;
        if (filter.ageRange!.max && age > filter.ageRange!.max) return false;
        
        return true;
      });
    }

    return result;
  }, [patients, filter]);

  // Memoized age calculation function
  const calculateAge = useCallback((dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }, []);

  return {
    filteredPatients,
    calculateAge,
    totalCount: filteredPatients.length
  };
};

/**
 * Custom hook for debounced search input
 * Prevents excessive API calls or filtering operations
 */
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

/**
 * Custom hook for pagination logic
 * Memoizes pagination calculations for better performance
 */
export const usePagination = (
  totalItems: number,
  itemsPerPage: number,
  currentPage: number
) => {
  const paginationData = useMemo(() => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    
    return {
      totalPages,
      startIndex,
      endIndex,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
      isFirstPage: currentPage === 1,
      isLastPage: currentPage === totalPages,
      visibleItems: endIndex - startIndex
    };
  }, [totalItems, itemsPerPage, currentPage]);

  const goToPage = useCallback((page: number) => {
    return Math.max(1, Math.min(page, paginationData.totalPages));
  }, [paginationData.totalPages]);

  const getPageNumbers = useCallback((maxVisible: number = 5) => {
    const { totalPages } = paginationData;
    const delta = Math.floor(maxVisible / 2);
    
    let start = Math.max(1, currentPage - delta);
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, paginationData]);

  return {
    ...paginationData,
    goToPage,
    getPageNumbers
  };
};

/**
 * Custom hook for form validation with performance optimizations
 * Debounces validation to prevent excessive computation
 */
export const useOptimizedValidation = (
  validationFn: (value: any) => boolean | string,
  value: any,
  debounceMs: number = 300
) => {
  const [validationResult, setValidationResult] = useState<boolean | string>(true);
  const [isValidating, setIsValidating] = useState(false);

  const debouncedValue = useDebounce(value, debounceMs);

  useEffect(() => {
    if (debouncedValue !== undefined) {
      setIsValidating(true);
      
      // Use setTimeout to make validation async and prevent blocking
      const timeoutId = setTimeout(() => {
        const result = validationFn(debouncedValue);
        setValidationResult(result);
        setIsValidating(false);
      }, 0);

      return () => clearTimeout(timeoutId);
    }
  }, [debouncedValue, validationFn]);

  return {
    isValid: validationResult === true,
    error: typeof validationResult === 'string' ? validationResult : null,
    isValidating
  };
};