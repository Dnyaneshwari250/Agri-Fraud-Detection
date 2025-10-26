package com.agrifraud.dto;

import com.agrifraud.entity.Analysis;

public class AnalysisRequest {
    private Analysis.AnalysisType type;
    private String content;
    private String url;
    private String platform;

    // Default constructor
    public AnalysisRequest() {}

    public AnalysisRequest(Analysis.AnalysisType type, String content, String url, String platform) {
        this.type = type;
        this.content = content;
        this.url = url;
        this.platform = platform;
    }

    // Getters and Setters
    public Analysis.AnalysisType getType() { return type; }
    public void setType(Analysis.AnalysisType type) { this.type = type; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }
}
