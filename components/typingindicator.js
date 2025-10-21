"use client";
export default function TypingIndicator({ profilePic }) {
  return (
    <div className="flex gap-2 items-center pl-1 my-2">
      {profilePic && (
        <img
          src={profilePic}
          alt="Dobby typing"
          className="w-6 h-6 rounded-full object-cover"
        />
      )}
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-2 h-2 bg-gray-500 rounded-full [animation-delay:-0.15s] animate-bounce" />
        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
      </div>
    </div>
  );
}
