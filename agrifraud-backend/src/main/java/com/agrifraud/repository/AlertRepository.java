package com.agrifraud.repository;

import com.agrifraud.entity.Alert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByResolvedFalseOrderByCreatedAtDesc();
    List<Alert> findByResolvedTrueOrderByCreatedAtDesc();
    List<Alert> findBySeverityOrderByCreatedAtDesc(Alert.AlertSeverity severity);
    Long countByResolvedFalse();
}
