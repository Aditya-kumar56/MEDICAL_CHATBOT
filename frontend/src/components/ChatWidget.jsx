import { useState, useRef, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import initialMessages from "../data/initialMessages";
import getCurrentTime from "../utils/formatTime";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

const ChatWidget = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isBotTyping, setIsBotTyping] = useState(false); // ← naya
  const messageListRef = useRef(null);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages, isBotTyping]); // ← isBotTyping bhi add kiya taaki typing dikhte hi scroll ho

  const handleSend = async () => {
    const userText = inputValue.trim();
    if (!userText) return;

    const userMessage = {
      id: Date.now(),
      from: "user",
      text: userText,
      time: getCurrentTime(),
      seen: false,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue("");

    setTimeout(() => {
      setMessages((current) =>
        current.map((msg) =>
          msg.id === userMessage.id ? { ...msg, seen: true } : msg
        )
      );
    }, 500);

    setIsBotTyping(true); // ← bot "type" karna shuru karta hai

    try {
      const response = await fetch(`${BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: newMessages }),
      });

      const data = await response.json();

      const botMessage = {
        id: Date.now() + 1,
        from: "bot",
        text: data.reply,
        time: getCurrentTime(),
      };

      setMessages((current) => [...current, botMessage]);
    } catch (error) {
      console.log("Error talking to backend:", error);

      const errorMessage = {
        id: Date.now() + 1,
        from: "bot",
        text: "Sorry, something went wrong. Please try again.",
        time: getCurrentTime(),
      };

      setMessages((current) => [...current, errorMessage]);
    } finally {
      setIsBotTyping(false); // ← reply aate hi (ya error aate hi) typing band
    }
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#EDEBF8] p-4">
      <div className="w-full max-w-sm h-[640px] bg-[#F3F1FB] rounded-[28px] shadow-xl flex flex-col overflow-hidden relative">
        <ChatHeader />

        <MessageList
          messages={messages}
          scrollRef={messageListRef}
          isBotTyping={isBotTyping}
        />

        <MessageInput
          value={inputValue}
          onChange={setInputValue}
          onKeyDown={handleInputKeyDown}
          onSend={handleSend}
        />
      </div>
    </div>
  );
};

export default ChatWidget;