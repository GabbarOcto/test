function Gallery() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-pink-600 mb-10">
        🖼️ Gallery
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 1
        </div>

        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 2
        </div>

        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 3
        </div>

        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 4
        </div>

        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 5
        </div>

        <div className="bg-gray-100 h-40 rounded-xl flex items-center justify-center shadow-md">
          Image 6
        </div>
      </div>
    </div>
  );
}

export default Gallery;