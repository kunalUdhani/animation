export default function Alerts() {
  return (
    <div className="pt-32 px-10 max-w-7xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-semibold text-text mb-2">Security Alerts</h1>
      <p className="text-secondary mb-8">Review the latest warnings and system flags.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-surface rounded-xl shadow-card hover:shadow-card-hover transition-shadow p-6 border border-gray-100 flex items-start gap-4 cursor-pointer">
            <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0"></div>
            <div>
              <h3 className="font-medium text-text mb-1">Anomaly Detected (Node {i}A)</h3>
              <p className="text-sm text-muted">High voltage spike identified in sector 4. Requires immediate attention.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
