(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : { images: {}, events: [], gallery: [] };
  var text = null;
  var panels = null;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobile = Math.min(window.innerWidth, window.innerHeight) < 900;
  var forceFallback = /(?:\?|&)fallback=1(?:&|$)/.test(location.search);
  var KEY = "vivahverse-3d-rsvp";
  var files = [
    "assets/js/three.min.js?v=1",
    "components/palace.js",
    "components/pillars.js",
    "components/fountain.js",
    "components/flower-petals.js",
    "components/hotspots.js",
    "components/information-panels.js?v=2",
    "scenes/entrance.js",
    "scenes/courtyard.js",
    "scenes/invitation-hall.js",
    "scenes/couple-hall.js?v=4",
    "scenes/family-hall.js",
    "scenes/events-courtyard.js",
    "scenes/mandap.js?v=2",
    "scenes/gallery-hall.js?v=3",
    "scenes/rsvp-room.js",
    "scenes/final-garden.js"
  ];
  var NAV = [
    ["courtyard", "Court"],
    ["invite", "Invitation"],
    ["couple", "Couple"],
    ["family", "Family"],
    ["events", "Celebrations"],
    ["mandap", "Mandap"],
    ["gallery", "Memories"],
    ["rsvp", "RSVP"],
    ["garden", "Garden"]
  ];
  var NAMES = {
    courtyard: "Royal Courtyard",
    invite: "Wedding Invitation",
    couple: "Meet the Couple",
    family: "Family Heritage",
    events: "Wedding Celebrations",
    gallery: "Explore Our Memories",
    mandap: "The Wedding Mandap",
    rsvp: "Confirm Your Attendance",
    garden: "Thank You for Celebrating With Us"
  };
  var loading = document.getElementById("loading");
  var bar = document.getElementById("load-bar");
  var canvas = document.getElementById("world");
  var gate = document.getElementById("gate");
  var nav = document.getElementById("nav");
  var where = document.getElementById("where");
  var panel = document.getElementById("panel");
  var labels = document.getElementById("labels");
  var fallback = document.getElementById("fallback");
  var viewer = document.getElementById("viewer");
  var done = 0;
  var steps = files.length + 11;
  var world = null;
  var built = {};
  var state = { scene: "entrance", entered: false, busy: false };
  var galleryIndex = 0;
  var sending = false;
  var painted = { couple: false, gallery: false };

  function tick() {
    done += 1;
    var amount = Math.min(1, done / steps);
    if (bar) bar.style.width = (amount * 100).toFixed(1) + "%";
    var live = document.getElementById("load-live");
    if (live) live.textContent = Math.round(amount * 100) + "%";
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = function () { tick(); resolve(true); };
      script.onerror = function () { tick(); resolve(false); };
      document.body.appendChild(script);
    });
  }

  function webglOk() {
    try {
      var test = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (test.getContext("webgl") || test.getContext("experimental-webgl")));
    } catch (error) {
      return false;
    }
  }

  function hideLoader() {
    loading.hidden = true;
  }

  function fillGate() {
    var names = [data.brideName, data.groomName].filter(function (item) { return item && String(item).trim(); });
    var when = text ? text.dateLine(data.weddingDate) : "";
    gate.innerHTML =
      (data.blessing ? "<p class=\"bless\">" + text.esc(data.blessing) + "</p>" : "") +
      "<h1>" + text.esc(data.title || "Welcome to Our Wedding") + "</h1>" +
      (names.length ? "<p class=\"names\">" + text.esc(names.join(" & ")) + "</p>" : "") +
      (when ? "<p class=\"when\">" + text.esc(when) + "</p>" : "") +
      '<button type="button" id="enter">Enter the Royal Palace</button>';
    gate.hidden = false;
  }

  function buildNav() {
    nav.innerHTML =
      '<p id="where"></p>' +
      '<div class="nav-row">' +
      NAV.map(function (item) {
        return '<button type="button" data-go="' + item[0] + '">' + item[1] + "</button>";
      }).join("") +
      '<button type="button" id="back" hidden>Return to the Courtyard</button>' +
      '<button type="button" id="reset">Reset View</button></div>';
    where = document.getElementById("where");
  }

  function setWhere(id) {
    if (where) where.textContent = NAMES[id] || "";
    nav.querySelectorAll("[data-go]").forEach(function (button) {
      button.setAttribute("aria-current", button.getAttribute("data-go") === id ? "true" : "false");
    });
    var back = document.getElementById("back");
    if (back) back.hidden = id === "courtyard" || id === "entrance";
  }

  function openPanel(id) {
    if (!panels || id === "courtyard" || id === "entrance") {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    var html = "";
    if (id === "invite") html = panels.invite(data);
    else if (id === "couple") html = panels.couple(data);
    else if (id === "family") html = panels.family(data);
    else if (id === "events") html = panels.events(data, null);
    else if (id === "mandap") html = panels.mandap(data);
    else if (id === "gallery") html = panels.gallery(data);
    else if (id === "rsvp") html = panels.rsvp(data);
    else if (id === "garden") html = panels.garden(data);
    panel.innerHTML = '<button type="button" class="panel-back" data-go="courtyard">Return to the Courtyard</button>' + html;
    panel.hidden = false;
    panel.scrollTop = 0;
  }

  function showFallback(reason) {
    hideLoader();
    canvas.hidden = true;
    labels.hidden = true;
    gate.hidden = true;
    if (window.Vivah && Vivah.text && Vivah.panels) {
      text = Vivah.text;
      panels = Vivah.panels;
    }
    buildNav();
    nav.hidden = false;
    fallback.hidden = false;
    fallback.innerHTML =
      "<h1>" + (text ? text.esc(data.title || "Welcome to Our Wedding") : "Welcome to Our Wedding") + "</h1>" +
      "<p>This device could not open the three-dimensional palace. Every detail, and the reply form, are here.</p>" +
      '<div class="fallback-list">' + NAV.map(function (item) {
        return '<button type="button" data-go="' + item[0] + '">' + (NAMES[item[0]] || item[1]) + "</button>";
      }).join("") + "</div>";
    state.entered = true;
    state.scene = "courtyard";
    setWhere("courtyard");
    if (reason) console.warn(reason);
  }

  function go(id) {
    if (!world) {
      state.scene = id;
      setWhere(id);
      openPanel(id);
      return;
    }
    world.show(id);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-go]");
    if (button) {
      go(button.getAttribute("data-go"));
      return;
    }
    var focus = event.target.closest("[data-focus]");
    if (focus && world) world.focusCouple(focus.getAttribute("data-focus"));
    var eventButton = event.target.closest("[data-event]");
    if (eventButton) {
      var index = Number(eventButton.getAttribute("data-event"));
      if (world) world.showEvent(index);
      else {
        panel.innerHTML = '<button type="button" class="panel-back" data-go="courtyard">Return to the Courtyard</button>' + panels.events(data, index);
      }
    }
    if (event.target.closest("[data-events-list]")) {
      if (world) world.showEvent(null);
      else openPanel("events");
    }
    var shot = event.target.closest("[data-gallery]");
    if (shot) openViewer(Number(shot.getAttribute("data-gallery")));
    var attend = event.target.closest("[data-attend]");
    if (attend) setAttendance(attend.getAttribute("data-attend"));
    if (event.target.id === "back" || event.target.classList.contains("panel-back")) go("courtyard");
    if (event.target.id === "reset" && world) world.resetView();
    if (event.target.id === "viewer-close") viewer.close();
    if (event.target.id === "viewer-next") stepViewer(1);
    if (event.target.id === "viewer-prev") stepViewer(-1);
  });

  document.addEventListener("submit", function (event) {
    if (event.target.id === "rsvp-form") {
      event.preventDefault();
      sendRsvp(event.target);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (viewer.open) {
      viewer.close();
      return;
    }
    if (state.entered && state.scene !== "courtyard") go("courtyard");
  });

  function setAttendance(value) {
    var form = document.getElementById("rsvp-form");
    if (!form) return;
    form.elements.attendance.value = value;
    form.querySelectorAll("[data-attend]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-attend") === value ? "true" : "false");
    });
    form.querySelectorAll(".only-yes").forEach(function (field) {
      field.hidden = value !== "yes";
    });
  }

  function fieldError(form, name, message) {
    var field = form.querySelector('[data-field="' + name + '"]');
    if (!field) return;
    var note = field.querySelector(".error");
    if (!message) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.className = "error";
      field.appendChild(note);
    }
    note.textContent = message;
  }

  function readStore() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch (error) { return []; }
  }

  function sendRsvp(form) {
    if (sending) return;
    var name = form.guestName.value.trim();
    var email = form.email.value.trim();
    var phone = form.phone.value.trim();
    var attendance = form.attendance.value;
    var attendees = form.attendees.value;
    var meal = form.meal.value;
    var message = form.message.value.trim();
    ["guestName", "email", "phone", "attendance", "attendees", "meal"].forEach(function (key) { fieldError(form, key, ""); });
    var valid = true;
    if (name.length < 2) { fieldError(form, "guestName", "Please enter your name."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fieldError(form, "email", "Please enter a valid email."); valid = false; }
    if (phone.replace(/\D/g, "").length < 8) { fieldError(form, "phone", "Please enter a valid mobile number."); valid = false; }
    if (attendance !== "yes" && attendance !== "no") { fieldError(form, "attendance", "Please choose whether you will attend."); valid = false; }
    if (attendance === "yes") {
      var count = Number(attendees);
      var limit = Number(data.guestLimit || 6);
      if (!count || count < 1 || count > limit) { fieldError(form, "attendees", "Please enter the number of guests."); valid = false; }
      if (!meal) { fieldError(form, "meal", "Please choose a meal preference."); valid = false; }
    }
    var status = document.getElementById("rsvp-status");
    if (!valid) {
      status.textContent = "";
      return;
    }
    var stored = readStore();
    if (stored.some(function (item) { return String(item.email).toLowerCase() === email.toLowerCase(); })) {
      status.textContent = "This email has already been recorded.";
      status.className = "status-bad";
      return;
    }
    var payload = {
      name: name,
      email: email,
      phone: phone,
      attendance: attendance,
      attendees: attendance === "yes" ? Number(attendees) : "",
      meal: attendance === "yes" ? meal : "",
      dietary: "",
      message: message
    };
    var submit = form.querySelector('[type="submit"]');
    sending = true;
    submit.disabled = true;
    submit.textContent = "Sending...";
    status.className = "";
    status.textContent = "";
    var endpoint = String(data.rsvpEndpoint || "").trim();
    function finish(ok, line, save) {
      sending = false;
      submit.disabled = false;
      submit.textContent = "Send Reply";
      status.textContent = line;
      status.className = ok ? "status-ok" : "status-bad";
      if (save) {
        stored.push(payload);
        localStorage.setItem(KEY, JSON.stringify(stored));
      }
    }
    if (!endpoint) {
      finish(true, "Your reply has been saved on this device.", true);
      return;
    }
    var signal = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: signal
    }).then(function (response) {
      if (!response.ok) throw new Error("status");
      finish(true, "Your reply has arrived. We look forward to seeing you.", true);
    }).catch(function () {
      finish(false, "The reply could not be sent. Nothing was recorded. Please try again.", false);
    });
  }

  function galleryItems() {
    return (data.gallery || []).map(function (item) {
      var image = data.images ? data.images[item.image] : null;
      return {
        caption: item.caption || "",
        jpg: image && image.jpg,
        alt: image && image.alt,
        video: item.video || ""
      };
    }).filter(function (item) { return item.jpg || item.video; });
  }

  function openViewer(index) {
    var items = galleryItems();
    if (!items.length) return;
    galleryIndex = (index + items.length) % items.length;
    var item = items[galleryIndex];
    var image = viewer.querySelector("img");
    var video = viewer.querySelector("video");
    image.hidden = !item.jpg;
    video.hidden = !item.video;
    if (item.jpg) {
      image.src = item.jpg;
      image.alt = item.alt || item.caption || "";
    } else image.removeAttribute("src");
    if (item.video) video.src = item.video;
    else { video.pause(); video.removeAttribute("src"); }
    viewer.querySelector("#viewer-caption").textContent = item.caption || "";
    if (!viewer.open) viewer.showModal();
  }

  function stepViewer(step) {
    openViewer(galleryIndex + step);
  }

  function startWorld() {
    text = Vivah.text;
    panels = Vivah.panels;
    var THREE = window.THREE;
    var kit = Vivah.createKit(THREE, mobile);
    tick();
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x17121d);
    scene.fog = new THREE.Fog(0x17121d, 9, 24);
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !mobile, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace || renderer.outputColorSpace;
    if (!mobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    scene.add(new THREE.AmbientLight(0xe6d09b, 0.55));
    scene.add(new THREE.HemisphereLight(0xe6d09b, 0x17121d, 0.45));
    var key = new THREE.DirectionalLight(0xf8f0e3, 1.15);
    key.position.set(4, 8, 6);
    if (!mobile) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
    }
    scene.add(key);
    [[-2.2, 1.6, 1.2], [2.2, 1.6, 1.2], [0, 2.4, -8]].forEach(function (spot, index) {
      if (mobile && index > 0) return;
      var lamp = new THREE.PointLight(0xe6d09b, 4, 9);
      lamp.position.set(spot[0], spot[1], spot[2]);
      scene.add(lamp);
    });
    var starCount = mobile ? 70 : 160;
    var starPositions = new Float32Array(starCount * 3);
    for (var s = 0; s < starCount; s++) {
      var angle = (s / starCount) * Math.PI * 2;
      var radius = 18 + (s % 6);
      starPositions[s * 3] = Math.cos(angle) * radius;
      starPositions[s * 3 + 1] = 5 + (s % 5) * 0.7;
      starPositions[s * 3 + 2] = Math.sin(angle) * radius * 0.7 - 4;
    }
    var starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xe6d09b, size: 0.05, sizeAttenuation: true })));
    var petalField = Vivah.petals(THREE, reduced ? 0 : (mobile ? 12 : 36));
    petalField.points.visible = !reduced;
    scene.add(petalField.points);

    function make(name, builder) {
      try {
        built[name] = builder();
        scene.add(built[name].group);
      } catch (error) {
        console.error(name, error);
        built[name] = null;
      }
      tick();
    }
    make("entrance", function () { return Vivah.scenes.entrance(THREE, kit); });
    make("courtyard", function () { return Vivah.scenes.courtyard(THREE, kit); });
    make("invite", function () { return Vivah.scenes.invite(THREE, kit); });
    make("couple", function () { return Vivah.scenes.couple(THREE, kit); });
    make("family", function () { return Vivah.scenes.family(THREE, kit); });
    make("events", function () { return Vivah.scenes.events(THREE, kit, (data.events || []).length); });
    make("mandap", function () { return Vivah.scenes.mandap(THREE, kit); });
    make("gallery", function () { return Vivah.scenes.gallery(THREE, kit, (data.gallery || []).length); });
    make("rsvp", function () { return Vivah.scenes.rsvp(THREE, kit); });
    make("garden", function () { return Vivah.scenes.garden(THREE, kit); });
    if (!built.entrance || !built.courtyard) throw new Error("entrance missing");

    var orbit = copyView(built.entrance.view);
    var move = null;
    var door = null;
    var familySpin = null;
    var raf = 0;
    var last = 0;
    var raycaster = new THREE.Raycaster();
    var pointer = new THREE.Vector2();
    var drag = null;
    var pointerHandled = false;
    var labelNodes = [];

    if (built.courtyard && built.courtyard.hotspots) {
      built.courtyard.hotspots.forEach(function (mark) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "hotspot";
        button.textContent = NAMES[mark.userData.vivah.id] || "";
        button.addEventListener("click", function () { go(mark.userData.vivah.id); });
        labels.appendChild(button);
        labelNodes.push({ mark: mark, button: button });
      });
    }

    function copyView(view) {
      return { x: view.x, y: view.y, z: view.z, radius: view.radius, theta: view.theta, phi: view.phi };
    }
    function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function lerpAngle(a, b, t) {
      var delta = b - a;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      return a + delta * t;
    }
    function beginMove(view, ms, complete) {
      move = { from: copyView(orbit), to: view, start: performance.now(), dur: reduced ? 0 : ms, complete: complete || null };
      poke();
    }
    function applyCamera() {
      var cp = Math.cos(orbit.phi);
      camera.position.set(
        orbit.x + orbit.radius * Math.sin(orbit.theta) * cp,
        orbit.y + orbit.radius * Math.sin(orbit.phi),
        orbit.z + orbit.radius * Math.cos(orbit.theta) * cp
      );
      camera.lookAt(orbit.x, orbit.y, orbit.z);
    }
    function resize() {
      var width = canvas.clientWidth || window.innerWidth;
      var height = canvas.clientHeight || window.innerHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    function tagOf(object) {
      var node = object;
      while (node) {
        if (node.userData && node.userData.vivah) return node.userData.vivah;
        node = node.parent;
      }
      return null;
    }
    function placeLabels() {
      var show = state.scene === "courtyard";
      labels.hidden = !show;
      if (!show) return;
      var width = canvas.clientWidth;
      var height = canvas.clientHeight;
      labelNodes.forEach(function (item) {
        var point = item.mark.getWorldPosition(new THREE.Vector3());
        point.y += 0.7;
        point.project(camera);
        var behind = point.z > 1;
        item.button.hidden = behind;
        if (behind) return;
        item.button.style.left = ((point.x * 0.5 + 0.5) * width) + "px";
        item.button.style.top = ((-point.y * 0.5 + 0.5) * height) + "px";
      });
    }
    function paint(screen, image, crop) {
      if (!screen || !image || !image.jpg) return;
      new THREE.TextureLoader().load(image.jpg, function (texture) {
        if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
        if (crop) {
          texture.wrapS = THREE.ClampToEdgeWrapping;
          texture.wrapT = THREE.ClampToEdgeWrapping;
          texture.repeat.set(0.46, 0.78);
          texture.offset.set(0.02, 0.1);
        }
        screen.material.map = texture;
        screen.material.needsUpdate = true;
      });
    }
    function paintCouple() {
      if (painted.couple || !built.couple) return;
      painted.couple = true;
      paint(built.couple.screens.bride, data.images.bride, false);
      paint(built.couple.screens.groom, data.images.groom, !!(data.images.groom && data.images.groom.crop));
    }
    function paintGallery() {
      if (painted.gallery || !built.gallery) return;
      painted.gallery = true;
      (data.gallery || []).forEach(function (item, index) {
        var image = data.images[item.image];
        paint(built.gallery.screens[index], image, false);
      });
    }
    function show(id) {
      if (!state.entered && id !== "entrance") return;
      Object.keys(built).forEach(function (key) {
        if (!built[key]) return;
        var withCourtyard = id === "courtyard" && (key === "courtyard" || key === "entrance");
        built[key].group.visible = key === id || withCourtyard;
      });
      state.scene = id;
      if (built[id] && built[id].view) beginMove(built[id].view, 1200);
      setWhere(id);
      openPanel(id);
      petalField.points.visible = !reduced && (id === "courtyard" || id === "garden" || id === "entrance");
      if (id === "couple") paintCouple();
      if (id === "gallery") paintGallery();
      poke();
    }
    function showEvent(index) {
      panel.innerHTML = '<button type="button" class="panel-back" data-go="courtyard">Return to the Courtyard</button>' + panels.events(data, index);
      panel.hidden = false;
      if (index != null && built.events && built.events.marks[index]) {
        var mark = built.events.marks[index];
        beginMove({
          x: mark.position.x,
          y: 1.1,
          z: mark.position.z,
          radius: 3.4,
          theta: orbit.theta,
          phi: 0.35
        }, 700);
      }
    }
    function focusCouple(which) {
      if (!built.couple || !built.couple.views[which]) return;
      beginMove(built.couple.views[which], 700);
    }
    function focusFamily(side) {
      if (!built.family) return;
      var panels3d = built.family.panels;
      familySpin = {
        start: performance.now(),
        dur: reduced ? 0 : 700,
        from: panels3d.map(function (item) { return item.rotation.y; }),
        to: panels3d.map(function (item) {
          if (item.userData.vivah.side !== side) return 0;
          return side === "groom" ? 0.34 : -0.34;
        })
      };
      panel.querySelectorAll(".side").forEach(function (section) {
        section.classList.toggle("is-chosen", section.getAttribute("data-side") === side);
      });
      var chosen = panel.querySelector('[data-side="' + side + '"]');
      if (chosen) chosen.scrollIntoView({ block: "nearest" });
      poke();
    }
    function pick(event) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var hits = raycaster.intersectObjects(scene.children, true);
      for (var i = 0; i < hits.length; i++) {
        var tag = tagOf(hits[i].object);
        if (!tag) continue;
        if (tag.type === "go" && state.scene === "courtyard") go(tag.id);
        else if (tag.type === "event") showEvent(tag.index);
        else if (tag.type === "gallery") openViewer(tag.index);
        else if (tag.type === "family") focusFamily(tag.side);
        return;
      }
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      var moving = false;
      if (move) {
        var t = move.dur === 0 ? 1 : clamp((now - move.start) / move.dur, 0, 1);
        var e = ease(t);
        orbit.x = lerp(move.from.x, move.to.x, e);
        orbit.y = lerp(move.from.y, move.to.y, e);
        orbit.z = lerp(move.from.z, move.to.z, e);
        orbit.radius = lerp(move.from.radius, move.to.radius, e);
        orbit.theta = lerpAngle(move.from.theta, move.to.theta, e);
        orbit.phi = lerp(move.from.phi, move.to.phi, e);
        moving = t < 1;
        if (t >= 1) {
          var doneMove = move.complete;
          move = null;
          if (doneMove) doneMove();
        }
      }
      if (door) {
        var doorT = door.dur === 0 ? 1 : clamp((now - door.start) / door.dur, 0, 1);
        built.entrance.doors[0].rotation.y = lerp(0, built.entrance.open[0], ease(doorT));
        built.entrance.doors[1].rotation.y = lerp(0, built.entrance.open[1], ease(doorT));
        moving = moving || doorT < 1;
        if (doorT >= 1) door = null;
      }
      if (familySpin && built.family) {
        var spinT = familySpin.dur === 0 ? 1 : clamp((now - familySpin.start) / familySpin.dur, 0, 1);
        built.family.panels.forEach(function (item, index) {
          item.rotation.y = lerp(familySpin.from[index], familySpin.to[index], ease(spinT));
        });
        moving = moving || spinT < 1;
        if (spinT >= 1) familySpin = null;
      }
      var live = !reduced && (state.scene === "courtyard" || state.scene === "garden");
      if (live && built.courtyard && built.courtyard.group.visible && built.courtyard.update) built.courtyard.update(now / 1000);
      if (live && built.garden && built.garden.group.visible && built.garden.update) built.garden.update(now / 1000);
      if (petalField.points.visible) petalField.update(dt);
      applyCamera();
      placeLabels();
      renderer.render(scene, camera);
      if (reduced && !moving && !drag) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }
    function poke() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    function enterPalace() {
      if (state.entered || state.busy) return;
      state.busy = true;
      var button = document.getElementById("enter");
      if (button) button.disabled = true;
      built.courtyard.group.visible = true;
      door = { start: performance.now(), dur: reduced ? 0 : 1600 };
      beginMove(built.courtyard.view, 1600, function () {
        state.entered = true;
        state.busy = false;
        state.scene = "courtyard";
        gate.hidden = true;
        nav.hidden = false;
        setWhere("courtyard");
        document.body.classList.add("is-in");
      });
    }
    canvas.addEventListener("pointerdown", function (event) {
      if (!state.entered) return;
      drag = { x: event.clientX, y: event.clientY, moved: false, theta: orbit.theta, phi: orbit.phi };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", function (event) {
      if (!drag) return;
      var dx = event.clientX - drag.x;
      var dy = event.clientY - drag.y;
      if (dx * dx + dy * dy > 144) drag.moved = true;
      orbit.theta = clamp(drag.theta - dx * 0.005, -2.2, 2.2);
      orbit.phi = clamp(drag.phi + dy * 0.004, 0.12, 0.68);
      poke();
    });
    canvas.addEventListener("pointerup", function (event) {
      if (!drag) return;
      var click = !drag.moved;
      drag = null;
      if (click) {
        pointerHandled = true;
        pick(event);
      }
    });
    canvas.addEventListener("click", function (event) {
      if (!state.entered) return;
      if (pointerHandled) {
        pointerHandled = false;
        return;
      }
      pick(event);
    });
    canvas.addEventListener("wheel", function (event) {
      if (!state.entered) return;
      event.preventDefault();
      orbit.radius = clamp(orbit.radius + event.deltaY * 0.008, 3.2, 11);
      poke();
    }, { passive: false });
    window.addEventListener("resize", function () { resize(); poke(); });

    world = {
      show: show,
      showEvent: showEvent,
      focusCouple: focusCouple,
      resetView: function () {
        if (built[state.scene] && built[state.scene].view) beginMove(built[state.scene].view, 700);
      }
    };
    window.VivahWorld = world;
    resize();
    applyCamera();
    renderer.render(scene, camera);
    buildNav();
    fillGate();
    document.getElementById("enter").addEventListener("click", enterPalace);
    hideLoader();
    poke();
  }

  async function boot() {
    for (var i = 0; i < files.length; i++) await loadScript(files[i]);
    if (forceFallback || typeof THREE !== "object" || !webglOk()) {
      showFallback(forceFallback ? "fallback requested" : "webgl unavailable");
      return;
    }
    try { startWorld(); }
    catch (error) {
      console.error(error);
      showFallback(error && error.message);
    }
  }
  boot();
})();
