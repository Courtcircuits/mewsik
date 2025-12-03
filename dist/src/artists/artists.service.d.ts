import { Repository } from 'typeorm';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { Artist } from './entities/artist.entity';
import { User } from '../users/entities/user.entity';
interface CreateArtistWithUserIdDto extends CreateArtistDto {
    userId: string;
}
export declare class ArtistsService {
    private artistsRepository;
    private usersRepository;
    constructor(artistsRepository: Repository<Artist>, usersRepository: Repository<User>);
    create(createArtistData: CreateArtistWithUserIdDto): Promise<Artist>;
    findAll(): Promise<Artist[]>;
    findOne(id: string): Promise<Artist>;
    update(id: string, updateArtistDto: UpdateArtistDto): Promise<Artist>;
    remove(id: string): Promise<void>;
}
export {};
