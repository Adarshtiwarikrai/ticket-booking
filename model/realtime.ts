import {WebSocketServer}from 'ws'
const wss =new WebSocketServer({port: 8080})
wss.on('listening',()=>console.log('listening'))
wss.on('connection',(ws)=>{
    console.log("adarsh")
})
export default wss
