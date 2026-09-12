export interface Otprequist {
    email: string;
    code:  string;
}

export interface IotpResponse{
    access_token:  string;
    refresh_token: string;
    user:          IUser;
}

export interface IUser {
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
