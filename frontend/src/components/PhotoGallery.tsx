// Future AI integration: AI-generated photo descriptions for accessibility

const placeholderPhotos = [
  { id: 1, alt: 'Living room' },
  { id: 2, alt: 'Kitchen' },
  { id: 3, alt: 'Master bedroom' },
  { id: 4, alt: 'Bathroom' },
  { id: 5, alt: 'Garden' },
  { id: 6, alt: 'Exterior' },
];

export default function PhotoGallery() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-semibold text-stone-800 mb-6">Photos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {placeholderPhotos.map((photo) => (
          <div
            key={photo.id}
            className="aspect-4/3 bg-stone-200 rounded-lg flex items-center justify-center text-stone-400"
          >
            <span className="text-sm">{photo.alt}</span>
          </div>
        ))}
      </div>
      <p className="text-sm text-stone-400 mt-4 text-center">
        Add photos to <code className="bg-stone-100 px-1 rounded text-xs">/public/photos/</code> to display them here.
      </p>
    </section>
  );
}
