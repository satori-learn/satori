# Satori GitHub Community Setup Guide 🛠️

This document outlines the required configuration for **GitHub Labels**, **GitHub Projects**, and **GitHub Discussions** to maintain open-source standards consistent with major ecosystem projects like BDK, LDK, and LND.

---

## 1. GitHub Labels 🏷️

Create the following standardized labels in the repository (**Settings** -> **Labels**) to categorize issues and pull requests efficiently:

| Label Name | Description | Color Recommendation |
| :--- | :--- | :--- |
| `good first issue` | Good for newcomers learning the codebase or educational content | `#7057ff` (Purple) |
| `help wanted` | Extra attention needed from community contributors | `#008672` (Green) |
| `bug` | Something isn't working as expected | `#d73a4a` (Red) |
| `enhancement` | New feature, UI improvement, or curriculum addition | `#a2eeef` (Light Blue) |
| `documentation` | Improvements or additions to documentation or translations | `#0075ca` (Blue) |
| `flutter` | Mobile frontend client (iOS & Android UI/UX) | `#02569B` (Flutter Blue) |
| `rust` | Backend logic, core engine, or database synchronization | `#dea584` (Rust Orange) |
| `backend` | API server, state storage, or background worker tasks | `#bfdadc` (Teal) |
| `frontend` | User-facing mobile presentation layer | `#f9d0c4` (Peach) |
| `ora` | AI conversational teaching engine and prompt refinement | `#e99695` (Pink) |
| `knowledge` | Curriculum content, modules, and offline database schema | `#c5def5` (Sky Blue) |
| `learning` | Pedagogy, beginner clarity, and conceptual simplification | `#fbca04` (Yellow) |
| `discussion` | Open debate or collaborative exploration of an idea | `#d4c5f9` (Lavender) |

---

## 2. GitHub Project Board 📊

Create an automated GitHub Project (Kanban view) named **Satori Development Roadmap** with the following progression columns:

1. **Ideas:** Initial concepts or proposals submitted by educators and developers before triage.
2. **Backlog:** Triaged and approved tasks waiting to be prioritized for sprint planning.
3. **Ready:** Clear, well-defined issues ready for contributors to assign and work on.
4. **In Progress:** Actively assigned tasks being implemented by contributors.
5. **Review:** Open Pull Requests undergoing CI checks and maintainer review.
6. **Done:** Successfully merged pull requests and completed milestones.

---

## 3. GitHub Discussions 💬

Enable **Discussions** in repository settings (**Settings** -> **General** -> **Features** -> Check **Discussions**) and configure the following categories:

* **📣 Announcements:** Official updates, milestone releases, and roadmap announcements from core maintainers.
* **💡 Ideas:** Brainstorming new educational features, curriculum pathways, or UX enhancements.
* **🙏 Q&A:** Ask questions about setting up local environments, understanding codebase architecture, or explaining Bitcoin concepts.
* **🙌 Show and Tell:** Share screenshots, custom translations, community educator experiences, or demos built on Satori.
* **💬 General:** Open space for casual conversations and community networking.
