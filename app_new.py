from flask import Flask, render_template, request, send_from_directory
import os
import random

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Ensure uploads folder exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Home route
@app.route("/")
def home():
    return render_template("home.html")

# Serve uploaded images
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

# Predict disease route
@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return "Upload file is empty"  # <- code must be indented here

    image = request.files["image"]

    if image.filename == "":
        return "No file selected"  # <- code must be indented here

    path = os.path.join(app.config["UPLOAD_FOLDER"], image.filename)
    image.save(path)

    # Random disease detection
    diseases = [
        ("Tomato Leaf Blight", "Spray Copper Fungicide"),
        ("Tomato Early Blight", "Apply Neem Oil"),
        ("Healthy Leaf", "No Disease Detected")
    ]

    disease, solution = random.choice(diseases)

    return f"""
    <html>
    <body style="font-family:Arial;text-align:center;padding:40px">
        <h2>🌿 Disease Detection Result</h2>
        <img src="/uploads/{image.filename}" width="300"><br><br>
        <h3>Disease Detected: {disease}</h3>
        <h4>Solution for Farmer: {solution}</h4>
        <br><br>
        <a href="/">⬅ Back to Home</a>
    </body>
    </html>
    """
@app.route("/predict_crop", methods=["POST"])
def predict_crop():
    # Get the values from the form (sent via JS)
    soil = request.form.get("soil")
    land = request.form.get("land")
    season = request.form.get("season")
    previous_crop = request.form.get("previousCrop")
    water = request.form.get("water")
    location = request.form.get("location")

    # For now, randomly choose a crop (demo)
    crops = ["Rice", "Wheat", "Maize", "Cotton", "Groundnut"]
    recommended_crop = random.choice(crops)

    # Return as JSON
    return {
        "recommended_crop": recommended_crop
    }
if __name__ == "__main__":
    app.run(debug=True)