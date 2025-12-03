import { Playlist } from '../../playlists/entities/playlist.entity';
import { Track } from '../../tracks/entities/track.entity';
export declare class PlaylistTrack {
    id: string;
    playlistId: string;
    trackId: string;
    addedAt: Date;
    playlist: Playlist;
    track: Track;
}
