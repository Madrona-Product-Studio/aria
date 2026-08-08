// Quiet, always-visible notice marking Aria as a parked proof of concept.
// Sets honest expectations for anyone who opens the live link (see README
// "Status: proof of concept"). Server component: no interactivity needed.
export function ProtoBanner() {
  return (
    <div className="border-b border-amber-100 bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">
      <span className="font-medium">Proof of concept</span>
      <span className="text-amber-800/80">
        {" "}
        · an early Madrona Product Studio experiment, not a live product or
        medical service.
      </span>
    </div>
  );
}
