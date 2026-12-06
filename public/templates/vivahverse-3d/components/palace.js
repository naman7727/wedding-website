window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.createKit = function (THREE, mobile) {
  var seg = mobile ? 7 : 12;
  var geos = [];
  var mats = [];
  function keepGeo(geometry) { geos.push(geometry); return geometry; }
  function keepMat(material) { mats.push(material); return material; }
  function standard(color, metal, rough, emissive) {
    return keepMat(new THREE.MeshStandardMaterial({
      color: color,
      metalness: metal,
      roughness: rough,
      emissive: emissive || 0x000000,
      emissiveIntensity: emissive ? 0.35 : 0
    }));
  }
  var materials = {
    maroon: standard(0x4b1729, 0.08, 0.78),
    burgundy: standard(0x701f35, 0.1, 0.6),
    gold: standard(0xc5a05a, 0.7, 0.32),
    glow: standard(0xe6d09b, 0.2, 0.4, 0xe6d09b),
    ivory: standard(0xf8f0e3, 0.04, 0.72),
    cream: standard(0xede0c9, 0.04, 0.74),
    green: standard(0x425847, 0.02, 0.86),
    water: standard(0x526f78, 0.22, 0.2),
    floor: standard(0x4b1729, 0.38, 0.42),
    night: standard(0x17121d, 0.05, 0.92)
  };
  var shaft = keepGeo(new THREE.CylinderGeometry(0.2, 0.26, 2.6, seg));
  var cap = keepGeo(new THREE.CylinderGeometry(0.36, 0.26, 0.18, seg));
  var foot = keepGeo(new THREE.CylinderGeometry(0.32, 0.4, 0.16, seg));
  var band = keepGeo(new THREE.TorusGeometry(0.28, 0.03, 6, 12));
  var bloom = keepGeo(new THREE.SphereGeometry(0.08, 7, 6));
  var gem = keepGeo(new THREE.SphereGeometry(0.09, 8, 7));
  var ring = keepGeo(new THREE.TorusGeometry(0.28, 0.035, 6, 16));

  function mesh(geometry, material, cast) {
    var item = new THREE.Mesh(geometry, material);
    if (!mobile && cast) {
      item.castShadow = true;
      item.receiveShadow = true;
    }
    return item;
  }

  function pillar(x, z, scale) {
    var group = new THREE.Group();
    var body = mesh(shaft, materials.maroon, true);
    var top = mesh(cap, materials.gold, true);
    var base = mesh(foot, materials.gold, true);
    var stripe = mesh(band, materials.gold, false);
    scale = scale || 1;
    body.scale.y = scale;
    top.position.y = 1.38 * scale;
    base.position.y = -1.38 * scale;
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = 0.45 * scale;
    group.add(body, top, base, stripe);
    group.position.set(x, 1.3 * scale, z);
    return group;
  }

  function arch(radius, x, y, z) {
    var item = mesh(keepGeo(new THREE.TorusGeometry(radius, 0.07, 8, mobile ? 16 : 28, Math.PI)), materials.gold, true);
    item.position.set(x, y, z);
    return item;
  }

  function cluster(x, z) {
    var group = new THREE.Group();
    var count = mobile ? 4 : 6;
    for (var i = 0; i < count; i++) {
      var flower = mesh(bloom, i % 2 ? materials.gold : materials.burgundy, false);
      var angle = (i / count) * Math.PI * 2;
      flower.position.set(Math.cos(angle) * 0.18, 0.08 + (i % 2) * 0.06, Math.sin(angle) * 0.18);
      group.add(flower);
    }
    group.position.set(x, 0, z);
    return group;
  }

  function tree(x, z) {
    var group = new THREE.Group();
    var trunk = mesh(keepGeo(new THREE.CylinderGeometry(0.08, 0.11, 0.8, 6)), materials.maroon, true);
    trunk.position.y = 0.4;
    var crown = mesh(keepGeo(new THREE.SphereGeometry(0.46, 8, 7)), materials.green, true);
    crown.position.y = 1.05;
    group.add(trunk, crown);
    group.position.set(x, 0, z);
    return group;
  }

  function lantern(x, y, z) {
    var group = new THREE.Group();
    var lamp = mesh(keepGeo(new THREE.SphereGeometry(0.1, 8, 7)), materials.glow, false);
    var hook = mesh(keepGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 4)), materials.gold, false);
    hook.position.y = 0.22;
    group.add(hook, lamp);
    group.position.set(x, y, z);
    return group;
  }

  function frame(width, height) {
    var group = new THREE.Group();
    var screen = mesh(keepGeo(new THREE.PlaneGeometry(width, height)), materials.ivory.clone(), false);
    mats.push(screen.material);
    var bar = 0.06;
    var top = mesh(new THREE.BoxGeometry(width + bar * 2, bar, 0.05), materials.gold, false);
    var bottom = top.clone();
    var sideA = mesh(new THREE.BoxGeometry(bar, height, 0.05), materials.gold, false);
    var sideB = sideA.clone();
    top.position.y = height / 2;
    bottom.position.y = -height / 2;
    sideA.position.x = -width / 2;
    sideB.position.x = width / 2;
    group.add(screen, top, bottom, sideA, sideB);
    return { group: group, screen: screen };
  }

  function pedestal(x, z) {
    var group = new THREE.Group();
    var base = mesh(keepGeo(new THREE.CylinderGeometry(0.34, 0.4, 0.16, seg)), materials.gold, true);
    var stem = mesh(keepGeo(new THREE.CylinderGeometry(0.08, 0.1, 0.9, 6)), materials.maroon, true);
    stem.position.y = 0.52;
    var top = mesh(keepGeo(new THREE.CylinderGeometry(0.28, 0.22, 0.1, seg)), materials.gold, true);
    top.position.y = 1.02;
    var mark = mesh(bloom, materials.burgundy, false);
    mark.position.y = 1.16;
    group.add(base, stem, top, mark);
    group.position.set(x, 0, z);
    return group;
  }

  return {
    mobile: mobile,
    materials: materials,
    mesh: mesh,
    pillar: pillar,
    arch: arch,
    cluster: cluster,
    tree: tree,
    lantern: lantern,
    frame: frame,
    pedestal: pedestal,
    ring: ring,
    gem: gem,
    dispose: function () {
      geos.forEach(function (item) { item.dispose(); });
      mats.forEach(function (item) { item.dispose(); });
    }
  };
};
