export interface ITrainerres{
data:       Itrainer[];
    is_success: boolean;
    message:    string;
}

export interface Itrainer {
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



export interface Itrainerdetails {
    data:       Itrainer;
    is_success: boolean;
    message:    string;
}



export interface Itrainerrequist{
    fullname:    string;
    phonenumber: string;
    email:       string;
    address:     string;
    specialty:   string;
}
