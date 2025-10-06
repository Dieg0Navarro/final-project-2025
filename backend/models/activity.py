# in backend/models/activity.py
from pydantic import BaseModel
from datetime import datetime

class UserActivity(BaseModel):
    id_actividad: int
    id_usuario: int
    origen_ip: str
    # We can add more fields here as needed