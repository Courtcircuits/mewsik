export declare class LoginDto {
    email: string;
    password: string;
}
export declare class LoginReponseDto {
    refresh_token: string;
    access_token: string;
    user: {
        id: string;
        email: string;
        username: string;
    };
}
