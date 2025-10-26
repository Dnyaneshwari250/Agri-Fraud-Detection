package com.agrifraud.dto;

import java.util.Map;

public class DashboardStats {
    private Long totalAnalyses;
    private Long pendingAnalyses;
    private Long highRiskAnalyses;
    private Long activeAlerts;
    private Map<String, Long> riskDistribution;
    private Map<String, Long> platformDistribution;

    // Default constructor
    public DashboardStats() {}

    public DashboardStats(Long totalAnalyses, Long pendingAnalyses, Long highRiskAnalyses, 
                         Long activeAlerts, Map<String, Long> riskDistribution, 
                         Map<String, Long> platformDistribution) {
        this.totalAnalyses = totalAnalyses;
        this.pendingAnalyses = pendingAnalyses;
        this.highRiskAnalyses = highRiskAnalyses;
        this.activeAlerts = activeAlerts;
        this.riskDistribution = riskDistribution;
        this.platformDistribution = platformDistribution;
    }

    // Getters and Setters
    public Long getTotalAnalyses() { return totalAnalyses; }
    public void setTotalAnalyses(Long totalAnalyses) { this.totalAnalyses = totalAnalyses; }

    public Long getPendingAnalyses() { return pendingAnalyses; }
    public void setPendingAnalyses(Long pendingAnalyses) { this.pendingAnalyses = pendingAnalyses; }

    public Long getHighRiskAnalyses() { return highRiskAnalyses; }
    public void setHighRiskAnalyses(Long highRiskAnalyses) { this.highRiskAnalyses = highRiskAnalyses; }

    public Long getActiveAlerts() { return activeAlerts; }
    public void setActiveAlerts(Long activeAlerts) { this.activeAlerts = activeAlerts; }

    public Map<String, Long> getRiskDistribution() { return riskDistribution; }
    public void setRiskDistribution(Map<String, Long> riskDistribution) { this.riskDistribution = riskDistribution; }

    public Map<String, Long> getPlatformDistribution() { return platformDistribution; }
    public void setPlatformDistribution(Map<String, Long> platformDistribution) { this.platformDistribution = platformDistribution; }
}
