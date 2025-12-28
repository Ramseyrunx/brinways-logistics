export default function Hero() {
  return (
    <section className="bg-blue-900 text-white py-24 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Reliable Logistics & Moving Solutions Across Kenya
      </h1>
      <p className="max-w-3xl mx-auto text-lg mb-8">
        BrinWays Logistics provides fast, secure and professional transport,
        moving, storage and delivery services with free pickups within Nairobi.
      </p>
      <div className="flex justify-center gap-4">
        <a href="tel:0727449597" className="bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold">
          Call Now
        </a>
        <a href="#services" className="border px-6 py-3 rounded-xl">
          Our Services
        </a>
      </div>
    </section>
  );
}