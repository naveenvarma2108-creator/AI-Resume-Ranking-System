from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "AI Resume Ranking API Running"

@app.route("/upload", methods=["POST"])
def upload():
    print("Upload request received")

    if "resume" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["resume"]

    return jsonify({
        "file_name": file.filename,
        "match_score": 85,
        "resume_preview": "Resume uploaded successfully"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)