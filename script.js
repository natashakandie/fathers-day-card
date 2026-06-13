const message = `Happy Father's Day, Augustine Kibet Limo.

Dad, you are the strong tree whose shade has kept us cool, the steady lighthouse that has guided us through every storm, and the warm sunrise that makes our home feel full of hope.

Thank you for being the best parent, for taking care of us, for carrying our worries with quiet strength, and for loving us in ways that words can only try to hold.

With love always,
Your grateful children.`;

const toast = document.getElementById("toast");
const printButton = document.getElementById("printButton");
const copyButton = document.getElementById("copyButton");

function showToast(text) {
  toast.textContent = text;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.textContent = "";
  }, 2600);
}

async function copyMessage() {
  try {
    await navigator.clipboard.writeText(message);
    showToast("Message copied.");
  } catch (error) {
    showToast("Copy is unavailable here, but the message is ready on the card.");
  }
}

printButton.addEventListener("click", () => window.print());
copyButton.addEventListener("click", copyMessage);
