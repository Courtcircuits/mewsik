import { AlbumsService } from './albums.service';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
import { SearchAlbumsDto } from './dto/search-albums.dto';
import { Album } from './entities/album.entity';
import { User } from '../users/entities/user.entity';
import { ArtistsService } from '../artists/artists.service';
import { TracksService } from '../tracks/tracks.service';
export declare class AlbumsController {
    private readonly albumsService;
    private readonly artistsService;
    private readonly tracksService;
    constructor(albumsService: AlbumsService, artistsService: ArtistsService, tracksService: TracksService);
    create(createAlbumDto: CreateAlbumDto, user: User): Promise<Album>;
    findAll(): Promise<Album[]>;
    search(searchDto: SearchAlbumsDto): Promise<Album[]>;
    findOne(id: string): Promise<Album>;
    update(id: string, updateAlbumDto: UpdateAlbumDto, user: User): Promise<Album>;
    remove(id: string, user: User): Promise<void>;
    removeTrack(albumId: string, trackId: string, user: User): Promise<void>;
}
