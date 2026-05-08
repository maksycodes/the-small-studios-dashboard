'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import revenueData from '../data/revenue-by-room.json'

const COLOURS = ['#2d6a4f', '#40916c', '#52b788', '#74c69d', '#95d5b2', '#b7e4c7']

const shortName = (name) => name.split('—')[0].trim()

export default function RevenueByRoom() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Revenue by Studio Room</h2>
      <p className="text-xs text-gray-400 mb-4">Total confirmed paid bookings, Jan–Dec 2024</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={revenueData} margin={{ top: 5, right: 10, left: 10, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="room_name"
            tickFormatter={shortName}
            angle={-35}
            textAnchor="end"
            tick={{ fontSize: 11 }}
          />
          <YAxis tickFormatter={(v) => `£${v}`} tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(value) => [`£${value}`, 'Total Revenue']}
            labelFormatter={(label) => label}
          />
          <Bar dataKey="total_revenue" radius={[4, 4, 0, 0]}>
            {revenueData.map((_, index) => (
              <Cell key={index} fill={COLOURS[index % COLOURS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}