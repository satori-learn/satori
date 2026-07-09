//! Satori Knowledge Engine
//!
//! Manages structured Bitcoin concepts, multi-language curriculum queries,
//! analogies, and practical self-custody definitions.

use shared::SatoriError;

/// A structured concept within the Bitcoin educational curriculum.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Concept {
    /// Unique concept identifier (e.g., "private_key", "self_custody").
    pub id: String,
    /// Beginner-friendly title in the learner's language.
    pub title: String,
    /// Simplified non-technical explanation.
    pub explanation: String,
}

/// Knowledge engine indexer and retrieval manager.
#[derive(Debug, Default)]
pub struct KnowledgeEngine {
    concepts: Vec<Concept>,
}

impl KnowledgeEngine {
    /// Create a new knowledge engine instance.
    pub fn new() -> Self {
        Self {
            concepts: Vec::new(),
        }
    }

    /// Register a new concept into the knowledge base.
    pub fn add_concept(&mut self, concept: Concept) -> Result<(), SatoriError> {
        if concept.id.is_empty() || concept.title.is_empty() {
            return Err(SatoriError::KnowledgeError(
                "Concept ID and Title cannot be empty".into(),
            ));
        }
        self.concepts.push(concept);
        Ok(())
    }

    /// Retrieve a concept by ID.
    pub fn get_concept(&self, id: &str) -> Option<&Concept> {
        self.concepts.iter().find(|c| c.id == id)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_add_and_retrieve_concept() {
        let mut engine = KnowledgeEngine::new();
        let concept = Concept {
            id: "self_custody".into(),
            title: "Self Custody".into(),
            explanation: "Holding your own Bitcoin keys without a bank or exchange.".into(),
        };
        engine
            .add_concept(concept.clone())
            .expect("Should add concept");
        assert_eq!(engine.get_concept("self_custody"), Some(&concept));
    }

    #[test]
    fn test_invalid_concept_error() {
        let mut engine = KnowledgeEngine::new();
        let concept = Concept {
            id: "".into(),
            title: "Empty".into(),
            explanation: "Invalid".into(),
        };
        assert!(matches!(
            engine.add_concept(concept),
            Err(SatoriError::KnowledgeError(_))
        ));
    }
}
