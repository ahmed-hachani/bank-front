import { Gender } from './gender.enum';

export interface CustomerResponseDTO {
  id: string;
  firstname: string;
  lastname: string;
  placeOfBirth: string;
  dateOfBirth: string; // ISO string or Date
  nationality: string;
  gender: Gender;
  cin: string;
  email: string;
  createdDate: string; // ISO string or Date
  createdBy: string;
  lastModifiedDate: string; // ISO string or Date
  lastModifiedBy: string;
}
