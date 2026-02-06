export type TUser = {
    handle : string;
    name: string;
    email: string; 
}

export type TRegisterFormData = Pick<TUser, 'name' | 'email' | 'handle'> & {
    password: string;
    password_confirmation: string;
}

export type TLoginFormData = Pick<TUser, 'handle'> & {
    password: string;
}