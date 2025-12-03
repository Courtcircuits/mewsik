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
exports.PlaylistsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const playlist_entity_1 = require("./entities/playlist.entity");
const user_entity_1 = require("../users/entities/user.entity");
const playlist_track_entity_1 = require("../playlist-tracks/entities/playlist-track.entity");
const track_entity_1 = require("../tracks/entities/track.entity");
let PlaylistsService = class PlaylistsService {
    playlistsRepository;
    usersRepository;
    playlistTracksRepository;
    tracksRepository;
    constructor(playlistsRepository, usersRepository, playlistTracksRepository, tracksRepository) {
        this.playlistsRepository = playlistsRepository;
        this.usersRepository = usersRepository;
        this.playlistTracksRepository = playlistTracksRepository;
        this.tracksRepository = tracksRepository;
    }
    async create(createPlaylistDto) {
        const user = await this.usersRepository.findOne({
            where: { id: createPlaylistDto.userId },
        });
        if (!user) {
            throw new common_1.BadRequestException(`User with ID ${createPlaylistDto.userId} not found`);
        }
        const playlist = this.playlistsRepository.create(createPlaylistDto);
        return this.playlistsRepository.save(playlist);
    }
    async findAll() {
        return this.playlistsRepository.find({
            where: { isPublic: true },
            relations: ['user', 'playlistTracks', 'playlistTracks.track'],
        });
    }
    async findByUserId(userId) {
        return this.playlistsRepository.find({
            where: { userId },
            relations: ['user', 'playlistTracks', 'playlistTracks.track'],
        });
    }
    async findOne(id) {
        const playlist = await this.playlistsRepository.findOne({
            where: { id },
            relations: ['user', 'playlistTracks', 'playlistTracks.track'],
        });
        if (!playlist) {
            throw new common_1.NotFoundException(`Playlist with ID ${id} not found`);
        }
        return playlist;
    }
    async update(id, updatePlaylistDto) {
        await this.playlistsRepository.update(id, updatePlaylistDto);
        return this.findOne(id);
    }
    async addTrackToPlaylist(playlistId, addTrackDto) {
        const track = await this.tracksRepository.findOne({
            where: { id: addTrackDto.trackId },
        });
        if (!track) {
            throw new common_1.NotFoundException(`Track with ID ${addTrackDto.trackId} not found`);
        }
        const existingPlaylistTrack = await this.playlistTracksRepository.findOne({
            where: {
                playlistId: playlistId,
                trackId: addTrackDto.trackId,
            },
        });
        if (existingPlaylistTrack) {
            throw new common_1.ConflictException('Track is already in this playlist');
        }
        const playlistTrack = this.playlistTracksRepository.create({
            playlistId: playlistId,
            trackId: addTrackDto.trackId,
        });
        return this.playlistTracksRepository.save(playlistTrack);
    }
    async removeTrackFromPlaylist(playlistId, trackId) {
        await this.findOne(playlistId);
        const playlistTrack = await this.playlistTracksRepository.findOne({
            where: {
                playlistId: playlistId,
                trackId: trackId,
            },
        });
        if (!playlistTrack) {
            throw new common_1.NotFoundException(`Track with ID ${trackId} not found in playlist`);
        }
        await this.playlistTracksRepository.remove(playlistTrack);
    }
    async remove(id) {
        const playlist = await this.findOne(id);
        await this.playlistsRepository.remove(playlist);
    }
    async getPlaylistTracks(playlistId) {
        await this.findOne(playlistId);
        const playlistTracks = await this.playlistTracksRepository.find({
            where: { playlistId },
            relations: ['track'],
            order: { addedAt: 'ASC' },
        });
        return playlistTracks.map((pt) => ({
            id: pt.track.id,
            albumId: pt.track.albumId,
            uploaderId: pt.track.uploaderId,
            title: pt.track.title,
            duration: pt.track.duration,
        }));
    }
};
exports.PlaylistsService = PlaylistsService;
exports.PlaylistsService = PlaylistsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(playlist_entity_1.Playlist)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(playlist_track_entity_1.PlaylistTrack)),
    __param(3, (0, typeorm_1.InjectRepository)(track_entity_1.Track)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], PlaylistsService);
//# sourceMappingURL=playlists.service.js.map