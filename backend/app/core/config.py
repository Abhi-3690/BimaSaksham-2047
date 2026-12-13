from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "BimaSaksham 2047"
    environment: str = "development"
    database_url: str = "sqlite:///./bimasaksham.db"
    frontend_origin: str = "http://localhost:5173"
    openai_api_key: str | None = None
    openai_model: str | None = None

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
