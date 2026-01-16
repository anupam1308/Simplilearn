export default function ExploreSection() {
  const items = [
    {
      image: '/images/exlpore/skill.svg',
      title: 'Skills Decay',
      desc: 'every 2-3 years faster for technical skills',
    },
    {
      image: '/images/exlpore/manager.svg',
      title: 'Manager Role Shift',
      desc: 'orchestrating people + AI agents',
    },
    {
  image: '/images/exlpore/Card 2.svg',
  title: 'Leaders + AI Co-Pilots',
  desc: 'requires sensemaking and systems thinking',
},

    {
      image: '/images/exlpore/frontline.svg',
      title: 'Frontline Capability',
      desc: 'now depends on digital fluency',
    },
    {
      image: '/images/exlpore/core.svg',
      title: 'Core Human Capabilities',
      desc: 'analytical reasoning and scenario planning',
    },
    {
      image: '/images/exlpore/winning.svg',
      title: 'Winning Organizations',
      desc: 'predict skills ahead of demand',
    },
  ];

  return (
    <section className="py-20 px-4 bg-blue-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-500 mb-4">
          What We&apos;ll Explore
        </h2>
        <p className="text-gray-800 text-lg mb-12 font-semibold">
          The critical shifts every enterprise must plan for:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded shadow hover:scale-105 transition">
              <div className="mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
