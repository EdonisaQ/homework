function About() {
  return (
    <div className="bg-[#f1f5f9] min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 mb-6 text-blue-600 text-2xl">
            i
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Page
          </h1>

          <p className="text-gray-500 mb-4">
            This project is a simple example of a React application
            built with React Router for navigation and styled
            with Tailwind CSS.
          </p>

          <p className="text-gray-500  mb-4">
            It demonstrates a clean folder structure, separate
            pages for better organization, and a shared layout
            with a consistent navigation bar.
          </p>

          <p className="text-gray-500">
            The goal is to provide a beginner-friendly starting
            point for building modern, scalable React apps.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] p-8 rounded-2xl shadow-lg text-white">
          
          <h2 className="text-2xl font-semibold mb-6">
            What this project includes
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-4 bg-white text-gray-800 p-4 rounded-xl">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
                A
              </div>
              <span className="font-medium">
                React Router for page navigation
              </span>
            </div>

            <div className="flex items-center gap-4 bg-white text-gray-800 p-4 rounded-xl">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-100">
                A
              </div>
              <span className="font-medium">
                Tailwind for styling
              </span>
            </div>

            <div className="flex items-center gap-4 bg-white text-gray-800 p-4 rounded-xl">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-100">
                A
              </div>
              <span className="font-medium">
                Separate file for each page
              </span>
            </div>

            <div className="flex items-center gap-4 bg-white text-gray-800 p-4 rounded-xl">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100">
                A
              </div>
              <span className="font-medium">
                Shared navbar and layout
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default About;