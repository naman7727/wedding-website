window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.family = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(5.2, 16), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var panels = ["groom", "bride"].map(function (side, index) {
    var pivot = new THREE.Group();
    var board = kit.mesh(new THREE.BoxGeometry(1.7, 2.15, 0.08), kit.materials.maroon, true);
    var rim = kit.mesh(new THREE.BoxGeometry(1.86, 2.3, 0.04), kit.materials.gold, false);
    rim.position.z = -0.04;
    var crest = kit.mesh(new THREE.SphereGeometry(0.12, 8, 6), kit.materials.glow, false);
    crest.position.y = 0.85;
    pivot.add(rim, board, crest);
    pivot.position.set(index === 0 ? -1.45 : 1.45, 1.35, -0.3);
    pivot.userData.vivah = { type: "family", side: side };
    board.userData.vivah = pivot.userData.vivah;
    group.add(pivot);
    return pivot;
  });
  group.add(kit.pillar(-3.1, 0.8, 0.85));
  group.add(kit.pillar(3.1, 0.8, 0.85));
  group.add(kit.lantern(0, 2.7, 0));
  return {
    group: group,
    panels: panels,
    view: { x: 0, y: 1.35, z: 0, radius: 5.6, theta: 0, phi: 0.28 }
  };
};
