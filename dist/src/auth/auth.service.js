"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const users_service_1 = require("../users/users.service");
const bcrypt = require("bcrypt");
const config_1 = require("@nestjs/config");
let AuthService = class AuthService {
    usersService;
    jwtService;
    configService;
    constructor(usersService, jwtService, configService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async validateUser(email, password) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return user;
    }
    async login(loginDto) {
        const user = await this.validateUser(loginDto.email, loginDto.password);
        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
        };
        return {
            refresh_token: this.jwtService.sign(payload, {
                secret: this.configService.get('JWT_REFRESH_SECRET') || 'default_refresh',
                expiresIn: this.configService.get('JWT_REFRESH_SECRET_EXPIRATION') || '7d',
            }),
            access_token: this.jwtService.sign(payload, {
                secret: this.configService.get('JWT_SECRET') || 'default',
                expiresIn: this.configService.get('JWT_SECRET_EXPIRATION') || '15m',
            }),
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
            },
        };
    }
    async register(registerDto) {
        const user = await this.usersService.create(registerDto);
        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
        };
        return {
            refresh_token: this.jwtService.sign(payload, {
                secret: this.configService.get('JWT_REFRESH_SECRET') || 'default_refresh',
                expiresIn: this.configService.get('JWT_REFRESH_SECRET_EXPIRATION') || '7d',
            }),
            access_token: this.jwtService.sign(payload, {
                secret: this.configService.get('JWT_SECRET') || 'default',
                expiresIn: this.configService.get('JWT_SECRET_EXPIRATION') || '15m',
            }),
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
            },
        };
    }
    async refreshToken(refreshTokenDto) {
        try {
            const payload = this.jwtService.verify(refreshTokenDto.refresh_token, {
                secret: this.configService.get('JWT_REFRESH_SECRET') ||
                    'default_refresh',
            });
            const user = await this.usersService.findByEmail(payload.email);
            if (!user) {
                throw new common_1.UnauthorizedException('Invalid refresh token');
            }
            const newPayload = {
                sub: user.id,
                email: user.email,
                username: user.username,
            };
            const currentTime = Math.floor(Date.now() / 1000);
            const timeUntilExpiry = payload.exp - currentTime;
            const twentyFourHoursInSeconds = 24 * 60 * 60;
            let refreshToken;
            if (timeUntilExpiry > twentyFourHoursInSeconds) {
                refreshToken = refreshTokenDto.refresh_token;
            }
            else {
                refreshToken = this.jwtService.sign(newPayload, {
                    secret: this.configService.get('JWT_REFRESH_SECRET') || 'default_refresh',
                    expiresIn: this.configService.get('JWT_REFRESH_SECRET_EXPIRATION') || '7d',
                });
            }
            return {
                refresh_token: refreshToken,
                access_token: this.jwtService.sign(newPayload, {
                    secret: this.configService.get('JWT_SECRET') || 'default',
                    expiresIn: this.configService.get('JWT_SECRET_EXPIRATION') || '15m',
                }),
            };
        }
        catch (_error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map