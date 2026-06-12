import React from "react";
import { Container } from "react-bootstrap";

export default function Services() {
  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 mb-3">Our Services</h1>
        <p className="lead text-muted">
          Comprehensive solutions to meet all your web development needs
        </p>
      </div>

      <div className="row">
        {/* Card 1 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                🚀
              </div>
              <h5 className="card-title mb-3">Web Development</h5>
              <p className="card-text text-muted">
                Build modern, responsive websites using React and latest web
                technologies
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                🎯
              </div>
              <h5 className="card-title mb-3">UI/UX Design</h5>
              <p className="card-text text-muted">
                Create beautiful and intuitive user interfaces that engage your
                audience
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                📊
              </div>
              <h5 className="card-title mb-3">Performance Optimization</h5>
              <p className="card-text text-muted">
                Optimize your applications for speed and efficiency
              </p>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                🔒
              </div>
              <h5 className="card-title mb-3">Security</h5>
              <p className="card-text text-muted">
                Implement robust security measures to protect your application
              </p>
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                🌐
              </div>
              <h5 className="card-title mb-3">SEO Optimization</h5>
              <p className="card-text text-muted">
                Make your website discoverable with proper SEO practices
              </p>
            </div>
          </div>
        </div>

        {/* Card 6 */}
        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <div
                className="service-icon mb-3"
                style={{ fontSize: "3rem" }}
              >
                💻
              </div>
              <h5 className="card-title mb-3">Full Stack Solutions</h5>
              <p className="card-text text-muted">
                End-to-end development solutions for your business needs
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
    </Container>
  );
}