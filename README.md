<div align="center">
  <img src="docs/assets/logo5.png" alt="Satori" width="240" />

  <br />
  <br />

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

  <p>
    <a href="CODE_OF_CONDUCT.md">Code of Conduct</a> •
    <a href="CONTRIBUTING.md">Contributing</a> •
    <a href="ROADMAP.md">Roadmap</a> •
    <a href="SECURITY.md">Security</a> •
    <a href="CHANGELOG.md">Changelog</a>
  </p>
</div>

---

Satori is an AI-powered, multilingual Bitcoin learning platform engineered to help complete beginners understand Bitcoin through personalized conversations, adaptive learning paths, practical education, and robust offline capabilities. Powered by our AI teacher **Ora**, Satori transforms Bitcoin education from passive reading into an interactive, empathetic conversation.

## 1. Core Architecture Principles
Satori is built as a mobile-first, offline-resilient platform structured around three core architectural engines:

* **Ora AI Teaching Engine:** A conversational AI guidance layer designed to adapt explanations to each learner's native language, technical confidence, cultural background, and learning pace.
* **Knowledge Engine & Offline Sync:** A localized, lightweight database and content synchronization engine that ensures continuous learning even under unreliable connectivity or expensive data constraints in emerging markets.
* **Bitcoin & Self-Custody Core:** Integrated practical education tools allowing users to safely interact with simulated wallets, understand private keys, and explore Bitcoin transactions without financial risk.

For structural specs and product requirements, see the documentation in `docs/`:
* 📄 [Product Requirements Document (PRD)](docs/PRD.md)

## 2. Key Features & Tech Stack

### Features
* **Personalized AI Teaching:** Interactive 1-on-1 conversations guided by Ora, breaking down complex concepts simply.
* **Multilingual Accessibility:** Native support for global languages to break down traditional English-first educational barriers.
* **Offline-First Capability:** Seamless local caching and syncing so learners in the Global South never lose progress due to network dropouts.
* **Interactive Self-Custody Practice:** Safe, simulated wallet environments to learn seed phrases and transaction verification hands-on.
* **Scam Recognition Training:** Practical exercises designed to protect beginners from common speculation and fraud.

### Technology Stack
* **Frontend Client:** Flutter, Dart (Mobile-first iOS & Android)
* **Backend & Core Systems:** Rust (High-performance knowledge engine and learning state management)
* **AI & NLP Pipeline:** Ora Conversational Engine
* **Development Tooling:** Justfile, Docker

## 3. Directory Structure
```text
satori/
├── apps/               # Mobile client applications (Flutter)
├── crates/             # Rust backend workspaces & core engines
├── content/            # Multilingual curriculum & knowledge base
├── docs/               # Technical specifications & PRD documentation
├── scripts/            # Automation & build helper scripts
└── tools/              # Internal development & testing utilities
```

## 4. Local Development & Setup
Satori uses `just` as a unified build and execution command runner. Ensure you have the tool runner installed:

```bash
cargo install just
```

### Step 1: Copy Environment Configuration
Create your local `.env` configuration file from the template (when available):
```bash
cp .env.example .env
```

### Step 2: Workspace Setup
Verify your Flutter and Rust toolchains:
```bash
just setup
```

## 5. Testing Suite (Crucial Verification)
Open-source contributions must pass the comprehensive verification suite.

### Running Backend Tests (Rust)
```bash
just test-backend
```

### Running Frontend Tests (Flutter)
```bash
just test-frontend
```

## 6. Security
If you discover a security vulnerability, please do not open a public issue. Follow the guidelines in [SECURITY.md](SECURITY.md) or contact `security@satori.dev` directly.

## 7. License
Satori is released under the [MIT License](LICENSE).
