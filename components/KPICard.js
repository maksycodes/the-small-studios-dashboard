export default function KPICard({ title, value, subtitle, accent }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">{title}</p>
      <p className={`text-3xl font-bold mt-1 ${accent || 'text-gray-900'}`}>{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  )
}