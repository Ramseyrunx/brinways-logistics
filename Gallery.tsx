export default function Gallery() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Our Work Gallery</h2>
      <p className="mb-10">Some of our completed logistics and moving projects.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        <div className="h-40 bg-gray-300 rounded-xl"></div>
        <div className="h-40 bg-gray-300 rounded-xl"></div>
        <div className="h-40 bg-gray-300 rounded-xl"></div>
      </div>
    </section>
  );
}