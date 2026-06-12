import React from "react";
import { Container } from "react-bootstrap";

export default function Home() {
  return (
    <Container className="py-5">
      <div className="text-center">
        <h1 className="display-4 mb-4">Welcome to React Router App Home</h1>
        <p className="lead mb-5">
          Build amazing applications with React Router and Bootstrap styling
        </p>
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">⚡ Fast</h5>
                <p className="card-text">
                  Experience blazing-fast navigation with React Router
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">🎨 Beautiful</h5>
                <p className="card-text">
                  Elegant UI design with Bootstrap components
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">📱 Responsive</h5>
                <p className="card-text">
                  Works perfectly on all devices and screen sizes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


    </Container>

    
  );
}
