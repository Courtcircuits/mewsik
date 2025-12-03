import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PublicProfileDto } from './dto/public-user-profile.dto';
import { User } from './entities/user.entity';
import { PlaylistsService } from '../playlists/playlists.service';
import { Playlist } from '../playlists/entities/playlist.entity';
export declare class UsersController {
    private readonly usersService;
    private readonly playlistsService;
    constructor(usersService: UsersService, playlistsService: PlaylistsService);
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User>;
    getPublicProfile(id: string): Promise<PublicProfileDto>;
    getUserPlaylists(userId: string): Promise<Playlist[]>;
    update(id: string, updateUserDto: UpdateUserDto, user: User): Promise<User>;
    remove(id: string, user: User): Promise<void>;
}
