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
exports.TrackWithReadURLDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class TrackWithReadURLDto {
    id;
    temporaryReadURL;
    albumId;
    uploaderId;
    title;
    duration;
    trackNumber;
    createdAt;
    updatedAt;
}
exports.TrackWithReadURLDto = TrackWithReadURLDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the track' }),
    __metadata("design:type", String)
], TrackWithReadURLDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'URL to temporarily access the track file',
        required: false,
    }),
    __metadata("design:type", String)
], TrackWithReadURLDto.prototype, "temporaryReadURL", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The album ID this track belongs to' }),
    __metadata("design:type", String)
], TrackWithReadURLDto.prototype, "albumId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The artist ID who uploaded this track' }),
    __metadata("design:type", String)
], TrackWithReadURLDto.prototype, "uploaderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The title of the track' }),
    __metadata("design:type", String)
], TrackWithReadURLDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The duration of the track in seconds',
        required: false,
    }),
    __metadata("design:type", Number)
], TrackWithReadURLDto.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The track number in the album' }),
    __metadata("design:type", Number)
], TrackWithReadURLDto.prototype, "trackNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation date of the track' }),
    __metadata("design:type", Date)
], TrackWithReadURLDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update date of the track' }),
    __metadata("design:type", Date)
], TrackWithReadURLDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=get-track.dto.js.map