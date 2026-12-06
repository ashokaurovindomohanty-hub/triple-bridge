export async function getQuantumId(){
  const r = await fetch("https://qrng.anu.edu.au/API/jsonI.php?length=1&type=uint16");
  const j = await r.json();
  return "q-" + j.data[0] + "-" + Date.now().toString().slice(-4);
}
