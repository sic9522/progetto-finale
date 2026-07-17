import { Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useMediaQuery } from "../hooks";
import { CopertinaBrano } from "./Copertina";
import Spinner from "./Spinner";
function visibilita(i) {
  if (i < 4) return "";
  if (i < 6) return "d-none d-sm-block";
  return "d-none d-md-block";
}
function Sezione({ titolo, elementi, errore, caricamento, Scheda = CopertinaBrano }) {
  const carosello = useMediaQuery("(min-width: 992px)");
  return (
    <div className="py-3">
      {titolo && <h2 className="text-light fw-bold">{titolo}</h2>}
      {errore && <p className="text-danger">{errore}</p>}
      {caricamento ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <Spinner />
        </div>
      ) : carosello ? (
        <Swiper
          className="sezione-swiper"
          modules={[Navigation, Autoplay]}
          navigation
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          slidesPerView={4}
          spaceBetween={12}
        >
          {elementi.map((elemento) => (
            <SwiperSlide key={elemento.id}>
              <Scheda elemento={elemento} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <Row className="g-2">
          {elementi.map((elemento, i) => (
            <Col
              key={elemento.id}
              xs={6}
              sm={4}
              md={3}
              className={visibilita(i)}
            >
              <Scheda elemento={elemento} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
export default Sezione;
