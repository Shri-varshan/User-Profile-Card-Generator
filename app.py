from flask import Flask, request, jsonify, render_template

app = Flask(__name__, static_folder="static", template_folder="templates")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/profile", methods=["POST"])
def create_profile():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("imageUrl", "").strip()

    if not name or not bio or not image_url:
        return jsonify({"error": "Name, bio, and image URL are required."}), 400

    card_html = render_template(
        "profile_card_snippet.html",
        name=name,
        bio=bio,
        image_url=image_url,
    )

    return jsonify({"cardHtml": card_html})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
