'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

interface FilterPanelProps {
  filters: {
    startYear: number | null
    endYear: number | null
    genre: string | null
    country: string | null
    directorGender: string | null
  }
  setFilters: (filters: any) => void
}

export default function FilterPanel({ filters, setFilters }: FilterPanelProps) {
  const [genres, setGenres] = useState<string[]>([])
  const [countries, setCountries] = useState<string[]>([])

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const [genresRes, countriesRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/genres`),
          axios.get(`${API_BASE_URL}/api/countries`),
        ])
        setGenres(genresRes.data)
        setCountries(countriesRes.data)
      } catch (error) {
        console.error('Error fetching filter options:', error)
      }
    }
    fetchFilterOptions()
  }, [])

  const updateFilter = (key: string, value: string | number | null) => {
    setFilters({ ...filters, [key]: value || null })
  }

  const clearFilters = () => {
    setFilters({
      startYear: null,
      endYear: null,
      genre: null,
      country: null,
      directorGender: null,
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-800 font-medium"
        >
          Clear All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Year
          </label>
          <input
            type="number"
            value={filters.startYear || ''}
            onChange={(e) => updateFilter('startYear', e.target.value ? parseInt(e.target.value) : null)}
            placeholder="e.g., 2010"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Year
          </label>
          <input
            type="number"
            value={filters.endYear || ''}
            onChange={(e) => updateFilter('endYear', e.target.value ? parseInt(e.target.value) : null)}
            placeholder="e.g., 2023"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Genre
          </label>
          <select
            value={filters.genre || ''}
            onChange={(e) => updateFilter('genre', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country
          </label>
          <select
            value={filters.country || ''}
            onChange={(e) => updateFilter('country', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Countries</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Director Gender
          </label>
          <select
            value={filters.directorGender || ''}
            onChange={(e) => updateFilter('directorGender', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>
    </div>
  )
}

