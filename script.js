const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyHpKBxDpvLKrvkfUP55It5-ETT64LAu5_RGpi4BTMVF887fBglfZk9Ly2uS8bBMKk/exec";

const form = document.querySelector("#sheet-form");
const submitButton = document.querySelector("#submit-button");
const statusMessage = document.querySelector("#status-message");

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`.trim();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const payload = {
    submittedBy: formData.get("submittedBy").trim(),
    jobProject: formData.get("jobProject").trim(),
    inputType: formData.get("inputType").trim(),
    inputText: formData.get("inputText").trim()
  };

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";
  setStatus("");

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    if (response.type !== "opaque" && !response.ok) {
      throw new Error("Submit request failed");
    }

    form.reset();
    setStatus("Data submitted successfully", "success");
  } catch (error) {
    setStatus("Unable to submit data. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit";
  }
});
