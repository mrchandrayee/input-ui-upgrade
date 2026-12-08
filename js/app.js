(() => {
  const input = document.getElementById("premium-username");
  const field = document.getElementById("premium-field");
  const counter = document.getElementById("char-count");
  const maxLength = Number(input.maxLength);

  function updateInputState() {
    const length = input.value.length;
    counter.textContent = `${length}/${maxLength}`;
    field.classList.toggle("has-value", length > 0);
    input.setAttribute("aria-valuetext", `${length} of ${maxLength} characters`);
  }

  input.addEventListener("input", updateInputState);
  input.addEventListener("change", updateInputState);
  updateInputState();
})();
