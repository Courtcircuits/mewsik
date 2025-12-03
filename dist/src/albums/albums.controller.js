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
exports.AlbumsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const albums_service_1 = require("./albums.service");
const create_album_dto_1 = require("./dto/create-album.dto");
const update_album_dto_1 = require("./dto/update-album.dto");
const search_albums_dto_1 = require("./dto/search-albums.dto");
const album_entity_1 = require("./entities/album.entity");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const user_entity_1 = require("../users/entities/user.entity");
const artists_service_1 = require("../artists/artists.service");
const tracks_service_1 = require("../tracks/tracks.service");
let AlbumsController = class AlbumsController {
    albumsService;
    artistsService;
    tracksService;
    constructor(albumsService, artistsService, tracksService) {
        this.albumsService = albumsService;
        this.artistsService = artistsService;
        this.tracksService = tracksService;
    }
    async create(createAlbumDto, user) {
        const artist = await this.artistsService.findOne(createAlbumDto.artistId);
        if (!artist.user || artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only create albums for your own artist profile');
        }
        return this.albumsService.create(createAlbumDto);
    }
    findAll() {
        return this.albumsService.findAll();
    }
    search(searchDto) {
        return this.albumsService.search(searchDto.title);
    }
    findOne(id) {
        return this.albumsService.findOne(id);
    }
    async update(id, updateAlbumDto, user) {
        const album = await this.albumsService.findOne(id);
        if (!album.artist?.user || album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own albums');
        }
        return this.albumsService.update(id, updateAlbumDto);
    }
    async remove(id, user) {
        const album = await this.albumsService.findOne(id);
        if (!album.artist?.user || album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own albums');
        }
        return this.albumsService.remove(id);
    }
    async removeTrack(albumId, trackId, user) {
        const album = await this.albumsService.findOne(albumId);
        if (!album.artist?.user || album.artist.user.id !== user.id) {
            throw new common_1.ForbiddenException('You can only remove tracks from your own albums');
        }
        const track = await this.tracksService.findOne(trackId);
        if (track.albumId !== albumId) {
            throw new common_1.ForbiddenException('This track does not belong to the specified album');
        }
        return this.tracksService.remove(trackId);
    }
};
exports.AlbumsController = AlbumsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new album',
        tags: ['albums'],
        operationId: 'createAlbum',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Album created successfully',
        type: album_entity_1.Album,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - Artist not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only create albums for your own artist profile',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_album_dto_1.CreateAlbumDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all albums',
        tags: ['albums'],
        operationId: 'getAllAlbums',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Albums retrieved successfully',
        type: [album_entity_1.Album],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({
        summary: 'Search albums by title',
        tags: ['albums'],
        operationId: 'searchAlbums',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Albums found successfully',
        type: [album_entity_1.Album],
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - The title parameter is required',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_albums_dto_1.SearchAlbumsDto]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get an album by ID',
        tags: ['albums'],
        operationId: 'getAlbumById',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Album retrieved successfully',
        type: album_entity_1.Album,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Album not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Update an album',
        tags: ['albums'],
        operationId: 'updateAlbum',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Album updated successfully',
        type: album_entity_1.Album,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Album not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only update your own albums',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_album_dto_1.UpdateAlbumDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete an album',
        tags: ['albums'],
        operationId: 'deleteAlbum',
    }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Album deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Album not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only delete your own albums',
    }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(':albumId/tracks/:trackId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Remove a track from an album',
        tags: ['albums'],
        operationId: 'removeTrackFromAlbum',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Track removed from album successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Album or track not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only remove tracks from your own albums',
    }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('albumId')),
    __param(1, (0, common_1.Param)('trackId')),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AlbumsController.prototype, "removeTrack", null);
exports.AlbumsController = AlbumsController = __decorate([
    (0, swagger_1.ApiTags)('albums'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('albums'),
    __metadata("design:paramtypes", [albums_service_1.AlbumsService,
        artists_service_1.ArtistsService,
        tracks_service_1.TracksService])
], AlbumsController);
//# sourceMappingURL=albums.controller.js.map