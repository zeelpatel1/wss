import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port: 3000 })

console.log('WebSocket server running on port 3000')

wss.on('connection', (socket) => {
  console.log('Client connected')

  socket.on('message', (rawData) => {
    console.log(rawData.toString()) 
  })

  socket.on('error', (err) => {
    console.log(err)
  })

  socket.on('close', () => {
    console.log('Client disconnected')
  })
})