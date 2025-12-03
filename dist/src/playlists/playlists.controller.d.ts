import { PlaylistsService } from './playlists.service';
import { CreatePlaylistDto } from './dto/create-playlist.dto';
import { UpdatePlaylistDto } from './dto/update-playlist.dto';
import { AddTrackToPlaylistDto } from './dto/add-track-to-playlist.dto';
import { Playlist } from './entities/playlist.entity';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { PlaylistTrack } from '../playlist-tracks/entities/playlist-track.entity';
import { PlaylistTrackDto } from './dto/playlist-track.dto';
export declare class PlaylistsController {
    private readonly playlistsService;
    private readonly usersService;
    constructor(playlistsService: PlaylistsService, usersService: UsersService);
    create(createPlaylistDto: CreatePlaylistDto, user: User): Promise<Playlist>;
    findAll(): Promise<Playlist[]>;
    findOne(id: string): Promise<Playlist>;
    getPlaylistTracks(playlistId: string): Promise<PlaylistTrackDto[]>;
    addTrackToPlaylist(playlistId: string, addTrackDto: AddTrackToPlaylistDto, user: User): Promise<PlaylistTrack>;
    removeTrackFromPlaylist(playlistId: string, trackId: string, user: User): Promise<void>;
    update(id: string, updatePlaylistDto: UpdatePlaylistDto, user: User): Promise<Playlist>;
    remove(id: string, user: User): Promise<void>;
}
