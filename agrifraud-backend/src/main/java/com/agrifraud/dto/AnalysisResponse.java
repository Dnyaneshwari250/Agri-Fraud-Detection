package com.agrifraud.dto;

import com.agrifraud.entity.Analysis;

import java.time.LocalDateTime;
import java.util.List;

public class AnalysisResponse {
    private Long id;
    private Analysis.AnalysisType type;
    private String originalFilename;
    private String contentUrl;
    private Analysis.AnalysisStatus status;
    private Analysis.RiskLevel riskLevel;
    private Integer fraudScore;
    private String platform;
    private List<String> detectedIssues;
    private Double aiConfidence;
    private LocalDateTime createdAt;
    private LocalDateTime completedAt;

    // Default constructor
    public AnalysisResponse() {}

    public AnalysisResponse(Long id, Analysis.AnalysisType type, String originalFilename, 
                          String contentUrl, Analysis.AnalysisStatus status, Analysis.RiskLevel riskLevel,
                          Integer fraudScore, String platform, List<String> detectedIssues, 
                          Double aiConfidence, LocalDateTime createdAt, LocalDateTime completedAt) {
        this.id = id;
        this.type = type;
        this.originalFilename = originalFilename;
        this.contentUrl = contentUrl;
        this.status = status;
        this.riskLevel = riskLevel;
        this.fraudScore = fraudScore;
        this.platform = platform;
        this.detectedIssues = detectedIssues;
        this.aiConfidence = aiConfidence;
        this.createdAt = createdAt;
        this.completedAt = completedAt;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Analysis.AnalysisType getType() { return type; }
    public void setType(Analysis.AnalysisType type) { this.type = type; }

    public String getOriginalFilename() { return originalFilename; }
    public void setOriginalFilename(String originalFilename) { this.originalFilename = originalFilename; }

    public String getContentUrl() { return contentUrl; }
    public void setContentUrl(String contentUrl) { this.contentUrl = contentUrl; }

    public Analysis.AnalysisStatus getStatus() { return status; }
    public void setStatus(Analysis.AnalysisStatus status) { this.status = status; }

    public Analysis.RiskLevel getRiskLevel() { return riskLevel; }
    public void setRiskLevel(Analysis.RiskLevel riskLevel) { this.riskLevel = riskLevel; }

    public Integer getFraudScore() { return fraudScore; }
    public void setFraudScore(Integer fraudScore) { this.fraudScore = fraudScore; }

    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }

    public List<String> getDetectedIssues() { return detectedIssues; }
    public void setDetectedIssues(List<String> detectedIssues) { this.detectedIssues = detectedIssues; }

    public Double getAiConfidence() { return aiConfidence; }
    public void setAiConfidence(Double aiConfidence) { this.aiConfidence = aiConfidence; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
}
