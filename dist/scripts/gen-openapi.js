"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const path = require("path");
const fs_1 = require("fs");
const pg_mem_1 = require("pg-mem");
const typeorm_1 = require("typeorm");
const testing_1 = require("@nestjs/testing");
const app_module_1 = require("../src/app.module");
const main_1 = require("../src/main");
async function dumpSwagger() {
    const db = (0, pg_mem_1.newDb)();
    db.public.registerFunction({
        name: 'current_database',
        args: [],
        returns: pg_mem_1.DataType.text,
        implementation: () => 'localdb',
    });
    db.public.registerFunction({
        name: 'version',
        args: [],
        returns: pg_mem_1.DataType.text,
        implementation: () => '1',
    });
    const datasource = (await db.adapters.createTypeormDataSource({
        type: 'postgres',
        autoLoadEntities: true,
        synchronize: true,
    }));
    await datasource.initialize();
    await datasource.synchronize();
    const moduleFixture = await testing_1.Test.createTestingModule({
        imports: [app_module_1.AppModule],
    })
        .overrideProvider(typeorm_1.DataSource)
        .useValue(datasource)
        .compile();
    let app = moduleFixture.createNestApplication();
    const document = (0, main_1.configureApp)(app);
    await app.close();
    return document;
}
dumpSwagger().then(document => {
    const jsonContent = JSON.stringify(document, null, 2);
    const outputFilePath = process.argv[2];
    if (outputFilePath) {
        const resolvedPath = path.resolve(process.cwd(), outputFilePath);
        (0, fs_1.writeFileSync)(resolvedPath, jsonContent, 'utf8');
        console.log(`Swagger JSON dumped to ${resolvedPath}`);
    }
    else {
        console.log(jsonContent);
    }
}).catch(err => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=gen-openapi.js.map