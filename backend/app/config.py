"""
SHEESHAM FURNS - Application Configuration
Loads settings from environment variables
"""
from functools import lru_cache
from typing import List
from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from .env file"""
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )
    
    # === Supabase ===
    SUPABASE_URL: str = Field(..., description="Supabase project URL")
    SUPABASE_SERVICE_KEY: str = Field(..., description="Supabase service role key (secret)")
    SUPABASE_ANON_KEY: str = Field(..., description="Supabase anon key (public)")
    SUPABASE_STORAGE_BUCKET: str = Field(default="sheesham-images")
    SUPABASE_JWT_SECRET: str = Field(default="", description="JWT secret for admin auth")
    
    # === Application ===
    APP_NAME: str = Field(default="Sheesham Furns API")
    APP_VERSION: str = Field(default="1.0.0")
    ENVIRONMENT: str = Field(default="development")
    DEBUG: bool = Field(default=True)
    
    # === CORS ===
    CORS_ORIGINS: str = Field(default="http://localhost:3000")
    
    # === Email ===
    RESEND_API_KEY: str = Field(default="")
    ADMIN_EMAIL: str = Field(default="sheeshamfurns@gmail.com")
    
    # === WhatsApp ===
    WHATSAPP_NUMBER: str = Field(default="+923700476836")
    
    @property
    def cors_origins_list(self) -> List[str]:
        """Parse comma-separated CORS origins into a list"""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]
    
    @property
    def is_production(self) -> bool:
        return self.ENVIRONMENT.lower() == "production"


@lru_cache
def get_settings() -> Settings:
    """Get cached settings instance"""
    return Settings()


# Global settings instance
settings = get_settings()