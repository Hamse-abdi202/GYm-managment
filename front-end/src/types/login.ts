export interface ILoginresponse {
    email:    string;
    password: string;
}


export interface Iloginresponse {
    is_success: boolean;
    message:    string;
}




export interface IwhoamiResponse {
    Is_success: boolean;
    data:{
    id:           number;
    full_name:    string;
    phone_number: string;
    email:        string;
    password:     string;
    gender:       string;
    role:         string;
    address:      string;
    joined_at:    Date;
    updated_at:   Date;
}
;
    message:    string;
}

// export interface 