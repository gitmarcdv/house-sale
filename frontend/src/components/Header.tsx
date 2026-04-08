// Future AI integration: personalized greeting based on visitor profile

export default function Header() {
  return (
    <header className="bg-stone-50 border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 py-12 sm:py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold text-stone-800 mb-3">
          Charming Family Home for Sale
        </h1>
        <p className="text-lg text-stone-600 mb-2">
          Kerkstraat 42, 1000 Brussels, Belgium
        </p>
        <p className="text-stone-500">
          4 bedrooms &middot; 2 bathrooms &middot; 180 m&sup2; &middot; Garden
        </p>
        <div className="mt-6">
          <span className="inline-block bg-amber-700 text-white text-xl font-semibold px-6 py-2 rounded">
            &euro;425,000
          </span>
        </div>
      </div>
    </header>
  );
}
