from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    app_name: str = "DeepShield AI"
    environment: str = "development"
    api_v1_prefix: str = "/api/v1"
    secret_key: str = Field(default="change-me-in-production")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    database_url: str = "sqlite:///./deepshield.db"
    redis_url: str = "redis://redis:6379/0"
    upload_dir: Path = BASE_DIR / "storage" / "uploads"
    report_dir: Path = BASE_DIR / "storage" / "reports"
    max_upload_mb: int = 250
    allowed_image_types: set[str] = {"image/jpeg", "image/png"}
    allowed_video_types: set[str] = {"video/mp4", "video/quicktime", "video/x-msvideo"}
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    optional_s3_bucket: str | None = None

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_mb * 1024 * 1024


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    settings.report_dir.mkdir(parents=True, exist_ok=True)
    return settings
