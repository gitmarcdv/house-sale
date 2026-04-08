// Future AI integration: dynamic Q&A powered by Claude, trained on property details

const faqs = [
  {
    q: 'When was the house built and what is its current condition?',
    a: 'The house was built in 1985 and has been well-maintained throughout the years. The roof was replaced in 2018, and the electrical system was fully updated in 2020.',
  },
  {
    q: 'What is the energy performance certificate (EPC) rating?',
    a: 'The property has an EPC rating of C (250 kWh/m\u00b2/year). The double-glazed windows and wall insulation were installed in 2019.',
  },
  {
    q: 'Are there any renovation obligations or urban planning restrictions?',
    a: 'There are no outstanding renovation obligations. The property is located in a residential zone with standard building regulations. A recent soil certificate (bodemattest) is available.',
  },
  {
    q: 'What are the approximate annual costs (property tax, utilities)?',
    a: 'The annual property tax (kadastraal inkomen / revenu cadastral) is approximately \u20ac1,200. Average monthly utility costs are around \u20ac180 for gas, electricity, and water combined.',
  },
  {
    q: 'Is the property available for immediate occupancy?',
    a: 'Yes, the property is vacant and available for immediate occupancy upon completion of the notarial deed. The estimated timeline from signed compromise to deed is 4 months.',
  },
];

export default function FAQ() {
  return (
    <section className="bg-stone-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl font-semibold text-stone-800 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="text-left">
              <h3 className="font-medium text-stone-800 mb-1">{faq.q}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
