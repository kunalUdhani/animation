export default function Settings() {
  return (
    <div className="pt-32 px-10 max-w-7xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-semibold text-text mb-2">Settings</h1>
      <p className="text-secondary mb-8">Manage your GridGuard configuration and system preferences.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-surface rounded-xl shadow-card hover:shadow-card-hover transition-shadow p-6 border border-gray-100 cursor-pointer">
            <h3 className="font-medium text-text mb-2">Configuration Module {i}</h3>
            <p className="text-sm text-muted">Adjust network parameters and node thresholds.</p>
          </div>
        ))}
      </div>
    </div>
  )
}
