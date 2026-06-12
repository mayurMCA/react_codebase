import React from "react";
import { Container } from "react-bootstrap";

export default function About() {
  return (
    <Container className="py-5">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-4">
          <h1 className="display-5 mb-4">About Us</h1>
          <p className="lead mb-3">
            We are a team of passionate developers dedicated to creating
            exceptional web experiences.
          </p>
          <p className="mb-3">
            This application demonstrates the power of React Router combined
            with Bootstrap styling to create modern, responsive web applications
            that provide an excellent user experience across all devices.
          </p>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">✓ Professional Development</li>
            <li className="list-group-item">✓ Modern Technologies</li>
            <li className="list-group-item">✓ Quality Code</li>
            <li className="list-group-item">✓ User-Focused Design</li>
          </ul>
        </div>
        <div className="col-lg-6 mb-4">
          <div className="bg-light p-5 rounded shadow-sm text-center">
            <h3 className="mb-3">Why Choose Us?</h3>
            <p>
              We combine cutting-edge technology with user-centered design
              principles to deliver applications that are not only beautiful but
              also highly functional and performant.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
