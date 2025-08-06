import { Status } from './status.enum';
import { FinalDecision } from './final-decision.enum';

export interface CreditRequest {
  id: number;
  applicantName: string;
  birthDate: string;
  cin: string;
  address: string;
  phone: string;
  email: string;
  profession: string;
  employer: string;
  contractType: string;
  seniority: number;
  salary: number;
  workSector: string;
  maritalStatus: string;
  numberOfChildren: number;
  dependents: number;
  firstCredit: boolean;
  ownsHouse: boolean;
  requestedAmount: number;
  requestedDuration: number;
  creditReason: string;
  score: number;
  status: Status;
  finalDecision: FinalDecision;
  cinImageUrl?: string;
  userId: string; // ID of the user who created the request
}
