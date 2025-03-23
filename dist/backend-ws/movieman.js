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
const movie_1 = __importDefault(require("./movie")); // Make sure this points to the right file
class movie {
    constructor() { }
    addUser(user) {
        this.handler(user);
    }
    handler(user) {
        user.socket.on('message', (data) => __awaiter(this, void 0, void 0, function* () {
            try {
                const message = JSON.parse(data.toString());
                if (message.type == 'joinseat') {
                    const { movie_id, location, place, seat_class, seat_row, seat_index, time } = message;
                    const key = `${movie_id}:${location}:${place}:${time}`;
                    console.log("Key:", key);
                    // Check if key exists in Redis
                    const exists = yield redis_1.redis.exists(key);
                    if (!exists) {
                        console.log("Key does not exist");
                        const res = yield axios_1.default.post(`http://localhost:3001/movies/movies/booking/${movie_id}`, {
                            location,
                            place
                        });
                        if (res.status == 200) {
                            console.log("Seat data received:", res.data.movie.seat);
                            yield redis_1.redis.hSet(key, "seat", JSON.stringify(res.data.movie.seat));
                            console.log("Created key:", key);
                            yield redis_1.redis.expire(key, 14400); // Set the key to expire after 4 hours
                        }
                    }
                    // Debug logging
                    console.log("Key:", key);
                    console.log("Seat Row:", String(seat_row));
                    console.log("Seat Index:", seat_index);
                    // Let's check what seat data looks like
                    const seatData = yield redis_1.redis.hGet(key, "seat");
                    if (seatData) {
                        const parsedSeats = JSON.parse(seatData);
                        console.log("Available rows:", Object.keys(parsedSeats), Object.values(parsedSeats), parsedSeats);
                        const a = parsedSeats[time];
                        const b = a[seat_class];
                        const c = b.rows[seat_row];
                        const d = c[seat_index];
                        console.log("A", a);
                        console.log("B", b);
                        console.log("C", c);
                        console.log("D", d);
                        const sha1 = yield redis_1.redis.scriptLoad(movie_1.default);
                        // Use the correct format for your Redis client
                        const result = yield redis_1.redis.evalSha(sha1, {
                            keys: [key],
                            arguments: [String(time), String(seat_class), String(seat_row), String(seat_index)]
                        });
                        console.log("Result:", result);
                        if (result === 1) {
                            user.socket.send(JSON.stringify({ success: true }));
                        }
                        else {
                            user.socket.send(JSON.stringify({
                                success: false,
                                error: result === -1 ? "Row not found" :
                                    result === -2 ? "Seat already booked" :
                                        result === -3 ? "Seat index out of range" : "Unknown error"
                            }));
                        }
                    }
                }
            }
            catch (error) {
                console.error("Error processing message:", error);
                user.socket.send(JSON.stringify({
                    success: false,
                    error: "Server error"
                }));
            }
        }));
    }
}
exports.movie = movie;
