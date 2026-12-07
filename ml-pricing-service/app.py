import os
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

MODEL_PATH = os.getenv("MODEL_PATH", "price_model.joblib")

app = FastAPI(title="Hotel Dynamic Pricing ML Service", version="1.0.0")
model = joblib.load(MODEL_PATH) if os.path.exists(MODEL_PATH) else None


class PricePredictionRequest(BaseModel):
    room_type: str = Field(..., example="DOUBLE")
    base_price: float = Field(..., gt=0, example=180.0)
    weather: str = Field(..., example="clear")
    has_event: bool = Field(default=False)
    day_of_week: int = Field(default=0, ge=0, le=6)
    month: int = Field(default=6, ge=1, le=12)
    occupancy_rate: float = Field(default=0.5, ge=0.0, le=1.0)


class PricePredictionResponse(BaseModel):
    predicted_price: float


@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}


@app.post("/predict", response_model=PricePredictionResponse)
def predict(req: PricePredictionRequest):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Run train_model.py first.")

    features = pd.DataFrame([{
        "room_type": req.room_type.upper(),
        "base_price": req.base_price,
        "weather": req.weather.lower(),
        "has_event": int(req.has_event),
        "day_of_week": req.day_of_week,
        "month": req.month,
        "occupancy_rate": req.occupancy_rate,
    }])

    prediction = float(model.predict(features)[0])
    return PricePredictionResponse(predicted_price=round(max(prediction, 1.0), 2))
