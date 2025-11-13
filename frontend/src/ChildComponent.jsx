// src/ChildComponent.js
import React, { useEffect, useState } from "react";
import { useSocket } from "./context/SocketContext";

function ChildComponent() {
  const socket = useSocket();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // Listen for events from the server

    const messageListener = (message) => {
      console.log(message);
      setMessages((prevMessages) => [...prevMessages, message]);
    };
    socket.on("chat message", messageListener);

    // Cleanup function: remove listeners when the component unmounts
    return () => {
      socket.off("chat message", messageListener);
    };
  }, [socket]); // Re-run effect if socket instance changes

  const sendMessage = (e) => {
    e.preventDefault();
    if (input.trim()) {
      socket.emit("sendMessage", input); // Emit event to the server
      //   socket.on("chat message", (msg) => {
      //     console.log(msg);
      //     setMessages((prevMessages) => [...prevMessages, msg]);
      //     socket.off("message", (msg) => {
      //       setMessages((prevMessages) => [...prevMessages, msg]);
      //     });
      //   });
      setInput("");
      //   console.log(messages);
    }
  };

  return (
    <div>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
      <form onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChildComponent;
