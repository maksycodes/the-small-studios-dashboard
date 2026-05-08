import topCustomers from '../data/satisfaction.json'

export default function TopCustomersTable() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Top Customers by Booking Activity</h2>
      <p className="text-xs text-gray-400 mb-4">Ranked by total bookings — includes spend and satisfaction score</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 border-b uppercase tracking-wide">
              <th className="text-left py-2">Customer</th>
              <th className="text-left py-2">Segment</th>
              <th className="text-left py-2">Plan</th>
              <th className="text-right py-2">Bookings</th>
              <th className="text-right py-2">Total Spend</th>
              <th className="text-right py-2">Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {topCustomers.map((row, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 font-medium text-gray-800">{row.customer_name}</td>
                <td className="text-gray-500 text-xs">{row.segment}</td>
                <td className="text-gray-500 text-xs">{row.plan}</td>
                <td className="text-right font-semibold text-gray-800">{row.total_bookings}</td>
                <td className="text-right text-green-700 font-semibold">£{row.total_spend}</td>
                <td className="text-right text-amber-500">{'★'.repeat(Math.round(row.avg_rating))}{'☆'.repeat(5 - Math.round(row.avg_rating))} {row.avg_rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}