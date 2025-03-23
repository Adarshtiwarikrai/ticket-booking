"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8080 });
wss.on('listening', () => console.log('listening'));
wss.on('connection', (ws) => {
    console.log("adarsh");
});
exports.default = wss;
