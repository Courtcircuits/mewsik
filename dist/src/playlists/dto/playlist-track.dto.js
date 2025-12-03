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
exports.PlaylistTrackDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PlaylistTrackDto {
    id;
    albumId;
    uploaderId;
    title;
    duration;
}
exports.PlaylistTrackDto = PlaylistTrackDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the track',
        example: '123e4567-e89b-12d3-a456-426614174000',
    }),
    __metadata("design:type", String)
], PlaylistTrackDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The album ID this track belongs to',
        example: '987f6543-e21c-43d8-b567-123456789abc',
    }),
    __metadata("design:type", String)
], PlaylistTrackDto.prototype, "albumId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The artist ID who uploaded this track',
        example: '456a7890-b12c-34d5-e678-901234567def',
    }),
    __metadata("design:type", String)
], PlaylistTrackDto.prototype, "uploaderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The title of the track',
        example: 'Cat Miawpsody',
    }),
    __metadata("design:type", String)
], PlaylistTrackDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The duration of the track in seconds',
        example: 355,
    }),
    __metadata("design:type", Number)
], PlaylistTrackDto.prototype, "duration", void 0);
//# sourceMappingURL=playlist-track.dto.js.map