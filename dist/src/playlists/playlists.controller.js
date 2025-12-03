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
exports.PlaylistsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const playlists_service_1 = require("./playlists.service");
const create_playlist_dto_1 = require("./dto/create-playlist.dto");
const update_playlist_dto_1 = require("./dto/update-playlist.dto");
const add_track_to_playlist_dto_1 = require("./dto/add-track-to-playlist.dto");
const playlist_entity_1 = require("./entities/playlist.entity");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const user_entity_1 = require("../users/entities/user.entity");
const users_service_1 = require("../users/users.service");
const playlist_track_entity_1 = require("../playlist-tracks/entities/playlist-track.entity");
const playlist_track_dto_1 = require("./dto/playlist-track.dto");
let PlaylistsController = class PlaylistsController {
    playlistsService;
    usersService;
    constructor(playlistsService, usersService) {
        this.playlistsService = playlistsService;
        this.usersService = usersService;
    }
    async create(createPlaylistDto, user) {
        const targetUser = await this.usersService.findOne(createPlaylistDto.userId);
        if (targetUser.id !== user.id) {
            throw new common_1.ForbiddenException('You can only create playlists for yourself');
        }
        return this.playlistsService.create(createPlaylistDto);
    }
    findAll() {
        return this.playlistsService.findAll();
    }
    findOne(id) {
        return this.playlistsService.findOne(id);
    }
    async getPlaylistTracks(playlistId) {
        return this.playlistsService.getPlaylistTracks(playlistId);
    }
    async addTrackToPlaylist(playlistId, addTrackDto, user) {
        const playlist = await this.playlistsService.findOne(playlistId);
        if (playlist.userId !== user.id) {
            throw new common_1.ForbiddenException('You can only add tracks to your own playlists');
        }
        return this.playlistsService.addTrackToPlaylist(playlistId, addTrackDto);
    }
    async removeTrackFromPlaylist(playlistId, trackId, user) {
        const playlist = await this.playlistsService.findOne(playlistId);
        if (playlist.userId !== user.id) {
            throw new common_1.ForbiddenException('You can only remove tracks from your own playlists');
        }
        return this.playlistsService.removeTrackFromPlaylist(playlistId, trackId);
    }
    async update(id, updatePlaylistDto, user) {
        const playlist = await this.playlistsService.findOne(id);
        if (playlist.userId !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own playlists');
        }
        return this.playlistsService.update(id, updatePlaylistDto);
    }
    async remove(id, user) {
        const playlist = await this.playlistsService.findOne(id);
        if (playlist.userId !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own playlists');
        }
        return this.playlistsService.remove(id);
    }
};
exports.PlaylistsController = PlaylistsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new playlist',
        tags: ['playlists'],
        operationId: 'createPlaylist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Playlist created successfully',
        type: playlist_entity_1.Playlist,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - User not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only create playlists for yourself',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_playlist_dto_1.CreatePlaylistDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all public playlists',
        tags: ['playlists'],
        operationId: 'getAllPlaylists',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Playlists retrieved successfully',
        type: [playlist_entity_1.Playlist],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get a playlist by ID',
        tags: ['playlists'],
        operationId: 'getPlaylistById',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Playlist retrieved successfully',
        type: playlist_entity_1.Playlist,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Playlist not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':playlistId/tracks'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all tracks in a playlist',
        tags: ['playlists'],
        operationId: 'getPlaylistTracks',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Playlist tracks retrieved successfully',
        type: [playlist_track_dto_1.PlaylistTrackDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Playlist not found' }),
    __param(0, (0, common_1.Param)('playlistId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "getPlaylistTracks", null);
__decorate([
    (0, common_1.Post)(':playlistId/tracks'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Add a track to a playlist',
        tags: ['playlists'],
        operationId: 'addTrackToPlaylist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Track added to playlist successfully',
        type: playlist_track_entity_1.PlaylistTrack,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Playlist or Track not found',
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only add tracks to your own playlists',
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Conflict - Track is already in this playlist',
    }),
    __param(0, (0, common_1.Param)('playlistId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, add_track_to_playlist_dto_1.AddTrackToPlaylistDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "addTrackToPlaylist", null);
__decorate([
    (0, common_1.Delete)(':playlistId/tracks/:trackId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Remove a track from a playlist',
        tags: ['playlists'],
        operationId: 'removeTrackFromPlaylist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Track removed from playlist successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - Playlist not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only remove tracks from your own playlists',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Track not found in playlist',
    }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('playlistId')),
    __param(1, (0, common_1.Param)('trackId')),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "removeTrackFromPlaylist", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Update a playlist',
        tags: ['playlists'],
        operationId: 'updatePlaylist',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Playlist updated successfully',
        type: playlist_entity_1.Playlist,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Playlist not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only update your own playlists',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_playlist_dto_1.UpdatePlaylistDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete a playlist',
        tags: ['playlists'],
        operationId: 'deletePlaylist',
    }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Playlist deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Playlist not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Can only delete your own playlists',
    }),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], PlaylistsController.prototype, "remove", null);
exports.PlaylistsController = PlaylistsController = __decorate([
    (0, swagger_1.ApiTags)('playlists'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('playlists'),
    __metadata("design:paramtypes", [playlists_service_1.PlaylistsService,
        users_service_1.UsersService])
], PlaylistsController);
//# sourceMappingURL=playlists.controller.js.map