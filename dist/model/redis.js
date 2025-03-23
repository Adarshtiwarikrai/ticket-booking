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
exports.work = exports.redis = void 0;
const redis_1 = require("redis");
const amqplib_1 = __importDefault(require("amqplib"));
const redis = (0, redis_1.createClient)({ url: 'redis://localhost:6379' });
exports.redis = redis;
redis.connect();
let rabbit;
let queue;
let channel;
let newqueue;
const work = () => __awaiter(void 0, void 0, void 0, function* () {
    if (!channel) {
        rabbit = yield amqplib_1.default.connect('amqp://localhost:5672');
        channel = yield rabbit.createChannel();
        queue = 'my_queue';
        newqueue = yield channel.assertQueue(queue, { durable: true });
    }
    return { queue, channel, rabbit };
});
exports.work = work;
console.log("first", redis);
console.log("second", redis);
