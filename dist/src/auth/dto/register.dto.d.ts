import { CreateUserDto } from '../../users/dto/create-user.dto';
export declare class RegisterDto extends CreateUserDto {
}
export declare class RegisterReponseDto {
    refresh_token: string;
    access_token: string;
    user: {
        id: string;
        email: string;
        username: string;
    };
}
