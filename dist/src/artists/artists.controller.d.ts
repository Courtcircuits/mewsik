import { ArtistsService } from './artists.service';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { Artist } from './entities/artist.entity';
import { User } from '../users/entities/user.entity';
export declare class ArtistsController {
    private readonly artistsService;
    constructor(artistsService: ArtistsService);
    create(createArtistDto: CreateArtistDto, user: User): Promise<Artist>;
    findAll(): Promise<Artist[]>;
    findOne(id: string): Promise<Artist>;
    update(id: string, updateArtistDto: UpdateArtistDto, user: User): Promise<Artist>;
    remove(id: string, user: User): Promise<void>;
}
