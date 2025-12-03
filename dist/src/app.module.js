"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const Joi = require("joi");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const users_module_1 = require("./users/users.module");
const artists_module_1 = require("./artists/artists.module");
const albums_module_1 = require("./albums/albums.module");
const tracks_module_1 = require("./tracks/tracks.module");
const auth_module_1 = require("./auth/auth.module");
const user_entity_1 = require("./users/entities/user.entity");
const artist_entity_1 = require("./artists/entities/artist.entity");
const album_entity_1 = require("./albums/entities/album.entity");
const track_entity_1 = require("./tracks/entities/track.entity");
const playlist_entity_1 = require("./playlists/entities/playlist.entity");
const playlist_track_entity_1 = require("./playlist-tracks/entities/playlist-track.entity");
const playlists_module_1 = require("./playlists/playlists.module");
const playlist_tracks_module_1 = require("./playlist-tracks/playlist-tracks.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validationSchema: Joi.object({
                    NODE_ENV: Joi.string()
                        .valid('development', 'production', 'test')
                        .default('development'),
                    PORT: Joi.number().port().default(3000),
                    JWT_SECRET: Joi.string().required(),
                    JWT_SECRET_EXPIRATION: Joi.string().default('60m'),
                    JWT_REFRESH_SECRET: Joi.string().required(),
                    JWT_REFRESH_SECRET_EXPIRATION: Joi.string().default('7d'),
                    DATABASE_HOST: Joi.string().required(),
                    DATABASE_PORT: Joi.number().port().required(),
                    DATABASE_USER: Joi.string().required(),
                    DATABASE_PASSWORD: Joi.string().required(),
                    DATABASE_NAME: Joi.string().required(),
                    S3_ENDPOINT: Joi.string().required(),
                    S3_PORT: Joi.number().port().required(),
                    S3_SSL: Joi.string().valid('true', 'false').required(),
                    S3_ACCESS_KEY: Joi.string().required(),
                    S3_SECRET_KEY: Joi.string().required(),
                }),
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DATABASE_HOST', 'localhost'),
                    port: parseInt(config.get('DATABASE_PORT', '5432'), 10),
                    username: config.get('DATABASE_USER', 'postgres'),
                    password: config.get('DATABASE_PASSWORD', 'password'),
                    database: config.get('DATABASE_NAME', 'meowsik'),
                    entities: [user_entity_1.User, artist_entity_1.Artist, album_entity_1.Album, track_entity_1.Track, playlist_entity_1.Playlist, playlist_track_entity_1.PlaylistTrack],
                    synchronize: config.get('NODE_ENV', 'development') === 'development',
                    logging: true,
                }),
                inject: [config_1.ConfigService],
            }),
            users_module_1.UsersModule,
            artists_module_1.ArtistsModule,
            albums_module_1.AlbumsModule,
            tracks_module_1.TracksModule,
            auth_module_1.AuthModule,
            playlists_module_1.PlaylistsModule,
            playlist_tracks_module_1.PlaylistTracksModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map