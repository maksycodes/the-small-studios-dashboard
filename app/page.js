import KPICard from '../components/KPICard'
import RevenueByRoom from '../components/RevenueByRoom'
import MonthlyTrend from '../components/MonthlyTrend'
import MembershipChart from '../components/MembershipChart'
import SegmentTable from '../components/SegmentTable'
import TopCustomersTable from '../components/TopCustomersTable'

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#f8f7f4]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              The Small Studios
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Business Intelligence Dashboard · Jan–Dec 2024
            </p>
          </div>
          <span className="text-xs bg-green-50 text-green-700 border border-green-100 px-3 py-1 rounded-full font-medium">
            Prototype v1.0
          </span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">

        {/* KPI Cards */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Key Performance Indicators
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KPICard
              title="Total Revenue"
              value="£5,125"
              subtitle="All confirmed paid bookings"
              accent="text-green-700"
            />
            <KPICard
              title="Total Bookings"
              value="58"
              subtitle="Confirmed bookings in 2024"
            />
            <KPICard
              title="Avg Review Rating"
              value="4.5 / 5"
              subtitle="Based on 35 submitted reviews"
              accent="text-amber-600"
            />
            <KPICard
              title="Top Performing Room"
              value="Studio A"
              subtitle="Photography Cyclorama · £1,980"
              accent="text-blue-700"
            />
          </div>
        </section>

        {/* Charts Row */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Revenue & Demand Analysis
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueByRoom />
            <MonthlyTrend />
          </div>
        </section>

        {/* Membership + Segment */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Membership & Customer Segment Intelligence
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MembershipChart />
            <SegmentTable />
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Customer Retention Intelligence
          </h2>
          <TopCustomersTable />
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-300 pb-4">
          The Small Studios BI Platform · Synthetic data for academic prototype purposes · IOT552U Assessment 002
        </footer>

      </div>
    </main>
  )
}