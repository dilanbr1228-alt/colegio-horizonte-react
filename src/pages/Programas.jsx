import "./Programas.css";

function Programas() {
  return (
    <main className="main">
      <h2 className="programas-titulo">Nuestros programas</h2>

      <section className="programas-tarjetas">
        <article className="programa">
          <div className="programa-imagen primaria">
            <span>Primaria</span>
          </div>
          <div className="programa-info">
            <h3>Primaria</h3>
            <p>Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.</p>
          </div>
        </article>

        <article className="programa">
          <div className="programa-imagen secundaria">
            <span>Secundaria</span>
          </div>
          <div className="programa-info">
            <h3>Secundaria</h3>
            <p>Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.</p>
          </div>
        </article>

        <article className="programa">
          <div className="programa-imagen media">
            <span>Media técnica</span>
          </div>
          <div className="programa-info">
            <h3>Media técnica</h3>
            <p>
              Grados 10.° y 11.° con énfasis en desarrollo de software, en
              articulación con el SENA.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default Programas;