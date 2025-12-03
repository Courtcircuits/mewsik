import { AuthService } from './auth.service';
import { LoginDto, LoginReponseDto } from './dto/login.dto';
import { RegisterDto, RegisterReponseDto } from './dto/register.dto';
import { User } from '../users/entities/user.entity';
import { RefreshTokenDto, RefreshTokenResponseDto } from './dto/refresh-token.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<LoginReponseDto>;
    register(registerDto: RegisterDto): Promise<RegisterReponseDto>;
    getProfile(user: User): User;
    refreshToken(refreshTokenDto: RefreshTokenDto): Promise<RefreshTokenResponseDto>;
}
