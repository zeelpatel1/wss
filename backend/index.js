import { WebSocket, WebSocketServer } from 'ws'
import express from 'express'

const app=express();
const PORT=process.env.PORT || 3000;

const server=app.listen(PORT,()=>{
    console.log('Server running on 3000')
})

const wss = new WebSocketServer({ server })

wss.on('connection', (socket) => {
  console.log('Client connected')

  socket.on('message', (rawData) => {

    const data=JSON.parse(rawData.toString())
    console.log(data)

    if(data.type==="join"){
      socket.username=data.username

      wss.clients.forEach((cleint)=>{
        if(cleint!==socket && cleint.readyState===WebSocket.OPEN){
          cleint.send(JSON.stringify({
            type:"user-joined",
            username:data.username,
            message:`${data.username} joined the chat`
          }))
        }
      })
    }

    if(data.type==="chat"){
      wss.clients.forEach((client)=>{
        if(client!==socket && client.readyState===WebSocket.OPEN){
          client.send(JSON.stringify({
            type:"chat",
            message:data.message
          }))
        }
      })
    }
  })

  socket.on('error', (err) => {
    console.log(err)
  })

  socket.on('close', () => {
    console.log(`${socket.username || "User"} disconnected`)
  })
})