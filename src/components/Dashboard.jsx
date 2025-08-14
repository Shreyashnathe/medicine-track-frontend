import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import API from '../axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMedicines: 0,
    expiredMedicines: 0,
    expiringSoon: 0,
    lowStock: 0
  });
  const [recentMedicines, setRecentMedicines] = useState([]);
  const [expiredMedicines, setExpiredMedicines] = useState([]);
  const [expiringSoon, setExpiringSoon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all medicines for stats
      const allMedicinesResponse = await API.get('/medicines');
      const allMedicines = allMedicinesResponse.data;
      
      // Fetch expired medicines
      const expiredResponse = await API.get('/medicines/expired');
      const expired = expiredResponse.data;
      
      // Fetch medicines expiring soon
      const expiringSoonResponse = await API.get('/medicines/expiring-soon');
      const expiring = expiringSoonResponse.data;
      
      // Calculate stats
      const lowStockCount = allMedicines.filter(med => med.count < 20).length;
      
      setStats({
        totalMedicines: allMedicines.length,
        expiredMedicines: expired.length,
        expiringSoon: expiring.length,
        lowStock: lowStockCount
      });
      
      setRecentMedicines(allMedicines.slice(0, 5));
      setExpiredMedicines(expired.slice(0, 3));
      setExpiringSoon(expiring.slice(0, 3));
      
    } catch (err) {
      setError('Failed to fetch dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatPrice = (price) => {
    return `₹${parseFloat(price).toFixed(2)}`;
  };

  const getStatusBadge = (medicine) => {
    const expDate = new Date(medicine.expDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) {
      return <span className="status-badge badge-danger">Expired</span>;
    } else if (daysUntilExpiry <= 30) {
      return <span className="status-badge badge-warning">Expiring Soon</span>;
    } else {
      return <span className="status-badge badge-success">Good</span>;
    }
  };

  if (loading) {
    return (
      <div className="main-container">
        <div className="content-wrapper">
          <Container>
            <div className="d-flex justify-content-center align-items-center" style={{height: '400px'}}>
              <div className="text-center">
                <div className="loading-spinner mb-3"></div>
                <h5>Loading Dashboard...</h5>
              </div>
            </div>
          </Container>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      <div className="content-wrapper">
        <Container fluid className="page-container">
          {/* Dashboard Header */}
          <div className="dashboard-header section-spacing">
            <Row className="align-items-center g-3">
              <Col>
                <h1 className="dashboard-title mb-2">
                  <i className="fas fa-tachometer-alt me-3"></i>
                  Medicine Dashboard
                </h1>
                <p className="dashboard-subtitle mb-0">
                  Monitor and manage your medicine inventory efficiently
                </p>
              </Col>
              <Col xs="auto">
                <Button 
                  className="btn-modern btn-primary-modern"
                  onClick={() => navigate('/medicines/add')}
                >
                  <i className="fas fa-plus me-2"></i>
                  Add Medicine
                </Button>
              </Col>
            </Row>
          </div>

          {error && (
            <Alert className="alert-modern alert-danger mb-4">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
            </Alert>
          )}

          {/* Interactive Stats Cards */}
          <Row className="g-3 section-spacing">
            {[
              {
                icon: 'fas fa-capsules',
                label: 'Total Medicines',
                value: stats.totalMedicines,
                subtitle: 'Active inventory',
                color: 'primary',
                onClick: () => navigate('/medicines')
              },
              {
                icon: 'fas fa-exclamation-triangle',
                label: 'Critical',
                value: stats.expiredMedicines,
                subtitle: 'Expired medicines',
                color: 'danger',
                progress: stats.totalMedicines > 0 ? (stats.expiredMedicines / stats.totalMedicines) * 100 : 0,
                onClick: () => navigate('/medicines/expired')
              },
              {
                icon: 'fas fa-clock',
                label: 'Warning',
                value: stats.expiringSoon,
                subtitle: 'Expiring soon',
                color: 'warning',
                progress: stats.totalMedicines > 0 ? (stats.expiringSoon / stats.totalMedicines) * 100 : 0,
                onClick: () => navigate('/medicines/expiring-soon')
              },
              {
                icon: 'fas fa-box',
                label: 'Low Stock',
                value: stats.lowStock,
                subtitle: 'Below 20 units',
                color: 'info',
                progress: stats.totalMedicines > 0 ? (stats.lowStock / stats.totalMedicines) * 100 : 0,
                onClick: () => navigate('/medicines')
              }
            ].map((stat, index) => (
              <Col xl={3} md={6} key={index}>
                <Card 
                  className="stat-card-interactive fade-in"
                  onClick={stat.onClick}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center">
                      <div className="stats-icon">
                        <i className={stat.icon}></i>
                      </div>
                      <div className="ms-3 flex-grow-1">
                        <div className="stats-label">{stat.label}</div>
                        <div className="stats-value">{stat.value}</div>
                        <small className="text-muted">{stat.subtitle}</small>
                        {stat.progress !== undefined && (
                          <div className="progress-modern mt-2">
                            <div 
                              className="progress-bar-modern"
                              style={{
                                width: `${stat.progress}%`,
                                background: stat.color === 'danger' ? 'linear-gradient(135deg, #ef4444, #dc2626)' :
                                           stat.color === 'warning' ? 'linear-gradient(135deg, #f59e0b, #d97706)' :
                                           stat.color === 'info' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                                           'var(--bg-gradient)'
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Smart Quick Actions */}
          <Row className="g-3 section-spacing">
            {[
              { icon: 'fas fa-search', title: 'Smart Search', desc: 'AI-powered medicine finder', path: '/medicines/search', color: 'accent' },
              { icon: 'fas fa-plus-circle', title: 'Quick Add', desc: 'Add new medicine instantly', path: '/medicines/add', color: 'success' },
              { icon: 'fas fa-chart-pulse', title: 'Analytics', desc: 'View detailed insights', path: '/medicines', color: 'info' },
              { icon: 'fas fa-bell', title: 'Alerts', desc: 'Check critical notifications', path: '/medicines/expired', color: 'warning' }
            ].map((action, index) => (
              <Col lg={3} md={6} key={index}>
                <div 
                  className="feature-card"
                  onClick={() => navigate(action.path)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="feature-icon" style={{ width: '70px', height: '70px', fontSize: '1.8rem' }}>
                    <i className={action.icon}></i>
                  </div>
                  <h5 className="mb-2">{action.title}</h5>
                  <p className="text-muted mb-0">{action.desc}</p>
                </div>
              </Col>
            ))}
          </Row>

          {/* Alerts Section */}
          <Row className="g-3 section-spacing">
            {expiredMedicines.length > 0 && (
              <Col lg={6} className="mb-4">
                <Card className="modern-card">
                  <div className="card-header-modern">
                    <h6 className="mb-0">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      Critical: Expired Medicines
                    </h6>
                  </div>
                  <Card.Body className="p-0">
                    {expiredMedicines.map(medicine => (
                      <div key={medicine.medicineId} className="p-3 border-bottom">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">{medicine.name}</h6>
                            <small className="text-muted">
                              <i className="fas fa-calendar-times me-1"></i>
                              Expired: {formatDate(medicine.expDate)}
                            </small>
                          </div>
                          <span className="status-badge badge-danger">
                            Expired
                          </span>
                        </div>
                      </div>
                    ))}
                    {expiredMedicines.length < stats.expiredMedicines && (
                      <div className="p-3 bg-light">
                        <Button 
                          variant="outline-danger" 
                          size="sm" 
                          onClick={() => navigate('/medicines/expired')}
                          className="w-100"
                        >
                          View all {stats.expiredMedicines} expired medicines
                          <i className="fas fa-arrow-right ms-2"></i>
                        </Button>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            )}

            {expiringSoon.length > 0 && (
              <Col lg={6} className="mb-4">
                <Card className="modern-card">
                  <div className="card-header-modern" style={{background: 'linear-gradient(135deg, var(--warning-color) 0%, #d97706 100%)'}}>
                    <h6 className="mb-0">
                      <i className="fas fa-clock me-2"></i>
                      Warning: Expiring Soon
                    </h6>
                  </div>
                  <Card.Body className="p-0">
                    {expiringSoon.map(medicine => (
                      <div key={medicine.medicineId} className="p-3 border-bottom">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">{medicine.name}</h6>
                            <small className="text-muted">
                              <i className="fas fa-calendar-alt me-1"></i>
                              Expires: {formatDate(medicine.expDate)}
                            </small>
                          </div>
                          <span className="status-badge badge-warning">
                            Expiring
                          </span>
                        </div>
                      </div>
                    ))}
                    {expiringSoon.length < stats.expiringSoon && (
                      <div className="p-3 bg-light">
                        <Button 
                          variant="outline-warning" 
                          size="sm" 
                          onClick={() => navigate('/medicines/expiring-soon')}
                          className="w-100"
                        >
                          View all {stats.expiringSoon} expiring medicines
                          <i className="fas fa-arrow-right ms-2"></i>
                        </Button>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            )}
          </Row>

          {/* Recent Medicines */}
          <Row>
            <Col>
              <Card className="modern-card">
                <div className="card-header-modern">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0">
                      <i className="fas fa-history me-2"></i>
                      Recent Medicines
                    </h6>
                    <Button 
                      variant="light" 
                      size="sm"
                      onClick={() => navigate('/medicines')}
                    >
                      View All
                      <i className="fas fa-arrow-right ms-2"></i>
                    </Button>
                  </div>
                </div>
                <Card.Body className="p-0">
                  {recentMedicines.length === 0 ? (
                    <div className="text-center p-5">
                      <i className="fas fa-pills fa-3x text-muted mb-3"></i>
                      <h6 className="text-muted">No medicines found</h6>
                      <p className="text-muted">Start by adding your first medicine</p>
                      <Button 
                        className="btn-modern btn-primary-modern"
                        onClick={() => navigate('/medicines/add')}
                      >
                        <i className="fas fa-plus me-2"></i>
                        Add Medicine
                      </Button>
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="modern-table table mb-0">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Medicine Name</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Expiry Date</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentMedicines.map(medicine => (
                            <tr key={medicine.medicineId}>
                              <td>#{medicine.medicineId}</td>
                              <td>
                                <strong>{medicine.name}</strong>
                              </td>
                              <td>{formatPrice(medicine.price)}</td>
                              <td>
                                {medicine.count}
                                {medicine.count < 20 && (
                                  <span className="status-badge badge-info ms-2">
                                    Low Stock
                                  </span>
                                )}
                              </td>
                              <td>{formatDate(medicine.expDate)}</td>
                              <td>{getStatusBadge(medicine)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Dashboard;