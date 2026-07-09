//! Satori Recommendation Engine
//!
//! Recommends the next optimal Bitcoin learning topic or practical self-custody
//! exercise based on current confidence scores and completed concepts.

use learning_engine::LearnerProgress;
use shared::SatoriError;

/// Recommends the next concept ID for the learner.
pub fn recommend_next_topic(progress: &LearnerProgress) -> Result<String, SatoriError> {
    if progress.completed_concepts.is_empty() {
        return Ok("why_bitcoin_exists".to_string());
    }

    if !progress
        .completed_concepts
        .iter()
        .any(|c| c == "wallets_and_custody")
    {
        return Ok("wallets_and_custody".to_string());
    }

    Ok("recognizing_scams".to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_initial_recommendation() {
        let progress = LearnerProgress::new("user_1").expect("Should create progress");
        let next = recommend_next_topic(&progress).expect("Should recommend");
        assert_eq!(next, "why_bitcoin_exists");
    }

    #[test]
    fn test_subsequent_recommendation() {
        let mut progress = LearnerProgress::new("user_1").expect("Should create progress");
        progress.mark_completed("why_bitcoin_exists");
        let next = recommend_next_topic(&progress).expect("Should recommend");
        assert_eq!(next, "wallets_and_custody");
    }
}
