import {WebSocketServer,WebSocket}from 'ws'
import amqp from 'amqplib'
import {movie} from './backend-ws/movieman'
import User from './backend-ws/user'
import {redis,work} from './model/redis'
const wss = new WebSocketServer({ port: 8080 });
async function setupConsumer() {
    try {
      const {channel, queue} = await work();
      
      
        await channel.consume(queue, (msg) => {
            if (msg) {
                console.log("Received message:", JSON.parse(msg.content.toString()));
                channel.ack(msg); // Acknowledge the message
                const message=JSON.parse(msg.content.toString());
                if(message.type=='booking'){

                    booking(message.id,message.movie_id)
                }
                
            }
        });

    } catch (error) {
        console.error("Error consuming messages:", error);
    }
}

// Call setupConsumer after WebSocket server starts
let game: movie;
wss.on('listening', async () => {
    console.log('WebSocket server listening on port 8080');
    await setupConsumer();
    game=new movie()
});

wss.on('connection',(ws)=>{
    console.log("adarsh")
    const user=new User(ws)
    game.addUser(user)
   
})
const booking=async (id:number,movieid:number)=>{
    const ws =new WebSocket('wss://localhost:8080')
    console.log("add")
   
}


export default wss
