//! Satori Offline Storage & Local Database Abstraction Layer
//!
//! Provides localized storage primitives and sync tracking so that learners
//! in intermittent connectivity environments never lose learning state.

use shared::SatoriError;

/// In-memory abstraction for local learning progression and offline cache.
#[derive(Debug, Default)]
pub struct LocalStorage {
    cache_path: String,
}

impl LocalStorage {
    /// Initialize a new local storage instance at the specified path.
    pub fn new(path: &str) -> Result<Self, SatoriError> {
        if path.is_empty() {
            return Err(SatoriError::StorageError("Path cannot be empty".into()));
        }
        Ok(Self {
            cache_path: path.to_string(),
        })
    }

    /// Returns the active storage cache path.
    pub fn cache_path(&self) -> &str {
        &self.cache_path
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_storage_creation() {
        let storage = LocalStorage::new("./test.db").expect("Should create storage");
        assert_eq!(storage.cache_path(), "./test.db");
    }

    #[test]
    fn test_empty_path_error() {
        let result = LocalStorage::new("");
        assert!(matches!(result, Err(SatoriError::StorageError(_))));
    }
}
