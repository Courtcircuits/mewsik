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
exports.TracksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const track_entity_1 = require("./entities/track.entity");
const artist_entity_1 = require("../artists/entities/artist.entity");
const album_entity_1 = require("../albums/entities/album.entity");
const s3_service_1 = require("../s3/s3.service");
let TracksService = class TracksService {
    tracksRepository;
    artistsRepository;
    albumsRepository;
    s3Service;
    constructor(tracksRepository, artistsRepository, albumsRepository, s3Service) {
        this.tracksRepository = tracksRepository;
        this.artistsRepository = artistsRepository;
        this.albumsRepository = albumsRepository;
        this.s3Service = s3Service;
    }
    async create(createTrackDto) {
        const album = await this.albumsRepository.findOne({
            where: { id: createTrackDto.albumId },
        });
        if (!album) {
            throw new common_1.BadRequestException(`Album with ID ${createTrackDto.albumId} not found`);
        }
        const artist = await this.artistsRepository.findOne({
            where: { id: createTrackDto.uploaderId },
        });
        if (!artist) {
            throw new common_1.BadRequestException(`Artist with ID ${createTrackDto.uploaderId} not found`);
        }
        const tempFileExists = await this.s3Service.tempFileExists(createTrackDto.fileUuid);
        if (!tempFileExists) {
            throw new common_1.BadRequestException(`Temporary file with UUID ${createTrackDto.fileUuid} not found`);
        }
        const track = this.tracksRepository.create(createTrackDto);
        const savedTrack = await this.tracksRepository.save(track);
        await this.s3Service.moveFromTempToTracks(createTrackDto.fileUuid, savedTrack.id);
        return this.tracksRepository.save(savedTrack);
    }
    async findAll() {
        return this.tracksRepository.find({
            relations: ['album', 'album.artist', 'album.artist.user', 'uploader'],
        });
    }
    async search(title, albumTitle) {
        if (!title && !albumTitle) {
            throw new common_1.BadRequestException('At least one search parameter (title or album) is required');
        }
        const query = this.tracksRepository
            .createQueryBuilder('track')
            .leftJoinAndSelect('track.album', 'album')
            .leftJoinAndSelect('album.artist', 'artist')
            .leftJoinAndSelect('artist.user', 'user')
            .leftJoinAndSelect('track.uploader', 'uploader');
        if (title) {
            query.andWhere('track.title ILIKE :title', { title: `%${title}%` });
        }
        if (albumTitle) {
            query.andWhere('album.title ILIKE :albumTitle', {
                albumTitle: `%${albumTitle}%`,
            });
        }
        return query.getMany();
    }
    async findOne(id) {
        const track = await this.tracksRepository.findOne({
            where: { id },
            relations: ['album', 'album.artist', 'album.artist.user', 'uploader'],
        });
        if (!track) {
            throw new common_1.NotFoundException(`Track with ID ${id} not found`);
        }
        return track;
    }
    async update(id, updateTrackDto) {
        await this.tracksRepository.update(id, updateTrackDto);
        return this.findOne(id);
    }
    async remove(id) {
        const track = await this.findOne(id);
        await this.tracksRepository.remove(track);
    }
    async trackWithReadURL(track) {
        return {
            id: track.id,
            albumId: track.albumId,
            uploaderId: track.uploaderId,
            title: track.title,
            duration: track.duration,
            trackNumber: track.trackNumber,
            createdAt: track.createdAt,
            updatedAt: track.updatedAt,
            temporaryReadURL: await this.s3Service.getTemporaryReadURL(track.id),
        };
    }
    async findAlbumById(id) {
        const album = await this.albumsRepository.findOne({
            where: { id },
            relations: ['artist', 'artist.user'],
        });
        if (!album) {
            throw new common_1.NotFoundException(`Album with ID ${id} not found`);
        }
        return album;
    }
};
exports.TracksService = TracksService;
exports.TracksService = TracksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(track_entity_1.Track)),
    __param(1, (0, typeorm_1.InjectRepository)(artist_entity_1.Artist)),
    __param(2, (0, typeorm_1.InjectRepository)(album_entity_1.Album)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        s3_service_1.S3Service])
], TracksService);
//# sourceMappingURL=tracks.service.js.map