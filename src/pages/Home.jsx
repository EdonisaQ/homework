import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-6">
          <span className="bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full font-medium">
             Beginner Friendly
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Simple React project <br />
              with separate pages
              <span className="text-blue-600">.</span>
            </h1>

            <p className="mt-5 text-gray-500 text-lg leading-relaxed max-w-lg">
              This is a clean and simple example of a React application
              using React Router for navigation and styled with Tailwind
              CSS for a modern, responsive UI.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                to="/about"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm transition"
              >
                Go to About 
              </Link>

              <Link
                to="/contact"
                className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-xl font-medium transition"
              >
                Go to Contact 
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">

            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="h-20 bg-gray-200 rounded-lg mb-4"></div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="h-16 bg-gray-100 rounded-lg"></div>
              <div className="h-16 bg-gray-100 rounded-lg"></div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="h-10 bg-gray-100 rounded"></div>
              <div className="h-10 bg-gray-100 rounded"></div>
              <div className="h-10 bg-gray-100 rounded"></div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-20">

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           
            <h3 className="font-bold text-grey-900">Fast Routing</h3>
            <p className="text-gray-500 text-sm mt-2">
              Navigate between pages instantly using React Router.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            
            <h3 className="font-bold text-gray-900">Tailwind CSS</h3>
            <p className="text-gray-500 text-sm mt-2">
              Utility-first CSS framework for rapid UI development.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
         
            <h3 className="font-bold text-gray-900">Simple Structure</h3>
            <p className="text-gray-500 text-sm mt-2">
              Well-organized project structure that scales easily.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;