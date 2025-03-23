"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.movie = void 0;
const redis_1 = require("../model/redis");
const axios_1 = __importDefault(require("axios"));
const movie_1 = __importDefault(require("./movie"));
class movie {
    constructor() {
    }
    addUser(user) {
        this.handler(user);
    }
    handler(user) {
        user.socket.on('message', (data) => __awaiter(this, void 0, void 0, function* () {
            const message = JSON.parse(data.toString());
            if (message.type == 'joinseat') {
                const { movie_id, location, place, seat_class, // Added seat class (Normal/Executive)
                seat_row, // e.g., "A"
                seat_index, // e.g., 3
                time } = message;
                const key = `${movie_id}:${location}:${place}:${time}`; // Correct key format
                const exists = yield redis_1.redis.exists(key); // Await the promise
                if (!exists) {
                    console.log("Key does not exist");
                    const res = yield axios_1.default.post(`http://localhost:3000/movies/movies/booking/${movie_id}`, { location });
                    if (res.status == 200) {
                        yield redis_1.redis.hSet(key, res.data.movie.seat);
                        yield redis_1.redis.expire(key, 14400); // Set the key to expire after 4 hour
                    }
                }
                // const result=await redis.evalSha(await redis.scriptLoad(luca_script),1,key,seat_row,seat_index)
                const sha1 = yield redis_1.redis.scriptLoad(movie_1.default);
                const result = yield redis_1.redis.evalSha(sha1, 1, key, seat_row, seat_index);
            }
        }));
    }
}
exports.movie = movie;
