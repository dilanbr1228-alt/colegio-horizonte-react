import "./Contacto.css";

function Contacto() {
  return (
    <main className="main">
      <section className="contacto">
        <div className="contacto-info">
          <h2>Contáctanos</h2>
          <div className="contacto-imagen">
            <span>Contáctanos</span>
          </div>
          <p>Escríbenos y te responderemos en menos de 24 horas hábiles.</p>
        </div>

        <form className="formulario">
          <label htmlFor="nombre">Nombre completo</label>
          <input type="text" id="nombre" name="nombre" />

          <label htmlFor="correo">Correo electrónico</label>
          <input type="email" id="correo" name="correo" />

          <label htmlFor="asunto">Asunto</label>
          <select id="asunto" name="asunto">
            <option>Información general</option>
            <option>Admisiones</option>
            <option>Programas</option>
            <option>Otro</option>
          </select>

          <label htmlFor="mensaje">Mensaje</label>
          <textarea id="mensaje" name="mensaje" rows="5"></textarea>

          <button type="submit" className="boton">
            Enviar
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contacto;