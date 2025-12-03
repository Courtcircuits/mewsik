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
exports.Artist = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const user_entity_1 = require("../../users/entities/user.entity");
const album_entity_1 = require("../../albums/entities/album.entity");
const track_entity_1 = require("../../tracks/entities/track.entity");
let Artist = class Artist {
    id;
    name;
    biography;
    createdAt;
    updatedAt;
    albums;
    tracks;
    user;
};
exports.Artist = Artist;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the artist' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Artist.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The display name of the artist' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Artist.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The biography of the artist', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Artist.prototype, "biography", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation date of the artist' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Artist.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update date of the artist' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Artist.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The albums created by this artist',
        required: false,
    }),
    (0, typeorm_1.OneToMany)(() => album_entity_1.Album, (album) => album.artist),
    __metadata("design:type", Array)
], Artist.prototype, "albums", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tracks created by this artist',
        required: false,
    }),
    (0, typeorm_1.OneToMany)(() => track_entity_1.Track, (track) => track.uploader),
    __metadata("design:type", Array)
], Artist.prototype, "tracks", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => user_entity_1.User, (user) => user.artist),
    __metadata("design:type", user_entity_1.User)
], Artist.prototype, "user", void 0);
exports.Artist = Artist = __decorate([
    (0, typeorm_1.Entity)('artists')
], Artist);
//# sourceMappingURL=artist.entity.js.map