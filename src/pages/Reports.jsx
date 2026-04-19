export default function Reports() {
  return (
    <div className="pt-32 px-10 max-w-7xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-semibold text-text mb-2">System Reports</h1>
      <p className="text-secondary mb-8">Generate and download historical grid data.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-surface rounded-xl shadow-card p-6 border border-gray-100 hover:shadow-card-hover transition-shadow cursor-pointer flex flex-col justify-between h-40">
             <div>
               <h3 className="font-medium text-text">Q{i} Performance Report</h3>
               <p className="text-sm text-muted mt-1">Generated {i} days ago</p>
             </div>
             <button className="text-primary text-sm font-medium self-start hover:underline">Download PDF</button>
          </div>
        ))}
      </div>
    </div>
  )
}
