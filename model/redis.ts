import {createClient} from 'redis';
import amqp,{Connection} from 'amqplib'
const redis=createClient({url:'redis://localhost:6379'});
redis.connect()
let rabbit ;
let queue;
let channel ;
let newqueue
const work=async ()=>{
    if(!channel){
   rabbit=await amqp.connect('amqp://localhost:5672')
   channel=await rabbit.createChannel();
   queue='my_queue';
   newqueue=await channel.assertQueue(queue,{durable:true});
    }
    return {queue,channel,rabbit}
}

console.log("first",redis)

console.log("second",redis)

export { redis,work};