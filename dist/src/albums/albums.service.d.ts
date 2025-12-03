import { Repository } from 'typeorm';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
import { Album } from './entities/album.entity';
import { Artist } from '../artists/entities/artist.entity';
export declare class AlbumsService {
    private albumsRepository;
    private artistsRepository;
    constructor(albumsRepository: Repository<Album>, artistsRepository: Repository<Artist>);
    create(createAlbumDto: CreateAlbumDto): Promise<Album>;
    findAll(): Promise<Album[]>;
    search(title?: string): Promise<Album[]>;
    findOne(id: string): Promise<Album>;
    update(id: string, updateAlbumDto: UpdateAlbumDto): Promise<Album>;
    remove(id: string): Promise<void>;
}
