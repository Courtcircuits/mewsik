import { User } from '../../users/entities/user.entity';
import { PlaylistTrack } from '../../playlist-tracks/entities/playlist-track.entity';
export declare class Playlist {
    id: string;
    userId: string;
    title: string;
    description?: string;
    isPublic: boolean;
    coverImageUrl?: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    playlistTracks: PlaylistTrack[];
}
