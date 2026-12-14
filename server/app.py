
import os
import uuid
import subprocess
from pathlib import Path

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

# Project folders
BASE_DIR = Path(__file__).resolve().parent
UPLOAD_FOLDER = BASE_DIR / "uploads"
OUTPUT_FOLDER = BASE_DIR / "outputs"

UPLOAD_FOLDER.mkdir(exist_ok=True)
OUTPUT_FOLDER.mkdir(exist_ok=True)

app.config["MAX_CONTENT_LENGTH"] = 500 * 1024 * 1024  # 500 MB

ALLOWED_EXTENSIONS = {".mp4", ".mov", ".avi", ".mkv"}


def allowed_video(filename):
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Python video-processing backend is running."
    })


@app.route("/api/edit", methods=["POST"])
def edit_video():

    if "originalVideo" not in request.files:
        return jsonify({
            "status": "error",
            "message": "Please upload an original video."
        }), 400

    original = request.files["originalVideo"]

    if not original.filename:
        return jsonify({
            "status": "error",
            "message": "No video was selected."
        }), 400

    if not allowed_video(original.filename):
        return jsonify({
            "status": "error",
            "message": "Please upload a supported video file."
        }), 400

    # Give every upload a unique filename
    unique_id = uuid.uuid4().hex
    safe_name = secure_filename(original.filename)

    input_path = UPLOAD_FOLDER / f"{unique_id}_{safe_name}"
    output_name = f"enhanced_{unique_id}.mp4"
    output_path = OUTPUT_FOLDER / output_name

    original.save(input_path)

    try:
        # Basic video enhancement using FFmpeg
        command = [
            "ffmpeg",
            "-y",
            "-i", str(input_path),
            "-vf",
            "eq=contrast=1.05:brightness=0.02:saturation=1.1,"
            "scale=1280:-2",
            "-c:v", "libx264",
            "-preset", "veryfast",
            "-crf", "23",
            "-c:a", "aac",
            "-b:a", "128k",
            "-movflags", "+faststart",
            str(output_path)
        ]

        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=600
        )

        if result.returncode != 0:
            print("FFmpeg error:", result.stderr)

            return jsonify({
                "status": "error",
                "message": "Video processing failed. Please try another video."
            }), 500

        video_url = f"http://localhost:5000/outputs/{output_name}"

        return jsonify({
            "status": "success",
            "message": "Your video has been processed successfully.",
            "outputUrl": video_url,
            "videoUrl": video_url,
            "downloadUrl": video_url,
            "filename": output_name
        })

    except FileNotFoundError:
        return jsonify({
            "status": "error",
            "message": "FFmpeg was not found. Please install FFmpeg and add it to PATH."
        }), 500

    except subprocess.TimeoutExpired:
        return jsonify({
            "status": "error",
            "message": "Video processing took too long. Try a smaller video."
        }), 500

    except Exception as error:
        print("Server error:", str(error))

        return jsonify({
            "status": "error",
            "message": "An unexpected error occurred during processing."
        }), 500

    finally:
        # Remove the temporary original upload
        if input_path.exists():
            input_path.unlink()


@app.route("/outputs/<filename>", methods=["GET"])
def get_output(filename):
    return send_from_directory(
        OUTPUT_FOLDER,
        filename,
        as_attachment=False
    )


if __name__ == "__main__":
    print("Starting Python video-processing server...")
    app.run(host="0.0.0.0", port=5000, debug=True)
