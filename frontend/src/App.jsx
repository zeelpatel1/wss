import { useEffect, useRef, useState } from "react";

function App() {
  const socketRef = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const [count,setCount]=useState(0);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3000");
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("Connected");
      socket.send(
        JSON.stringify({
          type:"join",
          username:"Zeel"
        })
      )
    };

    socket.onmessage = async (event) => {
      const text =
        event.data instanceof Blob
          ? await event.data.text()
          : event.data;
    
      const data = JSON.parse(text);

      if(data.type==="user-joined"){
        setMessages((prev)=>[...prev,data.message])
      }
    
      if (data.type === "chat") {
        setMessages((prev) => [...prev, `${data.username}: ${data.message}`]);
      }
    };

    socket.onclose = () => {
      console.log("Disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = () => {
    socketRef.current.send(
      JSON.stringify({
        type:"chat",
        message:input
      })
    );
    setMessages((prev) => [...prev, `Me: ${input}`]);
    setInput("");
  };

  return (
    <div>
      <h1>Simple WebSocket Chat</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type message"
      />

      <button onClick={sendMessage}>Send</button>

      {messages.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}
    </div>
  );
}

export default App;