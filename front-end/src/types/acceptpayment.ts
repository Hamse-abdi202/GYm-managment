export interface MonthlyFeeMember {
  id: number;
  full_name: string;
  phone_number: string;
  email: string;
}

export interface MonthlyFee {
  id: number;
  member_id: number;
  member: MonthlyFeeMember;
  month: string;
  amount: number;
  paid_amount: number;
  discount_amount: number;
  remaining_balance: number;
  is_paid: boolean;
  created_at: string;
  updated_at: string;
}

export interface MonthlyFeeResponse {
  is_success: boolean;
  message: string;
  data: MonthlyFee[];
}

export interface GenerateMonthlyFeeRequest {
  month: string;
}

export interface GenerateMonthlyFeeResponse {
  is_success: boolean;
  message: string;
}

export interface AcceptPaymentRequest {
  monthly_fee_id: number;
  paid_amount: number;
  discount_amount: number;
}

export interface AcceptPaymentResponse {
  is_success: boolean;
  message: string;
}