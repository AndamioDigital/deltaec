// El correo que recibe las solicitudes, por partes: así no lo recogen los robots que leen la página
const CORREO = ["p.catagua.l", "gmail.com"].join("@");

const f = document.getElementById("f-licencia"), falta = document.getElementById("falta"), aviso = document.getElementById("aviso");
const v = (k) => f.elements[k].value.trim();
// 16 letras o números, en grupos de cuatro, como lo muestra DeltaEC
const codigo = () => (v("codigo").toUpperCase().match(/[A-Z0-9]/g) || []).join("");
const enGrupos = () => (codigo().match(/.{1,4}/g) || []).join("-");
f.elements.codigo.addEventListener("blur", () => { f.elements.codigo.value = enGrupos(); });

function revisar() {
  const mal = [];
  if (!v("nombre")) mal.push(["nombre", "tu nombre"]);
  if (!v("correo") || !f.elements.correo.checkValidity()) mal.push(["correo", "un correo válido"]);
  if (codigo().length !== 16) mal.push(["codigo", "el código de equipo con sus 16 caracteres"]);
  for (const k of ["nombre", "correo", "codigo"]) f.elements[k].setAttribute("aria-invalid", mal.some((m) => m[0] === k));
  falta.hidden = !mal.length;
  falta.textContent = mal.length ? "Falta " + mal.map((m) => m[1]).join(", ").replace(/, ([^,]*)$/, " y $1") + "." : "";
  if (mal.length) f.elements[mal[0][0]].focus();
  return !mal.length;
}

function texto() {
  return ["Solicito una licencia de DeltaEC.", "", "Nombre: " + v("nombre"), "Correo: " + v("correo"),
    ...(v("institucion") ? ["Institución: " + v("institucion")] : []), "Código de equipo: " + enGrupos(),
    ...(v("uso") ? ["Uso: " + v("uso")] : [])].join("\r\n");
}

f.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!revisar()) return;
  location.href = "mailto:" + CORREO + "?subject=" + encodeURIComponent("Licencia de DeltaEC, " + v("nombre")) + "&body=" + encodeURIComponent(texto());
  aviso.textContent = "Si no se abrió tu correo, copia los datos y envíalos a " + CORREO + ".";
});

document.getElementById("copiar").addEventListener("click", async () => {
  if (!revisar()) return;
  try { await navigator.clipboard.writeText(texto()); aviso.textContent = "Datos copiados." + " Envíalos a " + CORREO + "."; }
  catch { aviso.textContent = "El navegador no permitió copiar. Usa Preparar correo."; }
});
