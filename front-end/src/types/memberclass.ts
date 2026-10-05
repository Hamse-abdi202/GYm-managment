export interface Imemberclassres{
data:       memclass[];
    is_success: boolean;
    message:    string;
}

export interface memclass {
    id:             number;
    member_id:      number;
    class_shift_id: number;
    member:         Member;
    classshift:     Classshift;
    is_active:      boolean;
}

export interface Classshift {
    id:         number;
    name:       string;
    day:        string;
    start_time: string;
    end_time:   string;
    trainer_id: number;
    trainer:    Trainer;
    is_active:  boolean;
}

export interface Trainer {
    id:          number;
    fullname:    string;
    phonenumber: string;
    email:       string;
    address:     string;
    specialty:   string;
    status:      boolean;
    created_at:  Date;
    updated_at:  Date;
}

export interface Member {
    id:             number;
    full_name:      string;
    phone_number:   string;
    email:          string;
    address:        string;
    gender:         string;
    status:         string;
    member_plan_id: number;
    created_at:     Date;
    updated_at:     Date;
}


export interface Imemberclassrequist {
    member_id:      number;
    class_shift_id: number;
    is_active:      boolean;
}




















interface MemberClassReportParams {
  full_name?: string;
  phone_number?: string;
  email?: string;
  address?: string;
  gender?: string;
  status?: string;
  member_plan_id?: number;
  trainer_id?: number;
  start_date?: string;
  end_date?: string;
  is_active?: boolean;
  page?: number;
  page_size?: number;
}