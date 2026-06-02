import pandas as pd
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from xgboost import XGBRegressor

def process_data(df: pd.DataFrame) -> pd.DataFrame:
    # Handle dates
    date_col = next((col for col in df.columns if 'date' in col.lower()), df.columns[0])
    target_col = next((col for col in df.columns if 'sale' in col.lower() or 'demand' in col.lower()), df.columns[1])
    
    df = df.rename(columns={date_col: 'date', target_col: 'sales'})
    df['date'] = pd.to_datetime(df['date'])
    
    # Sort and handle missing values
    df = df.sort_values('date')
    df['sales'] = pd.to_numeric(df['sales'], errors='coerce')
    df = df.dropna(subset=['sales'])
    
    # Aggregate daily if there are multiple entries per day
    df = df.groupby('date', as_index=False)['sales'].sum()
    
    # Fill missing dates
    full_date_range = pd.date_range(start=df['date'].min(), end=df['date'].max(), freq='D')
    df = df.set_index('date').reindex(full_date_range).interpolate(method='time').reset_index()
    df = df.rename(columns={'index': 'date'})
    
    return df

def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    df['day'] = df['date'].dt.day
    df['month'] = df['date'].dt.month
    df['year'] = df['date'].dt.year
    df['dayofweek'] = df['date'].dt.dayofweek
    df['quarter'] = df['date'].dt.quarter
    df['is_weekend'] = df['dayofweek'].isin([5, 6]).astype(int)
    
    # Lag features
    df['lag_1'] = df['sales'].shift(1)
    df['lag_7'] = df['sales'].shift(7)
    
    # Rolling averages
    df['rolling_mean_7'] = df['sales'].rolling(window=7).mean()
    df['rolling_mean_30'] = df['sales'].rolling(window=30).mean()
    
    # Drop rows with NaN from lags
    df = df.bfill()
    return df

def train_evaluate_model(df: pd.DataFrame):
    # Features for XGBoost
    features = ['day', 'month', 'year', 'dayofweek', 'quarter', 
                'is_weekend', 'lag_1', 'lag_7', 'rolling_mean_7', 'rolling_mean_30']
    
    X = df[features]
    y = df['sales']
    
    # Simple Train-Test Split (80/20) based on time
    split_idx = int(len(df) * 0.8)
    X_train, X_test = X.iloc[:split_idx], X.iloc[split_idx:]
    y_train, y_test = y.iloc[:split_idx], y.iloc[split_idx:]
    
    model = XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42)
    model.fit(X_train, y_train)
    
    predictions = model.predict(X_test)
    
    # Evaluate
    mae = mean_absolute_error(y_test, predictions)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    r2 = r2_score(y_test, predictions)
    mape = np.mean(np.abs((y_test - predictions) / y_test)) * 100
    
    metrics = {
        "mae": float(mae),
        "rmse": float(rmse),
        "r2": float(r2),
        "mape": float(mape)
    }
    
    # Prepare forecast dataset for plotting
    df['predicted'] = model.predict(X)
    
    # Generate Future Dates (90 days)
    last_date = df['date'].max()
    future_dates = pd.date_range(start=last_date + pd.Timedelta(days=1), periods=90)
    future_df = pd.DataFrame({'date': future_dates})
    future_df = engineer_features(pd.concat([df, future_df]).reset_index(drop=True)).tail(90)
    
    # We must iteratively predict to fill lags (simplified here)
    future_preds = model.predict(future_df[features])
    future_df['predicted'] = future_preds
    future_df['lowerBound'] = future_preds * 0.85
    future_df['upperBound'] = future_preds * 1.15
    
    # Merge for output
    historical = df[['date', 'sales', 'predicted']].rename(columns={'sales': 'actual'})
    future = future_df[['date', 'predicted', 'lowerBound', 'upperBound']]
    
    final_output = pd.concat([historical, future])
    final_output['date'] = final_output['date'].dt.strftime('%Y-%m-%d')
    
    return model, metrics, final_output
