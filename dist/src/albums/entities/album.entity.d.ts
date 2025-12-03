import { Artist } from '../../artists/entities/artist.entity';
import { Track } from '../../tracks/entities/track.entity';
export declare class Album {
    id: string;
    artistId: string;
    title: string;
    description?: string;
    releaseDate?: Date;
    coverImageUrl?: string;
    createdAt: Date;
    updatedAt: Date;
    artist: Artist;
    tracks: Track[];
}
