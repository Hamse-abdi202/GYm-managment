 export interface Imemberplanresponse{
 data:       memberplan[];
    is_success: boolean;
    message:    string;
}

export interface memberplan {
    id:          number;
    name:        string;
    price:       number;
    duration:    number;
    description: string;
    status:      boolean;
    created_at:  number;
    updated_at:  number;
}


export interface Imemberplanreq{
 name:        string;
 price:       number;
 duration:    number;
 description: string;
}



export interface Imemberplandetails {
    data:       Idetails;
    is_success: boolean;
    message:    string;
}

export interface Idetails {
    id:          number;
    name:        string;
    price:       number;
    duration:    number;
    description: string;
    status:      boolean;
    created_at:  number;
    updated_at:  number;
}
