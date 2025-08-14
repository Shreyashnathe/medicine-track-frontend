import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import API from '../axios';

const MedicineSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setError('Please enter a search term');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      setHasSearched(true);
      
      const response = await API.get(`/medicines/search?name=${encodeURIComponent(searchTerm.trim())}`);
      setSearchResults(response.data);
      
    } catch (err) {
      setError('Failed to search medicines');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchResults([]);
    setHasSearched(false);
    setError('');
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

  return (
    <div className="main-container">
      <div className="content-wrapper">
        <Container fluid className="page-container">
          {/* Page Header */}
          <div className="dashboard-header section-spacing">
            <Row className="align-items-center g-3">
              <Col>
                <h1 className="dashboard-title mb-2">
                  <i className="fas fa-search me-3"></i>
                  Search Medicines
                </h1>
                <p className="dashboard-subtitle mb-0">
                  Find medicines by name with advanced search capabilities
                </p>
              </Col>
              <Col xs="auto">
                <Button 
                  variant="outline-secondary"
                  className="btn-modern"
                  onClick={() => navigate('/medicines/dashboard')}
                >
                  <i className="fas fa-tachometer-alt me-2"></i>
                  Back to Dashboard
                </Button>
              </Col>
            </Row>
          </div>

          {/* Search Form */}
          <Card className="modern-card card-spacing">
            <Card.Header className="card-header">
              <h5 className="mb-0">
                <i className="fas fa-search me-2"></i>
                Advanced Search
              </h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSearch}>
                <Row className="align-items-end g-3">
                  <Col lg={8}>
                    <Form.Label className="form-label-modern">
                      <i className="fas fa-pills me-1"></i>
                      Medicine Name
                    </Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <i className="fas fa-search"></i>
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Enter medicine name (partial matches supported)"
                        className="form-control-modern"
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      <i className="fas fa-info-circle me-1"></i>
                      Search is case-insensitive and supports partial matches
                    </Form.Text>
                  </Col>
                  <Col lg={4}>
                    <div className="d-flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={loading || !searchTerm.trim()}
                        className="btn-modern btn-primary-modern flex-fill"
                      >
                        {loading ? (
                          <>
                            <div className="loading-spinner me-2"></div>
                            Searching...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-search me-2"></i>
                            Search
                          </>
                        )}
                      </Button>
                      {hasSearched && (
                        <Button 
                          variant="outline-secondary" 
                          onClick={clearSearch}
                          size="lg"
                        >
                          <i className="fas fa-times"></i>
                        </Button>
                      )}
                    </div>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>

          {error && (
            <Alert className="alert-modern alert-danger fade-in">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
            </Alert>
          )}

          {/* Search Results */}
          {hasSearched && (
            <Card className="modern-card">
              <div className="card-header-modern">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    <i className="fas fa-list me-2"></i>
                    Search Results
                  </h5>
                  {searchResults.length > 0 && (
                    <span className="badge bg-light text-dark">
                      {searchResults.length} medicine(s) found
                    </span>
                  )}
                </div>
              </div>
              <Card.Body className="p-0">
                {searchResults.length === 0 ? (
                  <div className="text-center p-5">
                    <i className="fas fa-search fa-3x text-muted mb-3"></i>
                    <h5>No medicines found</h5>
                    <p className="text-muted mb-4">
                      No medicines match your search term "<strong>{searchTerm}</strong>". 
                      <br />
                      Try using different keywords or check the spelling.
                    </p>
                    <div className="d-flex gap-2 justify-content-center">
                      <Button 
                        variant="outline-primary" 
                        onClick={() => navigate('/medicines')}
                      >
                        <i className="fas fa-list me-2"></i>
                        View All Medicines
                      </Button>
                      <Button 
                        className="btn-modern btn-primary-modern"
                        onClick={() => navigate('/medicines/add')}
                      >
                        <i className="fas fa-plus me-2"></i>
                        Add Medicine
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="modern-table table mb-0">
                      <thead>
                        <tr>
                          <th>
                            <i className="fas fa-hashtag me-1"></i>
                            ID
                          </th>
                          <th>
                            <i className="fas fa-pills me-1"></i>
                            Medicine Name
                          </th>
                          <th>
                            <i className="fas fa-rupee-sign me-1"></i>
                            Price
                          </th>
                          <th>
                            <i className="fas fa-boxes me-1"></i>
                            Stock
                          </th>
                          <th>
                            <i className="fas fa-calendar me-1"></i>
                            Expiry Date
                          </th>
                          <th>
                            <i className="fas fa-info-circle me-1"></i>
                            Status
                          </th>
                          <th>
                            <i className="fas fa-cogs me-1"></i>
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {searchResults.map(medicine => (
                          <tr key={medicine.medicineId}>
                            <td>
                              <span className="fw-bold">#{medicine.medicineId}</span>
                            </td>
                            <td>
                              <div>
                                <strong>{medicine.name}</strong>
                              </div>
                            </td>
                            <td>
                              <span className="fw-bold">{formatPrice(medicine.price)}</span>
                            </td>
                            <td>
                              <div className="d-flex align-items-center">
                                <span className="fw-bold me-2">{medicine.count}</span>
                                {medicine.count < 20 && (
                                  <span className="status-badge badge-info">
                                    Low Stock
                                  </span>
                                )}
                              </div>
                            </td>
                            <td>{formatDate(medicine.expDate)}</td>
                            <td>{getStatusBadge(medicine)}</td>
                            <td>
                              <div className="d-flex gap-1">
                                <Button
                                  variant="outline-primary"
                                  size="sm"
                                  onClick={() => navigate(`/medicines/edit/${medicine.medicineId}`)}
                                  className="hover-lift"
                                >
                                  <i className="fas fa-edit"></i>
                                </Button>
                                <Button
                                  variant="outline-info"
                                  size="sm"
                                  onClick={() => navigate('/medicines')}
                                  className="hover-lift"
                                >
                                  <i className="fas fa-list"></i>
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card.Body>
            </Card>
          )}

          {/* Quick Search Suggestions */}
          {!hasSearched && (
            <Row>
              <Col lg={8}>
                <Card className="modern-card">
                  <Card.Header>
                    <h6 className="mb-0">
                      <i className="fas fa-lightbulb me-2"></i>
                      Search Tips & Examples
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <h6 className="text-primary">Search Examples:</h6>
                        <ul className="list-unstyled">
                          <li className="mb-2">
                            <i className="fas fa-arrow-right text-muted me-2"></i>
                            <code>"Para"</code> - finds Paracetamol
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-arrow-right text-muted me-2"></i>
                            <code>"Vitamin"</code> - finds all vitamins
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-arrow-right text-muted me-2"></i>
                            <code>"Insulin"</code> - finds Insulin
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-arrow-right text-muted me-2"></i>
                            <code>"Anti"</code> - finds Antibiotics
                          </li>
                        </ul>
                      </Col>
                      <Col md={6}>
                        <h6 className="text-primary">Search Features:</h6>
                        <ul className="list-unstyled">
                          <li className="mb-2">
                            <i className="fas fa-check text-success me-2"></i>
                            Case-insensitive search
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-check text-success me-2"></i>
                            Partial name matching
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-check text-success me-2"></i>
                            Real-time results
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-check text-success me-2"></i>
                            Status indicators
                          </li>
                        </ul>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col lg={4}>
                <Card className="modern-card">
                  <Card.Header>
                    <h6 className="mb-0">
                      <i className="fas fa-bolt me-2"></i>
                      Quick Actions
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="d-grid gap-2">
                      <Button 
                        variant="outline-primary" 
                        onClick={() => navigate('/medicines')}
                      >
                        <i className="fas fa-list me-2"></i>
                        View All Medicines
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        onClick={() => navigate('/medicines/expired')}
                      >
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        View Expired
                      </Button>
                      <Button 
                        variant="outline-warning" 
                        onClick={() => navigate('/medicines/expiring-soon')}
                      >
                        <i className="fas fa-clock me-2"></i>
                        View Expiring Soon
                      </Button>
                      <Button 
                        className="btn-modern btn-primary-modern"
                        onClick={() => navigate('/medicines/add')}
                      >
                        <i className="fas fa-plus me-2"></i>
                        Add New Medicine
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </div>
    </div>
  );
};

export default MedicineSearch;