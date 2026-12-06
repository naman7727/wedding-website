(function () {
  window.GendaInvitation = {
    init: function () {
      const card = document.getElementById("invite-card");
      const openButton = document.getElementById("invite-open");
      const closeButton = document.getElementById("invite-close");
      if (!card || !openButton) return;

      const inside = document.getElementById("invite-inside");

      function setOpen(isOpen) {
        card.classList.toggle("is-open", isOpen);
        openButton.setAttribute("aria-expanded", String(isOpen));
        openButton.inert = isOpen;
        if (inside) {
          inside.inert = !isOpen;
          inside.setAttribute("aria-hidden", String(!isOpen));
        }
        if (isOpen && closeButton) closeButton.focus();
        if (!isOpen) openButton.focus();
      }

      openButton.addEventListener("click", function () { setOpen(true); });
      if (closeButton) {
        closeButton.addEventListener("click", function () { setOpen(false); });
      }
    }
  };
})();
