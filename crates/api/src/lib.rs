//! Satori Backend API Server Abstraction
//!
//! Connects the Flutter mobile client to the Rust backend engines (`ai-engine`,
//! `knowledge-engine`, `learning-engine`, `recommendation-engine`, and `storage`).

use ai_engine::{OraEngine, OraPrompt, OraResponse};
use knowledge_engine::KnowledgeEngine;
use learning_engine::LearnerProgress;
use shared::SatoriError;

/// Core service handler bridging mobile requests to internal Rust engines.
#[derive(Debug, Default)]
pub struct ApiService {
    ora: OraEngine,
    knowledge: KnowledgeEngine,
}

impl ApiService {
    /// Initialize a new API service instance.
    pub fn new(mock_ai: bool) -> Self {
        Self {
            ora: OraEngine::new(mock_ai),
            knowledge: KnowledgeEngine::new(),
        }
    }

    /// Process a conversational chat request for a learner.
    pub fn handle_chat(&self, language: &str, query: &str) -> Result<OraResponse, SatoriError> {
        let prompt = OraPrompt {
            language: language.to_string(),
            user_query: query.to_string(),
        };
        self.ora.generate_response(&prompt)
    }

    /// Retrieve recommended next topic based on learner progression.
    pub fn get_recommendation(&self, progress: &LearnerProgress) -> Result<String, SatoriError> {
        recommendation_engine::recommend_next_topic(progress)
    }

    /// Access the underlying knowledge base.
    pub fn knowledge_engine_mut(&mut self) -> &mut KnowledgeEngine {
        &mut self.knowledge
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_api_chat_handling() {
        let api = ApiService::new(true);
        let response = api
            .handle_chat("en", "Why Bitcoin?")
            .expect("Should process chat");
        assert!(response.explanation.contains("Why Bitcoin?"));
    }

    #[test]
    fn test_api_recommendation() {
        let api = ApiService::new(true);
        let progress = LearnerProgress::new("test_user").expect("Should create progress");
        let topic = api
            .get_recommendation(&progress)
            .expect("Should get recommendation");
        assert_eq!(topic, "why_bitcoin_exists");
    }
}
