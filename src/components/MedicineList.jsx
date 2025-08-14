import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Modal, Form, InputGroup } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../axios';

const MedicineList = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [medicineToDelete, setMedicineToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  
  const navigate = useNavigate();
  const { type } = useParams();

  useEffect(() => {
    fetchMedicines();
  }, [type]);

  useEffect(() => {
    filterAndSortMedicines();
  }, [searchTerm, medicines, sortBy, sortOrder]);

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      let endpoint = '/medicines';
      
      if (type === 'expired') {
        endpoint = '/medicines/expired';
      } else if (type === 'expiring-soon') {
        endpoint = '/medicines/expiring-soon';
      }
      
      const response = await API.get(endpoint);
      setMedicines(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch medicines');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortMedicines = () => {
    let filtered = medicines;
    
    // Filter by search term
    if (searchTerm) {
      filtered = medicines.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.medicineId.toString().includes(searchTerm)
      );
    }
    
    // Sort medicines
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'price') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      } else if (sortBy === 'expDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    setFilteredMedicines(filtered);
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/medicine/${medicineToDelete.medicineId}`);
      setMedicines(medicines.filter(med => med.medicineId !== medicineToDelete.medicineId));
      setShowDeleteModal(false);
      setMedicineToDelete(null);
    } catch (err) {
      setError('Failed to delete medicine');
      console.error('Delete error:', err);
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
      return <span className="badge-modern badge-danger tooltip-modern" data-tooltip="Medicine has expired">Expired</span>;
    } else if (daysUntilExpiry <= 30) {
      return <span className="badge-modern badge-warning tooltip-modern" data-tooltip={`Expires in ${daysUntilExpiry} days`}>Expiring Soon</span>;
    } else {
      return <span className="badge-modern badge-success tooltip-modern" data-tooltip={`${daysUntilExpiry} days remaining`}>Good</span>;
    }
  };

  const getPageTitle = () => {
    switch (type) {
      case 'expired':
        return 'Expired Medicines';
      case 'expiring-soon':
        return 'Medicines Expiring Soon';
      default:
        return 'All Medicines';
    }
  };

  const getPageIcon = () => {
    switch (type) {
      case 'expired':
        return 'fas fa-exclamation-triangle';
      case 'expiring-soon':
        return 'fas fa-clock';
      default:
        return 'fas fa-pills';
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
                <h5>Loading Medicines...</h5>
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
          {/* Page Header */}
          <div className="dashboard-header section-spacing">
            <Row className="align-items-center g-3">
              <Col>
                <h1 className="dashboard-title mb-2">
                  <i className={`${getPageIcon()} me-3`}></i>
                  {getPageTitle()}
                </h1>
                <p className="dashboard-subtitle mb-0">
                  Total: {filteredMedicines.length} medicines found
                </p>
              </Col>
              <Col xs="auto">
                <div className="d-flex gap-2 flex-wrap">
                  <Button 
                    variant="outline-secondary"
                    className="btn-modern"
                    onClick={() => navigate('/medicines/dashboard')}
                  >
                    <i className="fas fa-tachometer-alt me-2"></i>
                    Dashboard
                  </Button>
                  <Button 
                    className="btn-modern btn-primary-modern"
                    onClick={() => navigate('/medicines/add')}
                  >
                    <i className="fas fa-plus me-2"></i>
                    Add Medicine
                  </Button>
                </div>
              </Col>
            </Row>
          </div>

          {error && (
            <Alert className="alert-modern alert-danger mb-4">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
            </Alert>
          )}

          {/* Filters and Search */}
          <Card className="modern-card card-spacing">
            <Card.Body>
              <Row className="align-items-end g-3">
                <Col md={4}>
                  <Form.Label className="form-label-modern">Search Medicines</Form.Label>
                  <div className="search-modern">
                    <i className="fas fa-search search-icon"></i>
                    <Form.Control
                      type="text"
                      placeholder="Search by name or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                  </div>
                </Col>
                
                <Col md={3}>
                  <Form.Label className="form-label-modern">Sort By</Form.Label>
                  <Form.Select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="form-control-modern"
                  >
                    <option value="name">Name</option>
                    <option value="medicineId">ID</option>
                    <option value="price">Price</option>
                    <option value="count">Stock</option>
                    <option value="expDate">Expiry Date</option>
                  </Form.Select>
                </Col>
                
                <Col md={2}>
                  <Form.Label className="form-label-modern">Order</Form.Label>
                  <Form.Select 
                    value={sortOrder} 
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="form-control-modern"
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </Form.Select>
                </Col>
                
                <Col md={3}>
                  <div className="d-flex gap-2">
                    <Button 
                      variant={!type ? "primary" : "outline-primary"} 
                      onClick={() => navigate('/medicines')}
                      className="flex-fill"
                    >
                      All
                    </Button>
                    <Button 
                      variant={type === 'expired' ? "danger" : "outline-danger"} 
                      onClick={() => navigate('/medicines/expired')}
                      className="flex-fill"
                    >
                      Expired
                    </Button>
                    <Button 
                      variant={type === 'expiring-soon' ? "warning" : "outline-warning"} 
                      onClick={() => navigate('/medicines/expiring-soon')}
                      className="flex-fill"
                    >
                      Expiring
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Medicines Table */}
          <Card className="modern-card">
            <Card.Body className="p-0">
              {filteredMedicines.length === 0 ? (
                <div className="text-center p-5">
                  <i className="fas fa-pills fa-3x text-muted mb-3"></i>
                  <h5>No medicines found</h5>
                  <p className="text-muted">
                    {searchTerm ? 'Try adjusting your search terms' : 'No medicines available'}
                  </p>
                  {!searchTerm && (
                    <Button 
                      className="btn-modern btn-primary-modern"
                      onClick={() => navigate('/medicines/add')}
                    >
                      <i className="fas fa-plus me-2"></i>
                      Add Your First Medicine
                    </Button>
                  )}
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table-interactive table mb-0">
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
                      {filteredMedicines.map(medicine => (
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
                            <div className="d-flex gap-2">
                              <button
                                className="action-btn action-btn-edit tooltip-modern"
                                data-tooltip="Edit Medicine"
                                onClick={() => navigate(`/medicines/edit/${medicine.medicineId}`)}
                              >
                                <i className="fas fa-edit"></i>
                              </button>
                              <button
                                className="action-btn action-btn-delete tooltip-modern"
                                data-tooltip="Delete Medicine"
                                onClick={() => {
                                  setMedicineToDelete(medicine);
                                  setShowDeleteModal(true);
                                }}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                              <button
                                className="action-btn action-btn-view tooltip-modern"
                                data-tooltip="View Details"
                                onClick={() => navigate(`/medicines/view/${medicine.medicineId}`)}
                              >
                                <i className="fas fa-eye"></i>
                              </button>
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
        </Container>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-exclamation-triangle text-danger me-2"></i>
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete <strong>{medicineToDelete?.name}</strong>?</p>
          <div className="alert alert-warning">
            <i className="fas fa-info-circle me-2"></i>
            This action cannot be undone.
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            <i className="fas fa-trash me-2"></i>
            Delete Medicine
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default MedicineList;