import { Check, CheckCheck } from "lucide-react";

const UserMessage = ({ message }) => {
  return (
    <div className="flex flex-col items-end ml-auto max-w-[85%]">
      <div className="bg-gradient-to-br from-[#6C5CE7] to-[#8378F0] rounded-2xl rounded-br-sm px-4 py-3 shadow-sm">
        <p className="text-[14.5px] text-white whitespace-pre-line leading-relaxed">
          {message.text}
        </p>
      </div>
      <div className="flex items-center gap-1 mt-1 mr-1">
        <span className="text-[11px] text-gray-400">{message.time}</span>
        {message.seen ? (
          <CheckCheck size={14} className="text-[#6C5CE7]" />
        ) : (
          <Check size={14} className="text-gray-400" />
        )}
      </div>
    </div>
  );
}

export default UserMessage