from flask import Flask, render_template, request, send_from_directory
import os
import random

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Create uploads folder if it doesn't exist
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Home page
@app.route("/")
def home():
    return render_template("home.html")

# Serve uploaded images
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

# Disease detection route
@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return "Upload file is empty"

    image = request.files["image"]

    if image.filename == "":
        return "No file selected"

    # Save uploaded image
    path = os.path.join(app.config["UPLOAD_FOLDER"], image.filename)
    image.save(path)

    # Random disease detection (demo)
    diseases = [
        ("Tomato Leaf Blight", "Spray Copper Fungicide"),
        ("Tomato Early Blight", "Apply Neem Oil"),
        ("Healthy Leaf", "No Disease Detected")
    ]

    disease, solution = random.choice(diseases)

    # Display result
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

if __name__ == "__main__":
    app.run(debug=True)