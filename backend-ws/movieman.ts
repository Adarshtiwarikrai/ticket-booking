import User from "./user";
import { redis } from '../model/redis';
import axios from "axios";
import luaScript from './movie'; // Make sure this points to the right file

export class movie {
    constructor() {}

    public addUser(user: User) {
        this.handler(user);
    }

    private handler(user: User) {
        user.socket.on('message', async (data) => {
            try {
                const message = JSON.parse(data.toString());
                if (message.type == 'joinseat') {
                    const {
                        movie_id,
                        location,
                        place,
                        seat_class,
                        seat_row,
                        seat_index,
                        time
                    } = message;
                    
                    const key = `${movie_id}:${location}:${place}:${time}`;
                    console.log("Key:", key);
                    
                    // Check if key exists in Redis
                    const exists = await redis.exists(key);
                    
                    if (!exists) {
                        console.log("Key does not exist");
                        const res = await axios.post(`http://localhost:3001/movies/movies/booking/${movie_id}`, {
                            location,
                            place
                        });
                        
                        if (res.status == 200) {
                            console.log("Seat data received:", res.data.movie.seat);
                            await redis.hSet(key, "seat", JSON.stringify(res.data.movie.seat));
                            console.log("Created key:", key);
                            await redis.expire(key, 14400); // Set the key to expire after 4 hours
                        }
                    }

                    // Debug logging
                    console.log("Key:", key);
                    console.log("Seat Row:", String(seat_row));
                    console.log("Seat Index:", seat_index);
                    
                    // Let's check what seat data looks like
                    const seatData = await redis.hGet(key, "seat");
                      
                    if (seatData) {
                        const parsedSeats = JSON.parse(seatData);
                        console.log("Available rows:", Object.keys(parsedSeats),Object.values(parsedSeats),parsedSeats);
                        const a=parsedSeats[time];
                        const b=a[seat_class];
                        const c=b.rows[seat_row];
                        const d=c[seat_index]
                        console.log("A",a)
                        console.log("B",b);
                        console.log("C",c);
                        console.log("D",d);

                       
                    const sha1 = await redis.scriptLoad(luaScript);
                    
                    // Use the correct format for your Redis client
                    const result = await redis.evalSha(sha1, {
                        keys: [key],
                        arguments: [String(time),String(seat_class),String(seat_row), String(seat_index)]
                    });
                    
                    console.log("Result:", result);
                    
                    if (result === 1) {
                        user.socket.send(JSON.stringify({ success: true }));
                    } else {
                        user.socket.send(JSON.stringify({ 
                            success: false,
                            error: result === -1 ? "Row not found" : 
                                  result === -2 ? "Seat already booked" : 
                                  result === -3 ? "Seat index out of range" : "Unknown error"
                        }));
                    }
                }
            }
            } catch (error) {
                console.error("Error processing message:", error);
                user.socket.send(JSON.stringify({ 
                    success: false, 
                    error: "Server error" 
                }));
            }
        });
    }
}