package com.agrifraud.service;

import com.agrifraud.entity.Alert;
import com.agrifraud.entity.Analysis;
import com.agrifraud.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {
    @Autowired
    private AlertRepository alertRepository;

    public Alert createAlertForAnalysis(Analysis analysis) {
        String message = generateAlertMessage(analysis);
        Alert.AlertSeverity severity = determineAlertSeverity(analysis.getRiskLevel());
        
        Alert alert = new Alert(analysis, severity, message);
        return alertRepository.save(alert);
    }

    public List<Alert> getActiveAlerts() {
        return alertRepository.findByResolvedFalseOrderByCreatedAtDesc();
    }

    public List<Alert> getResolvedAlerts() {
        return alertRepository.findByResolvedTrueOrderByCreatedAtDesc();
    }

    public List<Alert> getAlertsBySeverity(Alert.AlertSeverity severity) {
        return alertRepository.findBySeverityOrderByCreatedAtDesc(severity);
    }

    public Alert resolveAlert(Long alertId) {
        Alert alert = alertRepository.findById(alertId)
                .orElseThrow(() -> new RuntimeException("Alert not found with id: " + alertId));
        alert.setResolved(true);
        return alertRepository.save(alert);
    }

    public Long getActiveAlertCount() {
        return alertRepository.countByResolvedFalse();
    }

    private String generateAlertMessage(Analysis analysis) {
        return String.format("High-risk fraud detected in %s analysis. Fraud Score: %d%%. Issues: %s",
                analysis.getType().toString().toLowerCase(),
                analysis.getFraudScore(),
                String.join(", ", analysis.getDetectedIssues()));
    }

    private Alert.AlertSeverity determineAlertSeverity(Analysis.RiskLevel riskLevel) {
        switch (riskLevel) {
            case CRITICAL:
                return Alert.AlertSeverity.CRITICAL;
            case HIGH:
                return Alert.AlertSeverity.WARNING;
            case MEDIUM:
            case LOW:
            default:
                return Alert.AlertSeverity.INFO;
        }
    }
}
