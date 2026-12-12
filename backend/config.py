"""Configuration centralisée du backend.

Utilise Pydantic Settings pour permettre la surcharge par variables
d'environnement (préfixe ``PYEXPERT_``).

Exemples :
    PYEXPERT_OLLAMA_MODEL=llama3.1:8b python -m backend.main
    PYEXPERT_LOG_LEVEL=DEBUG python -m backend.main
    PYEXPERT_PORT=9000 python -m backend.main
"""
from __future__ import annotations

from pathlib import Path
from typing import Literal

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


PROJECT_ROOT = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="PYEXPERT_",
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # --- Chemins ---
    docs_dir: Path = PROJECT_ROOT / "docs-sources" / "python"
    chroma_dir: Path = PROJECT_ROOT / "chroma_db"

    # --- Index vectoriel ---
    # Identifiant historique conservé pour les installations existantes ; corpus multiversion.
    collection_name: str = "python_docs_3_14"
    embedding_model: str = "sentence-transformers/all-MiniLM-L6-v2"

    # --- Chunking (utilisé par scripts/build_index.py) ---
    chunk_size: int = 2000
    chunk_overlap: int = 300
    min_chunk_size: int = 200

    # --- LLM provider sélectionné ---
    # "ollama" = local, autonome.
    # "deepseek" = API DeepSeek (qualité + vitesse, payant ~0.0008$/question).
    llm_provider: Literal["ollama", "deepseek"] = "ollama"

    # --- Provider Ollama ---
    ollama_model: str = "qwen2.5-coder:7b"
    ollama_url: str = "http://localhost:11434/api/generate"
    ollama_keep_alive: str = "30m"
    ollama_temperature: float = 0.2
    ollama_timeout_s: int = 300

    # --- Provider DeepSeek ---
    # Modèles disponibles :
    #   - "deepseek-chat" : V4-Flash non-thinking (recommandé par défaut)
    #   - "deepseek-reasoner" : V4-Flash thinking (raisonne, plus lent)
    #   - "deepseek-v4-pro" : qualité max (~5x plus cher)
    deepseek_api_key: SecretStr | None = None
    deepseek_model: str = "deepseek-chat"  # modèle "Flash" par défaut
    deepseek_reasoner_model: str = "deepseek-reasoner"  # pour l'auto-routing
    deepseek_url: str = "https://api.deepseek.com/v1/chat/completions"
    deepseek_temperature: float = 0.2
    deepseek_timeout_s: int = 120

    # --- Auto-routing (questions complexes → reasoner, simples → flash) ---
    enable_auto_routing: bool = False
    complexity_threshold: float = 0.4  # 0..1, au-dessus = reasoner

    # --- Retrieval ---
    top_k: int = 10
    # Expansion "small-to-big" : nombre de fichiers distincts (les mieux classés)
    # dont on injecte tout le contenu derrière leur meilleur chunk. Donne au LLM
    # la page de doc entière plutôt que des fragments épars.
    expand_top_files: int = 3
    # Un fichier n'est injecté en entier que s'il tient dans ce budget (chars).
    # Au-delà, on ne garde que ses 2 meilleurs chunks.
    file_expansion_budget: int = 12_000
    # À l'expansion, privilégier les fichiers qui contiennent des blocs de code
    # (hors le top hit, toujours étendu). Pour un tuteur dev, l'utilisateur veut
    # presque toujours voir du code, pas seulement des pages de survol.
    expand_prefer_code: bool = True

    # --- Serveur ---
    host: str = "127.0.0.1"
    port: int = 8000
    cors_origins: list[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]

    # --- Sandbox d'exécution Python ---
    sandbox_timeout_s: float = 10.0
    sandbox_max_output_kb: int = 8

    # --- Logs ---
    log_level: str = "INFO"


settings = Settings()
