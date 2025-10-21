import ChatWindow from "../components/chatwindow";

export default function HomePage() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
      />

      <div className="absolute inset-0 bg-linear-to-br from-white/60 via-indigo-100/30 to-indigo-400/40 backdrop-blur-md" />

      <div className="relative z-10 w-full flex justify-center">
        <ChatWindow />
      </div>
    </main>
  );
}
