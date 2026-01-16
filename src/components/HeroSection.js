import RSVPForm from './RSVPForm';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-32 px-4 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <h1 className="text-4xl font-bold">simplilearn</h1>
          <span className="bg-cyan-400 text-black px-3 py-1 rounded font-bold text-sm">
            Invite-Only
          </span>
        </div>

        <p className="text-cyan-300 text-lg mb-8">
          An Executive Roundtable - Lunch
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mb-12 leading-tight text-yellow-400">
          The Skills That Matter Next:
          <br />
          Preparing Your Workforce & Leaders for the AI Era
        </h2>

        <div className="flex flex-col md:flex-row gap-6 mb-12 text-lg">
          <p>📅 <span className="font-semibold">February 20, 2026</span></p>
          <p>📍 <span className="font-semibold">Chamberlain's Steak & Fish House, Dallas</span></p>
        </div>

        <div className="max-w-2xl">
          <RSVPForm />
        </div>
      </div>
    </section>
  );
}
