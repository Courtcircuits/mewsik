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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const bcrypt = require("bcrypt");
let UsersService = class UsersService {
    usersRepository;
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    async ensureEmailAndUsernameAreUnique(email, username, excludeUserId) {
        if (email) {
            const existingUserByEmail = await this.usersRepository.findOne({
                where: { email },
            });
            if (existingUserByEmail && existingUserByEmail.id !== excludeUserId) {
                throw new common_1.ConflictException('User with this email already exists');
            }
        }
        if (username) {
            const existingUserByUsername = await this.usersRepository.findOne({
                where: { username },
            });
            if (existingUserByUsername &&
                existingUserByUsername.id !== excludeUserId) {
                throw new common_1.ConflictException('User with this username already exists');
            }
        }
    }
    async create(createUserDto) {
        await this.ensureEmailAndUsernameAreUnique(createUserDto.email, createUserDto.username);
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const user = this.usersRepository.create({
            ...createUserDto,
            passwordHash: hashedPassword,
        });
        const savedUser = await this.usersRepository.save(user);
        return this.findOne(savedUser.id);
    }
    async findAll() {
        return this.usersRepository.find({
            relations: ['artist'],
        });
    }
    async findOne(id) {
        const user = await this.usersRepository.findOne({
            where: { id },
            relations: ['artist'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async findOneWithSensitiveData(id) {
        const user = await this.usersRepository.findOne({
            where: { id },
            relations: ['artist'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async findByEmail(email) {
        return this.usersRepository.findOne({
            where: { email },
            relations: ['artist'],
        });
    }
    async findPublicProfile(id) {
        const user = await this.usersRepository.findOne({
            where: { id },
            select: ['id', 'username', 'createdAt'],
            relations: ['artist'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async update(id, updateUserDto) {
        const user = await this.findOneWithSensitiveData(id);
        const updateData = {
            ...updateUserDto,
        };
        const emailToCheck = updateUserDto.email && updateUserDto.email !== user.email
            ? updateUserDto.email
            : undefined;
        const usernameToCheck = updateUserDto.username && updateUserDto.username !== user.username
            ? updateUserDto.username
            : undefined;
        if (emailToCheck || usernameToCheck) {
            await this.ensureEmailAndUsernameAreUnique(emailToCheck || '', usernameToCheck || '', id);
        }
        if (updateUserDto.password) {
            updateData.passwordHash = await bcrypt.hash(updateUserDto.password, 10);
            delete updateData.password;
        }
        await this.usersRepository.update(id, updateData);
        return this.findOne(id);
    }
    async remove(id) {
        const user = await this.findOneWithSensitiveData(id);
        await this.usersRepository.remove(user);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map