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
exports.ArtistsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const artists_service_1 = require("./artists.service");
const create_artist_dto_1 = require("./dto/create-artist.dto");
const update_artist_dto_1 = require("./dto/update-artist.dto");
const artist_entity_1 = require("./entities/artist.entity");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const user_entity_1 = require("../users/entities/user.entity");
let ArtistsController = class ArtistsController {
    artistsService;
    constructor(artistsService) {
        this.artistsService = artistsService;
    }
    create(createArtistDto, user) {
        return this.artistsService.create({
            ...createArtistDto,
            userId: user.id,
        });
    }
    findAll() {
        return this.artistsService.findAll();
    }
    findOne(id) {
        return this.artistsService.findOne(id);
    }
    async update(id, updateArtistDto, user) {
        const artist = await this.artistsService.findOne(id);
        if (!artist.user || artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own artist profile');
        }
        return this.artistsService.update(id, updateArtistDto);
    }
    async remove(id, user) {
        const artist = await this.artistsService.findOne(id);
        if (!artist.user || artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own artist profile');
        }
        return this.artistsService.remove(id);
    }
};
exports.ArtistsController = ArtistsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Create artist profile for a user',
        tags: ['artists'],
        operationId: 'createArtist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Artist profile created successfully',
        type: artist_entity_1.Artist,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - User not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only create profile for yourself',
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'User already has an artist profile',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_artist_dto_1.CreateArtistDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], ArtistsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all artists',
        tags: ['artists'],
        operationId: 'getAllArtists',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Artists retrieved successfully',
        type: [artist_entity_1.Artist],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArtistsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get an artist by ID',
        tags: ['artists'],
        operationId: 'getArtistById',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Artist retrieved successfully',
        type: artist_entity_1.Artist,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Artist not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ArtistsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Update an artist profile',
        tags: ['artists'],
        operationId: 'updateArtist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Artist updated successfully',
        type: artist_entity_1.Artist,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Cannot change userId',
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only update your own profile',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Artist not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_artist_dto_1.UpdateArtistDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], ArtistsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete an artist profile',
        tags: ['artists'],
        operationId: 'deleteArtist',
    }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Artist deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only delete your own profile',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Artist not found' }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], ArtistsController.prototype, "remove", null);
exports.ArtistsController = ArtistsController = __decorate([
    (0, swagger_1.ApiTags)('artists'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('artists'),
    __metadata("design:paramtypes", [artists_service_1.ArtistsService])
], ArtistsController);
//# sourceMappingURL=artists.controller.js.map