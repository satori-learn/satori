# Contributing to Satori <div align="center">
  <img src="docs/assets/logo5.png" alt="Satori" width="240" />

  <br />
  <br />

Welcome to Satori! Thank you for your interest in contributing to the world's most trusted platform for learning Bitcoin through personalized, AI-powered education.

Satori exists to make high-quality Bitcoin education accessible to every person, regardless of language, location, or technical background. Unlike traditional technical open-source infrastructure projects, Satori reflects an educational platform where patience, clarity, empathy, and beginner-friendliness are our top priorities.

---

## Welcome
Whether you are writing Rust backend logic, designing Flutter mobile UI components, translating curriculum content, refining AI teacher prompts for Ora, or reporting a bug, your contribution directly removes barriers for complete beginners discovering Bitcoin.

## Development Philosophy
Every feature, line of code, and educational explanation added to Satori must adhere to our core product guiding principle:
> **If a feature does not improve learning, it should not be part of the product.**

We prioritize:
1. **Clarity over Complexity:** Code and user-facing copy should be intuitive and understandable.
2. **Offline Resilience:** Global South accessibility demands offline-first design and minimal network overhead.
3. **Multilingual Inclusivity:** Architecture must seamlessly accommodate global languages and cultures.

## Project Structure
Our monorepo is organized cleanly to support modular scaling:
```text
satori/
├── apps/               # Flutter mobile applications (iOS & Android)
├── crates/             # Rust core engine and backend microservices
├── content/            # Educational curriculum, translations, and Ora prompts
├── docs/               # System specifications and PRDs
├── scripts/            # Build automation and deployment helpers
└── tools/              # Testing and development utility tools
```

## Prerequisites
Before you begin, ensure your local environment has the following tools installed:
* **Rust Toolchain:** Latest stable channel (`rustup update stable`)
* **Flutter SDK:** Latest stable release channel
* **Just Command Runner:** Install via `cargo install just`
* **Git:** Version control system

## Local Setup
1. Fork the repository on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/satori.git
   cd satori
   ```
2. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/satori-learn/satori.git
   ```
3. Initialize environment configurations:
   ```bash
   cp .env.example .env
   ```
4. Verify your dependencies:
   ```bash
   just setup
   ```

## Coding Standards
* **Rust:** Code must pass `cargo fmt` and clean `cargo clippy -- -D warnings`.
* **Flutter/Dart:** Code must conform to `flutter format` and pass `flutter analyze` without warnings.
* **Documentation:** All public APIs, modules, and complex algorithms must include clear docstrings.

## Git Workflow
We follow a structured branching model to keep the main branch stable:
1. Create a descriptive branch from `main`:
   * Feature: `feat/offline-wallet-simulation`
   * Bug Fix: `fix/swahili-translation-layout`
   * Documentation: `docs/update-setup-guide`
2. Keep your branch synchronized with upstream `main`.

## Commit Convention
We strictly adhere to [Conventional Commits](https://www.conventionalcommits.org/) for automated changelog generation and clear revision history:
* `feat:` A new feature or learning capability
* `fix:` A bug fix
* `docs:` Documentation updates
* `style:` Formatting changes that do not affect code logic
* `refactor:` Code restructuring without changing behavior
* `test:` Adding or updating tests
* `chore:` Maintenance tasks or build configuration updates

Example: `feat(ora): add adaptive response delay for beginner prompts`

## Pull Requests
1. Push your branch to your remote fork.
2. Open a Pull Request against the `main` branch of the upstream repository.
3. Fill out the Pull Request Template thoroughly.
4. Ensure all GitHub Actions CI checks (formatting, linting, unit tests) pass successfully.
5. Request review from core maintainers.

## Reporting Bugs
If you encounter a bug, please check existing issues first. If none exist, create a new issue using our **Bug Report** template, providing:
* A clear, descriptive title
* Steps to reproduce the unexpected behavior
* Expected vs. actual results
* Screenshots or logs if applicable

## Suggesting Features
Have an idea that improves beginner understanding? Open an issue using the **Feature Request** template. Outline the problem the feature solves and how it aligns with our core educational principles.

## Documentation
Good documentation is as valuable as code. If you find gaps or confusing explanations in our guides, PRDs, or curriculum content, please submit a pull request improving them.

## Community
Join our community discussions on GitHub Discussions or our community channels to collaborate with fellow educators, developers, and translators. Remember to always follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Questions
If you have questions about the codebase or how to get started, open a thread in the **Q&A** section of GitHub Discussions or reach out to maintainers. We are here to help you succeed!
