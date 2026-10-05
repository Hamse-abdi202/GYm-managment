    export interface Iclasscreate{
    name:       string;
    day:        string;
    start_time: string;
    end_time:   string;
    trainer_id: number;
}


export interface Iclassresponse{
    data:       Iclass;
    is_success: boolean;
    message:    string;
}

export interface Iclass {
    id:         number;
    name:       string;
    day:        string;
    start_time: string;
    end_time:   string;
    trainer_id: number;
    trainer:    Trainer;
    Isactive:   boolean;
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


export interface Iclassreponse {
    data:       Iclassdetials;
    is_success: boolean;
    message:    string;
}

export interface Iclassdetials {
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
