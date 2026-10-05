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




export interface MonthlyFeeFilterRequest {
  member_id?: number;
  full_name?: string;
  month?: string;
  is_paid?: boolean;
  min_amount?: number;
  max_amount?: number;
  has_remaining?: boolean;
  page?: number;
  page_size?: number;
}
