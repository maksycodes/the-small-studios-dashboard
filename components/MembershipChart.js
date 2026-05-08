'use client'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import membershipData from '../data/membership-analysis.json'

const COLOURS = ['#2d6a4f', '#52b788', '#d4a017', '#a8dadc']

export default function MembershipChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Bookings by Membership Plan</h2>
      <p className="text-xs text-gray-400 mb-4">Booking share and repeat booking rate per plan</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={membershipData}
            dataKey="total_bookings"
            nameKey="plan_name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={45}
            paddingAngle={3}
          >
            {membershipData.map((_, index) => (
              <Cell key={index} fill={COLOURS[index % COLOURS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [value + ' bookings', name]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <table className="w-full text-xs mt-2">
        <thead>
          <tr className="text-gray-400 border-b">
            <th className="text-left py-1">Plan</th>
            <th className="text-right py-1">Avg bookings/customer</th>
            <th className="text-right py-1">Revenue/customer</th>
          </tr>
        </thead>
        <tbody>
          {membershipData.map((row, i) => (
            <tr key={i} className="border-b border-gray-50">
              <td className="py-1 font-medium" style={{ color: COLOURS[i] }}>{row.plan_name}</td>
              <td className="text-right text-gray-600">{row.avg_bookings_per_customer}</td>
              <td className="text-right text-gray-600">£{row.total_revenue / row.total_customers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}