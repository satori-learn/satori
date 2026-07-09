//! Satori Shared Core Utilities & Common Types
//!
//! This crate contains common types, error definitions, and utility structures
//! shared across all Satori backend micro-engines (`storage`, `knowledge-engine`,
//! `learning-engine`, `ai-engine`, `recommendation-engine`, and `api`).

/// Core error type across Satori engines.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SatoriError {
    /// A localized database or offline synchronization error.
    StorageError(String),
    /// An AI engine conversational processing or timeout error.
    AiError(String),
    /// A curriculum validation or content query error.
    KnowledgeError(String),
}

impl std::fmt::Display for SatoriError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::StorageError(msg) => write!(f, "Storage error: {msg}"),
            Self::AiError(msg) => write!(f, "AI engine error: {msg}"),
            Self::KnowledgeError(msg) => write!(f, "Knowledge engine error: {msg}"),
        }
    }
}

impl std::error::Error for SatoriError {}

/// Returns the core version string for Satori backend engines.
pub fn core_version() -> &'static str {
    env!("CARGO_PKG_VERSION")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_core_version() {
        assert_eq!(core_version(), "0.1.0");
    }

    #[test]
    fn test_error_display() {
        let err = SatoriError::StorageError("not found".into());
        assert_eq!(err.to_string(), "Storage error: not found");
    }
}
