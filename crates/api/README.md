# `satori-api` 🌐

Core service handler layer connecting the Flutter mobile client (`apps/mobile`) with internal Rust micro-engines.

## Architecture Role
Orchestrates request flows between `ai-engine` (Ora), `knowledge-engine` (Curriculum), `learning-engine` (Progress tracking), `recommendation-engine` (Next step routing), and `storage` (Local SQLite/SQLite-compatible persistence).
