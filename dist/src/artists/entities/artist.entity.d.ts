import { User } from '../../users/entities/user.entity';
import { Album } from '../../albums/entities/album.entity';
import { Track } from '../../tracks/entities/track.entity';
export declare class Artist {
    id: string;
    name: string;
    biography?: string;
    createdAt: Date;
    updatedAt: Date;
    albums?: Album[];
    tracks?: Track[];
    user?: User;
}
