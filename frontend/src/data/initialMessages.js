// Starting message so the chat isn't empty on first load.
// This greets the user and asks them to describe their symptoms.
import getCurrentTime from "../utils/formatTime";

const initialMessages = [
  {
    id: 1,
    from: "bot",
    text: "Hello 👋\nI'm your health assistant.\nHow can I help you today? Please tell me your symptoms.",
    time: getCurrentTime(),
  },
];

export default initialMessages;