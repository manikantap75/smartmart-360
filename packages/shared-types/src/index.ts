export enum UserRole {
  ADMIN = 'ADMIN',
  STOREROOM = 'STOREROOM',
  SHELF = 'SHELF',
  CASHIER = 'CASHIER',
}

export enum EmploymentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum MeasurementUnit {
  PIECES = 'PIECES',
  PACKETS = 'PACKETS',
  BOXES = 'BOXES',
  GRAMS = 'GRAMS',
  KILOGRAMS = 'KILOGRAMS',
  MILLILITRES = 'MILLILITRES',
  LITRES = 'LITRES',
}

export enum AvailabilityIndicator {
  AVAILABLE = 'AVAILABLE',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
}

export enum OfferType {
  FIXED_PRICE = 'FIXED_PRICE',
  PERCENTAGE = 'PERCENTAGE',
  BOGO = 'BOGO',
}

export enum PaymentMethod {
  CASH = 'CASH',
}

export interface AuthenticatedUser {
  sub: string;
  username: string;
  email?: string;
  roles: UserRole[];
  employeeId?: number;
}

export interface ApiErrorResponse {
  statusCode: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
  details?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
