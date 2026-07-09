# ==============================================================================
# Satori Unified Justfile Command Runner
# ==============================================================================

# List all available commands
default:
    @just --list

# Setup workspace environment and copy configuration template if not present
setup:
    @echo "🌸 Setting up Satori development workspace..."
    @if [ ! -f .env ]; then cp .env.example .env && echo "Created .env from .env.example"; fi
    @echo "Checking Rust and Flutter toolchains..."
    @cargo --version
    @flutter --version
    @echo "✅ Workspace setup complete!"

# ==============================================================================
# Backend Recipes (Rust Workspaces)
# ==============================================================================

# Format all Rust backend code using standard cargo fmt
fmt-backend:
    @echo "🦀 Formatting Rust backend codebase..."
    cargo fmt --all

# Lint all Rust backend code using cargo clippy
lint-backend:
    @echo "🔍 Linting Rust backend codebase with clippy..."
    cargo clippy --workspace --all-targets -- -D warnings

# Run all unit and integration tests across all Rust crates
test-backend:
    @echo "🧪 Running Rust backend verification test suite..."
    cargo test --workspace --all-targets

# Build all Rust backend workspaces
build-backend:
    @echo "🔨 Building Rust backend workspaces..."
    cargo build --workspace

# ==============================================================================
# Frontend Recipes (Flutter Client App)
# ==============================================================================

# Fetch packages for Flutter mobile client
get-frontend:
    @echo "📱 Fetching dependencies for Flutter mobile client..."
    cd apps/mobile && flutter pub get

# Format all Dart code in the Flutter application
fmt-frontend:
    @echo "🎨 Formatting Dart frontend code..."
    cd apps/mobile && dart format .

# Analyze Flutter frontend using flutter analyze linter
lint-frontend:
    @echo "🔍 Running Flutter static analysis..."
    cd apps/mobile && flutter analyze

# Run unit and widget test suite for Flutter application
test-frontend: get-frontend
    @echo "🧪 Running Flutter verification test suite..."
    cd apps/mobile && flutter test

# ==============================================================================
# Unified Verification Recipes
# ==============================================================================

# Run all formatting across backend and frontend
fmt: fmt-backend fmt-frontend

# Run all lint checks across backend and frontend
lint: lint-backend lint-frontend

# Run the entire workspace test suite (Rust & Flutter)
test: test-backend test-frontend
