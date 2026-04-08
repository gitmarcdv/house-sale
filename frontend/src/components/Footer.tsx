// Future AI integration: dynamic footer content and analytics

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center text-sm text-stone-400">
        <p>&copy; {new Date().getFullYear()} &middot; House for Sale &middot; Brussels, Belgium</p>
        <p className="mt-1">
          Built with care. All information subject to verification.
        </p>
      </div>
    </footer>
  );
}
