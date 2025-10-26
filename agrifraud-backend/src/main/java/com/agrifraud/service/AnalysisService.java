package com.agrifraud.service;

import com.agrifraud.entity.Analysis;
import com.agrifraud.entity.User;
import com.agrifraud.repository.AnalysisRepository;
import com.agrifraud.ai.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.CompletableFuture;

@Service
public class AnalysisService {
    @Autowired
    private AnalysisRepository analysisRepository;

    @Autowired
    private AIService aiService;

    @Autowired
    private AlertService alertService;

    public Analysis saveAnalysis(Analysis analysis) {
        return analysisRepository.save(analysis);
    }

    public List<Analysis> getUserAnalyses(User user) {
        return analysisRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public List<Analysis> getPendingAnalyses() {
        return analysisRepository.findByStatusOrderByCreatedAtAsc(Analysis.AnalysisStatus.PENDING);
    }

    public List<Analysis> getHighRiskAnalyses() {
        return analysisRepository.findByRiskLevelOrderByCreatedAtDesc(Analysis.RiskLevel.HIGH);
    }

    public List<Analysis> getCriticalRiskAnalyses() {
        return analysisRepository.findByRiskLevelOrderByCreatedAtDesc(Analysis.RiskLevel.CRITICAL);
    }

    public Analysis getAnalysisById(Long id) {
        return analysisRepository.findById(id).orElse(null);
    }

    @Async
    public CompletableFuture<Analysis> processAnalysisAsync(Analysis analysis) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                analysis.setStatus(Analysis.AnalysisStatus.PROCESSING);
                analysisRepository.save(analysis);

                // Perform AI analysis
                Analysis analyzed = aiService.analyzeContent(analysis);
                analyzed.setCompletedAt(LocalDateTime.now());
                Analysis savedAnalysis = analysisRepository.save(analyzed);

                // Create alert if high risk
                if (analyzed.getRiskLevel() == Analysis.RiskLevel.HIGH || 
                    analyzed.getRiskLevel() == Analysis.RiskLevel.CRITICAL) {
                    alertService.createAlertForAnalysis(savedAnalysis);
                }

                return savedAnalysis;
            } catch (Exception e) {
                analysis.setStatus(Analysis.AnalysisStatus.FAILED);
                analysisRepository.save(analysis);
                throw new RuntimeException("Analysis processing failed", e);
            }
        });
    }

    public Long getTotalAnalysisCount() {
        return analysisRepository.count();
    }

    public Long getPendingAnalysisCount() {
        return analysisRepository.countByStatus(Analysis.AnalysisStatus.PENDING);
    }

    public Long getHighRiskAnalysisCount() {
        List<Analysis> highRisk = analysisRepository.findByRiskLevelOrderByCreatedAtDesc(Analysis.RiskLevel.HIGH);
        List<Analysis> criticalRisk = analysisRepository.findByRiskLevelOrderByCreatedAtDesc(Analysis.RiskLevel.CRITICAL);
        return (long) (highRisk.size() + criticalRisk.size());
    }
}
