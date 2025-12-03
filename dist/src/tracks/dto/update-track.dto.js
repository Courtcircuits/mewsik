"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTrackDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_track_dto_1 = require("./create-track.dto");
class UpdateTrackDto extends (0, swagger_1.PartialType)(create_track_dto_1.CreateTrackDto) {
}
exports.UpdateTrackDto = UpdateTrackDto;
//# sourceMappingURL=update-track.dto.js.map