import { Bot, MoreVertical } from "lucide-react";

// Top bar of the chat: bot avatar, name, status line, and a "more options" button.
const ChatHeader = () =>  {
  return (
    <div className="pt-4 pb-3 px-5 flex items-center gap-3 border-b border-[#E1DEF3]">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#8B7CF6] flex items-center justify-center shrink-0 shadow-sm">
        <Bot size={22} className="text-white" />
      </div>

      <div className="flex-1 min-w-0">
        <h1 className="font-semibold text-gray-900 text-[15px] leading-tight">
          Medical Chatbot
        </h1>
        <div className="flex items-center gap-1.5">
          <span className="text-[13px] text-gray-500">Always here to help you</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
        </div>
      </div>

      <button
        aria-label="More options"
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/60 transition"
      >
        <MoreVertical size={20} className="text-gray-700" />
      </button>
    </div>
  );
}

export default ChatHeader