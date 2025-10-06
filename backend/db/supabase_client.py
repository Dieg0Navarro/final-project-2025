# in backend/db/supabase_client.py
import os
from supabase import create_client, Client
from dotenv import load_dotenv

# This line loads the SUPABASE_URL and SUPABASE_KEY from your .env file
load_dotenv()

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")

# Make sure the variables were loaded correctly
if not url or not key:
    raise ValueError("Supabase URL and Key must be set in the .env file")

supabase: Client = create_client(url, key)