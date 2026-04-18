const items = [
  'Feature Films',
  'Music Videos',
  'TV Commercials',
  'Web Series',
  'TV Serials',
  'Brand Films',
  'Line Production',
  'Location Scouting',
  'Crew Management',
  'Equipment Rentals',
  'Himachal Pradesh',
  'North India',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-ink py-5 overflow-hidden border-y border-charcoal">
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-mono text-sm text-stone tracking-wider uppercase px-6">
              {item}
            </span>
            <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
