document.addEventListener("DOMContentLoaded", () => {

  const infoDiv = document.getElementById("info");
  console.log("Texto dentro de #info:", infoDiv.textContent);


  const primerDetalle = document.querySelector(".detalle");
  primerDetalle.textContent = "Este es un detalle modificado";

  const parrafos = document.querySelectorAll("p");
  parrafos.forEach(p => {
    p.style.backgroundColor = "lightblue";
    p.style.color = "#000";
    p.style.padding = "5px";
    p.style.borderRadius = "5px";
  });
});
