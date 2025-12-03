import { TracksService } from './tracks.service';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import { SearchTracksDto } from './dto/search-tracks.dto';
import { TrackWithReadURLDto } from './dto/get-track.dto';
import { Track } from './entities/track.entity';
import { S3Service } from '../s3/s3.service';
import { User } from '../users/entities/user.entity';
export declare class TracksController {
    private readonly tracksService;
    private readonly minioService;
    constructor(tracksService: TracksService, minioService: S3Service);
    uploadTrack(file: Express.Multer.File, _user: User): Promise<{
        uuid: string;
    }>;
    create(createTrackDto: CreateTrackDto, user: User): Promise<Track>;
    findAll(): Promise<Track[]>;
    search(searchDto: SearchTracksDto): Promise<Track[]>;
    findOne(id: string): Promise<TrackWithReadURLDto>;
    update(id: string, updateTrackDto: UpdateTrackDto, user: User): Promise<Track>;
    remove(id: string, user: User): Promise<void>;
}
