import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    service_name = os.getenv("AI_SERVICE_NAME", "Smart CRM AI Service")
    version = os.getenv("AI_SERVICE_VERSION", "1.0.0")


settings = Settings()
