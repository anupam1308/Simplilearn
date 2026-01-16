// components/FooterSection.jsx
import RSVPForm from './RSVPForm';

export default function FooterSection() {
  return (
    <section
      className="relative w-full py-20 px-4 text-white"
      style={{
        backgroundImage: "url('/images/Mask group.png')", // put your PDF image here
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative max-w-5xl mx-auto">
        {/* top text */}
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Space is limited.
        </h2>

        {/* glass card with form */}
        <div className="max-w-3xl mb-16">
          <div className="bg-white/85 backdrop-blur-md rounded-lg shadow-lg px-6 py-4 flex items-center gap-4">
            <span className="text-2xl text-gray-600">✉️</span>
            <div className="flex-1">
              <RSVPForm />
            </div>
          </div>
        </div>

        {/* logo + copyright bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-sm">
          <span className="text-3xl font-bold">simplilearn</span>
          <span>© 2009-2025 - Simplilearn Solutions. All Rights Reserved.</span>
        </div>
      </div>
    </section>
  );
}
