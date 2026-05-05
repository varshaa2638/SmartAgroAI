import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import pickle
import os


crop_standards = {
    'Arecanut': {'N': 150, 'P': 60, 'K': 210},   
    'Coconut': {'N': 500, 'P': 320, 'K': 1200},    
    'Cocoa': {'N': 100, 'P': 40, 'K': 140},
    'Pepper': {'N': 100, 'P': 40, 'K': 140},
    'Rubber': {'N': 450, 'P': 300, 'K': 300},
    'Cashew': {'N': 500, 'P': 250, 'K': 250},
    'Rice': {'N': 120, 'P': 60, 'K': 60},        
    'Corn': {'N': 150, 'P': 75, 'K': 60},
    'Wheat': {'N': 120, 'P': 60, 'K': 40},
    'Ragi': {'N': 60, 'P': 30, 'K': 30},
    'Banana': {'N': 200, 'P': 50, 'K': 400},
    'Mango': {'N': 1000, 'P': 500, 'K': 1000},     
    'Coffee': {'N': 160, 'P': 120, 'K': 160},
    'Tomato': {'N': 100, 'P': 60, 'K': 60},
    'Onion': {'N': 100, 'P': 50, 'K': 80}
}

def train_model():
    data = []
    
    for crop, ideals in crop_standards.items():
        for _ in range(1500):  
        
            n = np.random.randint(0, ideals['N'] + 100)
            p = np.random.randint(0, ideals['P'] + 50)
            k = np.random.randint(0, ideals['K'] + 150)
            
            
            if n < (ideals['N'] * 0.75):
                status = "Nitrogen Deficient"
            elif p < (ideals['P'] * 0.75):
                status = "Phosphorus Deficient"
            elif k < (ideals['K'] * 0.75):
                status = "Potassium Deficient"
            else:
                status = "Optimal"
            
            data.append([crop, n, p, k, status])

    df = pd.DataFrame(data, columns=['Crop', 'N', 'P', 'K', 'Status'])
    
    
    from sklearn.preprocessing import LabelEncoder
    le_crop = LabelEncoder()
    df['Crop_Enc'] = le_crop.fit_transform(df['Crop'])

    X = df[['Crop_Enc', 'N', 'P', 'K']]
    y = df['Status']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    #  Model Training (Random Forest)
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print("\n" + "="*50)
    print(f"UPDATED MODEL PERFORMANCE REPORT")
    print("="*50)
    print(f"Overall Accuracy: {accuracy * 100:.2f}%")
    print("-" * 50)
    

    print("CONFUSION MATRIX:")
    labels = sorted(y.unique())
    cm = confusion_matrix(y_test, y_pred, labels=labels)
    cm_df = pd.DataFrame(cm, index=labels, columns=labels)
    print(cm_df)
    
    # Save Model
    if not os.path.exists('data'):
        os.makedirs('data')
        
    with open('data/model.pkl', 'wb') as f:
        pickle.dump({
            'model': model, 
            'le_crop': le_crop, 
            'crops': list(crop_standards.keys())
        }, f)
    
    print("\n[SUCCESS] Model retrained with ICAR standards and saved in 'data/model.pkl'")

if __name__ == "__main__":
    train_model()