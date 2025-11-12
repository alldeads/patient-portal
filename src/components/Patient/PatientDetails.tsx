import React from 'react';
import { Patient } from '../../types/patient.types';

interface PatientDetailsProps {
  patient: Patient;
  className?: string;
}

const PatientDetails: React.FC<PatientDetailsProps> = ({ patient, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-500">Full Name</label>
          <p className="text-gray-900">{patient.firstName} {patient.lastName}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Medical Record Number</label>
          <p className="text-gray-900">{patient.medicalRecordNumber}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Email</label>
          <p className="text-gray-900">{patient.email}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Phone</label>
          <p className="text-gray-900">{patient.phone}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Date of Birth</label>
          <p className="text-gray-900">{new Date(patient.dateOfBirth).toLocaleDateString()}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Gender</label>
          <p className="text-gray-900 capitalize">{patient.gender}</p>
        </div>
      </div>
      
      <div>
        <label className="text-sm font-medium text-gray-500">Address</label>
        <p className="text-gray-900">
          {patient.address.street}<br />
          {patient.address.city}, {patient.address.state} {patient.address.zipCode}<br />
          {patient.address.country}
        </p>
      </div>
      
      <div>
        <label className="text-sm font-medium text-gray-500">Emergency Contact</label>
        <p className="text-gray-900">
          {patient.emergencyContact.name} ({patient.emergencyContact.relationship})<br />
          {patient.emergencyContact.phone}
        </p>
      </div>
    </div>
  );
};

export default React.memo(PatientDetails);