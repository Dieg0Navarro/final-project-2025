# in backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware # Import the CORS middleware
from db.supabase_client import supabase

app = FastAPI()

# Define the list of origins that are allowed to make requests
# For development, this is your frontend's address
origins = [
    "http://localhost:3000",
]

# Add the CORS middleware to your application
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Allows specified origins
    allow_credentials=True, # Allows cookies to be included in requests
    allow_methods=["*"],    # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],    # Allows all headers
)

@app.get("/")
def read_root():
    return {"Status": "API is running"}

# This endpoint will now be accessible from your frontend
@app.get("/api/users")
def get_users():
    response = supabase.table('usuarios').select("*").execute()
    return response.data