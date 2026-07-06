const bee = document.querySelector(".bee");
window.addEventListener("mousemove", (event) => {
  if (!bee) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 10;
  const y = (event.clientY / window.innerHeight - 0.5) * 10;
  bee.style.translate = `${x}px ${y}px`;
});
