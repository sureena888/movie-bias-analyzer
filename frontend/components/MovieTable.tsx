'use client'

import { useState } from 'react'
import { Movie } from '@/types'

interface MovieTableProps {
  movies: Movie[]
}

export default function MovieTable({ movies }: MovieTableProps) {
  const [sortConfig, setSortConfig] = useState<{ key: keyof Movie; direction: 'asc' | 'desc' } | null>(null)

  const sortedMovies = [...movies].sort((a, b) => {
    if (!sortConfig) return 0

    const aValue = a[sortConfig.key]
    const bValue = b[sortConfig.key]

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (key: keyof Movie) => {
    let direction: 'asc' | 'desc' = 'asc'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort('year')}
            >
              Year {sortConfig?.key === 'year' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort('title')}
            >
              Title {sortConfig?.key === 'title' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Director
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Gender
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ethnicity
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Genre
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Country
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Won
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedMovies.map((movie, index) => (
            <tr key={index} className={movie.won ? 'bg-yellow-50' : ''}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {movie.year}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                {movie.title}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {movie.director}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    movie.director_gender === 'Female'
                      ? 'bg-pink-100 text-pink-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {movie.director_gender}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {movie.director_ethnicity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {movie.genre}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {movie.country}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {movie.won ? (
                  <span className="px-2 py-1 rounded-full bg-yellow-200 text-yellow-800 font-semibold">
                    🏆 Winner
                  </span>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

