import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-2xl p-8 text-center">
        <div className="text-6xl mb-6">🎥</div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Raspberry Pi Stream
        </h1>
        <p className="text-gray-400 mb-8">
          Secure access to your Raspberry Pi camera feed
        </p>

        <div className="space-y-4">
          <Link
            href="/stream"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            Access Stream
          </Link>

          <Link
            href="/stats"
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            View Stats
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            🔒 Authentication required for stream access
          </p>
        </div>
      </div>
    </div>
  );
}
