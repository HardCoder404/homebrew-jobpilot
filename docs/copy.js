for (const row of document.querySelectorAll(".cmd")) {
  const copy = row.querySelector("button");
  const command = row.querySelector("code");
  const label = copy.getAttribute("aria-label");
  copy.hidden = false;
  let timer;
  copy.addEventListener("click", async () => {
    let message;
    try {
      await navigator.clipboard.writeText(command.textContent);
      message = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message = /Mac/.test(navigator.platform) ? "Press ⌘C" : "Press Ctrl+C";
    }
    clearTimeout(timer);
    copy.textContent = message;
    copy.setAttribute("aria-label", message);
    timer = setTimeout(() => {
      copy.textContent = "Copy";
      copy.setAttribute("aria-label", label);
    }, 2500);
  });
}
