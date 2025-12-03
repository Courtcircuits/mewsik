import { AppService } from './app.service';
import { HealthCheckDto } from './common/dto/health-check.dto';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    getHealth(): HealthCheckDto;
}
