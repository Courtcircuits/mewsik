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
exports.AlbumsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const album_entity_1 = require("./entities/album.entity");
const artist_entity_1 = require("../artists/entities/artist.entity");
let AlbumsService = class AlbumsService {
    albumsRepository;
    artistsRepository;
    constructor(albumsRepository, artistsRepository) {
        this.albumsRepository = albumsRepository;
        this.artistsRepository = artistsRepository;
    }
    async create(createAlbumDto) {
        const artist = await this.artistsRepository.findOne({
            where: { id: createAlbumDto.artistId },
        });
        if (!artist) {
            throw new common_1.BadRequestException(`Artist with ID ${createAlbumDto.artistId} not found`);
        }
        const album = this.albumsRepository.create(createAlbumDto);
        return this.albumsRepository.save(album);
    }
    async findAll() {
        return this.albumsRepository.find({
            relations: ['artist', 'artist.user', 'tracks'],
        });
    }
    async search(title) {
        if (!title) {
            throw new common_1.BadRequestException('The title search parameter is required');
        }
        return this.albumsRepository.find({
            where: {
                title: (0, typeorm_2.ILike)(`%${title}%`),
            },
            relations: ['artist', 'artist.user', 'tracks'],
        });
    }
    async findOne(id) {
        const album = await this.albumsRepository.findOne({
            where: { id },
            relations: ['artist', 'artist.user', 'tracks'],
        });
        if (!album) {
            throw new common_1.NotFoundException(`Album with ID ${id} not found`);
        }
        return album;
    }
    async update(id, updateAlbumDto) {
        await this.albumsRepository.update(id, updateAlbumDto);
        return this.findOne(id);
    }
    async remove(id) {
        const album = await this.findOne(id);
        await this.albumsRepository.remove(album);
    }
};
exports.AlbumsService = AlbumsService;
exports.AlbumsService = AlbumsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(album_entity_1.Album)),
    __param(1, (0, typeorm_1.InjectRepository)(artist_entity_1.Artist)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AlbumsService);
//# sourceMappingURL=albums.service.js.map