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
exports.Track = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const album_entity_1 = require("../../albums/entities/album.entity");
const artist_entity_1 = require("../../artists/entities/artist.entity");
let Track = class Track {
    id;
    albumId;
    uploaderId;
    title;
    duration;
    trackNumber;
    createdAt;
    updatedAt;
    album;
    uploader;
};
exports.Track = Track;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the track' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Track.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The album ID this track belongs to' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Track.prototype, "albumId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The artist ID who uploaded this track' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Track.prototype, "uploaderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The title of the track' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Track.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The duration of the track in seconds' }),
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Track.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The track number in the album' }),
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Track.prototype, "trackNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation date of the track' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Track.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update date of the track' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Track.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The album this track belongs to',
        type: () => album_entity_1.Album,
    }),
    (0, typeorm_1.ManyToOne)(() => album_entity_1.Album, (album) => album.tracks),
    (0, typeorm_1.JoinColumn)({ name: 'albumId' }),
    __metadata("design:type", album_entity_1.Album)
], Track.prototype, "album", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The artist who uploaded this track',
        type: () => artist_entity_1.Artist,
    }),
    (0, typeorm_1.ManyToOne)(() => artist_entity_1.Artist, (artist) => artist.tracks),
    (0, typeorm_1.JoinColumn)({ name: 'uploaderId' }),
    __metadata("design:type", artist_entity_1.Artist)
], Track.prototype, "uploader", void 0);
exports.Track = Track = __decorate([
    (0, typeorm_1.Entity)('tracks')
], Track);
//# sourceMappingURL=track.entity.js.map