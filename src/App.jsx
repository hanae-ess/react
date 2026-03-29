import React from "react";
import { Card, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Product object
const product = {
  name: "Wireless Headphones",
  price: "$89.99",
  description:
    "High-quality wireless headphones with noise cancellation and long battery life.",
  image:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
};

// First name variable
const firstName = "Hanae";

// Components
function Name() {
  return <h2 className="product-name">{product.name}</h2>;
}

function Price() {
  return <h4 className="product-price">{product.price}</h4>;
}

function Description() {
  return <p className="product-description">{product.description}</p>;
}

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="product-image"
    />
  );
}

function App() {
  return (
    <Container className="app-container d-flex flex-column align-items-center justify-content-center min-vh-100">
      <Card className="product-card shadow-lg">
        <Card.Body>
          <Image />
          <div className="mt-3">
            <Name />
            <Price />
            <Description />
          </div>
        </Card.Body>
      </Card>

      <div className="greeting-box mt-4 text-center">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="profile"
            className="hello-image mt-2"
          />
        )}
      </div>
    </Container>
  );
}

export default App;