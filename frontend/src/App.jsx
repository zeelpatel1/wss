import { useEffect, useRef, useState } from "react";

function App() {
  const socketRef = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3000");
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("Connected");
    };

    socket.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    socket.onclose = () => {
      console.log("Disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = () => {
    socketRef.current.send(input);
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