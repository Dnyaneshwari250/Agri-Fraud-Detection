package com.agrifraud.service;

import com.agrifraud.dto.DashboardStats;
import com.agrifraud.entity.Analysis;
import com.agrifraud.repository.AnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {
    @Autowired
    private AnalysisRepository analysisRepository;

    @Autowired
    private AnalysisService analysisService;

    @Autowired
    private AlertService alertService;

    public DashboardStats getDashboardStats() {
        Long totalAnalyses = analysisService.getTotalAnalysisCount();
        Long pendingAnalyses = analysisService.getPendingAnalysisCount();
        Long highRiskAnalyses = analysisService.getHighRiskAnalysisCount();
        Long activeAlerts = alertService.getActiveAlertCount();

        Map<String, Long> riskDistribution = getRiskDistribution();
        Map<String, Long> platformDistribution = getPlatformDistribution();

        return new DashboardStats(
                totalAnalyses,
                pendingAnalyses,
                highRiskAnalyses,
                activeAlerts,
                riskDistribution,
                platformDistribution
        );
    }

    private Map<String, Long> getRiskDistribution() {
        Map<String, Long> distribution = new HashMap<>();
        List<Object[]> results = analysisRepository.countAnalysesByRiskLevel();
        
        for (Object[] result : results) {
            Analysis.RiskLevel riskLevel = (Analysis.RiskLevel) result[0];
            Long count = (Long) result[1];
            distribution.put(riskLevel.toString(), count);
        }
        
        // Ensure all risk levels are present
        for (Analysis.RiskLevel level : Analysis.RiskLevel.values()) {
            distribution.putIfAbsent(level.toString(), 0L);
        }
        
        return distribution;
    }

    private Map<String, Long> getPlatformDistribution() {
        // Mock platform distribution for now
        Map<String, Long> distribution = new HashMap<>();
        distribution.put("Facebook", 25L);
        distribution.put("Twitter", 15L);
        distribution.put("Instagram", 20L);
        distribution.put("Website", 30L);
        distribution.put("Marketplace", 10L);
        return distribution;
    }
}
