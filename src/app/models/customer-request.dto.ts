import { Gender } from './gender.enum';

export interface CustomerRequestDTO {
  firstname: string;
  lastname: string;
  placeOfBirth: string;
  dateOfBirth: string; // ISO string or Date
  nationality: string;
  gender: Gender;
  cin: string;
  email: string;
}
