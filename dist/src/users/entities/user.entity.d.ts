import { Artist } from '../../artists/entities/artist.entity';
export declare class User {
    id: string;
    email: string;
    username: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
    artist?: Artist;
}
