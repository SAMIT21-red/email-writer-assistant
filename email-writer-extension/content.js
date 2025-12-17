console.log("Email Writer Assistant loaded - INLINE MODE");

/* -----------------------------------
   Find Gmail editor
------------------------------------ */
function getEditor() {
  return document.querySelector('div[aria-label="Message Body"]');
}

/* -----------------------------------
   Extract visible email text
------------------------------------ */
function getEmailContent() {
  const bodies = document.querySelectorAll("div.a3s");
  let text = "";

  bodies.forEach(b => {
    if (b.innerText && b.offsetParent !== null) {
      text += b.innerText.trim() + "\n";
    }
  });

  return text.trim();
}

/* -----------------------------------
   Find SEND button container
------------------------------------ */
function getSendButtonContainer() {
  const sendBtn = document.querySelector(
    'div[role="button"][data-tooltip^="Send"]'
  );
  return sendBtn ? sendBtn.parentElement : null;
}

/* -----------------------------------
   Insert AI Reply Button INLINE
------------------------------------ */
function insertButton() {
  if (document.getElementById("ai-reply-btn")) return;

  const editor = getEditor();
  if (!editor) return;

  const sendContainer = getSendButtonContainer();
  if (!sendContainer) return;

  const btn = document.createElement("button");
  btn.id = "ai-reply-btn";
  btn.innerText = "✨ AI Reply";

  btn.style.cssText = `
    margin-left: 8px;
    padding: 6px 12px;
    background: #1a73e8;
    color: white;
    border: none;
    border-radius: 18px;
    cursor: pointer;
    font-size: 13px;
  `;

  btn.onclick = handleAiReply;

  sendContainer.prepend(btn);
}

/* -----------------------------------
   Handle AI Reply Click
------------------------------------ */
function handleAiReply() {
  console.log("AI Reply clicked");

  const editor = getEditor();
  if (!editor) return;

  const emailText = getEmailContent();
  if (!emailText) {
    editor.textContent = "Please open an email and click Reply first.";
    return;
  }

  editor.textContent = "✨ Generating AI reply...";

  chrome.runtime.sendMessage(
    {
      type: "GENERATE_REPLY",
      payload: {
        emailContent: emailText,
        tone: "friendly"
      }
    },
    response => {
      if (response && response.success) {
        editor.textContent = response.text;
        editor.dispatchEvent(new Event("input", { bubbles: true }));
      } else {
       alert("Could not reach AI service. Is the backend running?");
      }
    }
  );
}

/* -----------------------------------
   Observe Gmail DOM
------------------------------------ */
const observer = new MutationObserver(insertButton);

observer.observe(document.body, {
  childList: true,
  subtree: true
});
