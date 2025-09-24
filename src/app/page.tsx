export default function Home() {
  return (
    <section>
      {/* Hero Section */}
      <div className="relative">
        <img
          src="maliks.jpg"
          alt="AI Hero"
          className="w-normal h-50 object-cover brightness-90"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Futuristic AI & Technology Hub
          </h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Discover innovations in AI, robotics, and cutting-edge tech shaping our future.
          </p>
          <button className="bg-yellow-400 text-purple-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
            Explore Innovations
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-purple-800 mb-10">Our Focus Areas</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Artificial Intelligence</h3>
            <p className="text-gray-700">Machine learning, neural networks, and AI solutions for modern problems.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Robotics & Automation</h3>
            <p className="text-gray-700">Next-gen robots and automation technologies for industries.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Future Tech</h3>
            <p className="text-gray-700">Emerging technologies shaping the world of tomorrow.</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="bg-gradient-to-r from-purple-50 to-pink-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-purple-800 mb-10">Recent Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?robotics,ai" alt="Project 1" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">AI Robotics Lab</h4>
              <p className="text-sm text-gray-700">Innovative robotic solutions powered by AI.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?machine-learning,tech" alt="Project 2" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Machine Learning Projects</h4>
              <p className="text-sm text-gray-700">Smart AI models for predictive and analytical solutions.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?ai,technology" alt="Project 3" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Futuristic Tech Demos</h4>
              <p className="text-sm text-gray-700">Showcasing next-gen technology for modern industries.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-purple-800 mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Interested in AI and technology innovations? Reach out to collaborate or learn more.
        </p>
        <button className="bg-yellow-400 text-purple-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
          Get in Touch
        </button>
      </div>
    </section>
  );
}
