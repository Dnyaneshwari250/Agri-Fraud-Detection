package com.agrifraud.controller;

import com.agrifraud.dto.AnalysisRequest;
import com.agrifraud.dto.AnalysisResponse;
import com.agrifraud.entity.Analysis;
import com.agrifraud.entity.User;
import com.agrifraud.security.UserPrincipal;
import com.agrifraud.service.AnalysisService;
import com.agrifraud.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api")
public class AnalysisController {
    @Autowired
    private AnalysisService analysisService;

    @Autowired
    private UserService userService;

    private User getCurrentUser(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return userService.findByUsername(userPrincipal.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private AnalysisResponse convertToResponse(Analysis analysis) {
        return new AnalysisResponse(
                analysis.getId(),
                analysis.getType(),
                analysis.getOriginalFilename(),
                analysis.getContentUrl(),
                analysis.getStatus(),
                analysis.getRiskLevel(),
                analysis.getFraudScore(),
                analysis.getPlatform(),
                analysis.getDetectedIssues(),
                analysis.getAiConfidence(),
                analysis.getCreatedAt(),
                analysis.getCompletedAt()
        );
    }

    // Screenshot Analysis Endpoints
    @PostMapping("/screenshots/upload")
    public ResponseEntity<?> uploadScreenshot(Authentication authentication, 
                                            @RequestBody AnalysisRequest request) {
        try {
            User user = getCurrentUser(authentication);
            
            Analysis analysis = new Analysis();
            analysis.setType(Analysis.AnalysisType.SCREENSHOT);
            analysis.setContent(request.getContent());
            analysis.setOriginalFilename(request.getUrl()); // Using url field as filename for now
            analysis.setPlatform(request.getPlatform());
            analysis.setUser(user);
            
            Analysis savedAnalysis = analysisService.saveAnalysis(analysis);
            
            // Start async processing
            analysisService.processAnalysisAsync(savedAnalysis);
            
            return ResponseEntity.ok(convertToResponse(savedAnalysis));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error uploading screenshot: " + e.getMessage());
        }
    }

    @GetMapping("/screenshots/analyses")
    public ResponseEntity<List<AnalysisResponse>> getScreenshotAnalyses(Authentication authentication) {
        User user = getCurrentUser(authentication);
        List<Analysis> analyses = analysisService.getUserAnalyses(user).stream()
                .filter(analysis -> analysis.getType() == Analysis.AnalysisType.SCREENSHOT)
                .collect(Collectors.toList());
        
        List<AnalysisResponse> response = analyses.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(response);
    }

    // Link Analysis Endpoints
    @PostMapping("/links/analyze")
    public ResponseEntity<?> analyzeLink(Authentication authentication, 
                                       @RequestBody AnalysisRequest request) {
        try {
            User user = getCurrentUser(authentication);
            
            Analysis analysis = new Analysis();
            analysis.setType(Analysis.AnalysisType.URL);
            analysis.setContent(request.getContent());
            analysis.setContentUrl(request.getUrl());
            analysis.setPlatform(request.getPlatform());
            analysis.setUser(user);
            
            Analysis savedAnalysis = analysisService.saveAnalysis(analysis);
            
            // Start async processing
            analysisService.processAnalysisAsync(savedAnalysis);
            
            return ResponseEntity.ok(convertToResponse(savedAnalysis));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error analyzing link: " + e.getMessage());
        }
    }

    @GetMapping("/links/analyses")
    public ResponseEntity<List<AnalysisResponse>> getLinkAnalyses(Authentication authentication) {
        User user = getCurrentUser(authentication);
        List<Analysis> analyses = analysisService.getUserAnalyses(user).stream()
                .filter(analysis -> analysis.getType() == Analysis.AnalysisType.URL)
                .collect(Collectors.toList());
        
        List<AnalysisResponse> response = analyses.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(response);
    }

    // Social Media Analysis Endpoints
    @PostMapping("/social/analyze")
    public ResponseEntity<?> analyzeSocialMedia(Authentication authentication, 
                                              @RequestBody AnalysisRequest request) {
        try {
            User user = getCurrentUser(authentication);
            
            Analysis analysis = new Analysis();
            analysis.setType(Analysis.AnalysisType.SOCIAL_MEDIA);
            analysis.setContent(request.getContent());
            analysis.setContentUrl(request.getUrl());
            analysis.setPlatform(request.getPlatform());
            analysis.setUser(user);
            
            Analysis savedAnalysis = analysisService.saveAnalysis(analysis);
            
            // Start async processing
            analysisService.processAnalysisAsync(savedAnalysis);
            
            return ResponseEntity.ok(convertToResponse(savedAnalysis));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error analyzing social media content: " + e.getMessage());
        }
    }

    @GetMapping("/social/analyses")
    public ResponseEntity<List<AnalysisResponse>> getSocialMediaAnalyses(Authentication authentication) {
        User user = getCurrentUser(authentication);
        List<Analysis> analyses = analysisService.getUserAnalyses(user).stream()
                .filter(analysis -> analysis.getType() == Analysis.AnalysisType.SOCIAL_MEDIA)
                .collect(Collectors.toList());
        
        List<AnalysisResponse> response = analyses.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(response);
    }

    // Get specific analysis by ID
    @GetMapping("/analyses/{id}")
    public ResponseEntity<AnalysisResponse> getAnalysisById(Authentication authentication, 
                                                          @PathVariable Long id) {
        Analysis analysis = analysisService.getAnalysisById(id);
        if (analysis == null) {
            return ResponseEntity.notFound().build();
        }
        
        // Check if the analysis belongs to the current user
        User user = getCurrentUser(authentication);
        if (!analysis.getUser().getId().equals(user.getId())) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(convertToResponse(analysis));
    }
}
