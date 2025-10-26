package com.agrifraud.ai;

import com.agrifraud.entity.Analysis;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
public class AIService {
    private static final Logger logger = LoggerFactory.getLogger(AIService.class);
    private final Random random = new Random();

    public Analysis analyzeContent(Analysis analysis) {
        logger.info("Starting AI analysis for content type: {}", analysis.getType());
        
        try {
            // Simulate AI processing time
            Thread.sleep(2000 + random.nextInt(3000));
            
            // Mock AI analysis results
            int fraudScore = calculateFraudScore(analysis);
            Analysis.RiskLevel riskLevel = determineRiskLevel(fraudScore);
            List<String> detectedIssues = detectFraudPatterns(analysis);
            String platform = detectPlatform(analysis);
            double aiConfidence = 0.7 + random.nextDouble() * 0.3; // 70-100% confidence

            analysis.setFraudScore(fraudScore);
            analysis.setRiskLevel(riskLevel);
            analysis.setDetectedIssues(detectedIssues);
            analysis.setPlatform(platform);
            analysis.setAiConfidence(aiConfidence);
            analysis.setStatus(Analysis.AnalysisStatus.COMPLETED);
            
            logger.info("AI analysis completed - Score: {}, Risk: {}", fraudScore, riskLevel);
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            analysis.setStatus(Analysis.AnalysisStatus.FAILED);
            logger.error("AI analysis interrupted", e);
        } catch (Exception e) {
            analysis.setStatus(Analysis.AnalysisStatus.FAILED);
            logger.error("AI analysis failed", e);
        }
        
        return analysis;
    }

    private int calculateFraudScore(Analysis analysis) {
        int baseScore = random.nextInt(40);
        
        // Add score based on content type
        switch (analysis.getType()) {
            case SCREENSHOT:
                baseScore += 20;
                break;
            case URL:
                baseScore += 15;
                break;
            case SOCIAL_MEDIA:
                baseScore += 25;
                break;
        }
        
        // Add random variation
        baseScore += random.nextInt(20);
        
        return Math.min(baseScore, 100);
    }

    private Analysis.RiskLevel determineRiskLevel(int fraudScore) {
        if (fraudScore >= 80) return Analysis.RiskLevel.CRITICAL;
        if (fraudScore >= 60) return Analysis.RiskLevel.HIGH;
        if (fraudScore >= 40) return Analysis.RiskLevel.MEDIUM;
        return Analysis.RiskLevel.LOW;
    }

    private List<String> detectFraudPatterns(Analysis analysis) {
        // Mock fraud pattern detection
        List<String> commonPatterns = Arrays.asList(
            "Suspicious pricing - too good to be true",
            "Unrealistic yield claims",
            "Fake customer testimonials",
            "Missing contact information",
            "Pressure tactics in advertisement",
            "Unverified seller credentials",
            "Inconsistent product images",
            "Grammatical errors in description"
        );
        
        int numIssues = 1 + random.nextInt(3);
        String[] selectedIssues = new String[numIssues];
        
        for (int i = 0; i < numIssues; i++) {
            selectedIssues[i] = commonPatterns.get(random.nextInt(commonPatterns.size()));
        }
        
        return Arrays.asList(selectedIssues);
    }

    private String detectPlatform(Analysis analysis) {
        String[] platforms = {"Facebook", "Twitter", "Instagram", "Website", "Marketplace", "WhatsApp"};
        return platforms[random.nextInt(platforms.length)];
    }
}
