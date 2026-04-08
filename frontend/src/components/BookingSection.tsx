// Future AI integration: smart scheduling suggestions based on visitor availability

export default function BookingSection() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-semibold text-stone-800 mb-2">
        Schedule a Viewing
      </h2>
      <p className="text-stone-600 mb-6">
        Book a convenient time to visit the property in person.
      </p>
      {/* Cal.com embed placeholder — replace data-cal-link with your booking page */}
      <div
        className="border-2 border-dashed border-stone-300 rounded-lg p-12 flex items-center justify-center text-stone-400 bg-stone-50"
        data-cal-link="placeholder"
      >
        <span className="text-sm text-center">
          Cal.com booking widget will be embedded here.
          <br />
          Set <code className="bg-stone-100 px-1 rounded text-xs">VITE_CALCOM_LINK</code> in your <code className="bg-stone-100 px-1 rounded text-xs">.env</code> file.
        </span>
      </div>
    </section>
  );
}
