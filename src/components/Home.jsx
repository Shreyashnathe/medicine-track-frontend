import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: 'fas fa-tachometer-alt',
      title: 'Smart Dashboard',
      description: 'AI-powered insights with real-time analytics and predictive alerts',
      action: () => navigate('/medicines/dashboard'),
      color: 'primary'
    },
    {
      icon: 'fas fa-pills',
      title: 'Medicine Hub',
      description: 'Complete inventory management with advanced tracking capabilities',
      action: () => navigate('/medicines'),
      color: 'secondary'
    },
    {
      icon: 'fas fa-search',
      title: 'Smart Search',
      description: 'Lightning-fast search with intelligent filtering and suggestions',
      action: () => navigate('/medicines/search'),
      color: 'accent'
    },
    {
      icon: 'fas fa-plus-circle',
      title: 'Quick Add',
      description: 'Streamlined medicine addition with smart validation',
      action: () => navigate('/medicines/add'),
      color: 'success'
    },
    {
      icon: 'fas fa-exclamation-triangle',
      title: 'Expiry Guard',
      description: 'Proactive monitoring with smart notifications and alerts',
      action: () => navigate('/medicines/expired'),
      color: 'warning'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Analytics Pro',
      description: 'Advanced reporting with trend analysis and forecasting',
      action: () => navigate('/medicines/dashboard'),
      color: 'info'
    }
  ];

  return (
    <div className="main-container">
      


      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <div className="hero-content">
            <h1 className="hero-title">
              <i className="fas fa-pills me-3" style={{color: 'var(--primary-color)'}}></i>
              MediTrack Pro
            </h1>
            <p className="hero-subtitle">
              Professional Medicine Inventory Management System
              <br />
              <span className="text-gradient">Efficient • Reliable • Secure</span>
            </p>
            
            <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
              <Button 
                className="btn-modern btn-primary-modern"
                onClick={() => navigate('/medicines/dashboard')}
              >
                <i className="fas fa-chart-line me-2"></i>
                View Dashboard
              </Button>
              <Button 
                className="btn-modern btn-outline-primary-modern"
                onClick={() => navigate('/medicines/add')}
              >
                <i className="fas fa-plus me-2"></i>
                Add Medicine
              </Button>
            </div>

            {/* Professional Stats */}
            <Row className="justify-content-center mb-5">
              <Col xs={6} md={3} className="text-center">
                <div className="stats-mini">
                  <h3 className="text-gradient mb-0">100%</h3>
                  <small className="text-muted">Secure</small>
                </div>
              </Col>
              <Col xs={6} md={3} className="text-center">
                <div className="stats-mini">
                  <h3 className="text-gradient mb-0">24/7</h3>
                  <small className="text-muted">Available</small>
                </div>
              </Col>
              <Col xs={6} md={3} className="text-center">
                <div className="stats-mini">
                  <h3 className="text-gradient mb-0">Fast</h3>
                  <small className="text-muted">Performance</small>
                </div>
              </Col>
              <Col xs={6} md={3} className="text-center">
                <div className="stats-mini">
                  <h3 className="text-gradient mb-0">Pro</h3>
                  <small className="text-muted">Quality</small>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="text-gradient mb-3">Key Features</h2>
            <p className="lead text-secondary">
              Professional tools for efficient medicine inventory management
            </p>
          </div>

          <Row className="g-3">
            {features.map((feature, index) => (
              <Col lg={4} md={6} key={index}>
                <div 
                  className="feature-card hover-lift"
                  onClick={feature.action}
                >
                  <div className="feature-icon">
                    <i className={feature.icon}></i>
                  </div>
                  <h4 className="mb-3">{feature.title}</h4>
                  <p className="text-secondary mb-4">{feature.description}</p>
                  <div className="mt-auto">
                    <i className="fas fa-arrow-right"></i>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Interactive CTA Section */}
      <section className="section-spacing">
        <Container>
          <div className="modern-card text-center">
            <div className="card-body p-5">
              <h3 className="text-gradient mb-4">Ready to Get Started?</h3>
              <p className="lead mb-4 text-secondary">
                Start managing your medicine inventory more efficiently today
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Button 
                  className="btn-modern btn-primary-modern"
                  onClick={() => navigate('/medicines/dashboard')}
                >
                  <i className="fas fa-play me-2"></i>
                  Get Started
                </Button>
                <Button 
                  className="btn-modern btn-outline-primary-modern"
                  onClick={() => navigate('/medicines')}
                >
                  <i className="fas fa-list me-2"></i>
                  View Medicines
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Floating Action Button */}
      <button 
        className="fab"
        onClick={() => navigate('/medicines/add')}
        title="Quick Add Medicine"
      >
        <i className="fas fa-plus"></i>
      </button>
    </div>
  );
};

export default Home;