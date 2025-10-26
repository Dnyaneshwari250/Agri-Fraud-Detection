import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Icons
const Icons = {
    DASHBOARD: '📊',
    UPLOAD: '🚀',
    ANALYSIS: '🔍',
    ALERTS: '⚡',
    USERS: '👥',
    FRAUD: '🕵️‍♂️',
    RISK: '🎯',
    SUCCESS: '✅',
    LOADING: '⏳',
    LOGOUT: '🚪',
    SETTINGS: '⚙️',
    SEARCH: '🔎',
    CAMERA: '📸',
    LINK: '🔗',
    SOCIAL: '👥',
    FACEBOOK: '📘',
    TWITTER: '🐦',
    INSTAGRAM: '📷',
    YOUTUBE: '📺',
    GLOBE: '🌐',
    AI: '🧠',
    FARM: '🌾',
    MONEY: '💰',
    TIME: '⏰'
};

const API_BASE_URL = 'http://localhost:8088/api';

function App() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [activeTab, setActiveTab] = useState('login');
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState(null);

    // Check if user is logged in on app start
    useEffect(() => {
        if (token) {
            const userData = localStorage.getItem('user');
            if (userData) {
                setUser(JSON.parse(userData));
                setActiveTab('dashboard');
                loadAnalyses();
            }
        }
    }, [token]);

    const showNotification = (message, type = 'info') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 5000);
    };

    const loadAnalyses = () => {
        const mockAnalyses = [
            {
                id: 1,
                originalFilename: 'seed_advertisement.png',
                status: 'COMPLETED',
                riskLevel: 'HIGH',
                fraudScore: 85,
                platform: 'Facebook',
                detectedIssues: 'Suspicious pricing, Unrealistic yield claims',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                originalFilename: 'fertilizer_ad.jpg',
                status: 'COMPLETED',
                riskLevel: 'MEDIUM',
                fraudScore: 45,
                platform: 'Website',
                detectedIssues: 'Missing certifications, No contact information',
                createdAt: new Date(Date.now() - 86400000).toISOString()
            },
            {
                id: 3,
                originalFilename: 'tractor_sale.png',
                status: 'COMPLETED',
                riskLevel: 'LOW',
                fraudScore: 20,
                platform: 'Marketplace',
                detectedIssues: 'Minor price discrepancy',
                createdAt: new Date(Date.now() - 172800000).toISOString()
            }
        ];
        setAnalyses(mockAnalyses);
    };

    const handleRegister = async (userData) => {
        setLoading(true);
        try {
            // Simulate API call
            setTimeout(() => {
                const newUser = {
                    id: Date.now(),
                    username: userData.username,
                    email: userData.email,
                    fullName: userData.fullName,
                    role: 'Analyst'
                };

                const mockToken = 'mock-jwt-token-' + Date.now();

                setUser(newUser);
                setToken(mockToken);
                localStorage.setItem('token', mockToken);
                localStorage.setItem('user', JSON.stringify(newUser));
                setActiveTab('dashboard');
                loadAnalyses();
                showNotification('Account created successfully! Welcome to AgriFraud Shield.', 'success');
                setLoading(false);
            }, 1500);

        } catch (error) {
            showNotification('Registration failed. Please try again.', 'error');
            setLoading(false);
        }
    };

    const handleLogin = async (credentials) => {
        setLoading(true);
        try {
            // Simulate API call
            setTimeout(() => {
                const mockUser = {
                    id: 1,
                    username: credentials.username,
                    email: 'analyst@agrifraud.com',
                    fullName: 'Agriculture Analyst',
                    role: 'Senior Fraud Analyst'
                };

                const mockToken = 'mock-jwt-token-' + Date.now();

                setUser(mockUser);
                setToken(mockToken);
                localStorage.setItem('token', mockToken);
                localStorage.setItem('user', JSON.stringify(mockUser));
                setActiveTab('dashboard');
                loadAnalyses();
                showNotification('Login successful! Welcome back.', 'success');
                setLoading(false);
            }, 1500);

        } catch (error) {
            showNotification('Login failed. Please check your credentials.', 'error');
            setLoading(false);
        }
    };

    const handleLogout = () => {
        setUser(null);
        setToken(null);
        setAnalyses([]);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setActiveTab('login');
        showNotification('Logged out successfully.', 'info');
    };

    const handleScreenshotUpload = async (file) => {
        setUploadProgress(0);
        showNotification('Starting upload...', 'info');

        // Simulate upload progress
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);

        setTimeout(() => {
            clearInterval(interval);
            showNotification('Screenshot uploaded! AI analysis started.', 'success');

            // Add new analysis
            const newAnalysis = {
                id: analyses.length + 1,
                originalFilename: file.name,
                status: 'COMPLETED',
                riskLevel: ['LOW', 'MEDIUM', 'HIGH'][Math.floor(Math.random() * 3)],
                fraudScore: Math.floor(Math.random() * 100),
                platform: 'Uploaded Image',
                detectedIssues: 'AI analysis completed successfully',
                createdAt: new Date().toISOString()
            };

            setAnalyses(prev => [newAnalysis, ...prev]);
            setUploadProgress(0);
        }, 2000);
    };

    const handleLinkAnalysis = async (url) => {
        setLoading(true);
        showNotification('Analyzing link...', 'info');

        setTimeout(() => {
            const newAnalysis = {
                id: analyses.length + 1,
                url: url,
                status: 'COMPLETED',
                riskLevel: Math.random() > 0.5 ? 'HIGH' : 'MEDIUM',
                fraudScore: Math.floor(Math.random() * 100),
                platform: 'Website',
                detectedIssues: 'Link analysis completed. Checking for fraudulent patterns.',
                createdAt: new Date().toISOString()
            };

            setAnalyses(prev => [newAnalysis, ...prev]);
            showNotification('Link analysis completed!', 'success');
            setLoading(false);
        }, 1500);
    };

    const handleSocialMediaUpload = async (content, platform) => {
        setLoading(true);
        showNotification(`Analyzing ${platform} content...`, 'info');

        setTimeout(() => {
            const newAnalysis = {
                id: analyses.length + 1,
                content: content.substring(0, 100) + '...',
                status: 'COMPLETED',
                riskLevel: ['LOW', 'MEDIUM', 'HIGH'][Math.floor(Math.random() * 3)],
                fraudScore: Math.floor(Math.random() * 100),
                platform: platform,
                detectedIssues: 'Social media analysis completed. Monitoring for suspicious activity.',
                createdAt: new Date().toISOString()
            };

            setAnalyses(prev => [newAnalysis, ...prev]);
            showNotification(`${platform} analysis completed!`, 'success');
            setLoading(false);
        }, 1500);
    };

    const filteredAnalyses = analyses.filter(analysis =>
        analysis.originalFilename?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.platform?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.detectedIssues?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!user) {
        return (
            <AuthSection
                onLogin={handleLogin}
                onRegister={handleRegister}
                loading={loading}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                notification={notification}
            />
        );
    }

    return (
        <div className="app">
            <Header
                user={user}
                onLogout={handleLogout}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <div className="app-body">
                <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

                <main className="main-content">
                    {notification && (
                        <div className={`notification ${notification.type}`}>
              <span className="notification-icon">
                {notification.type === 'success' ? '✅' :
                    notification.type === 'error' ? '❌' : 'ℹ️'}
              </span>
                            <span className="notification-message">{notification.message}</span>
                            <button onClick={() => setNotification(null)} className="notification-close">×</button>
                        </div>
                    )}

                    {activeTab === 'dashboard' && (
                        <Dashboard user={user} analyses={analyses} />
                    )}

                    {activeTab === 'upload' && (
                        <UploadSection
                            onScreenshotUpload={handleScreenshotUpload}
                            onLinkAnalysis={handleLinkAnalysis}
                            onSocialMediaUpload={handleSocialMediaUpload}
                            progress={uploadProgress}
                            loading={loading}
                        />
                    )}

                    {activeTab === 'analysis' && (
                        <AnalysisView analyses={filteredAnalyses} searchTerm={searchTerm} />
                    )}

                    {activeTab === 'alerts' && (
                        <AlertsView analyses={analyses} />
                    )}
                </main>
            </div>
        </div>
    );
}

// Auth Section Component
function AuthSection({ onLogin, onRegister, loading, activeTab, onTabChange, notification }) {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        fullName: '',
        confirmPassword: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (activeTab === 'register') {
            if (formData.password !== formData.confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            if (formData.password.length < 6) {
                alert('Password must be at least 6 characters long!');
                return;
            }
            onRegister(formData);
        } else {
            onLogin({ username: formData.username, password: formData.password });
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            username: '',
            email: '',
            password: '',
            fullName: '',
            confirmPassword: ''
        });
    };

    return (
        <div className="auth-container">
            <div className="auth-background">
                <div className="auth-card">
                    <div className="auth-header">
                        <div className="app-logo">
                            <span className="logo-icon">🌾</span>
                            <h1>AgriFraud Shield</h1>
                        </div>
                        <p className="auth-subtitle">
                            AI-Powered Agricultural Ad Fraud Detection
                        </p>
                    </div>

                    {notification && (
                        <div className={`auth-notification ${notification.type}`}>
                            {notification.message}
                        </div>
                    )}

                    <div className="auth-tabs">
                        <button
                            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
                            onClick={() => { onTabChange('login'); resetForm(); }}
                        >
                            Sign In
                        </button>
                        <button
                            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
                            onClick={() => { onTabChange('register'); resetForm(); }}
                        >
                            Create Account
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {activeTab === 'register' && (
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Full Name"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        )}

                        {activeTab === 'register' && (
                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        )}

                        <div className="form-group">
                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        {activeTab === 'register' && (
                            <div className="form-group">
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm Password"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            className="auth-btn primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="loading-spinner-small"></span>
                                    {activeTab === 'login' ? 'Signing In...' : 'Creating Account...'}
                                </>
                            ) : (
                                activeTab === 'login' ? 'Sign In' : 'Create Account'
                            )}
                        </button>

                        <div className="auth-features">
                            <div className="feature-item">
                                <span className="feature-icon">🛡️</span>
                                <span>Advanced Fraud Detection</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🧠</span>
                                <span>AI-Powered Analysis</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">⚡</span>
                                <span>Real-time Monitoring</span>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

// Header Component
function Header({ user, onLogout, searchTerm, onSearchChange }) {
    return (
        <header className="app-header">
            <div className="header-left">
                <div className="app-logo">
                    <span className="logo-icon">🌾</span>
                    <h1>AgriFraud Shield</h1>
                </div>
            </div>

            <div className="header-center">
                <div className="search-bar">
                    <span className="search-icon">{Icons.SEARCH}</span>
                    <input
                        type="text"
                        placeholder="Search analyses, platforms, issues..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>

            <div className="header-right">
                <div className="user-menu">
          <span className="user-avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </span>
                    <div className="user-info">
                        <span className="user-name">{user?.fullName}</span>
                        <span className="user-role">{user?.role}</span>
                    </div>
                    <button onClick={onLogout} className="logout-btn">
                        {Icons.LOGOUT} Logout
                    </button>
                </div>
            </div>
        </header>
    );
}

// Sidebar Component
function Sidebar({ activeTab, onTabChange }) {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Icons.DASHBOARD },
        { id: 'upload', label: 'Upload', icon: Icons.UPLOAD },
        { id: 'analysis', label: 'AI Analysis', icon: Icons.ANALYSIS },
        { id: 'alerts', label: 'Alerts', icon: Icons.ALERTS }
    ];

    return (
        <nav className="sidebar">
            <div className="sidebar-menu">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => onTabChange(item.id)}
                    >
                        <span className="menu-icon">{item.icon}</span>
                        <span className="menu-label">{item.label}</span>
                    </button>
                ))}
            </div>
        </nav>
    );
}

// Dashboard Component
function Dashboard({ user, analyses }) {
    const stats = {
        totalAnalyses: analyses.length,
        highRisk: analyses.filter(a => a.riskLevel === 'HIGH').length,
        mediumRisk: analyses.filter(a => a.riskLevel === 'MEDIUM').length,
        completed: analyses.filter(a => a.status === 'COMPLETED').length,
        averageScore: analyses.length > 0
            ? Math.round(analyses.reduce((sum, a) => sum + (a.fraudScore || 0), 0) / analyses.length)
            : 0
    };

    const recentActivities = analyses.slice(0, 3);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Welcome back, {user?.fullName}! 👋</h2>
                <p>Your agricultural fraud detection overview</p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Total Analyses"
                    value={stats.totalAnalyses}
                    icon={Icons.ANALYSIS}
                    trend="+12%"
                />
                <StatCard
                    title="High Risk"
                    value={stats.highRisk}
                    icon={Icons.RISK}
                    trend="+2"
                    variant="danger"
                />
                <StatCard
                    title="Medium Risk"
                    value={stats.mediumRisk}
                    icon={Icons.FRAUD}
                    trend="+3"
                    variant="warning"
                />
                <StatCard
                    title="Avg Fraud Score"
                    value={stats.averageScore}
                    icon={Icons.MONEY}
                    suffix="%"
                    variant="info"
                />
            </div>

            <div className="dashboard-charts">
                <div className="chart-card">
                    <h3>Risk Distribution</h3>
                    <RiskMeter score={stats.averageScore} />
                </div>

                <div className="chart-card">
                    <h3>Recent Activity</h3>
                    <RecentActivity activities={recentActivities} />
                </div>
            </div>

            <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-grid">
                    <ActionCard
                        icon={Icons.CAMERA}
                        title="Upload Screenshot"
                        description="Analyze ad images"
                    />
                    <ActionCard
                        icon={Icons.LINK}
                        title="Analyze URL"
                        description="Check website links"
                    />
                    <ActionCard
                        icon={Icons.SOCIAL}
                        title="Social Media"
                        description="Monitor platforms"
                    />
                    <ActionCard
                        icon={Icons.ALERTS}
                        title="View Alerts"
                        description="Check warnings"
                    />
                </div>
            </div>
        </div>
    );
}

// Stat Card Component
function StatCard({ title, value, icon, trend, suffix = '', variant = 'default' }) {
    return (
        <div className={`stat-card ${variant}`}>
            <div className="stat-header">
                <span className="stat-icon">{icon}</span>
                <span className="stat-trend">{trend}</span>
            </div>
            <div className="stat-value">{value}{suffix}</div>
            <div className="stat-title">{title}</div>
        </div>
    );
}

// Risk Meter Component
function RiskMeter({ score }) {
    const getRiskLevel = (score) => {
        if (score >= 70) return { level: 'HIGH', color: '#dc3545' };
        if (score >= 40) return { level: 'MEDIUM', color: '#ffc107' };
        return { level: 'LOW', color: '#28a745' };
    };

    const risk = getRiskLevel(score);

    return (
        <div className="risk-meter">
            <div className="risk-level" style={{ color: risk.color }}>
                {risk.level} RISK
            </div>
            <div className="risk-score">Overall Score: {score}%</div>
            <div className="risk-bar">
                <div
                    className="risk-fill"
                    style={{
                        width: `${score}%`,
                        backgroundColor: risk.color
                    }}
                ></div>
            </div>
            <div className="risk-markers">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
            </div>
        </div>
    );
}

// Recent Activity Component
function RecentActivity({ activities }) {
    return (
        <div className="recent-activity">
            {activities.map(activity => (
                <div key={activity.id} className="activity-item">
          <span className="activity-icon">
            {activity.riskLevel === 'HIGH' ? '🔴' : activity.riskLevel === 'MEDIUM' ? '🟡' : '🟢'}
          </span>
                    <div className="activity-content">
                        <span className="activity-title">{activity.originalFilename}</span>
                        <span className="activity-time">
              {new Date(activity.createdAt).toLocaleDateString()}
            </span>
                    </div>
                    <span className="activity-score">{activity.fraudScore}%</span>
                </div>
            ))}
        </div>
    );
}

// Action Card Component
function ActionCard({ icon, title, description }) {
    return (
        <button className="action-card">
            <span className="action-icon">{icon}</span>
            <span className="action-title">{title}</span>
            <span className="action-description">{description}</span>
        </button>
    );
}

// Upload Section Component
function UploadSection({ onScreenshotUpload, onLinkAnalysis, onSocialMediaUpload, progress, loading }) {
    const [uploadType, setUploadType] = useState('screenshot');
    const [file, setFile] = useState(null);
    const [linkUrl, setLinkUrl] = useState('');
    const [socialContent, setSocialContent] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState('facebook');

    const platforms = [
        { id: 'facebook', name: 'Facebook', icon: Icons.FACEBOOK },
        { id: 'twitter', name: 'Twitter', icon: Icons.TWITTER },
        { id: 'instagram', name: 'Instagram', icon: Icons.INSTAGRAM },
        { id: 'youtube', name: 'YouTube', icon: Icons.YOUTUBE }
    ];

    const handleScreenshotSubmit = (e) => {
        e.preventDefault();
        if (file) {
            onScreenshotUpload(file);
            setFile(null);
            // Reset file input
            e.target.reset();
        }
    };

    const handleLinkSubmit = (e) => {
        e.preventDefault();
        if (linkUrl.trim()) {
            onLinkAnalysis(linkUrl);
            setLinkUrl('');
        }
    };

    const handleSocialSubmit = (e) => {
        e.preventDefault();
        if (socialContent.trim()) {
            onSocialMediaUpload(socialContent, selectedPlatform);
            setSocialContent('');
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    return (
        <div className="upload-section">
            <div className="upload-card">
                <div className="upload-header">
                    <h2>Multi-Source Fraud Analysis</h2>
                    <p>Upload agricultural ads for AI-powered fraud detection</p>
                </div>

                <div className="upload-type-selector">
                    <button
                        className={`type-btn ${uploadType === 'screenshot' ? 'active' : ''}`}
                        onClick={() => setUploadType('screenshot')}
                    >
                        <span className="type-icon">{Icons.CAMERA}</span>
                        <span>Screenshot</span>
                    </button>
                    <button
                        className={`type-btn ${uploadType === 'link' ? 'active' : ''}`}
                        onClick={() => setUploadType('link')}
                    >
                        <span className="type-icon">{Icons.LINK}</span>
                        <span>URL Analysis</span>
                    </button>
                    <button
                        className={`type-btn ${uploadType === 'social' ? 'active' : ''}`}
                        onClick={() => setUploadType('social')}
                    >
                        <span className="type-icon">{Icons.SOCIAL}</span>
                        <span>Social Media</span>
                    </button>
                </div>

                {uploadType === 'screenshot' && (
                    <form onSubmit={handleScreenshotSubmit} className="upload-form">
                        <div className="upload-area">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="file-input"
                                id="file-upload"
                            />
                            <label htmlFor="file-upload" className="upload-label">
                <span className="upload-icon">
                  {file ? '📁' : Icons.CAMERA}
                </span>
                                <span className="upload-text">
                  {file ? file.name : 'Choose screenshot file'}
                </span>
                                <span className="upload-hint">PNG, JPG, JPEG up to 10MB</span>
                            </label>
                        </div>

                        {progress > 0 && (
                            <div className="upload-progress">
                                <div className="progress-header">
                                    <span>Uploading...</span>
                                    <span className="progress-percentage">{progress}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="upload-btn"
                            disabled={!file || progress > 0}
                        >
                            {Icons.AI} Analyze Screenshot
                        </button>
                    </form>
                )}

                {uploadType === 'link' && (
                    <form onSubmit={handleLinkSubmit} className="upload-form">
                        <div className="link-input-group">
                            <div className="input-with-icon">
                                <span className="input-icon">{Icons.LINK}</span>
                                <input
                                    type="url"
                                    placeholder="https://example.com/agricultural-ad"
                                    value={linkUrl}
                                    onChange={(e) => setLinkUrl(e.target.value)}
                                    className="link-input"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="upload-btn"
                                disabled={!linkUrl.trim() || loading}
                            >
                                {loading ? `${Icons.LOADING} Analyzing...` : `${Icons.AI} Analyze URL`}
                            </button>
                        </div>

                        <div className="link-examples">
                            <h4>Example URLs to Analyze:</h4>
                            <ul>
                                <li>🌾 Agricultural marketplace listings</li>
                                <li>💰 Investment opportunity pages</li>
                                <li>🛒 E-commerce product pages</li>
                                <li>📰 Blog posts with product claims</li>
                            </ul>
                        </div>
                    </form>
                )}

                {uploadType === 'social' && (
                    <form onSubmit={handleSocialSubmit} className="upload-form">
                        <div className="platform-selector">
                            <label>Select Platform:</label>
                            <div className="platform-grid">
                                {platforms.map(platform => (
                                    <button
                                        key={platform.id}
                                        type="button"
                                        className={`platform-btn ${selectedPlatform === platform.id ? 'active' : ''}`}
                                        onClick={() => setSelectedPlatform(platform.id)}
                                    >
                    <span className="platform-icon">
                      {platform.icon}
                    </span>
                                        <span>{platform.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="social-content-input">
              <textarea
                  placeholder={`Paste ${selectedPlatform} post content here...`}
                  value={socialContent}
                  onChange={(e) => setSocialContent(e.target.value)}
                  className="social-textarea"
                  rows="4"
              />
                        </div>

                        <button
                            type="submit"
                            className="upload-btn"
                            disabled={!socialContent.trim() || loading}
                        >
                            {loading ? `${Icons.LOADING} Analyzing...` : `${Icons.AI} Analyze ${selectedPlatform} Post`}
                        </button>
                    </form>
                )}

                <div className="upload-tips">
                    <h4>Tips for Best Results:</h4>
                    <ul>
                        <li>Use clear, high-quality screenshots</li>
                        <li>Include the entire ad content when possible</li>
                        <li>Provide complete URLs for website analysis</li>
                        <li>Include relevant context in social media posts</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

// Analysis View Component
function AnalysisView({ analyses, searchTerm }) {
    if (analyses.length === 0) {
        return (
            <EmptyState
                icon={Icons.ANALYSIS}
                title="No Analyses Found"
                message={searchTerm ? "No analyses match your search criteria" : "Upload content to start AI fraud analysis"}
                action="Upload Content"
            />
        );
    }

    return (
        <div className="analysis-view">
            <div className="view-header">
                <h2>AI Analysis Results</h2>
                <p>{analyses.length} analyses performed</p>
            </div>

            <div className="analyses-grid">
                {analyses.map(analysis => (
                    <AnalysisCard key={analysis.id} analysis={analysis} />
                ))}
            </div>
        </div>
    );
}

// Analysis Card Component
function AnalysisCard({ analysis }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED': return '#00c853';
            case 'PROCESSING': return '#ffab00';
            case 'FAILED': return '#ff1744';
            default: return '#666666';
        }
    };

    const getRiskColor = (riskLevel) => {
        switch (riskLevel) {
            case 'HIGH': return '#dc3545';
            case 'MEDIUM': return '#ffc107';
            case 'LOW': return '#28a745';
            default: return '#6c757d';
        }
    };

    return (
        <div className="analysis-card">
            <div className="analysis-header">
                <h3>{analysis.originalFilename || analysis.platform + ' Post'}</h3>
                <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(analysis.status) }}
                >
          {analysis.status}
        </span>
            </div>

            <div className="analysis-details">
                <div className="detail-item">
                    <span>Risk Level:</span>
                    <span style={{ color: getRiskColor(analysis.riskLevel), fontWeight: '600' }}>
            {analysis.riskLevel}
          </span>
                </div>

                <div className="detail-item">
                    <span>Fraud Score:</span>
                    <span className="fraud-score">{analysis.fraudScore}%</span>
                </div>

                <div className="detail-item">
                    <span>Platform:</span>
                    <span>{analysis.platform || 'Unknown'}</span>
                </div>

                {analysis.detectedIssues && (
                    <div className="detail-item full-width">
                        <span>Detected Issues:</span>
                        <span className="issues-text">{analysis.detectedIssues}</span>
                    </div>
                )}
            </div>

            <div className="analysis-footer">
                <span>{new Date(analysis.createdAt).toLocaleString()}</span>
            </div>
        </div>
    );
}

// Alerts View Component
function AlertsView({ analyses }) {
    const highRiskAnalyses = analyses.filter(a => a.riskLevel === 'HIGH');

    return (
        <div className="alerts-view">
            <div className="view-header">
                <h2>Fraud Alerts Overview</h2>
                <p>Monitor and manage high-risk detections</p>
            </div>

            <div className="alerts-summary">
                <div className="alert-severity critical">
                    <div className="severity-content">
                        <span className="severity-icon">🚨</span>
                        <div className="severity-info">
                            <span className="severity-count">{highRiskAnalyses.length}</span>
                            <span className="severity-label">High Risk Alerts</span>
                            <span className="severity-desc">Immediate attention required</span>
                        </div>
                    </div>
                </div>
            </div>

            {highRiskAnalyses.length > 0 ? (
                <div className="high-risk-section">
                    <h3>High Risk Items</h3>
                    <div className="risk-analyses">
                        {highRiskAnalyses.map(analysis => (
                            <div key={analysis.id} className="risk-analysis-item">
                                <span className="risk-indicator high"></span>
                                <div className="analysis-info">
                  <span className="analysis-name">
                    {analysis.originalFilename || analysis.platform + ' Post'}
                  </span>
                                    <span className="analysis-platform">{analysis.platform}</span>
                                </div>
                                <span className="analysis-score">{analysis.fraudScore}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <EmptyState
                    icon={Icons.SUCCESS}
                    title="No High Risk Alerts"
                    message="Great! No critical issues detected in your analyses."
                    action="View All Analyses"
                />
            )}
        </div>
    );
}

// Empty State Component
function EmptyState({ icon, title, message, action }) {
    return (
        <div className="empty-state">
            <span className="empty-icon">{icon}</span>
            <h3>{title}</h3>
            <p>{message}</p>
            {action && <button className="action-btn">{action}</button>}
        </div>
    );
}

export default App;