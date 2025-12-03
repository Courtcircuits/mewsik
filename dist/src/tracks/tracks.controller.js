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
exports.TracksController = void 0;
const tracks_service_1 = require("./tracks.service");
const create_track_dto_1 = require("./dto/create-track.dto");
const update_track_dto_1 = require("./dto/update-track.dto");
const search_tracks_dto_1 = require("./dto/search-tracks.dto");
const upload_response_dto_1 = require("./dto/upload-response.dto");
const track_entity_1 = require("./entities/track.entity");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const s3_service_1 = require("../s3/s3.service");
const uuid_1 = require("uuid");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const user_entity_1 = require("../users/entities/user.entity");
let TracksController = class TracksController {
    tracksService;
    minioService;
    constructor(tracksService, minioService) {
        this.tracksService = tracksService;
        this.minioService = minioService;
    }
    async uploadTrack(file, _user) {
        const uuid = (0, uuid_1.v4)();
        await this.minioService.uploadTempFile(uuid, file);
        return { uuid };
    }
    async create(createTrackDto, user) {
        const album = await this.tracksService.findAlbumById(createTrackDto.albumId);
        if (!album.artist?.user || album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only create tracks for your own albums');
        }
        return this.tracksService.create(createTrackDto);
    }
    async findAll() {
        return this.tracksService.findAll();
    }
    search(searchDto) {
        return this.tracksService.search(searchDto.title, searchDto.album);
    }
    async findOne(id) {
        return this.tracksService.trackWithReadURL(await this.tracksService.findOne(id));
    }
    async update(id, updateTrackDto, user) {
        const track = await this.tracksService.findOne(id);
        if (!track.album?.artist?.user || track.album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own tracks');
        }
        return this.tracksService.update(id, updateTrackDto);
    }
    async remove(id, user) {
        const track = await this.tracksService.findOne(id);
        if (!track.album?.artist?.user || track.album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own tracks');
        }
        return this.tracksService.remove(id);
    }
};
exports.TracksController = TracksController;
__decorate([
    (0, common_1.Post)('/upload'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload a music file',
        description: 'Uploads a music file and returns a UUID representing the uploaded file.',
        tags: ['tracks'],
        operationId: 'uploadTrack',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'File uploaded successfully',
        type: upload_response_dto_1.UploadResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 500, description: 'Internal server error' }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    }),
    __param(0, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.FileTypeValidator({ fileType: /audio\/(mpeg|wav|x-wav)/ }),
        ],
    }))),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "uploadTrack", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new track',
        tags: ['tracks'],
        operationId: 'createTrack',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Track created successfully',
        type: track_entity_1.Track,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Album or Artist not found',
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only create tracks for your own albums',
    }),
    (0, swagger_1.ApiBody)({ type: create_track_dto_1.CreateTrackDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_track_dto_1.CreateTrackDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all tracks',
        tags: ['tracks'],
        operationId: 'getAllTracks',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Tracks retrieved successfully',
        type: [track_entity_1.Track],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({
        summary: 'Search tracks by title or album',
        tags: ['tracks'],
        operationId: 'searchTracks',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Tracks found successfully',
        type: [track_entity_1.Track],
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - At least one search parameter is required',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_tracks_dto_1.SearchTracksDto]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get a track by ID',
        tags: ['tracks'],
        operationId: 'getTrackById',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Track retrieved successfully',
        type: track_entity_1.Track,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Track not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Update a track',
        tags: ['tracks'],
        operationId: 'updateTrack',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Track updated successfully',
        type: track_entity_1.Track,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Track not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only update your own tracks',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_track_dto_1.UpdateTrackDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete a track',
        tags: ['tracks'],
        operationId: 'deleteTrack',
    }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Track deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Track not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only delete your own tracks',
    }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], TracksController.prototype, "remove", null);
exports.TracksController = TracksController = __decorate([
    (0, swagger_1.ApiTags)('tracks'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('tracks'),
    __metadata("design:paramtypes", [tracks_service_1.TracksService,
        s3_service_1.S3Service])
], TracksController);
//# sourceMappingURL=tracks.controller.js.map