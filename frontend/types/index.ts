export interface Movie {
  year: number
  title: string
  director: string
  director_gender: string
  director_ethnicity: string
  director_nationality: string
  genre: string
  country: string
  language: string
  won: boolean
  budget?: number
  box_office?: number
}

export interface BiasStats {
  total_nominees: number
  total_winners: number
  gender_breakdown: Record<string, number>
  ethnicity_breakdown: Record<string, number>
  nationality_breakdown: Record<string, number>
  genre_breakdown: Record<string, number>
  country_breakdown: Record<string, number>
  language_breakdown: Record<string, number>
  year_range: {
    min: number
    max: number
  }
}

export interface TimeSeriesData {
  year: number
  female_directors: number
  male_directors: number
  diverse_directors: number
  total_nominees: number
}

