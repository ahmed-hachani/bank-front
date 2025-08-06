import { CustomerResponseDTO } from './customer-response.dto';

export interface CustomerPageResponseDTO {
  totalPages: number;
  size: number;
  totalElements: number;
  numberOfElements: number;
  number: number;
  hasContent: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
  isFirst: boolean;
  isLast: boolean;
  customers: CustomerResponseDTO[];
}
