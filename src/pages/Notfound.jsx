import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6
      bg-gradient-to-br from-[#eef2f7] via-[#f4f7fb] to-[#e9edf3]">
      
      <div className="relative bg-white w-full max-w-2xl p-12 rounded-2xl shadow-lg border border-gray-100 text-center overflow-hidden">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-100 rounded-full opacity-50 blur-3xl"></div>

        <div className="absolute top-16 left-16 w-16 h-10 bg-indigo-100 rounded-full opacity-40 blur-xl"></div>
        <div className="absolute top-24 right-20 w-12 h-8 bg-indigo-100 rounded-full opacity-30 blur-lg"></div>
        <h1 className="text-[110px] font-extrabold text-indigo-300 relative z-10 leading-none">
          404
        </h1>

        <div className="relative z-10 mt-4 mb-5 inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
          404 Error
        </div>

        <h2 className="relative z-10 text-3xl font-bold text-gray-900 mb-2">
          Page Not Found
        </h2>

        <p className="relative z-10 text-gray-500 mb-8">
          The page you are looking for does not exist.
        </p>
        
        <Link
          to="/"
          className="relative z-10 inline-flex items-center gap-2 bg-[#0f172a] hover:bg-black text-white px-6 py-3 rounded-xl font-medium shadow-md transition"
        >
          Back Home
        </Link>

      </div>
    </div>
  );
}

export default NotFound;