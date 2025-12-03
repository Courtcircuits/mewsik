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
exports.Album = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const artist_entity_1 = require("../../artists/entities/artist.entity");
const track_entity_1 = require("../../tracks/entities/track.entity");
let Album = class Album {
    id;
    artistId;
    title;
    description;
    releaseDate;
    coverImageUrl;
    createdAt;
    updatedAt;
    artist;
    tracks;
};
exports.Album = Album;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the album' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Album.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The artist ID who created this album' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Album.prototype, "artistId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The title of the album' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Album.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The description of the album' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Album.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The release date of the album' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Album.prototype, "releaseDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The cover image URL of the album' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Album.prototype, "coverImageUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation date of the album' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Album.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update date of the album' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Album.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The artist who created this album',
        type: () => artist_entity_1.Artist,
    }),
    (0, typeorm_1.ManyToOne)(() => artist_entity_1.Artist, (artist) => artist.albums),
    (0, typeorm_1.JoinColumn)({ name: 'artistId' }),
    __metadata("design:type", artist_entity_1.Artist)
], Album.prototype, "artist", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tracks in this album',
        type: () => track_entity_1.Track,
        isArray: true,
    }),
    (0, typeorm_1.OneToMany)(() => track_entity_1.Track, (track) => track.album),
    __metadata("design:type", Array)
], Album.prototype, "tracks", void 0);
exports.Album = Album = __decorate([
    (0, typeorm_1.Entity)('albums')
], Album);
//# sourceMappingURL=album.entity.js.map