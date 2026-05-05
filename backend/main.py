from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pickle
from calculator import get_recommendation
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load your Ml model and encoders
try:
    with open('data/model.pkl', 'rb') as f:
        saved_data = pickle.load(f)
        model = saved_data['model']
        le_crop = saved_data['le_crop']
        crop_list = saved_data['crops']
except FileNotFoundError:
    print("CRITICAL ERROR: Run ml_logic.py first to create the model!")


class UserInput(BaseModel):
    crop: str
    n: float
    p: float
    k: float
    ph: float
    humidity: float
    area: float
    area_unit: str
    lang: str = "en"

@app.get("/")
def check_status():
    return {"status": "Server is running", "crops_supported": len(crop_list)}

@app.post("/recommend")
def recommend(data: UserInput):
  
    try:
        crop_encoded = le_crop.transform([data.crop])[0]
    except:
        raise HTTPException(status_code=400, detail="Crop not recognized")

    features = [[crop_encoded, data.n, data.p, data.k]]
    deficiency_status = model.predict(features)[0]

    results = get_recommendation(
        data.crop, data.n, data.p, data.k, 
        data.ph, data.humidity, data.area, data.area_unit,
        lang=data.lang
    )

    return {
        "detected_deficiency": results.get("detected_deficiency", deficiency_status),
        "fertilizer_report": results["fertilizers"],
        "soil_amendments": results["amendments"],
        "weather_tip": results["weather_tip"],
        "summary": results["summary"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)