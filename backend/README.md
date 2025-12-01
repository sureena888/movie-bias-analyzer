# Movie Bias Analyzer - Backend API

FastAPI backend for the Movie Bias Analyzer application.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints

- `GET /` - API information
- `GET /api/movies` - Get all movies with optional filters
- `GET /api/stats` - Get comprehensive bias statistics
- `GET /api/timeseries` - Get time series data for representation trends
- `GET /api/genres` - Get list of all genres
- `GET /api/countries` - Get list of all countries

## Data

The sample data is stored in `data/oscars_best_picture.json` and includes Oscars Best Picture nominees from 2010-2023.

