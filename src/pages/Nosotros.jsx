import "./Nosotros.css";

function Nosotros() {
  return (
    <main className="main">
      <section className="quienes">
        <div className="quienes-imagen">
          <span>Nuestra historia</span>
        </div>
        <div className="quienes-texto">
          <h2>Quiénes somos</h2>
          <p>
            El Colegio Horizonte nació en 2001 como una apuesta de la comunidad
            por una educación de calidad en el Cauca.
          </p>
        </div>
      </section>

      <section className="mvv">
        <article className="tarjeta-mvv">
          <h3>Misión</h3>
          <p>
            Formar personas íntegras, críticas y competentes que aportan al
            desarrollo de su región.
          </p>
        </article>
        <article className="tarjeta-mvv">
          <h3>Visión</h3>
          <p>
            En 2030 ser reconocidos como el colegio líder en innovación
            educativa del suroccidente colombiano.
          </p>
        </article>
        <article className="tarjeta-mvv">
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </section>
    </main>
  );
}

export default Nosotros;