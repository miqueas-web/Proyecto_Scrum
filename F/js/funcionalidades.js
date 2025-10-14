const datos = {
  Cascada: {
    "Enfoque principal": "Lineal y secuencial.",
    "Planificación inicial": "Completa y detallada desde el inicio.",
    "Retroalimentación del cliente": "Limitada (inicio y final).",
    "Gestión de cambios": "Muy rígida, poca tolerancia.",
    "Entrega de valor": "Solo al final del proyecto.",
    Riesgos: "Altos, se detectan tarde.",
    "Adecuado para": "Proyectos con requisitos estables y críticos.",
  },
  Incremental: {
    "Enfoque principal": "Iterativo y evolutivo.",
    "Planificación inicial": "Flexible, ajustable en cada ciclo.",
    "Retroalimentación del cliente": "Frecuente en cada prototipo.",
    "Gestión de cambios": "Alta adaptabilidad.",
    "Entrega de valor": "Entregas parciales y funcionales.",
    Riesgos: "Menores, se detectan temprano.",
    "Adecuado para": "Proyectos con requisitos cambiantes.",
  },
  Espiral: {
    "Enfoque principal": "Iterativo con fuerte gestión de riesgos.",
    "Planificación inicial":
      "Planificación por fases con evaluación de riesgos.",
    "Retroalimentación del cliente":
      "Constante, especialmente al evaluar riesgos y objetivos.",
    "Gestión de cambios": "Moderada, cambios evaluados según riesgos.",
    "Entrega de valor": "Entregas por fases con validación.",
    Riesgos: "Gestionados y analizados en cada ciclo.",
    "Adecuado para": "Proyectos grandes, complejos y de alto riesgo.",
  },
  Agiles: {
    "Enfoque principal": "Iterativo, colaborativo y flexible.",
    "Planificación inicial": "Planificación adaptativa en sprints cortos.",
    "Retroalimentación del cliente":
      "Continua, con el cliente como parte del equipo.",
    "Gestión de cambios": "Muy flexible, los cambios son parte del proceso.",
    "Entrega de valor": "Entregas frecuentes al final de cada sprint.",
    Riesgos: "Bajos, gracias a validación continua.",
    "Adecuado para": "Software que requiere rápida adaptación y colaboración.",
  },
  Scrum: {
    "Enfoque principal": "Iterativo e incremental basado en sprints.",
    "Planificación inicial": "Se realiza al inicio de cada sprint.",
    "Retroalimentación del cliente":
      "Constante en reuniones y revisiones de sprint.",
    "Gestión de cambios": "Altamente flexible, se adapta en cada iteración.",
    "Entrega de valor": "Producto funcional al final de cada sprint.",
    Riesgos: "Bajos, gracias a revisiones frecuentes.",
    "Adecuado para": "Equipos colaborativos con metas cambiantes.",
  },
  XP: {
    "Enfoque principal": "Mejora continua y calidad del código.",
    "Planificación inicial": "Basada en historias de usuario cortas.",
    "Retroalimentación del cliente":
      "Diaria, con el cliente involucrado en todo momento.",
    "Gestión de cambios": "Muy flexible, se ajusta en cada iteración.",
    "Entrega de valor": "Constante, con versiones pequeñas y funcionales.",
    Riesgos: "Bajos, por pruebas y revisiones continuas.",
    "Adecuado para": "Proyectos donde la calidad del código es prioritaria.",
  },
  DevOps: {
    "Enfoque principal":
      "Entrega continua, integración y despliegue constantes.",
    "Planificación inicial": "Automatización y planificación continua.",
    "Retroalimentación del cliente":
      "Feedback rápido mediante despliegues y monitoreo.",
    "Gestión de cambios":
      "Altamente dinámica, cambios integrados automáticamente.",
    "Entrega de valor": "Entrega continua en producción.",
    Riesgos: "Bajos, por monitoreo y feedback en tiempo real.",
    "Adecuado para":
      "Sistemas que necesitan despliegue rápido y mejora continua.",
  },
};

document.getElementById("btnComparar").addEventListener("click", () => {
  const metodo1 = document.getElementById("metodo1").value;
  const metodo2 = document.getElementById("metodo2").value;

  if (!metodo1 || !metodo2) {
    alert("Selecciona ambas metodologías para comparar.");
    return;
  }

  if (metodo1 === metodo2) {
    alert("Selecciona dos metodologías diferentes.");
    return;
  }

  let tabla =
    "<table><tr><th>Aspecto</th><th>" +
    metodo1 +
    "</th><th>" +
    metodo2 +
    "</th></tr>";

  const aspectos = Object.keys(datos.Cascada);
  aspectos.forEach((aspecto) => {
    tabla += `<tr><td>${aspecto}</td><td>${datos[metodo1][aspecto]}</td><td>${datos[metodo2][aspecto]}</td></tr>`;
  });

  tabla += "</table>";
  document.getElementById("tablaComparativa").innerHTML = tabla;
});
