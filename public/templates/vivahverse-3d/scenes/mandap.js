window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.mandap = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(5.4, 18), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var posts = [[-1.15, -1.05], [1.15, -1.05], [-1.15, 1.05], [1.15, 1.05]];
  posts.forEach(function (spot) { group.add(kit.pillar(spot[0], spot[1], 0.82)); });
  var roof = kit.mesh(new THREE.BoxGeometry(2.9, 0.08, 2.6), kit.materials.gold, true);
  roof.position.y = 2.55;
  var cloth = kit.mesh(new THREE.BoxGeometry(2.5, 0.04, 2.2), kit.materials.burgundy, false);
  cloth.position.y = 2.46;
  group.add(roof, cloth);
  var garland = kit.mesh(new THREE.TorusGeometry(1.15, 0.045, 6, 20), kit.materials.gold, false);
  garland.rotation.x = Math.PI / 2;
  garland.position.y = 2.15;
  group.add(garland);
  [-0.7, 0, 0.7].forEach(function (x) {
    var bell = kit.mesh(new THREE.SphereGeometry(0.06, 8, 6), kit.materials.gold, false);
    bell.position.set(x, 2.05, 0);
    group.add(bell);
  });
  [-0.55, 0.55].forEach(function (x) {
    var seat = kit.mesh(new THREE.BoxGeometry(0.62, 0.16, 0.48), kit.materials.cream, true);
    seat.position.set(x, 0.16, 0.15);
    var backrest = kit.mesh(new THREE.BoxGeometry(0.62, 0.28, 0.06), kit.materials.burgundy, true);
    backrest.position.set(x, 0.32, -0.08);
    group.add(backrest);
    group.add(seat);
    var flame = kit.mesh(new THREE.SphereGeometry(0.05, 7, 6), kit.materials.glow, false);
    flame.position.set(x * 2.1, 0.1, 1.5);
    group.add(flame);
  });
  [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]].forEach(function (spot) {
    group.add(kit.cluster(spot[0], spot[1]));
  });
  return { group: group, view: { x: 0, y: 1.15, z: 0, radius: 4.6, theta: 0.35, phi: 0.4 } };
};
