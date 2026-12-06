(function () {
  window.PremCamera = {
    LEAD: 0.72,
    size: 1,
    vertical: false,
    init: function () {
      this.stage = document.getElementById("stage");
      this.world = document.getElementById("world");
      this.mq = window.matchMedia("(max-width: 860px)");
      const self = this;
      this.layout();
      this.mq.addEventListener("change", function () { self.layout(); });
      window.addEventListener("resize", function () { self.layout(); });
    },
    layout: function () {
      this.vertical = this.mq.matches;
      this.stage.classList.toggle("is-vertical", this.vertical);
      const size = this.vertical ? this.stage.clientHeight : this.stage.clientWidth;
      this.size = size || 1;
      const leadPx = Math.round(this.size * this.LEAD);
      const preface = document.getElementById("preface");
      preface.style.flexBasis = leadPx + "px";
      preface.style.width = this.vertical ? "100%" : leadPx + "px";
      preface.style.height = this.vertical ? leadPx + "px" : "100%";
      document.querySelectorAll(".halt").forEach(function (halt) {
        halt.style.flexBasis = size + "px";
        halt.style.width = this.vertical ? "100%" : size + "px";
        halt.style.height = this.vertical ? size + "px" : "100%";
      }, this);
      if (window.PremEngine) this.apply(PremEngine.getProgress());
    },
    apply: function (progress) {
      const px = (this.LEAD + progress) * this.size;
      this.world.style.transform = this.vertical
        ? "translate3d(0," + -px + "px,0)"
        : "translate3d(" + -px + "px,0,0)";
      const shift = this.vertical ? 0 : 1;
      document.getElementById("range-far").style.transform = "translate3d(" + (-progress * 28 * shift) + "px," + (this.vertical ? -progress * 12 : 0) + "px,0)";
      document.getElementById("range-mid").style.transform = "translate3d(" + (-progress * 52 * shift) + "px," + (this.vertical ? -progress * 20 : 0) + "px,0)";
      document.getElementById("range-near").style.transform = "translate3d(" + (-progress * 86 * shift) + "px," + (this.vertical ? -progress * 32 : 0) + "px,0)";
      const sleepers = document.querySelector(".sleepers");
      if (sleepers) {
        const offset = (progress * this.size) % 48;
        sleepers.style.backgroundPosition = offset + "px 0";
      }
    }
  };
})();
