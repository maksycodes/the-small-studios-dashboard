import segmentData from '../data/segment-analysis.json'

const stars = (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))

export default function SegmentTable() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Customer Segment Performance</h2>
      <p className="text-xs text-gray-400 mb-4">Bookings, revenue and satisfaction by segment type</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 border-b uppercase tracking-wide">
              <th className="text-left py-2">Segment</th>
              <th className="text-right py-2">Customers</th>
              <th className="text-right py-2">Bookings</th>
              <th className="text-right py-2">Avg/Customer</th>
              <th className="text-right py-2">Revenue</th>
              <th className="text-right py-2">Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {segmentData.map((row, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 font-medium text-gray-800">{row.customer_segment}</td>
                <td className="text-right text-gray-600">{row.total_customers}</td>
                <td className="text-right font-semibold text-gray-800">{row.total_bookings}</td>
                <td className="text-right text-gray-600">{row.avg_bookings_per_customer}</td>
                <td className="text-right font-semibold text-green-700">£{row.revenue.toLocaleString()}</td>
                <td className="text-right text-amber-500 text-xs">{stars(row.avg_review_rating)} {row.avg_review_rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}