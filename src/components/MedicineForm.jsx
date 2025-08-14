import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../axios';

const MedicineForm = () => {
  const [formData, setFormData] = useState({
    medicineId: '',
    name: '',
    price: '',
    count: '',
    expDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchMedicine(id);
    }
  }, [id]);

  const fetchMedicine = async (medicineId) => {
    try {
      setFetchLoading(true);
      const response = await API.get(`/medicine/${medicineId}`);
      const medicine = response.data;
      
      setFormData({
        medicineId: medicine.medicineId,
        name: medicine.name,
        price: medicine.price,
        count: medicine.count,
        expDate: medicine.expDate
      });
    } catch (err) {
      setError('Failed to fetch medicine details');
      console.error('Fetch error:', err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.medicineId || formData.medicineId <= 0) {
      errors.medicineId = 'Medicine ID must be a positive number';
    }
    
    if (!formData.name.trim()) {
      errors.name = 'Medicine name is required';
    } else if (formData.name.length > 255) {
      errors.name = 'Medicine name must not exceed 255 characters';
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Price must be greater than 0';
    }
    
    if (!formData.count || parseInt(formData.count) < 0) {
      errors.count = 'Count must be non-negative';
    }
    
    if (!formData.expDate) {
      errors.expDate = 'Expiry date is required';
    } else {
      const expDate = new Date(formData.expDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (expDate < today) {
        errors.expDate = 'Expiry date cannot be in the past';
      }
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      const medicineData = {
        medicineId: parseInt(formData.medicineId),
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        count: parseInt(formData.count),
        expDate: formData.expDate
      };
      
      if (isEdit) {
        await API.put(`/medicine/${id}`, medicineData);
        setSuccess('Medicine updated successfully!');
      } else {
        await API.post('/medicine', medicineData);
        setSuccess('Medicine added successfully!');
      }
      
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/medicines');
      }, 1500);
      
    } catch (err) {
      if (err.response?.status === 409) {
        setError('Medicine with this ID already exists');
      } else if (err.response?.status === 404) {
        setError('Medicine not found');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError(`Failed to ${isEdit ? 'update' : 'add'} medicine`);
      }
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (fetchLoading) {
    return (
      <div className="main-container">
        <div className="content-wrapper">
          <Container>
            <div className="d-flex justify-content-center align-items-center" style={{height: '400px'}}>
              <div className="text-center">
                <div className="loading-spinner mb-3"></div>
                <h5>Loading Medicine Details...</h5>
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
        <Container className="page-container">
          <Row className="justify-content-center">
            <Col lg={8} xl={6}>
              {/* Page Header */}
              <div className="dashboard-header section-spacing">
                <div className="text-center">
                  <h1 className="dashboard-title mb-2">
                    <i className={`fas ${isEdit ? 'fa-edit' : 'fa-plus'} me-3`}></i>
                    {isEdit ? 'Edit Medicine' : 'Add New Medicine'}
                  </h1>
                  <p className="dashboard-subtitle mb-0">
                    {isEdit ? 'Update medicine information' : 'Enter medicine details to add to inventory'}
                  </p>
                </div>
              </div>

              <Card className="modern-card">
                <Card.Header className="card-header">
                  <h5 className="mb-0">
                    <i className="fas fa-pills me-2"></i>
                    Medicine Information
                  </h5>
                </Card.Header>
                <Card.Body>
                  {error && (
                    <Alert className="alert-modern alert-danger mb-4">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      {error}
                    </Alert>
                  )}
                  
                  {success && (
                    <Alert className="alert-modern alert-success mb-4">
                      <i className="fas fa-check-circle me-2"></i>
                      {success}
                    </Alert>
                  )}
                  
                  <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group className="element-spacing">
                          <Form.Label className="form-label-modern">
                            <i className="fas fa-hashtag me-1"></i>
                            Medicine ID *
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text>
                              <i className="fas fa-hashtag"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="number"
                              name="medicineId"
                              value={formData.medicineId}
                              onChange={handleChange}
                              placeholder="Enter medicine ID"
                              required
                              disabled={isEdit}
                              min="1"
                              className={`form-control-modern ${validationErrors.medicineId ? 'is-invalid' : ''}`}
                            />
                          </InputGroup>
                          {validationErrors.medicineId && (
                            <div className="invalid-feedback d-block">
                              {validationErrors.medicineId}
                            </div>
                          )}
                          {isEdit && (
                            <Form.Text className="text-muted">
                              <i className="fas fa-info-circle me-1"></i>
                              ID cannot be changed when editing
                            </Form.Text>
                          )}
                        </Form.Group>
                      </Col>
                      
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="form-label-modern">
                            <i className="fas fa-pills me-1"></i>
                            Medicine Name *
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text>
                              <i className="fas fa-pills"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter medicine name"
                              required
                              maxLength="255"
                              className={`form-control-modern ${validationErrors.name ? 'is-invalid' : ''}`}
                            />
                          </InputGroup>
                          {validationErrors.name && (
                            <div className="invalid-feedback d-block">
                              {validationErrors.name}
                            </div>
                          )}
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="form-label-modern">
                            <i className="fas fa-rupee-sign me-1"></i>
                            Price (₹) *
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text>
                              <i className="fas fa-rupee-sign"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="number"
                              name="price"
                              value={formData.price}
                              onChange={handleChange}
                              placeholder="Enter price"
                              required
                              min="0.01"
                              step="0.01"
                              className={`form-control-modern ${validationErrors.price ? 'is-invalid' : ''}`}
                            />
                          </InputGroup>
                          {validationErrors.price && (
                            <div className="invalid-feedback d-block">
                              {validationErrors.price}
                            </div>
                          )}
                        </Form.Group>
                      </Col>
                      
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="form-label-modern">
                            <i className="fas fa-boxes me-1"></i>
                            Stock Count *
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text>
                              <i className="fas fa-boxes"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="number"
                              name="count"
                              value={formData.count}
                              onChange={handleChange}
                              placeholder="Enter stock count"
                              required
                              min="0"
                              className={`form-control-modern ${validationErrors.count ? 'is-invalid' : ''}`}
                            />
                          </InputGroup>
                          {validationErrors.count && (
                            <div className="invalid-feedback d-block">
                              {validationErrors.count}
                            </div>
                          )}
                          {formData.count && parseInt(formData.count) < 20 && (
                            <Form.Text className="text-warning">
                              <i className="fas fa-exclamation-triangle me-1"></i>
                              Low stock warning (below 20 units)
                            </Form.Text>
                          )}
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label className="form-label-modern">
                        <i className="fas fa-calendar me-1"></i>
                        Expiry Date *
                      </Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className="fas fa-calendar"></i>
                        </InputGroup.Text>
                        <Form.Control
                          type="date"
                          name="expDate"
                          value={formData.expDate}
                          onChange={handleChange}
                          required
                          min={getTodayDate()}
                          className={`form-control-modern ${validationErrors.expDate ? 'is-invalid' : ''}`}
                        />
                      </InputGroup>
                      {validationErrors.expDate && (
                        <div className="invalid-feedback d-block">
                          {validationErrors.expDate}
                        </div>
                      )}
                      <Form.Text className="text-muted">
                        <i className="fas fa-info-circle me-1"></i>
                        Select the expiry date for this medicine
                      </Form.Text>
                    </Form.Group>

                    <div className="d-flex gap-3 justify-content-end pt-3 border-top">
                      <Button 
                        variant="outline-secondary" 
                        onClick={() => navigate('/medicines')}
                        disabled={loading}
                        className="px-4"
                      >
                        <i className="fas fa-times me-2"></i>
                        Cancel
                      </Button>
                      <Button 
                        type="submit"
                        disabled={loading}
                        className="btn-modern btn-primary-modern px-4"
                      >
                        {loading ? (
                          <>
                            <div className="loading-spinner me-2"></div>
                            {isEdit ? 'Updating...' : 'Adding...'}
                          </>
                        ) : (
                          <>
                            <i className={`fas ${isEdit ? 'fa-save' : 'fa-plus'} me-2`}></i>
                            {isEdit ? 'Update Medicine' : 'Add Medicine'}
                          </>
                        )}
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default MedicineForm;