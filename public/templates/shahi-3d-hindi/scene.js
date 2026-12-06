/* Procedural palace and mandap. Geometry is original; no imported model. */
var ShahiWorld = (function () {
  function mount(canvas) {
    if (!canvas || typeof THREE === "undefined") return null;
    var mobile = Math.min(window.innerWidth, window.innerHeight) < 800;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seg = mobile ? 8 : 14;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: !mobile,
        alpha: false,
        powerPreference: "high-performance"
      });
    } catch (error) {
      return null;
    }
    if (!renderer.getContext()) return null;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6));
    renderer.setClearColor(0x350b16, 1);
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    if (!mobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    var camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    var look = new THREE.Vector3(0, 1.4, 0);
    var dolly = 7;
    var dollyTarget = 7;
    var lightLevel = 1;
    var lightTarget = 1;
    var spin = 0;
    var spinTarget = 0;
    var mode = "off";
    var raf = 0;
    var last = performance.now();
    var geos = [];
    var mats = [];

    function geo(build) {
      geos.push(build);
      return build;
    }
    function mat(build) {
      mats.push(build);
      return build;
    }
    var gold = mat(new THREE.MeshStandardMaterial({ color: 0xc49a45, metalness: 0.62, roughness: 0.34 }));
    var goldSoft = mat(new THREE.MeshStandardMaterial({ color: 0xe8cf91, metalness: 0.4, roughness: 0.4, emissive: 0xe8cf91, emissiveIntensity: 0.35 }));
    var maroon = mat(new THREE.MeshStandardMaterial({ color: 0x641526, metalness: 0.08, roughness: 0.74 }));
    var red = mat(new THREE.MeshStandardMaterial({ color: 0x941f32, metalness: 0.06, roughness: 0.62 }));
    var dark = mat(new THREE.MeshStandardMaterial({ color: 0x350b16, metalness: 0.05, roughness: 0.9 }));
    var cream = mat(new THREE.MeshStandardMaterial({ color: 0xf8ebd7, metalness: 0.02, roughness: 0.86 }));
    var bloomGeo = geo(new THREE.SphereGeometry(0.07, 8, 6));

    function mesh(geometry, material, shadow) {
      var item = new THREE.Mesh(geometry, material);
      if (!mobile && shadow) {
        item.castShadow = true;
        item.receiveShadow = true;
      }
      return item;
    }

    function pillar(x, z, scale) {
      var group = new THREE.Group();
      var shaft = mesh(geo(new THREE.CylinderGeometry(0.18 * scale, 0.24 * scale, 2.4 * scale, seg)), maroon, true);
      var cap = mesh(geo(new THREE.CylinderGeometry(0.34 * scale, 0.26 * scale, 0.18 * scale, seg)), gold, true);
      cap.position.y = 1.28 * scale;
      var foot = mesh(geo(new THREE.CylinderGeometry(0.3 * scale, 0.38 * scale, 0.16 * scale, seg)), gold, true);
      foot.position.y = -1.26 * scale;
      var band = mesh(geo(new THREE.TorusGeometry(0.24 * scale, 0.03, 6, 16)), gold, false);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.55 * scale;
      group.add(shaft, cap, foot, band);
      group.position.set(x, 1.28 * scale, z);
      return group;
    }

    function cluster(x, z) {
      var group = new THREE.Group();
      var count = mobile ? 4 : 7;
      for (var i = 0; i < count; i++) {
        var bloom = mesh(bloomGeo, i % 2 ? gold : red, false);
        var angle = (i / count) * Math.PI * 2;
        bloom.position.set(Math.cos(angle) * 0.16, 0.08 + (i % 3) * 0.05, Math.sin(angle) * 0.16);
        group.add(bloom);
      }
      group.position.set(x, 0, z);
      return group;
    }

    function bell(x, y, z) {
      var group = new THREE.Group();
      var rope = mesh(geo(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 4)), gold, false);
      rope.position.y = 0.14;
      var body = mesh(geo(new THREE.SphereGeometry(0.065, 8, 6)), gold, false);
      group.add(rope, body);
      group.position.set(x, y, z);
      return group;
    }

    function garland(x1, z1, x2, z2, y) {
      var group = new THREE.Group();
      var count = mobile ? 8 : 14;
      for (var i = 0; i < count; i++) {
        var t = i / (count - 1);
        var bead = mesh(bloomGeo, i % 2 ? gold : red, false);
        bead.position.set(
          x1 + (x2 - x1) * t,
          y - Math.sin(t * Math.PI) * 0.42,
          z1 + (z2 - z1) * t
        );
        group.add(bead);
      }
      return group;
    }

    var palace = new THREE.Scene();
    palace.fog = new THREE.Fog(0x350b16, 8, 18);
    palace.background = new THREE.Color(0x350b16);
    var palaceAmbient = new THREE.AmbientLight(0xe8cf91, 0.34);
    var palaceKey = new THREE.DirectionalLight(0xfff3df, 0.9);
    palaceKey.position.set(2.4, 6.2, 4.2);
    if (!mobile) {
      palaceKey.castShadow = true;
      palaceKey.shadow.mapSize.set(512, 512);
      palaceKey.shadow.camera.near = 0.5;
      palaceKey.shadow.camera.far = 18;
      palaceKey.shadow.camera.left = -6;
      palaceKey.shadow.camera.right = 6;
      palaceKey.shadow.camera.top = 6;
      palaceKey.shadow.camera.bottom = -6;
    }
    var lampL = new THREE.PointLight(0xfff3df, 1.5, 8, 2);
    lampL.position.set(-2.15, 0.55, 1.35);
    var lampR = new THREE.PointLight(0xfff3df, 1.5, 8, 2);
    lampR.position.set(2.15, 0.55, 1.35);
    palace.add(palaceAmbient, palaceKey, lampL, lampR);

    var floor = mesh(geo(new THREE.CircleGeometry(7, mobile ? 24 : 48)), dark, false);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = !mobile;
    palace.add(floor);
    var ring = mesh(geo(new THREE.TorusGeometry(2.35, 0.025, 6, mobile ? 24 : 48)), gold, false);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.02;
    palace.add(ring);

    var wall = mesh(geo(new THREE.PlaneGeometry(7.2, 4.2)), maroon, false);
    wall.position.set(0, 2, -1.85);
    palace.add(wall);
    var dome = mesh(geo(new THREE.SphereGeometry(1.12, mobile ? 12 : 20, mobile ? 8 : 12, 0, Math.PI * 2, 0, Math.PI / 2)), maroon, true);
    dome.position.set(0, 2.25, -0.55);
    palace.add(dome);
    var finial = mesh(geo(new THREE.SphereGeometry(0.09, 8, 8)), gold, false);
    finial.position.set(0, 3.42, -0.55);
    palace.add(finial);

    palace.add(pillar(-1.45, 0.15, 1), pillar(1.45, 0.15, 1));
    palace.add(pillar(-1.9, -1.15, 0.82), pillar(1.9, -1.15, 0.82));
    var arch = mesh(geo(new THREE.TorusGeometry(1.45, 0.07, 8, mobile ? 20 : 36, Math.PI)), gold, true);
    arch.position.set(0, 2.5, 0.15);
    palace.add(arch);
    var lintel = mesh(geo(new THREE.BoxGeometry(3.05, 0.12, 0.16)), gold, true);
    lintel.position.set(0, 2.48, 0.15);
    palace.add(lintel);
    palace.add(bell(-0.45, 2.15, 0.2), bell(0, 2.02, 0.22), bell(0.45, 2.15, 0.2));
    palace.add(cluster(-1.45, 0.7), cluster(1.45, 0.7), cluster(0, 1.15));

    function diya(x, z) {
      var group = new THREE.Group();
      var bowl = mesh(geo(new THREE.CylinderGeometry(0.11, 0.05, 0.06, 8)), gold, false);
      var flame = mesh(geo(new THREE.SphereGeometry(0.035, 6, 6)), goldSoft, false);
      flame.position.y = 0.07;
      group.add(bowl, flame);
      group.position.set(x, 0.06, z);
      return group;
    }
    palace.add(diya(-2.15, 1.35), diya(2.15, 1.35));

    var count = mobile ? 36 : 80;
    var positions = new Float32Array(count * 3);
    var speeds = new Float32Array(count);
    for (var p = 0; p < count; p++) {
      positions[p * 3] = (Math.random() - 0.5) * 6;
      positions[p * 3 + 1] = Math.random() * 3.4;
      positions[p * 3 + 2] = (Math.random() - 0.5) * 3;
      speeds[p] = 0.08 + Math.random() * 0.16;
    }
    var pointsGeo = geo(new THREE.BufferGeometry());
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    var points = new THREE.Points(pointsGeo, mat(new THREE.PointsMaterial({
      color: 0xe8cf91,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
      depthWrite: false
    })));
    palace.add(points);

    var mandapScene = null;
    var mandapGroup = null;

    function buildMandap() {
      mandapScene = new THREE.Scene();
      mandapScene.fog = new THREE.Fog(0x350b16, 7, 16);
      mandapScene.background = new THREE.Color(0x350b16);
      mandapScene.add(new THREE.AmbientLight(0xe8cf91, 0.42));
      var key = new THREE.DirectionalLight(0xfff3df, 0.85);
      key.position.set(1.5, 5, 3);
      mandapScene.add(key);
      var glow = new THREE.PointLight(0xfff3df, 1.3, 6, 2);
      glow.position.set(0, 1.5, 0);
      mandapScene.add(glow);
      var ground = mesh(geo(new THREE.CircleGeometry(4.2, mobile ? 20 : 36)), dark, false);
      ground.rotation.x = -Math.PI / 2;
      mandapScene.add(ground);
      mandapGroup = new THREE.Group();
      var xs = [-0.95, 0.95];
      var zs = [-0.7, 0.7];
      xs.forEach(function (x) {
        zs.forEach(function (z) {
          mandapGroup.add(pillar(x, z, 0.86));
        });
      });
      var roof = mesh(geo(new THREE.BoxGeometry(2.35, 0.08, 1.85)), red, true);
      roof.position.y = 2.28;
      var trim = mesh(geo(new THREE.BoxGeometry(2.5, 0.045, 2)), gold, false);
      trim.position.y = 2.36;
      var cloth = mesh(geo(new THREE.BoxGeometry(1.5, 0.02, 1.05)), cream, false);
      cloth.position.y = 0.02;
      mandapGroup.add(roof, trim, cloth);
      mandapGroup.add(garland(-0.95, -0.7, 0.95, -0.7, 2.15));
      mandapGroup.add(garland(-0.95, 0.7, 0.95, 0.7, 2.15));
      mandapGroup.add(garland(-0.95, -0.7, -0.95, 0.7, 2.15));
      mandapGroup.add(garland(0.95, -0.7, 0.95, 0.7, 2.15));
      mandapGroup.add(bell(0, 1.85, 0));
      mandapGroup.add(cluster(0, 1.15));
      mandapScene.add(mandapGroup);
    }

    function resize() {
      var width = canvas.clientWidth || window.innerWidth;
      var height = canvas.clientHeight || window.innerHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    function activeScene() {
      return mode === "mandap" ? mandapScene : palace;
    }

    function update(dt) {
      lightLevel += (lightTarget - lightLevel) * 0.06;
      dolly += (dollyTarget - dolly) * 0.05;
      spin += (spinTarget - spin) * 0.08;
      palaceAmbient.intensity = 0.34 * lightLevel;
      palaceKey.intensity = 0.9 * lightLevel;
      lampL.intensity = 1.5 * lightLevel;
      lampR.intensity = 1.5 * lightLevel;
      goldSoft.emissiveIntensity = 0.25 + lightLevel * 0.35;
      camera.position.set(0, look.y + 0.22, dolly);
      camera.lookAt(look);
      if (!reduced && mode === "palace") {
        var attr = pointsGeo.getAttribute("position");
        for (var i = 0; i < count; i++) {
          var y = attr.getY(i) + speeds[i] * dt;
          if (y > 3.5) y = 0;
          attr.setY(i, y);
        }
        attr.needsUpdate = true;
      }
      if (mandapGroup) {
        var sway = reduced ? 0 : Math.sin(performance.now() * 0.00025) * 0.06;
        mandapGroup.rotation.y = spin + sway;
      }
      var settled = Math.abs(lightTarget - lightLevel) < 0.01 && Math.abs(dollyTarget - dolly) < 0.01 && Math.abs(spinTarget - spin) < 0.001;
      return reduced && settled;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (mode === "off") return;
      var idle = update(dt);
      renderer.render(activeScene(), camera);
      if (idle) stop();
    }

    function kick() {
      if (!raf && mode !== "off") raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function place(next) {
      var view = document.getElementById("mandap-view");
      if (next === "mandap" && view) {
        view.appendChild(canvas);
        canvas.classList.add("is-docked");
      } else if (canvas.parentNode !== document.body) {
        document.body.insertBefore(canvas, document.body.firstChild);
        canvas.classList.remove("is-docked");
      }
    }

    function setMode(next) {
      mode = next;
      place(next);
      canvas.style.visibility = next === "off" ? "hidden" : "visible";
      if (next === "mandap" && !mandapScene) buildMandap();
      if (next === "palace") {
        dollyTarget = lightTarget > 1.2 ? 5.5 : 7;
        look.set(0, 1.4, 0);
      } else if (next === "mandap") {
        dollyTarget = 4.6;
        look.set(0, 1.05, 0);
      }
      if (reduced) {
        dolly = dollyTarget;
        lightLevel = lightTarget;
        spin = spinTarget;
      }
      resize();
      if (next === "off") {
        stop();
        return;
      }
      kick();
    }

    canvas.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      document.body.classList.remove("has-webgl");
      document.body.classList.add("no-webgl");
      stop();
    }, false);

    window.addEventListener("resize", resize);

    return {
      setMode: setMode,
      resize: resize,
      brighten: function () {
        lightTarget = 1.75;
        dollyTarget = 5.5;
        kick();
      },
      dollyIn: function () {
        dollyTarget = 5.1;
        kick();
      },
      resetLook: function () {
        lightTarget = 1;
        spinTarget = 0;
        dollyTarget = mode === "mandap" ? 4.6 : 7;
        kick();
      },
      addSpin: function (delta) {
        spinTarget += delta;
        kick();
      },
      dispose: function () {
        stop();
        geos.forEach(function (item) { item.dispose(); });
        mats.forEach(function (item) { item.dispose(); });
        renderer.dispose();
      }
    };
  }

  return { mount: mount };
})();
