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

    const data=JSON.stringify(rawData.toString())
    console.log(data)
    
    wss.clients.forEach((client)=>{
        if(client!=socket && client.readyState===WebSocket.OPEN){
            client.send(rawData)
        }
    })
  })

  socket.on('error', (err) => {
    console.log(err)
  })

  socket.on('close', () => {
    console.log('Client disconnected')
  })
})