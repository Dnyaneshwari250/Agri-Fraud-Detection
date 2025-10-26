package com.agrifraud.controller;

import com.agrifraud.entity.Alert;
import com.agrifraud.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/alerts")
@PreAuthorize("hasRole('USER')")
public class AlertController {
    @Autowired
    private AlertService alertService;

    @GetMapping
    public ResponseEntity<List<Alert>> getActiveAlerts() {
        List<Alert> alerts = alertService.getActiveAlerts();
        return ResponseEntity.ok(alerts);
    }

    @GetMapping("/resolved")
    public ResponseEntity<List<Alert>> getResolvedAlerts() {
        List<Alert> alerts = alertService.getResolvedAlerts();
        return ResponseEntity.ok(alerts);
    }

    @PatchMapping("/{id}/resolve")
    public ResponseEntity<Alert> resolveAlert(@PathVariable Long id) {
        Alert resolvedAlert = alertService.resolveAlert(id);
        return ResponseEntity.ok(resolvedAlert);
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getActiveAlertCount() {
        Long count = alertService.getActiveAlertCount();
        return ResponseEntity.ok(count);
    }
}
