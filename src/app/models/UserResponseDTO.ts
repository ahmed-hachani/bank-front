import { Gender } from './gender.enum'; 

export class UserResponseDTO {
  id: string;
  firstname: string;
  lastname: string;
  placeOfBirth: string;
  dateOfBirth: string; 
  nationality: string;
  gender: Gender; 
  cin: string;
  email: string;
  username: string;
  enabled: boolean;
  passwordNeedToBeModified: boolean;
  lastLogin: string; 
  createBy: string;
  createdDate: string; 
  lastModifiedBy: string;
  lastModifiedDate: string; 
  roles: any[]; 

  constructor(
    id: string,
    firstname: string,
    lastname: string,
    placeOfBirth: string,
    dateOfBirth: string,
    nationality: string,
    gender: Gender,
    cin: string,
    email: string,
    username: string,
    enabled: boolean,
    passwordNeedToBeModified: boolean,
    lastLogin: string,
    createBy: string,
    createdDate: string,
    lastModifiedBy: string,
    lastModifiedDate: string,
    roles: string[]
  ) {
    this.id = id;
    this.firstname = firstname;
    this.lastname = lastname;
    this.placeOfBirth = placeOfBirth;
    this.dateOfBirth = dateOfBirth;
    this.nationality = nationality;
    this.gender = gender;
    this.cin = cin;
    this.email = email;
    this.username = username;
    this.enabled = enabled;
    this.passwordNeedToBeModified = passwordNeedToBeModified;
    this.lastLogin = lastLogin;
    this.createBy = createBy;
    this.createdDate = createdDate;
    this.lastModifiedBy = lastModifiedBy;
    this.lastModifiedDate = lastModifiedDate;
    this.roles = roles;
  }
}
