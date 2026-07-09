//! Satori Learning Engine
//!
//! Tracks learner progression through adaptive pathways, managing quiz outcomes,
//! self-custody practice state, and confidence scores.

use shared::SatoriError;

/// Learner progression state.
#[derive(Debug, Clone, PartialEq)]
pub struct LearnerProgress {
    /// Unique learner profile ID.
    pub learner_id: String,
    /// Current confidence score (from 0.0 to 1.0).
    pub confidence_score: f32,
    /// List of completed concept IDs.
    pub completed_concepts: Vec<String>,
}

impl LearnerProgress {
    /// Initialize a new progress tracker for a learner.
    pub fn new(learner_id: &str) -> Result<Self, SatoriError> {
        if learner_id.is_empty() {
            return Err(SatoriError::KnowledgeError(
                "Learner ID cannot be empty".into(),
            ));
        }
        Ok(Self {
            learner_id: learner_id.to_string(),
            confidence_score: 0.1,
            completed_concepts: Vec::new(),
        })
    }

    /// Mark a concept as completed and boost learner confidence.
    pub fn mark_completed(&mut self, concept_id: &str) {
        if !self.completed_concepts.iter().any(|c| c == concept_id) {
            self.completed_concepts.push(concept_id.to_string());
            self.confidence_score = (self.confidence_score + 0.15).min(1.0);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_progress_completion() {
        let mut progress = LearnerProgress::new("learner_1").expect("Should create progress");
        assert_eq!(progress.confidence_score, 0.1);
        progress.mark_completed("why_bitcoin_exists");
        assert!(progress.confidence_score > 0.1);
        assert_eq!(progress.completed_concepts.len(), 1);
    }
}
