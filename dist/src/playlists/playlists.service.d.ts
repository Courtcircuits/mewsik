import { Repository } from 'typeorm';
import { CreatePlaylistDto } from './dto/create-playlist.dto';
import { UpdatePlaylistDto } from './dto/update-playlist.dto';
import { AddTrackToPlaylistDto } from './dto/add-track-to-playlist.dto';
import { Playlist } from './entities/playlist.entity';
import { User } from '../users/entities/user.entity';
import { PlaylistTrack } from '../playlist-tracks/entities/playlist-track.entity';
import { Track } from '../tracks/entities/track.entity';
import { PlaylistTrackDto } from './dto/playlist-track.dto';
export declare class PlaylistsService {
    private playlistsRepository;
    private usersRepository;
    private playlistTracksRepository;
    private tracksRepository;
    constructor(playlistsRepository: Repository<Playlist>, usersRepository: Repository<User>, playlistTracksRepository: Repository<PlaylistTrack>, tracksRepository: Repository<Track>);
    create(createPlaylistDto: CreatePlaylistDto): Promise<Playlist>;
    findAll(): Promise<Playlist[]>;
    findByUserId(userId: string): Promise<Playlist[]>;
    findOne(id: string): Promise<Playlist>;
    update(id: string, updatePlaylistDto: UpdatePlaylistDto): Promise<Playlist>;
    addTrackToPlaylist(playlistId: string, addTrackDto: AddTrackToPlaylistDto): Promise<PlaylistTrack>;
    removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void>;
    remove(id: string): Promise<void>;
    getPlaylistTracks(playlistId: string): Promise<PlaylistTrackDto[]>;
}
