import { Server } from "socket.io";
import { ServerToClientEvents, ClientToServerEvents } from "./types/socket.js";
export let io: Server<ClientToServerEvents, ServerToClientEvents>;
export function initSocket(httpServer:any){
  io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, { cors: { origin: "*" } });
  io.on("connection",(socket)=>{
    socket.on("subscribe:job",(jobId)=> socket.join(jobId));
    socket.on("message:send",(d)=> io.to(d.jobId).emit("message:new",{ jobId:d.jobId, messageId:"temp", text:d.text, senderId:"temp" }));
    socket.on("tracking:send",(d)=> io.to(d.jobId).emit("tracking:update",{ jobId:d.jobId, lat:d.lat, lng:d.lng, ts: Date.now() }));
  });
  return io;
}
