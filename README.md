# Brain-to-Text UI

A React-based UI for Brain-Computer Interface (BCI) prediction with Motor Imagery (Phase 1) and Brain-to-Text (Phase 2) capabilities.

## Features

- **Phase 1**: Motor Imagery prediction (Left/Right hand classification)
- **Phase 2**: Brain-to-Text sentence generation
- **Real-time visualization**: EEG signal waveforms and heatmaps
- **Training dashboard**: Model performance metrics and training results
- **Responsive design**: TailwindCSS + Framer Motion animations

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- Framer Motion
- Recharts

### Backend
- FastAPI
- Uvicorn
- scikit-learn
- NumPy, SciPy

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- Python 3.11+

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/Brain-to-text-ui.git
cd Brain-to-text-ui
```

2. **Frontend setup**
```bash
npm install
```

3. **Backend setup**
```bash
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Run Locally

**Terminal 1 - Frontend:**
```bash
npm run dev
# Opens at http://localhost:5173
```

**Terminal 2 - Backend:**
```bash
cd backend
source venv/Scripts/activate  # Windows: venv\Scripts\activate
uvicorn main:app --reload
# API at http://localhost:8000/docs
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions.

### Quick Deploy
- **Frontend**: [Vercel](https://vercel.com) (free)
- **Backend**: [Render](https://render.com) (free tier available)

## Project Structure

```
├── src/                      # React frontend
│   ├── components/          # React components
│   │   ├── sections/       # Page sections
│   │   └── ui/             # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── App.jsx
│   └── main.jsx
├── backend/                 # FastAPI backend
│   ├── main.py             # Main API
│   ├── utils/
│   │   ├── inference.py    # Model predictions
│   │   └── preprocess.py   # Data preprocessing
│   ├── models/             # Trained model files
│   ├── dataset/            # EEG dataset
│   └── requirements.txt
├── public/                  # Static assets
├── vercel.json             # Vercel configuration
├── render.yaml             # Render deployment config
└── DEPLOYMENT.md           # Deployment guide
```

## Environment Variables

### Frontend (`.env.local`)
```
VITE_API_URL=http://localhost:8000
```

### Backend (Render `.env`)
```
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

## API Endpoints

- `POST /predict-mi` - Motor Imagery prediction
- `POST /generate-text` - Brain-to-Text generation
- `GET /docs` - Interactive API documentation

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
