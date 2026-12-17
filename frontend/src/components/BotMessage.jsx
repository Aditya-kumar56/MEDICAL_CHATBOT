import { Bot } from "lucide-react";

const BotMessage = ({ message }) => {
  // Break the reply into lines
  const lines = message.text.split("\n");

  return (
    <div className="flex items-end gap-2 max-w-[85%]">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#8B7CF6] flex items-center justify-center shrink-0">
        <Bot size={16} className="text-white" />
      </div>

      <div>
        <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm space-y-1">
          {lines.map((line, index) => {
            if (line.trim() === "") return null; // skip empty lines

            const isBullet = line.trim().startsWith("*");
            const cleanText = line.replaceAll("*", "").trim();

            return (
              <p key={index} className="text-[14.5px] text-gray-800 leading-relaxed">
                {isBullet ? "• " + cleanText : cleanText}
              </p>
            );
          })}
        </div>

        <span className="text-[11px] text-gray-400 mt-1 ml-1 block">
          {message.time}
        </span>
      </div>
    </div>
  );
};

export default BotMessage;