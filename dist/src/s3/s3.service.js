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
exports.S3Service = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Minio = require("minio");
function stringToBool(value) {
    return value === 'true' || value === '1';
}
let S3Service = class S3Service {
    configService;
    minioClient;
    constructor(configService) {
        this.configService = configService;
        this.minioClient = new Minio.Client({
            endPoint: this.configService.get('S3_ENDPOINT', 'localhost'),
            port: parseInt(this.configService.get('S3_PORT', '9000'), 10),
            useSSL: stringToBool(this.configService.get('S3_SSL', 'false')),
            accessKey: this.configService.get('S3_ACCESS_KEY', 'minioadmin'),
            secretKey: this.configService.get('S3_SECRET_KEY', 'minioadmin'),
        });
    }
    async uploadTempFile(uuid, file) {
        const bucket = this.configService.get('S3_TEMP_BUCKET', 'temp');
        const exists = await this.minioClient.bucketExists(bucket);
        if (!exists) {
            await this.minioClient.makeBucket(bucket, '');
        }
        await this.minioClient.putObject(bucket, uuid, file.buffer, undefined, {
            'Content-Type': file.mimetype,
        });
    }
    async moveFromTempToTracks(tmpFileUuid, trackId) {
        const tempBucket = this.configService.get('S3_TEMP_BUCKET', 'temp');
        const tracksBucket = this.configService.get('S3_TRACKS_BUCKET', 'tracks');
        const tracksBucketExists = await this.minioClient.bucketExists(tracksBucket);
        if (!tracksBucketExists) {
            await this.minioClient.makeBucket(tracksBucket, '');
        }
        try {
            await this.minioClient.copyObject(tracksBucket, trackId, `${tempBucket}/${tmpFileUuid}`);
            await this.minioClient.removeObject(tempBucket, tmpFileUuid);
        }
        catch (error) {
            if (error instanceof Error) {
                throw new common_1.InternalServerErrorException(`Failed to move file from temp to tracks bucket: ${error.message}`);
            }
        }
    }
    async tempFileExists(fileUuid) {
        const bucket = this.configService.get('S3_TEMP_BUCKET', 'temp');
        try {
            await this.minioClient.statObject(bucket, fileUuid);
            return true;
        }
        catch (_) {
            return false;
        }
    }
    async getTemporaryReadURL(fileUuid, expiresSeconds = 3600) {
        return await this.minioClient.presignedGetObject(this.configService.get('S3_TRACKS_BUCKET', 'tracks'), fileUuid, expiresSeconds);
    }
};
exports.S3Service = S3Service;
exports.S3Service = S3Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], S3Service);
//# sourceMappingURL=s3.service.js.map