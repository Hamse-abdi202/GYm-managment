export interface Trainer {
  id: number
  fullname: string
  phonenumber: string
  email: string
  address: string
  specialty: string
  status: boolean
  created_at: string
  updated_at: string
}

export interface Member {
  id: number
  full_name: string
  phone_number: string
  email: string
  address: string
  gender: string
  status: string
  member_plan_id: number | null
  created_at: string
  updated_at: string
}

export interface ClassShift {
  id: number
  name: string
  day: string
  start_time: string
  end_time: string
  trainer_id: number
  trainer: Trainer
  is_active: boolean
}

export interface MemberClass {
  id: number
  member_id: number
  class_shift_id: number
  member: Member
  classshift: ClassShift
  is_active: boolean
  StartingDate: string
}

export interface MemberClassReportResponse {
  data: MemberClass[]
  message: string
  page: number
  page_size: number
  success: boolean
  total: number
}