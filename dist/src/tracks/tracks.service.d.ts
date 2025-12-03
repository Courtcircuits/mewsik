import { TrackWithReadURLDto } from './dto/get-track.dto';
import { Repository } from 'typeorm';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import { Track } from './entities/track.entity';
import { Artist } from '../artists/entities/artist.entity';
import { Album } from '../albums/entities/album.entity';
import { S3Service } from '../s3/s3.service';
export declare class TracksService {
    private tracksRepository;
    private artistsRepository;
    private albumsRepository;
    private readonly s3Service;
    constructor(tracksRepository: Repository<Track>, artistsRepository: Repository<Artist>, albumsRepository: Repository<Album>, s3Service: S3Service);
    create(createTrackDto: CreateTrackDto): Promise<Track>;
    findAll(): Promise<Track[]>;
    search(title?: string, albumTitle?: string): Promise<Track[]>;
    findOne(id: string): Promise<Track>;
    update(id: string, updateTrackDto: UpdateTrackDto): Promise<Track>;
    remove(id: string): Promise<void>;
    trackWithReadURL(track: Track): Promise<TrackWithReadURLDto>;
    findAlbumById(id: string): Promise<Album>;
}
