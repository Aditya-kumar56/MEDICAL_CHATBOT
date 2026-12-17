import React from "react";
import { X } from "lucide-react";

// The little "X" button in the top-left corner of the widget.
// It doesn't do anything yet — pass in an onClick if you want it to
// actually close the chat panel.
const CloseButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Close chat"
      className="absolute top-4 left-4 z-10 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition"
    >
      <X size={18} className="text-gray-800" />
    </button>
  )
}

export default CloseButton