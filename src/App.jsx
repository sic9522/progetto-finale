import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Player from "./Components/Player";
import Risultati from "./Components/Risultati";
import Sidebar from "./Components/Sidebar";

function App() {
  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        <Col md={3} className="d-none d-md-block bg-dark">
          <div className="position-sticky top-0 vh-100 overflow-auto">
            <Sidebar />
          </div>
        </Col>
        <Col xs={12} md={9}>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/risultati" element={<Risultati />} />
          </Routes>
        </Col>
      </Row>
      <Player />
    </Container>
  );
}
export default App;
