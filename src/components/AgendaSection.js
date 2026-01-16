export default function AgendaSection() {
  const agenda = [
    {
      time: 'Welcome & Opening',
      speaker: 'Sudipto Mitra, CRO Simplilearn',
      desc: 'Why capability-building is now a board-level issue and what\'s changing in the workforce landscape.',
    },
    {
      time: 'Keynote: What Enterprise Leaders Are Seeing',
      speaker: 'Rob Lauber, Former CLO McDonald\'s',
      desc: 'A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries.',
    },
    {
      time: 'Lunch & Executive Conversation',
      speaker: 'Industry Experts Invited',
      desc: 'What large enterprise talent ecosystems are learning about capability-building at scale.',
    },
  ];

  return (
    <section className="py-20 px-4 bg-cyan-400">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-blue-600 mb-12">Event Agenda</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agenda.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded shadow hover:scale-105 transition">
              <h3 className="text-xl font-bold text-blue-600 mb-3">{item.time}</h3>
              <p className="text-gray-700 font-semibold mb-3">{item.speaker}</p>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
