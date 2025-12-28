const services = [
  "Local & Upcountry Deliveries (Free Nairobi Pickups)",
  "Home & Office Moving",
  "Short & Long-Term Storage Services",
  "Goods Handling Services",
  "Packaging Services",
  "Short & Long-Term Truck Leasing",
  "On-Demand Transport Services",
  "Corporate & Commercial Deliveries",
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-2">{s}</h3>
            <p className="text-sm text-gray-600">
              Reliable, professional and affordable logistics solutions.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}