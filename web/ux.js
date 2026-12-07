"use strict";
(() => {
  const selector =
    "#login-form,#auth-extra,#estancia-form,#profile-form,#search-form";
  let serial = 0;
  function preparar() {
    document.querySelectorAll(selector).forEach((f) => {
      f.noValidate = true;
    });
  }
  function mensaje(campo) {
    const v = campo.value.trim(),
      x = campo.validity;
    if (campo.required && !v) return "Completa este campo.";
    if (!v && !x.badInput) return "";
    if (x.badInput) return "Escribe un número válido.";
    if (x.typeMismatch && campo.type === "email")
      return "Escribe un correo válido, por ejemplo nombre@correo.com.";
    if (x.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
    if (x.rangeUnderflow)
      return campo.type === "date"
        ? "Elige una fecha igual o posterior al mínimo indicado."
        : `El valor mínimo es ${campo.min}.`;
    if (x.rangeOverflow) return `El valor máximo es ${campo.max}.`;
    if (x.stepMismatch)
      return campo.name === "huespedes"
        ? "Indica un número entero de huéspedes."
        : "Revisa el valor; usa como máximo dos decimales para el importe.";
    if (campo.name === "dni" && !/^[0-9]{8}$/.test(v))
      return "El DNI debe tener 8 dígitos, incluidos los ceros iniciales.";
    if (
      ["celular", "tel"].includes(campo.name) &&
      !/^(9[0-9]{8}|\+[1-9][0-9]{7,14})$/.test(v.replace(/[ ()-]/g, ""))
    )
      return "Usa 9 dígitos empezando por 9, o el código internacional con +.";
    if (x.patternMismatch)
      return campo.title || "Revisa el formato de este campo.";
    return x.valid ? "" : "Revisa el valor de este campo.";
  }
  function error(campo, texto) {
    if (!campo.dataset.uxError) campo.dataset.uxError = "ux-error-" + ++serial;
    const id = campo.dataset.uxError;
    let nota = document.getElementById(id);
    if (!nota) {
      nota = document.createElement("span");
      nota.id = id;
      nota.className = "ux-field-error";
      nota.setAttribute("aria-live", "polite");
      (
        campo.closest(".input-shell,.search-control") || campo
      ).insertAdjacentElement("afterend", nota);
    }
    nota.textContent = texto;
    nota.hidden = !texto;
    campo.setAttribute("aria-invalid", String(!!texto));
    const refs = new Set(
      (campo.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(Boolean),
    );
    if (texto) refs.add(id);
    else refs.delete(id);
    if (refs.size) campo.setAttribute("aria-describedby", [...refs].join(" "));
    else campo.removeAttribute("aria-describedby");
  }
  function validar(f) {
    const campos = [...f.querySelectorAll("input,select,textarea")].filter(
      (c) => !c.disabled && c.willValidate,
    );
    const fallos = new Map(campos.map((c) => [c, mensaje(c)]));
    const entrada = f.elements.entrada || f.elements.arrival;
    const salida = f.elements.salida || f.elements.departure;
    if (
      entrada &&
      (entrada.value || (salida && !salida.disabled && salida.value))
    ) {
      if (!entrada.value)
        fallos.set(entrada, "Selecciona la fecha de llegada.");
      else if (entrada.value < MAPO.hoy())
        fallos.set(entrada, "La llegada debe ser hoy o una fecha posterior.");
      if (salida && !salida.disabled) {
        if (!salida.value) fallos.set(salida, "Selecciona la fecha de salida.");
        else if (entrada.value && salida.value <= entrada.value)
          fallos.set(salida, "La salida debe ser posterior a la llegada.");
      }
    }
    let primero;
    for (const [c, t] of fallos) {
      error(c, t);
      if (t && !primero) primero = c;
    }
    if (primero) primero.focus();
    return !primero;
  }
  document.addEventListener(
    "submit",
    (e) => {
      if (!e.target.matches(selector)) return;
      if (!validar(e.target)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  document.addEventListener("input", (e) => {
    if (
      e.target.matches("input,select,textarea") &&
      e.target.closest(selector) &&
      e.target.hasAttribute("data-ux-error")
    )
      error(e.target, mensaje(e.target));
  });
  document.addEventListener("reset", (e) => {
    if (!e.target.matches(selector)) return;
    e.target.querySelectorAll("[data-ux-error]").forEach((c) => error(c, ""));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-skip-main]")) return;
    e.preventDefault();
    const section = document.querySelector(".screen:not([hidden])");
    const target = section?.querySelector("main,h1") || section;
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus();
    }
  });
  preparar();
  new MutationObserver(preparar).observe(document.body, {
    childList: true,
    subtree: true,
  });
  window.UXMAPO = {
    validar,
    pasos(activo) {
      return `<ol class="ux-steps" aria-label="Pasos de la solicitud">${["Elige tu estancia", "Revisa y envía", "Espera la confirmación"].map((s, i) => `<li ${i + 1 === activo ? 'aria-current="step"' : ""}><span>${i + 1}</span>${s}</li>`).join("")}</ol>`;
    },
  };
})();
