const encodedReferral = "aHR0cHM6Ly93d3cudGVzbGEuY29tL3JlZmVycmFsL2hhcnNoaXRoOTYwMjYw";
const referralUrl = atob(encodedReferral);

document.querySelectorAll(".js-referral-link").forEach((link) => {
  link.href = referralUrl;
  link.target = "_blank";
  link.rel = "nofollow sponsored noopener";
});

const copyButton = document.querySelector("#copy-link");
const copyStatus = document.querySelector("#copy-status");

copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(referralUrl);
    copyStatus.textContent = "Referral link copied.";
  } catch {
    copyStatus.textContent = "Copy failed. Use the Claim Tesla referral button instead.";
  }
});
