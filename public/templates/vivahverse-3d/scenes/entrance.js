window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.entrance = function (THREE, kit) {
  var group = new THREE.Group();
  var floor = kit.mesh(new THREE.CircleGeometry(4.2, kit.mobile ? 16 : 24), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = !kit.mobile;
  group.add(floor);
  [-3.3, 3.3].forEach(function (x) {
    var wall = kit.mesh(new THREE.BoxGeometry(3.5, 3.3, 0.35), kit.materials.maroon, true);
    wall.position.set(x, 1.65, -0.35);
    group.add(wall);
  });
  [-4.2, 4.2].forEach(function (x) {
    var wing = kit.mesh(new THREE.BoxGeometry(2.2, 2.6, 0.4), kit.materials.burgundy, true);
    wing.position.set(x, 1.3, -0.2);
    group.add(wing);
  });
  group.add(Vivah.gate(THREE, kit, 2.15));
  var doors = [-1, 1].map(function (side) {
    var pivot = new THREE.Group();
    pivot.position.set(side * 1.32, 0, 0.05);
    var panel = kit.mesh(new THREE.BoxGeometry(1.24, 2.45, 0.08), kit.materials.maroon, true);
    panel.position.set(side * -0.62, 1.25, 0);
    var rail = kit.mesh(new THREE.BoxGeometry(1.08, 0.06, 0.1), kit.materials.gold, false);
    rail.position.set(side * -0.62, 1.7, 0.04);
    var stud = kit.mesh(new THREE.SphereGeometry(0.06, 8, 6), kit.materials.gold, false);
    stud.position.set(side * -0.2, 1.25, 0.06);
    pivot.add(panel, rail, stud);
    group.add(pivot);
    return pivot;
  });
  var path = kit.mesh(new THREE.BoxGeometry(2.3, 0.03, 3.6), kit.materials.cream, false);
  path.position.set(0, 0.02, -1.9);
  group.add(path);
  [-1.7, 1.7].forEach(function (x) {
    var diya = kit.mesh(new THREE.SphereGeometry(0.07, 8, 6), kit.materials.glow, false);
    diya.position.set(x, 0.12, 1.3);
    group.add(diya);
  });
  return {
    group: group,
    doors: doors,
    open: [-1.15, 1.15],
    view: { x: 0, y: 1.45, z: 0, radius: 8.4, theta: 0, phi: 0.16 }
  };
};
