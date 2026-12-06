window.Vivah = window.Vivah || {};

Vivah.fountain = function (THREE, kit) {
  var group = new THREE.Group();
  var basin = kit.mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.28, kit.mobile ? 10 : 18), kit.materials.gold, true);
  basin.position.y = 0.16;
  var water = kit.mesh(new THREE.CircleGeometry(0.95, kit.mobile ? 12 : 20), kit.materials.water, false);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.32;
  var jet = kit.mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.7, 6), kit.materials.water, false);
  jet.position.y = 0.62;
  group.add(basin, water, jet);
  var rings = [];
  var extras = [basin.geometry, water.geometry, jet.geometry];
  for (var i = 0; i < 3; i++) {
    var material = kit.materials.glow.clone();
    material.transparent = true;
    var ring = kit.mesh(new THREE.TorusGeometry(0.28, 0.015, 6, 16), material, false);
    extras.push(ring.geometry, material);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.4;
    ring.userData.offset = i / 3;
    group.add(ring);
    rings.push(ring);
  }
  return {
    group: group,
    update: function (time) {
      rings.forEach(function (ring) {
        var wave = (time * 0.35 + ring.userData.offset) % 1;
        var scale = 0.4 + wave * 2.1;
        ring.scale.set(scale, scale, scale);
        ring.material.opacity = 1 - wave;
      });
    },
    dispose: function () {
      extras.forEach(function (item) { item.dispose(); });
    }
  };
};
