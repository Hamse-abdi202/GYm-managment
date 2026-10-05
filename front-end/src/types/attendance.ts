export interface IAttendance {
  id: number;
  member_id: number;
  class_shift_id: number;
  date: string;
  check_in: string;
  check_out: string | null;
  is_checked_out: boolean;
  created_at: string;
  updated_at: string;
}

export interface IAttendanceMember {
  id: number;
  full_name: string;
  phone_number: string;
  email: string;
}

export interface IAttendanceTrainer {
  id: number;
  full_name: string;
}

export interface IAttendanceClassShift {
  id: number;
  name: string;
  day: string;
  start_time: string;
  end_time: string;
  trainer?: IAttendanceTrainer;
}

export interface IAttendanceDetails extends IAttendance {
  member?: IAttendanceMember;
  class_shift?: IAttendanceClassShift;
}

export interface ICreateAttendance {
  member_id:      number;
  class_shift_id: number;
}


export interface IUpdateAttendance {
  member_id?: number;
  class_shift_id?: number;
  date?: string;
  check_in?: string;
  check_out?: string | null;
}

export interface IAttendanceResponse {
  success: boolean;
  message: string;
  data: IAttendanceDetails;
}

export interface IAttendanceListResponse {
  success: boolean;
  message: string;
  data: IAttendanceDetails[];
}

export interface IAttendanceFilter {
  member_id?: number;
  class_shift_id?: number;
  date?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface ICheckoutAttendanceResponse {
  success: boolean;
  message: string;
  data: IAttendanceDetails;
}
