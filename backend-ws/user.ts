import { WebSocket } from "ws";
class User{
    public socket:WebSocket;
   
    constructor(socket:WebSocket){
        this.socket=socket;
    }
}
export default User;