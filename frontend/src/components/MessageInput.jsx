
import { Send } from "lucide-react";

const MessageInput = ({ value, onChange, onKeyDown, onSend }) => {
  return (
    <div className="px-4 py-4 border-t border-[#E1DEF3]">
      <div className="flex items-center gap-2 bg-white rounded-full pl-4 pr-1.5 py-1.5 shadow-sm">
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type your message..."
          className="flex-1 bg-transparent outline-none text-[14.5px] text-gray-700 placeholder-gray-400"
        />

        <button
          onClick={onSend}
          disabled={!value.trim()}
          aria-label="Send message"
          className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#8378F0] flex items-center justify-center shrink-0 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition"
        >
          <Send size={16} className="text-white" />
        </button>

      </div>
    </div>
  )
}

export default MessageInput;