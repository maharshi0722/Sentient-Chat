export default function MessageBubble({ text, isUser, profilePic }) {
  return (
    <div className={`flex items-end ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && profilePic && (
        <img
          src={profilePic}
          alt="Dobby"
          className="w-8 h-8 rounded-full mr-2 shrink-0"
        />
      )}
      <div
        className={`px-4 py-2 rounded-2xl max-w-xs wrap-break-words ${
          isUser ? "bg-indigo-600 text-white" : "bg-gray-700 text-white"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
