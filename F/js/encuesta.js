document
  .getElementById("metodologiaForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const equipo = document.getElementById("tamanoEquipo").value;
    const plazo = document.getElementById("plazo").value;
    const experiencia = document.getElementById("experiencia").value;

    let recomendacion = "";

    // Lógica basada en las metodologías de tu comparador
    if (equipo === "pequeno" && (plazo === "corto" || plazo === "medio")) {
      recomendacion = "Metodologías Ágiles (Scrum / XP)";
    } else if (equipo === "grande" && plazo === "largo") {
      recomendacion = "Modelo en Cascada";
    } else if (equipo === "mediano" && experiencia === "alta") {
      recomendacion = "Modelo en Espiral";
    } else if (equipo === "mediano" && experiencia === "media") {
      recomendacion = "Modelo Incremental / Prototipos";
    } else {
      recomendacion = "DevOps";
    }

    const resultadoDiv = document.getElementById("resultadoEncuesta");
    resultadoDiv.textContent = "Recomendación: " + recomendacion;
    resultadoDiv.style.display = "block"; // Solo se muestra después de presionar el botón
  });
