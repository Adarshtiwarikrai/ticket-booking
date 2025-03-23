"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const luaScript = `
-- Script to book a seat in a theater/venue
-- KEYS[1]: The Redis key for the venue
-- ARGV[1]: Show time (e.g., '3:30')
-- ARGV[2]: Seat class (e.g., 'Normal')
-- ARGV[3]: Seat row (e.g., 'A')
-- ARGV[4]: Seat index to book

redis.log(redis.LOG_WARNING, "Starting seat booking script")
local key = KEYS[1]
local show_time = ARGV[1]
local seat_class = ARGV[2]
local seat_row = ARGV[3]
local seat_index = tonumber(ARGV[4])
local reservation_key = 'reservation:' .. key .. ':'..seat_class.. ':' .. seat_row .. ':' .. seat_index
local reservationexists=redis.call('ZSCORE','reservations',reservation_key)
if reservationexists then
    redis.log(redis.LOG_WARNING, "Seat already booked")
    return -1
    end
-- Log input parameters
redis.log(redis.LOG_WARNING, "Key: " .. key)
redis.log(redis.LOG_WARNING, "Show Time: " .. show_time)
redis.log(redis.LOG_WARNING, "Seat Class: " .. seat_class)
redis.log(redis.LOG_WARNING, "Seat Row: " .. seat_row)
redis.log(redis.LOG_WARNING, "Seat Index: " .. seat_index)

-- Fetch seat data from Redis
local seatData = redis.call('HGET', key, 'seat')
if not seatData then
  redis.log(redis.LOG_WARNING, "Venue key not found: " .. key)
  return -1  -- Venue key not found
end

-- Parse JSON data
local seatObj = cjson.decode(seatData)
redis.log(redis.LOG_WARNING, "Seat data parsed")

-- Validate show time
local time_entry = seatObj[show_time]
if not time_entry then
  redis.log(redis.LOG_WARNING, "Show time not found: " .. show_time)
  return -1
end

-- Validate seat class
local class_entry = time_entry[seat_class]
if not class_entry then
  redis.log(redis.LOG_WARNING, "Class not found: " .. seat_class)
  return -1
end

-- Validate rows structure
local rows = class_entry.rows
if not rows then
  redis.log(redis.LOG_WARNING, "No rows found in class: " .. seat_class)
  return -1
end

-- Get the specific row's seat string
local seats_str = rows[seat_row]
if not seats_str then
  redis.log(redis.LOG_WARNING, "Row not found: " .. seat_row)
  return -2  -- Row not found
end

-- Validate seat index
if seat_index < 1 or seat_index > #seats_str then
  redis.log(redis.LOG_WARNING, "Seat index out of range: " .. seat_index)
  return -3
end

-- Check seat availability
if string.sub(seats_str, seat_index, seat_index) ~= '.' then
  redis.log(redis.LOG_WARNING, "Seat already booked: " .. seat_index)
  return -2  -- Seat already booked
end

-- Update the seat string
local new_seats = string.sub(seats_str, 1, seat_index-1) .. 'X' .. string.sub(seats_str, seat_index+1)
rows[seat_row] = new_seats  -- Update the row's seats

-- Save changes back to Redis
class_entry.rows = rows
time_entry[seat_class] = class_entry
seatObj[show_time] = time_entry
redis.log(redis.LOG_WARNING, "Seat data updating")
redis.call('HSET', key, 'seat', cjson.encode(seatObj))
redis.log(redis.LOG_WARNING, "Seat data updated")
local time=redis.call('Time')
local current=tonumber(time[1])
local timestamp=current+60
redis.call('ZADD', 'reservations', timestamp, reservation_key) 
redis.log(redis.LOG_WARNING, "Reservation key added")
redis.log(redis.LOG_WARNING, "Seat booked successfully")
return 1;

`;
exports.default = luaScript;
