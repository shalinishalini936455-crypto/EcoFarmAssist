from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
from PIL import Image

# Load your pre-trained disease model
# You need a model file: "plant_disease_model.h5"
model = load_model("plant_disease_model.h5")  # you can download pre-trained models online

# Function to predict disease
def predict_disease(img_path):
    img = Image.open(img_path).resize((128,128))  # resize to model input
    img_array = np.array(img)/255.0
    img_array = np.expand_dims(img_array, axis=0)  # shape (1,128,128,3)
    
    prediction = model.predict(img_array)
    class_idx = np.argmax(prediction)
    
    # Example classes (replace with your model classes)
    classes = ["Tomato Leaf Blight", "Tomato Early Blight", "Healthy Leaf"]
    solution = [
        "Spray Copper Fungicide",
        "Apply Neem Oil",
        "No Disease Detected"
    ]
    
    print("Disease Detected:", classes[class_idx])
    print("Solution:", solution[class_idx])

# Example usage
img_path = "tomato_leaf.jpg"  # put your leaf image here
predict_disease(img_path)