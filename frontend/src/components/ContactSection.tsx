// Future AI integration: Twilio-powered call routing and AI phone assistant

export default function ContactSection() {
  return (
    <section className="bg-stone-50 py-12">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-semibold text-stone-800 mb-2">
          Contact
        </h2>
        <p className="text-stone-600 mb-6">
          Have questions? Reach out directly — we're happy to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+32400000000"
            className="inline-flex items-center justify-center gap-2 bg-white border border-stone-300 rounded-lg px-6 py-3 text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <span>+32 400 00 00 00</span>
          </a>
          <a
            href="mailto:info@example.com"
            className="inline-flex items-center justify-center gap-2 bg-white border border-stone-300 rounded-lg px-6 py-3 text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <span>info@example.com</span>
          </a>
        </div>
        {/* Future Twilio integration point */}
      </div>
    </section>
  );
}
