function Services() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-purple-600 mb-10">
        ⚙️ Services
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h2 className="text-xl font-bold mb-2">Web Development</h2>
          <p className="text-gray-600">
            Building responsive websites using React.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h2 className="text-xl font-bold mb-2">UI Design</h2>
          <p className="text-gray-600">
            Creating clean and modern user interfaces.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h2 className="text-xl font-bold mb-2">Frontend Apps</h2>
          <p className="text-gray-600">
            Interactive apps using React + Tailwind.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;