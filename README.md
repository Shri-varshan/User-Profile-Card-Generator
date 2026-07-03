# Profile Card Generator

A small form-based app where users enter profile details and the backend returns a formatted profile card.

## Setup

1. Open a terminal in `d:\PROJECTS\profile-card-generator`
2. Create and activate a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
4. Start the server:
   ```powershell
   python app.py
   ```
5. Open `http://127.0.0.1:5001` in your browser.

## Usage

- Fill in name, bio, and image URL.
- Click **Generate Profile Card**.
- The backend receives the form data, renders a profile card, and returns it to the UI.
