from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
import json
import os

app = FastAPI(title="Movie Bias Analyzer API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class Movie(BaseModel):
    year: int
    title: str
    director: str
    director_gender: str
    director_ethnicity: str
    director_nationality: str
    genre: str
    country: str
    language: str
    won: bool
    budget: Optional[float] = None
    box_office: Optional[float] = None

class BiasStats(BaseModel):
    total_nominees: int
    total_winners: int
    gender_breakdown: dict
    ethnicity_breakdown: dict
    nationality_breakdown: dict
    genre_breakdown: dict
    country_breakdown: dict
    language_breakdown: dict
    year_range: dict

class TimeSeriesData(BaseModel):
    year: int
    female_directors: int
    male_directors: int
    diverse_directors: int
    total_nominees: int

# Load data
def load_movie_data():
    data_file = os.path.join(os.path.dirname(__file__), "data", "oscars_best_picture.json")
    if os.path.exists(data_file):
        with open(data_file, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

MOVIE_DATA = load_movie_data()

@app.get("/")
def root():
    return {"message": "Movie Bias Analyzer API", "version": "1.0.0"}

@app.get("/api/movies", response_model=List[Movie])
def get_movies(
    start_year: Optional[int] = None,
    end_year: Optional[int] = None,
    genre: Optional[str] = None,
    country: Optional[str] = None,
    director_gender: Optional[str] = None
):
    """Get all movies with optional filters"""
    movies = MOVIE_DATA
    
    if start_year:
        movies = [m for m in movies if m.get("year", 0) >= start_year]
    if end_year:
        movies = [m for m in movies if m.get("year", 0) <= end_year]
    if genre:
        movies = [m for m in movies if m.get("genre", "").lower() == genre.lower()]
    if country:
        movies = [m for m in movies if m.get("country", "").lower() == country.lower()]
    if director_gender:
        movies = [m for m in movies if m.get("director_gender", "").lower() == director_gender.lower()]
    
    return movies

@app.get("/api/stats", response_model=BiasStats)
def get_bias_stats(
    start_year: Optional[int] = None,
    end_year: Optional[int] = None
):
    """Get comprehensive bias statistics"""
    movies = MOVIE_DATA
    
    if start_year:
        movies = [m for m in movies if m.get("year", 0) >= start_year]
    if end_year:
        movies = [m for m in movies if m.get("year", 0) <= end_year]
    
    if not movies:
        return BiasStats(
            total_nominees=0,
            total_winners=0,
            gender_breakdown={},
            ethnicity_breakdown={},
            nationality_breakdown={},
            genre_breakdown={},
            country_breakdown={},
            language_breakdown={},
            year_range={"min": 0, "max": 0}
        )
    
    years = [m.get("year", 0) for m in movies]
    
    gender_counts = {}
    ethnicity_counts = {}
    nationality_counts = {}
    genre_counts = {}
    country_counts = {}
    language_counts = {}
    winners = [m for m in movies if m.get("won", False)]
    
    for movie in movies:
        gender = movie.get("director_gender", "Unknown")
        ethnicity = movie.get("director_ethnicity", "Unknown")
        nationality = movie.get("director_nationality", "Unknown")
        genre = movie.get("genre", "Unknown")
        country = movie.get("country", "Unknown")
        language = movie.get("language", "Unknown")
        
        gender_counts[gender] = gender_counts.get(gender, 0) + 1
        ethnicity_counts[ethnicity] = ethnicity_counts.get(ethnicity, 0) + 1
        nationality_counts[nationality] = nationality_counts.get(nationality, 0) + 1
        genre_counts[genre] = genre_counts.get(genre, 0) + 1
        country_counts[country] = country_counts.get(country, 0) + 1
        language_counts[language] = language_counts.get(language, 0) + 1
    
    return BiasStats(
        total_nominees=len(movies),
        total_winners=len(winners),
        gender_breakdown=gender_counts,
        ethnicity_breakdown=ethnicity_counts,
        nationality_breakdown=nationality_counts,
        genre_breakdown=genre_counts,
        country_breakdown=country_counts,
        language_breakdown=language_counts,
        year_range={"min": min(years), "max": max(years)}
    )

@app.get("/api/timeseries", response_model=List[TimeSeriesData])
def get_timeseries_data(
    start_year: Optional[int] = None,
    end_year: Optional[int] = None
):
    """Get time series data for representation trends"""
    movies = MOVIE_DATA
    
    if start_year:
        movies = [m for m in movies if m.get("year", 0) >= start_year]
    if end_year:
        movies = [m for m in movies if m.get("year", 0) <= end_year]
    
    # Group by year
    year_data = {}
    for movie in movies:
        year = movie.get("year", 0)
        if year not in year_data:
            year_data[year] = {"female": 0, "male": 0, "diverse": 0, "total": 0}
        
        gender = movie.get("director_gender", "").lower()
        ethnicity = movie.get("director_ethnicity", "").lower()
        
        if gender == "female":
            year_data[year]["female"] += 1
        elif gender == "male":
            year_data[year]["male"] += 1
        
        if ethnicity not in ["white", "caucasian", "unknown", ""]:
            year_data[year]["diverse"] += 1
        
        year_data[year]["total"] += 1
    
    result = []
    for year in sorted(year_data.keys()):
        result.append(TimeSeriesData(
            year=year,
            female_directors=year_data[year]["female"],
            male_directors=year_data[year]["male"],
            diverse_directors=year_data[year]["diverse"],
            total_nominees=year_data[year]["total"]
        ))
    
    return result

@app.get("/api/genres")
def get_genres():
    """Get list of all genres"""
    genres = set()
    for movie in MOVIE_DATA:
        genre = movie.get("genre", "")
        if genre:
            genres.add(genre)
    return sorted(list(genres))

@app.get("/api/countries")
def get_countries():
    """Get list of all countries"""
    countries = set()
    for movie in MOVIE_DATA:
        country = movie.get("country", "")
        if country:
            countries.add(country)
    return sorted(list(countries))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

