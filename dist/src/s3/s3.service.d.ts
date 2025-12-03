import { ConfigService } from '@nestjs/config';
export declare class S3Service {
    private readonly configService;
    private minioClient;
    constructor(configService: ConfigService);
    uploadTempFile(uuid: string, file: Express.Multer.File): Promise<void>;
    moveFromTempToTracks(tmpFileUuid: string, trackId: string): Promise<void>;
    tempFileExists(fileUuid: string): Promise<boolean>;
    getTemporaryReadURL(fileUuid: string, expiresSeconds?: number): Promise<string>;
}
