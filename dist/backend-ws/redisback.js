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
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = require("../model/redis");
function start() {
    return __awaiter(this, void 0, void 0, function* () {
        const sub = yield redis_1.redis.duplicate(); // Await the duplicate connection
        yield sub.connect(); // Ensure the connection is established
        const luna = `
                local movie_id = ARGV[1]
                local location = ARGV[2]
                local place = ARGV[3]
                local show_time = ARGV[4]
                local seat_class = ARGV[5]
                local seat_row = ARGV[6]
                local seat_index = tonumber(ARGV[7])
                local key = movie_id .. ":" .. location .. ":" .. place .. ":" .. show_time
                redis.log(redis.LOG_WARNING, "Key: " .. key)
                local seatData = redis.call('HGET', key, 'seat')
                if not seatData then
                    return "Error: Seat data not found!"
                end
                local seats = cjson.decode(seatData)
                local time_entry = seats[show_time]
                if not time_entry then
                    return "Error: Show time entry not found!"
                end
                local row_entry = time_entry[seat_class]

                if not row_entry then
                    return "Error: Seat class entry not found!"
                end
chrome.exe --disable-web-security --user-data-dir="C:/ChromeDevSession"chrome.exe --disable-web-security --user-data-dir="C:/ChromeDevSession"
                local seat_entry = row_entry.rows[seat_row]
                if not seat_entry then
                    return "Error: Seat row entry not found!"
                end

                local new_seats = string.sub(seat_entry, 1, seat_index - 1) .. "." .. string.sub(seat_entry, seat_index + 1)

                row_entry.rows[seat_row] = new_seats
                time_entry[seat_class] = row_entry
                seats[show_time] = time_entry

                redis.call('HSET', key, 'seat', cjson.encode(seats))
                return "Seat updated successfully!"
            `;
        const sha = yield redis_1.redis.scriptLoad(luna);
        setInterval(() => __awaiter(this, void 0, void 0, function* () {
            const curr = Math.round(Date.now() / 1000);
            let highestItem = yield sub.zRangeByScore('reservations', '-inf', curr);
            if (highestItem.length > 0) {
                for (const key of highestItem) {
                    console.log("Key:", key);
                    const value = key.split(':');
                    const movie_id = value[1];
                    const location = value[2];
                    const place = value[3];
                    const show_time = `${value[4]}:${value[5]}`;
                    console.log(show_time);
                    const seat_class = value[6];
                    const seat_row = value[7];
                    const seat_index = value[8];
                    const result = yield redis_1.redis.evalSha(sha, { keys: [], arguments: [movie_id, location, place, show_time, seat_class, seat_row, seat_index] });
                    const removedCount = yield sub.zRem('reservations', key);
                    console.log("Lua Script Result:", result);
                    console.log("Removed Count:", removedCount);
                }
            }
            console.log("Timestamp:", Date.now() / 1000);
        }), 10000);
    });
}
start(); // Run the a
