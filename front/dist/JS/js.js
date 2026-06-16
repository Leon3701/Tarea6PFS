function mostrar(id) {
  document.getElementById("inicio").classList.add("d-none");
  document.getElementById("agendas").classList.add("d-none");
  document.getElementById("cita").classList.add("d-none");
  document.getElementById("panel").classList.add("d-none");
  document.getElementById("alta").classList.add("d-none");

  document.getElementById(id).classList.remove("d-none");
}

function cargarDetalle(fecha, hora, odonto, trat, estado) {
  document.getElementById("fecha").innerText = fecha;
  document.getElementById("hora").innerText = hora;
  document.getElementById("odonto").innerText = odonto;
  document.getElementById("trat").innerText = trat;
  document.getElementById("estado").innerText = estado;
}

document.getElementById("formCita").addEventListener("submit", function (e) {
  e.preventDefault();
  let modal = new bootstrap.Modal(document.getElementById("modalExito"));
  modal.show();
});

document.getElementById("formProfe").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Profesional registrado.");
});