import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


def generate_training_data(n_samples: int = 3000, seed: int = 42) -> pd.DataFrame:
    rng = np.random.default_rng(seed)

    room_types = ["SINGLE", "DOUBLE", "SUITE", "DELUXE"]
    weathers = ["clear", "clouds", "rain", "storm"]

    room_type = rng.choice(room_types, size=n_samples, p=[0.3, 0.35, 0.2, 0.15])
    base_price_map = {"SINGLE": 120, "DOUBLE": 180, "SUITE": 320, "DELUXE": 250}
    base_price = np.array([base_price_map[rt] + rng.normal(0, 15) for rt in room_type]).clip(60, 600)

    weather = rng.choice(weathers, size=n_samples, p=[0.45, 0.3, 0.2, 0.05])
    has_event = rng.choice([0, 1], size=n_samples, p=[0.75, 0.25])
    day_of_week = rng.integers(0, 7, size=n_samples)  # 0=Mon .. 6=Sun
    month = rng.integers(1, 13, size=n_samples)
    occupancy_rate = rng.uniform(0.1, 0.98, size=n_samples)

    weather_effect = np.where(
        weather == "clear", 22.0,
        np.where(weather == "clouds", -8.0, np.where(weather == "rain", -18.0, -25.0))
    )
    event_effect = has_event * (20.0 + 0.08 * base_price)
    weekend_effect = np.where(day_of_week >= 4, 0.12 * base_price, 0.0)
    summer_effect = np.where(np.isin(month, [6, 7, 8]), 0.15 * base_price, 0.0)
    demand_effect = (occupancy_rate - 0.5) * 0.35 * base_price
    noise = rng.normal(0, 6.0, size=n_samples)

    final_price = (
        base_price + weather_effect + event_effect + weekend_effect + summer_effect + demand_effect + noise
    ).clip(50, None)

    return pd.DataFrame({
        "room_type": room_type,
        "base_price": np.round(base_price, 2),
        "weather": weather,
        "has_event": has_event,
        "day_of_week": day_of_week,
        "month": month,
        "occupancy_rate": np.round(occupancy_rate, 3),
        "final_price": np.round(final_price, 2),
    })


def train():
    df = generate_training_data()
    X = df.drop(columns=["final_price"])
    y = df["final_price"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore"), ["room_type", "weather"]),
        ],
        remainder="passthrough",
    )

    model = Pipeline(steps=[
        ("preprocessor", preprocessor),
        ("regressor", RandomForestRegressor(n_estimators=120, random_state=42, n_jobs=-1)),
    ])

    model.fit(X_train, y_train)
    preds = model.predict(X_test)
    mae = mean_absolute_error(y_test, preds)
    r2 = r2_score(y_test, preds)

    print(f"Model trained successfully | MAE: {mae:.2f} TND | R2: {r2:.4f}")
    joblib.dump(model, "price_model.joblib")
    print("Saved model to price_model.joblib")


if __name__ == "__main__":
    train()
