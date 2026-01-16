export default function SpeakersSection() {
  const speakers = [
    {
      name: 'Rob Lauber',
      title: 'Global Workforce & Capability-Building Leader',
      bio: 'Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald\'s.',
      image: '/images/rob/speaker-rob.png',
    },
    {
      name: 'Krishna Kumar',
      title: 'Founder and CEO of Simplilearn',
      bio: 'Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. He brings a unique perspective on how roles and capabilities are evolving.',
      image: '/images/krishna/speaker-krishna.png',
    },
    {
      name: 'Sudipto Mitra',
      title: 'Senior Transformation and Growth Leader',
      bio: 'Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles.',
      image: '/images/Sudipto/speaker-sudipto.png',
    },
  ];

  return (
    <section className="py-20 px-4 bg-blue-600 text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-400 mb-12">Featured Speakers</h2>

        <div className="space-y-8 mb-12">
          {speakers.map((s, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-8 bg-blue-700 p-6 rounded">
              <img 
                src={s.image}
                alt={s.name}
                className="w-40 h-40 object-cover rounded flex-shrink-0"
              />
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-1">{s.name}</h3>
                <p className="text-cyan-300 font-semibold mb-3">{s.title}</p>
                <p className="text-gray-100">{s.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-800 p-6 rounded border-l-4 border-cyan-400">
          <h3 className="text-xl font-bold text-cyan-400 mb-2">Additional Expert Perspectives</h3>
          <p className="text-gray-100">
            Invited experts from leading consulting and enterprise learning organizations will contribute short perspectives on how large organizations are evolving skills and leadership models in the AI era.
          </p>
        </div>
      </div>
    </section>
  );
}
