'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import StatsOverview from '@/components/StatsOverview'
import TimeSeriesChart from '@/components/TimeSeriesChart'
import BreakdownCharts from '@/components/BreakdownCharts'
import MovieTable from '@/components/MovieTable'
import FilterPanel from '@/components/FilterPanel'
import { Movie, BiasStats, TimeSeriesData } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [stats, setStats] = useState<BiasStats | null>(null)
  const [timeSeries, setTimeSeries] = useState<TimeSeriesData[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    startYear: null as number | null,
    endYear: null as number | null,
    genre: null as string | null,
    country: null as string | null,
    directorGender: null as string | null,
  })

  useEffect(() => {
    fetchData()
  }, [filters])

  const fetchData = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.startYear) params.append('start_year', filters.startYear.toString())
      if (filters.endYear) params.append('end_year', filters.endYear.toString())
      if (filters.genre) params.append('genre', filters.genre)
      if (filters.country) params.append('country', filters.country)
      if (filters.directorGender) params.append('director_gender', filters.directorGender)

      const [moviesRes, statsRes, timeSeriesRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/movies?${params.toString()}`),
        axios.get(`${API_BASE_URL}/api/stats?${params.toString()}`),
        axios.get(`${API_BASE_URL}/api/timeseries?${params.toString()}`),
      ])

      setMovies(moviesRes.data)
      setStats(statsRes.data)
      setTimeSeries(timeSeriesRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Movie Bias Analyzer
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revealing hidden biases in major movie award selections — starting with the Oscars Best Picture nominees.
            Explore how representation has evolved over time and discover which creators, regions, or genres are consistently overlooked.
          </p>
        </header>

        {/* Filters */}
        <FilterPanel filters={filters} setFilters={setFilters} />

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            {stats && <StatsOverview stats={stats} />}

            {/* Time Series Chart */}
            {timeSeries.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Representation Over Time
                </h2>
                <TimeSeriesChart data={timeSeries} />
              </div>
            )}

            {/* Breakdown Charts */}
            {stats && (
              <div className="mb-8">
                <BreakdownCharts stats={stats} />
              </div>
            )}

            {/* Movie Table */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                All Nominees ({movies.length})
              </h2>
              <MovieTable movies={movies} />
            </div>
          </>
        )}
      </div>
    </main>
  )
}

