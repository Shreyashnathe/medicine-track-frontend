import React, { useState } from 'react';
import { Navbar, Nav, Container, Form, InputGroup, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const ModernNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/medicines/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <Navbar 
      expand="lg" 
      className="modern-navbar"
      bg="white"
      variant="light"
    >
      <Container>
        <Navbar.Brand onClick={() => navigate('/')} className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
          <div className="brand-icon me-2">
            <i className="fas fa-pills"></i>
          </div>
          <span className="brand-text">MediTrack Pro</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              onClick={() => navigate('/')}
              className={`nav-link-modern ${isActive('/') ? 'active' : ''}`}
            >
              <i className="fas fa-home me-2"></i>
              Home
            </Nav.Link>
            
            <Nav.Link 
              onClick={() => navigate('/medicines/dashboard')}
              className={`nav-link-modern ${isActive('/medicines/dashboard') ? 'active' : ''}`}
            >
              <i className="fas fa-chart-line me-2"></i>
              Dashboard
            </Nav.Link>
            
            <Nav.Link 
              onClick={() => navigate('/medicines')}
              className={`nav-link-modern ${isActive('/medicines') ? 'active' : ''}`}
            >
              <i className="fas fa-pills me-2"></i>
              Medicines
            </Nav.Link>
            
            <Nav.Link 
              onClick={() => navigate('/medicines/search')}
              className={`nav-link-modern ${isActive('/medicines/search') ? 'active' : ''}`}
            >
              <i className="fas fa-search me-2"></i>
              Search
            </Nav.Link>
          </Nav>
          
          {/* Search Bar */}
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <InputGroup size="sm" style={{ width: '250px' }}>
              <Form.Control
                type="search"
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input-nav"
              />
              <Button 
                variant="outline-primary" 
                type="submit"
                className="search-btn-nav"
                disabled={!searchTerm.trim()}
              >
                <i className="fas fa-search"></i>
              </Button>
            </InputGroup>
          </Form>
          
          {/* Action Buttons */}
          <div className="d-flex gap-2">
            <Button 
              variant="outline-primary"
              size="sm"
              className="btn-modern"
              onClick={() => navigate('/medicines/add')}
            >
              <i className="fas fa-plus me-1"></i>
              <span className="d-none d-md-inline">Add</span>
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default ModernNavbar;