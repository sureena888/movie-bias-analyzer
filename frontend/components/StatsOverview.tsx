import { BiasStats } from '@/types'

interface StatsOverviewProps {
  stats: BiasStats
}

export default function StatsOverview({ stats }: StatsOverviewProps) {
  const winnerPercentage = stats.total_nominees > 0
    ? ((stats.total_winners / stats.total_nominees) * 100).toFixed(1)
    : '0'

  const femaleDirectors = stats.gender_breakdown['Female'] || 0
  const maleDirectors = stats.gender_breakdown['Male'] || 0
  const totalDirectors = femaleDirectors + maleDirectors
  const femalePercentage = totalDirectors > 0
    ? ((femaleDirectors / totalDirectors) * 100).toFixed(1)
    : '0'

  const diverseCount = Object.entries(stats.ethnicity_breakdown)
    .filter(([key]) => !['White', 'Caucasian', 'Unknown'].includes(key))
    .reduce((sum, [, value]) => sum + value, 0)
  const diversePercentage = stats.total_nominees > 0
    ? ((diverseCount / stats.total_nominees) * 100).toFixed(1)
    : '0'

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-primary-500">
        <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
          Total Nominees
        </h3>
        <p className="text-3xl font-bold text-gray-900">{stats.total_nominees}</p>
        <p className="text-sm text-gray-500 mt-1">
          {stats.year_range.min} - {stats.year_range.max}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
        <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
          Winners
        </h3>
        <p className="text-3xl font-bold text-gray-900">{stats.total_winners}</p>
        <p className="text-sm text-gray-500 mt-1">
          {winnerPercentage}% win rate
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-pink-500">
        <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
          Female Directors
        </h3>
        <p className="text-3xl font-bold text-gray-900">{femaleDirectors}</p>
        <p className="text-sm text-gray-500 mt-1">
          {femalePercentage}% of total
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
        <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
          Diverse Directors
        </h3>
        <p className="text-3xl font-bold text-gray-900">{diverseCount}</p>
        <p className="text-sm text-gray-500 mt-1">
          {diversePercentage}% of total
        </p>
      </div>
    </div>
  )
}

