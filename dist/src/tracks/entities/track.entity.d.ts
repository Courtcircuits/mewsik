import { Album } from '../../albums/entities/album.entity';
import { Artist } from '../../artists/entities/artist.entity';
export declare class Track {
    id: string;
    albumId: string;
    uploaderId: string;
    title: string;
    duration?: number;
    trackNumber: number;
    createdAt: Date;
    updatedAt: Date;
    album: Album;
    uploader: Artist;
}
