export default function Analytics() {
  return (
    <div className="pt-32 px-10 max-w-7xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-semibold text-text mb-2">Metrics & Analytics</h1>
      <p className="text-secondary mb-8">Deep dive into transformer data metrics across all sectors.</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-surface rounded-xl shadow-card p-6 border border-gray-100 h-64 flex flex-col justify-between">
          <h3 className="font-medium text-text mb-2">Load Capacity</h3>
          <div className="text-4xl font-bold text-primary">78%</div>
          <div className="text-sm text-muted">Stable range. Up 2% from last week.</div>
        </div>
        <div className="bg-surface rounded-xl shadow-card p-6 border border-gray-100 h-64 flex flex-col justify-between">
          <h3 className="font-medium text-text mb-2">Efficiency Rating</h3>
          <div className="text-4xl font-bold text-green-500">94%</div>
          <div className="text-sm text-muted">Excellent performance. No energy loss detected.</div>
        </div>
      </div>
    </div>
  )
}
