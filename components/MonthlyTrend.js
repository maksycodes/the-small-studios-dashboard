'use client'
import {
  ComposedChart, Area, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import monthlyData from '../data/monthly-bookings.json'

export default function MonthlyTrend() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Monthly Booking Demand & Revenue</h2>
      <p className="text-xs text-gray-400 mb-4">Booking volume and revenue trend across 2024</p>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={monthlyData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#2d6a4f" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#2d6a4f" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="booking_month" tick={{ fontSize: 11 }} />
          <YAxis yAxisId="rev" tickFormatter={(v) => `£${v}`} tick={{ fontSize: 11 }} />
          <YAxis yAxisId="bk" orientation="right" tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(value, name) =>
              name === 'monthly_revenue' ? [`£${value}`, 'Revenue'] : [value, 'Bookings']
            }
          />
          <Area
            yAxisId="rev"
            type="monotone"
            dataKey="monthly_revenue"
            stroke="#2d6a4f"
            fill="url(#revenueGrad)"
            strokeWidth={2}
          />
          <Line
            yAxisId="bk"
            type="monotone"
            dataKey="total_bookings"
            stroke="#d4a017"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-2 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[#2d6a4f] inline-block"></span> Revenue (£)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[#d4a017] inline-block"></span> Bookings
        </span>
      </div>
    </div>
  )
}