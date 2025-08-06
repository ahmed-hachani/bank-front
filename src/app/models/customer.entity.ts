import { Gender } from './gender.enum';

export interface Customer {
  id: string;
  firstname: string;
  lastname: string;
  placeOfBirth: string;
  dateOfBirth: string;
  nationality: string;
  gender: Gender;
  cin: string;
  email: string;
  createdDate: string;
  createdBy: string;
  lastModifiedDate: string;
  lastModifiedBy: string;
}
