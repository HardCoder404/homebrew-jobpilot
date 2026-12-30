const copy = document.getElementById("copy");
const command = document.getElementById("command");
copy.hidden = false;
let timer;
copy.addEventListener("click", async () => {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(command.textContent);
    copy.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Press ⌘C";
  }
  timer = setTimeout(() => {
    copy.textContent = "Copy";
  }, 2500);
});
