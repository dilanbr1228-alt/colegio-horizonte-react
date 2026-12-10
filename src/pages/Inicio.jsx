import { Link } from "react-router-dom";
import "./Inicio.css";

function Inicio() {
  return (
    <main className="main">
      <section className="banner">
        <div className="banner-imagen"></div>
        <div className="banner-texto">
          <h2>Bienvenidos al Colegio Horizonte</h2>
          <p>
            Más de 25 años formando niños y jóvenes con valores, ciencia y
            tecnología.
          </p>
          <Link to="/admisiones" className="boton">
            Inscríbete ahora
          </Link>
        </div>
      </section>

      <section className="porque">
        <h3>¿Por qué elegirnos?</h3>
        <div className="porque-tarjetas">
          <article className="tarjeta">
            <h4>Docentes calificados</h4>
            <p>
              Profesores con formación de posgrado y actualización constante.
            </p>
          </article>
          <article className="tarjeta">
            <h4>Laboratorios modernos</h4>
            <p>Salas de sistemas, robótica y ciencias naturales.</p>
          </article>
          <article className="tarjeta">
            <h4>Formación integral</h4>
            <p>Arte, deporte y convivencia como parte del día a día.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Inicio;