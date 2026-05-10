export interface Customer {
  id: string;
  name: string;
  type: 'TENANT' | 'OWNER';
  email: string;
  phone: string;
  idProofType: string;
  idProofNumber: string;
  occupation?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  name: string;
  type: string;
  address: string;
  city: string;
  postalCode: string;
  bedrooms: number;
  bathrooms: number;
  occupancy: 'VACANT' | 'OCCUPIED';
  monthlyRent?: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  serviceType: string;
  email: string;
  phone: string;
  address: string;
  preferred: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Lease {
  id: string;
  customerId: string;
  propertyId: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  currency: string;
  status: 'ACTIVE' | 'ENDED' | 'CANCELLED';
  paymentItems: LeasePaymentItem[];
  createdAt: string;
  updatedAt: string;
}

export interface LeasePaymentItem {
  id: string;
  month: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'PARTIAL';
  paidAmount?: number;
  dueDate: string;
}

export interface Rental {
  id: string;
  customerId: string;
  propertyId: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  currency: string;
  allowPets: boolean;
  status: 'ACTIVE' | 'ENDED' | 'CANCELLED';
  paymentItems: RentalPaymentItem[];
  createdAt: string;
  updatedAt: string;
}

export interface RentalPaymentItem {
  id: string;
  month: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'PARTIAL';
  paidAmount?: number;
  dueDate: string;
}

export interface Maintenance {
  id: string;
  propertyId: string;
  customerId?: string;
  serviceType: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  assignedVendorId?: string;
  estimatedCost: number;
  actualCost?: number;
  currency: string;
  gstAmount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Quotation {
  id: string;
  maintenanceId: string;
  vendorId: string;
  lineItems: QuotationLineItem[];
  subtotal: number;
  gst: number;
  total: number;
  currency: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}

export interface QuotationLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  gstRate?: number;
}

export interface Contract {
  id: string;
  vendorId: string;
  quotationId: string;
  startDate: string;
  endDate: string;
  amount: number;
  currency: string;
  status: 'ACTIVE' | 'EXPIRED' | 'TERMINATED';
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  vendorId: string;
  contractId?: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  gst: number;
  total: number;
  currency: string;
  status: 'DRAFT' | 'SENT' | 'PAID' | 'PARTIAL' | 'OVERDUE';
  paymentRecords: PaymentRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  gstRate?: number;
}

export interface PaymentRecord {
  id: string;
  amount: number;
  paymentDate: string;
  method: 'BANK_TRANSFER' | 'CHEQUE' | 'CASH' | 'CARD';
}

export interface LeaseCancellation {
  id: string;
  leaseId: string;
  customerId: string;
  cancellationDate: string;
  reason: string;
  refundPolicy: string;
  refundAmount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}

export interface RentalCancellation {
  id: string;
  rentalId: string;
  customerId: string;
  cancellationDate: string;
  reason: string;
  refundPolicy: string;
  refundAmount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}
