import React from 'react';
import { PatientFilterInput } from '../../types/patient.types';

interface SearchFilterBarProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filter: PatientFilterInput) => void;
  currentFilter: PatientFilterInput;
  totalCount: number;
  filteredCount: number;
  className?: string;
}

const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  onSearch,
  onFilterChange,
  currentFilter,
  totalCount,
  filteredCount,
  className = ''
}) => {
  const genderOptions = [
    { value: 'all', label: 'All Genders' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ 
      gender: e.target.value as 'male' | 'female' | 'other' | 'all' 
    });
  };

  return (
    <div className={`bg-white shadow rounded-lg p-6 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="md:col-span-2">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search Patients
          </label>
          <input
            type="text"
            id="search"
            placeholder="Search by name, email, phone, or MRN..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            onChange={handleSearchChange}
            value={currentFilter.searchTerm || ''}
          />
        </div>

        {/* Gender Filter */}
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            id="gender"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            value={currentFilter.gender || 'all'}
            onChange={handleGenderChange}
          >
            {genderOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredCount} of {totalCount} patients
      </div>
    </div>
  );
};

export default React.memo(SearchFilterBar);