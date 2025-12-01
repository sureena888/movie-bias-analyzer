# Movie Bias Analyzer

A polished proof-of-concept web application that reveals hidden biases in major movie award selections — starting with the Oscars Best Picture nominees. The goal is to help users explore how representation has evolved over time and highlight which creators, regions, or genres are consistently overlooked.

## Features

- **Comprehensive Statistics**: View overall bias statistics including gender, ethnicity, nationality, genre, and country breakdowns
- **Time Series Analysis**: Track representation trends over time with interactive charts
- **Interactive Filters**: Filter nominees by year range, genre, country, and director gender
- **Detailed Movie Table**: Browse all nominees with sortable columns
- **Beautiful Visualizations**: Modern charts and graphs powered by Recharts

## Tech Stack

- **Backend**: Python with FastAPI
- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Data Visualization**: Recharts
- **Data**: Sample Oscars Best Picture nominees (2010-2023)

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - On Windows:
   ```bash
   venv\Scripts\activate
   ```
   - On macOS/Linux:
   ```bash
   source venv/bin/activate
   ```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the backend server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

- `GET /api/movies` - Get all movies with optional filters
- `GET /api/stats` - Get comprehensive bias statistics
- `GET /api/timeseries` - Get time series data for representation trends
- `GET /api/genres` - Get list of all genres
- `GET /api/countries` - Get list of all countries

## Project Structure

```
movie-bias-analyzer/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── data/
│       └── oscars_best_picture.json  # Sample data
├── frontend/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   ├── types/              # TypeScript type definitions
│   └── package.json        # Node.js dependencies
└── README.md
```

## Future Enhancements

- Expand data to include more years and award categories
- Add more detailed analysis (e.g., intersectionality)
- Include box office and budget data analysis
- Add export functionality for reports
- Implement user accounts and saved analyses

## License

This project is a proof-of-concept for educational purposes.

