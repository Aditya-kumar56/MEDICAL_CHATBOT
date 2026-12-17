import BotMessage from "./BotMessage";
import UserMessage from "./UserMessage";
import TypingIndicator from "./TypingIndicator";

const MessageList = ({ messages, scrollRef, isBotTyping }) => {
  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
      {messages.map((message) =>
        message.from === "bot" ? (
          <BotMessage key={message.id} message={message} />
        ) : (
          <UserMessage key={message.id} message={message} />
        )
      )}

      {isBotTyping && <TypingIndicator />}
    </div>
  );
};

export default MessageList;