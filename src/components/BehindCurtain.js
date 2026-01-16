// ✅ NEW: import Image and your horse image
import Image from 'next/image';
import RSVPForm from './RSVPForm';
import horseImg from '/public/images/white-horse.png'; // <-- put your horse file here

export default function BehindCurtain() {
  const insights = [
    'A clear view of the leadership & workforce capabilities that will matter most',
    "Insights from high-scale operating environments including the former CLO of McDonald's",
    'Signals for where capability gaps may already be forming in your organization',
    'Peer-validated perspectives from leaders running workforce and talent ecosystems',
    'Actionable insights you can take straight into your next exec meeting',
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE: text + list + form */}
          <div>
            <h2 className="text-4xl font-bold text-yellow-500 mb-8">
              Go behind the curtain with real examples and high-scale insights
            </h2>

            <p className="text-gray-700 text-lg mb-6 font-semibold">
              You'll walk away with:
            </p>

            <div className="space-y-4 mb-8 border-l-4 border-pink-500 pl-4">
              {insights.map((insight, i) => (
                <p key={i} className="text-gray-700">
                  ✓ {insight}
                </p>
              ))}
            </div>

            <RSVPForm />
          </div>

          {/* ✅ RIGHT SIDE: replace ♟️ with the horse image */}
          <div className="flex justify-center">
            <Image
              src={horseImg}          // <-- this uses your PDF horse image
              alt="Chess horse"
              className="w-40 h-40 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
