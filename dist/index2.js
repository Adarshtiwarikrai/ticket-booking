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
const ws_1 = require("ws");
const movieman_1 = require("./backend-ws/movieman");
const user_1 = __importDefault(require("./backend-ws/user"));
const redis_1 = require("./model/redis");
const wss = new ws_1.WebSocketServer({ port: 8080 });
function setupConsumer() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { channel, queue } = yield (0, redis_1.work)();
            yield channel.consume(queue, (msg) => {
                if (msg) {
                    console.log("Received message:", JSON.parse(msg.content.toString()));
                    channel.ack(msg); // Acknowledge the message
                    const message = JSON.parse(msg.content.toString());
                    if (message.type == 'booking') {
                        booking(message.id, message.movie_id);
                    }
                }
            });
        }
        catch (error) {
            console.error("Error consuming messages:", error);
        }
    });
}
// Call setupConsumer after WebSocket server starts
let game;
wss.on('listening', () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('WebSocket server listening on port 8080');
    yield setupConsumer();
    game = new movieman_1.movie();
}));
wss.on('connection', (ws) => {
    console.log("adarsh");
    const user = new user_1.default(ws);
    game.addUser(user);
});
const booking = (id, movieid) => __awaiter(void 0, void 0, void 0, function* () {
    const ws = new ws_1.WebSocket('wss://localhost:8080');
    console.log("add");
});
exports.default = wss;
