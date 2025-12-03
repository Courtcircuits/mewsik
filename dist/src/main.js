"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureApp = configureApp;
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const core_2 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const bodyParser = require("body-parser");
function configureApp(app) {
    app.enableCors({
        origin: [
            'http://localhost',
            'http://localhost:3000',
            'https://preprod.meowsik.do-polytech.fr',
            'https://meowsik.do-polytech.fr',
        ],
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        preflightContinue: false,
        optionsSuccessStatus: 204,
        credentials: true,
        allowedHeaders: 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.use(bodyParser.urlencoded({ extended: true, limit: '100mb' }));
    app.useGlobalInterceptors(new common_1.ClassSerializerInterceptor(app.get(core_2.Reflector)));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Meowsik API')
        .setDescription('The Meowsik music streaming API')
        .setVersion('1.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter your JWT token',
        in: 'header',
    }, 'JWT-auth')
        .addTag('auth', 'Authentication')
        .addTag('users', 'User management')
        .addTag('artists', 'Artist management')
        .addTag('albums', 'Album management')
        .addTag('tracks', 'Track management')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/v1/docs', app, document);
    return document;
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    configureApp(app);
    await app.listen(process.env.PORT ?? 3000);
    console.log(`Application is running on: ${await app.getUrl()}`);
    console.log(`Swagger documentation is available at: ${await app.getUrl()}/api/v1/docs`);
}
if (require.main === module) {
    void bootstrap();
}
//# sourceMappingURL=main.js.map