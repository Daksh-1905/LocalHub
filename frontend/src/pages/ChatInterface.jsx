import React, { useState, useEffect } from "react";
import { useSocket } from "../context/SocketContext";
import { useLocation } from "react-router-dom";

const ChatInterface = () => {
  const location = useLocation();
  const role = location.state?.role || "customer";
  const chat = location.state?.chat || null;
  const recipientId =
    location.state?.recipientId ||
    (role === "vendor" ? chat.from._id : chat.to._id);
  const recipientFirstName =
    location.state?.recipientFirstName ||
    (role === "vendor" ? chat.from.firstName : chat.to.firstName);
  const recipientLastName =
    location.state?.recipientLastName ||
    (role === "vendor" ? chat.from.lastName : chat.to.lastName);
  const [messages, setMessages] = useState(chat?.messages || []);
  const [newMessage, setNewMessage] = useState("");
  const socket = useSocket();

  useEffect(() => {
    const getSingleChat = async () => {
      try {
        if (!chat) {
          const response = await fetch(
            `${
              import.meta.env.VITE_BACKEND_SERVER_LOCAL
            }/api/chat?recipientId=${recipientId}&recipientFirstName=${recipientFirstName}&recipientLastName=${recipientLastName}`,
            {
              method: "GET",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          if (!response.ok) {
            return;
          }
          let data = await response.json();
          setMessages(data.chat.messages);
        }
      } catch (error) {
        console.error(error);
        return;
      }
    };
    getSingleChat();
  }, []);

  useEffect(() => {
    // Listen for events from the server

    const messageListener = (message) => {
      const messageToSend = {
        text: message.text,
        seenStatus: true,
        whoSent: role === "vendor" ? "customer" : "vendor",
      };
      console.log(messageToSend);
      setMessages((prevMessages) => [...prevMessages, messageToSend]);
    };
    socket.on("private message received", messageListener);

    // Cleanup function: remove listeners when the component unmounts
    return () => {
      socket.off("private message received", messageListener);
    };
  }, [socket]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      socket.emit("private message", {
        recipientId: recipientId,
        message: newMessage,
      });
      const messageToSend = {
        text: newMessage,
        seenStatus: true,
        whoSent: role,
      };

      setMessages((prevMessages) => [...prevMessages, messageToSend]);
      setNewMessage("");
      const payload = {
        messageToSend,
        recipientId,
        recipientFirstName,
        recipientLastName,
      };
      try {
        await fetch(`${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/chats`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      } catch (error) {
        console.error(error);
        return;
      }
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-72px)] bg-white shadow-lg rounded-lg overflow-hidden max-w-md mx-auto border border-gray-200">
      {/* Header */}
      <div className="flex items-center gap-3 bg-indigo-600 text-white px-5 py-4">
        <img
          src={`https://placehold.co/100x100/fde68a/854d0e?text=${recipientFirstName[0]}`}
          alt="Vendor Avatar"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <h2 className="font-semibold text-lg">
            {recipientFirstName + " " + recipientLastName}
          </h2>
          <p className="text-xs text-indigo-100">Online</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.whoSent === role ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow-sm ${
                msg.whoSent === role
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={sendMessage}
        className="flex items-center gap-3 border-t border-gray-200 px-4 py-3 bg-white"
      >
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full shadow-md transition-colors font-medium"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
