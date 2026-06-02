from fastapi import FastAPI, UploadFile, File
import pandas as pd
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from xgboost import XGBRegressor
from ml_pipeline import process_data, engineer_features, train_evaluate_model
import json

app = FastAPI(title="Sales & Demand Forecasting API")

# Global in-memory persistence for demonstration
current_model = None
current_metrics = {}
forecast_cache = []

@app.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):
    """
    Upload a CSV dataset for training. 
    Expects columns: date, sales (or similar).
    """
    global current_model, current_metrics, forecast_cache
    
    df = pd.read_csv(file.file)
    
    # 1. Data Processing
    df_clean = process_data(df)
    
    # 2. Feature Engineering
    df_features = engineer_features(df_clean)
    
    # 3. Model Training & Evaluation
    model, metrics, forecasts = train_evaluate_model(df_features)
    
    current_model = model
    current_metrics = metrics
    forecast_cache = forecasts.to_dict(orient="records")
    
    return {"message": "Dataset processed and model trained successfully", "metrics": metrics}

@app.get("/metrics")
async def get_metrics():
    """Returns MAE, RMSE, R2, MAPE from the latest trained model."""
    if not current_metrics:
        return {"error": "No model trained yet. Please upload a dataset."}
    return current_metrics

@app.get("/forecast")
async def get_forecast():
    """Returns the historical actuals vs predicted, and 90-day future forecast."""
    if not forecast_cache:
        return {"error": "No forecast available."}
    return forecast_cache

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
