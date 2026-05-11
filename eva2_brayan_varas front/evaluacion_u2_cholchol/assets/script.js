// ==========================
// EVENTOS GENERALES
// ==========================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // MENSAJE DINÁMICO
  // ==========================

  const btnMensaje = document.getElementById("btnMensaje");
  const mensajeDinamico = document.getElementById("mensajeDinamico");

  btnMensaje.addEventListener("click", () => {
    mensajeDinamico.textContent =
      "La Municipalidad de Cholchol informa que los servicios digitales están disponibles las 24 horas.";
    mensajeDinamico.classList.remove("d-none");
  });

  // ==========================
  // ALTO CONTRASTE
  // ==========================

  const btnContraste = document.getElementById("btnContraste");

  btnContraste.addEventListener("click", () => {
    document.body.classList.toggle("alto-contraste");
  });

  // ==========================
// AGREGAR Y ELIMINAR NOTICIAS
// ==========================

const btnAgregarNoticia =
  document.getElementById("btnAgregarNoticia");

const listaNoticias =
  document.getElementById("listaNoticias");

btnAgregarNoticia.addEventListener("click", () => {

  const noticia =
    document.createElement("article");

  noticia.className =
    "col-md-4 noticia";

  noticia.innerHTML = `
    <div class="card h-100">
      <div class="card-body">

        <h3 class="h5">
          Nueva noticia municipal
        </h3>

        <p>
          Esta noticia fue agregada dinámicamente.
        </p>

        <button class="btn btn-danger btnEliminar">
          Eliminar
        </button>

      </div>
    </div>
  `;

  listaNoticias.appendChild(noticia);

  // BOTÓN ELIMINAR

  const btnEliminar =
    noticia.querySelector(".btnEliminar");

  btnEliminar.addEventListener("click", () => {

    noticia.remove();

  });

});


  // ==========================
  // BUSCADOR DE TRÁMITES
  // ==========================

  const buscador = document.getElementById("buscador");
  const resultadoTramites = document.getElementById("resultadoTramites");

  const tramites = [
    "Certificado de residencia",
    "Permiso de circulación",
    "Pago de derechos",
    "Solicitud de ayudas sociales",
    "Certificado municipal"
  ];

  buscador.addEventListener("input", () => {

  const texto = buscador.value.toLowerCase().trim();

  resultadoTramites.innerHTML = "";

  // Si el input está vacío, no mostrar nada
  if (texto === "") {
    return;
  }

  const filtrados = tramites.filter(tramite =>
    tramite.toLowerCase().includes(texto)
  );

  filtrados.forEach(tramite => {

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = tramite;

    resultadoTramites.appendChild(li);
  });

});

  // ==========================
  // VALIDACIÓN FORMULARIO
  // ==========================

  const form = document.getElementById("formContacto");

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");

  const estadoFormulario = document.getElementById("estadoFormulario");

  // VALIDACIÓN EN TIEMPO REAL

  nombre.addEventListener("keyup", validarNombre);
  correo.addEventListener("keyup", validarCorreo);
  mensaje.addEventListener("keyup", validarMensaje);

  function validarNombre() {

    if (nombre.value.trim() === "") {
      nombre.classList.add("is-invalid");
      return false;
    }

    nombre.classList.remove("is-invalid");
    nombre.classList.add("is-valid");

    return true;
  }

  function validarCorreo() {

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(correo.value)) {
      correo.classList.add("is-invalid");
      return false;
    }

    correo.classList.remove("is-invalid");
    correo.classList.add("is-valid");

    return true;
  }

  function validarMensaje() {

    if (mensaje.value.trim().length < 10) {
      mensaje.classList.add("is-invalid");
      return false;
    }

    mensaje.classList.remove("is-invalid");
    mensaje.classList.add("is-valid");

    return true;
  }

  // EVENTO SUBMIT

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombreValido = validarNombre();
    const correoValido = validarCorreo();
    const mensajeValido = validarMensaje();

    if (nombreValido && correoValido && mensajeValido) {

      estadoFormulario.textContent =
        "Formulario enviado correctamente.";

      estadoFormulario.classList.remove("text-danger");
      estadoFormulario.classList.add("text-success");

      form.reset();

    } else {

      estadoFormulario.textContent =
        "Por favor corrige los errores del formulario.";

      estadoFormulario.classList.remove("text-success");
      estadoFormulario.classList.add("text-danger");
    }
  });

  

});

