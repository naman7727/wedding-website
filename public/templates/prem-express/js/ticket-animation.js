(function () {
  function open() {
    const dialog = document.getElementById("pass");
    if (window.PremOverlays) {
      PremOverlays.remember(document.activeElement);
      PremOverlays.lock(true);
    }
    dialog.innerHTML = "";
    dialog.hidden = false;
    const sheet = document.createElement("article");
    sheet.className = "sheet pass-sheet";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "sheet__close";
    closeBtn.textContent = weddingData.ui.close;
    closeBtn.addEventListener("click", function () { if (window.PremOverlays) PremOverlays.close(); });
    const script = document.createElement("p");
    script.className = "script";
    script.textContent = weddingData.invitationTitle;
    const names = document.createElement("h2");
    names.textContent = weddingData.brideName + " & " + weddingData.groomName;
    const line = document.createElement("p");
    line.textContent = weddingData.journeySubtitle;
    const stubs = document.createElement("div");
    stubs.className = "stubs";
    [
      ["From", weddingData.departure],
      ["To", weddingData.destination],
      ["Date", formatDay(weddingData.weddingDate)],
      ["Class", weddingData.ticketClass]
    ].forEach(function (pair) {
      const block = document.createElement("p");
      const span = document.createElement("span");
      span.textContent = pair[0];
      const strong = document.createElement("strong");
      strong.textContent = pair[1];
      block.append(span, strong);
      stubs.append(block);
    });
    sheet.append(closeBtn, script, names, line, stubs);
    dialog.append(sheet);
    dialog.setAttribute("aria-label", weddingData.ui.yourTicket);
    closeBtn.focus();
  }

  window.PremTicket = {
    init: function () {
      ["platform-pass", "pass-open"].forEach(function (id) {
        const button = document.getElementById(id);
        if (button) button.addEventListener("click", open);
      });
    }
  };
})();
