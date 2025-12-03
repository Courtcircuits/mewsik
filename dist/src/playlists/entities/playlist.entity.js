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
exports.Playlist = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const user_entity_1 = require("../../users/entities/user.entity");
const playlist_track_entity_1 = require("../../playlist-tracks/entities/playlist-track.entity");
let Playlist = class Playlist {
    id;
    userId;
    title;
    description;
    isPublic;
    coverImageUrl;
    createdAt;
    updatedAt;
    user;
    playlistTracks;
};
exports.Playlist = Playlist;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the playlist' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Playlist.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The user ID who created this playlist' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Playlist.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The title of the playlist' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Playlist.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The description of the playlist' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Playlist.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the playlist is public or private' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Playlist.prototype, "isPublic", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The cover image URL of the playlist' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Playlist.prototype, "coverImageUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation date of the playlist' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Playlist.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update date of the playlist' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Playlist.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The user who created this playlist',
        type: () => user_entity_1.User,
    }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], Playlist.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tracks in this playlist with their metadata (position, date added)',
        type: () => playlist_track_entity_1.PlaylistTrack,
        isArray: true,
    }),
    (0, typeorm_1.OneToMany)(() => playlist_track_entity_1.PlaylistTrack, (playlistTrack) => playlistTrack.playlist),
    __metadata("design:type", Array)
], Playlist.prototype, "playlistTracks", void 0);
exports.Playlist = Playlist = __decorate([
    (0, typeorm_1.Entity)('playlists')
], Playlist);
//# sourceMappingURL=playlist.entity.js.map