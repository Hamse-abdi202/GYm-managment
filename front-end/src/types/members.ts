import type { memberplan } from "./memberplan";

export interface MemberPlan {
  id: number;
  name: string;
  price: number;
  duration: number;
  description: string;
  status: boolean;
  created_at: number;
  updated_at: number;
}

export interface Member {
  id: number;
  full_name: string;
  phone_number: string;
  email: string;
  address: string;
  gender: string;
  status: string;
  date_of_birth: string | null;
  member_plan_id: number;
  member_plan: MemberPlan;
  created_at: string;
  updated_at: string;
}

export interface MembersResponse {
  data: Member[];
  is_success: boolean;
  message: string;
}


export interface Imemberdetail{
    data:       IMember[];
    is_success: boolean;
    message:    string;
}

export interface Viewmember{
data:       Member;
    is_success: boolean;
    message:    string;
}

export interface IMember {
    id:             number;
    full_name:      string;
    phone_number:   string;
    email:          string;
    address:        string;
    gender:         string;
    status:         string;
    member_plan_id: number;
    member_plan:    MemberPlan;
    created_at:     Time.Time;
    updated_at:     Time.t;
}

export interface MemberPlan {
    id:          number;
    name:        string;
    price:       number;
    duration:    number;
    description: string;
    status:      boolean;
    created_at:  number;
    updated_at:  number;
}



export interface Icreatemember{
  full_name:      string;
  phone_number:   string;
  email:          string;
  address:        string;
  gender:         string;
  member_plan_id: number;
  status:         boolean;
}



export interface Icreatememberresponse{
  data:       Data;
  is_success: boolean;
  message:    string;
}

export interface Data {
  full_name:      string;
  phone_number:   string;
  email:          string;
  address:        string;
  gender:         string;
  member_plan_id: number;
}



export interface Imemerdeleterespon {
  is_success: boolean;
  message:    string;
}




export interface MemberFilterParams {
  full_name?: string;
  phone_number?: string;
  email?: string;
  address?: string;
  gender?: string;
  status?: string;
  member_plan_id?: number;
  page?: number;
  page_size?: number;
}





















export interface IexprringMemberships {
  data:       Expirememberships[];
  is_success: boolean;
  message:    string;
}

export interface Expirememberships {
  id:                  number;
  full_name:           string;
  phone_number:        string;
  email:               string;
  address:             string;
  gender:              string;
  status:              string;
  member_plan_id:      number;
  member_plan:          memberplan;
  membership_end_date: Date;
  created_at:          Date;
  updated_at:          Date;
}


