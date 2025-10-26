package com.agrifraud.repository;

import com.agrifraud.entity.Analysis;
import com.agrifraud.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnalysisRepository extends JpaRepository<Analysis, Long> {
    List<Analysis> findByUserOrderByCreatedAtDesc(User user);
    List<Analysis> findByStatusOrderByCreatedAtAsc(Analysis.AnalysisStatus status);
    
    @Query("SELECT a FROM Analysis a WHERE a.createdAt >= :startDate AND a.createdAt <= :endDate")
    List<Analysis> findAnalysesByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT COUNT(a) FROM Analysis a WHERE a.status = :status")
    Long countByStatus(Analysis.AnalysisStatus status);
    
    @Query("SELECT a.riskLevel, COUNT(a) FROM Analysis a WHERE a.riskLevel IS NOT NULL GROUP BY a.riskLevel")
    List<Object[]> countAnalysesByRiskLevel();
    
    List<Analysis> findByRiskLevelOrderByCreatedAtDesc(Analysis.RiskLevel riskLevel);
}
