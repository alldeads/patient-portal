import React from 'react';
import Button from '../UI/Button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalCount: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  hasNextPage,
  hasPreviousPage,
  totalCount,
  className = ''
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className={`bg-white shadow rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!hasPreviousPage}
            variant="secondary"
            className="px-3 py-1 text-sm"
          >
            Previous
          </Button>
          
          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          
          <Button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!hasNextPage}
            variant="secondary"
            className="px-3 py-1 text-sm"
          >
            Next
          </Button>
        </div>
        
        <div className="text-sm text-gray-500">
          {totalCount} total patients
        </div>
      </div>
    </div>
  );
};

export default React.memo(Pagination);