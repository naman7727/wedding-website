window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.invite = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(5.5, 16), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var carpet = kit.mesh(new THREE.BoxGeometry(1.8, 0.04, 4.2), kit.materials.burgundy, false);
  carpet.position.set(0, 0.03, 0.2);
  group.add(carpet);
  var seat = kit.mesh(new THREE.BoxGeometry(1.7, 0.45, 0.7), kit.materials.gold, true);
  seat.position.set(0, 0.4, -1.5);
  var back = kit.mesh(new THREE.BoxGeometry(1.7, 1.1, 0.12), kit.materials.maroon, true);
  back.position.set(0, 1.05, -1.82);
  group.add(seat, back);
  [[-2.1, -1.2], [2.1, -1.2], [-2.1, 1.6], [2.1, 1.6]].forEach(function (spot) {
    group.add(kit.pillar(spot[0], spot[1], 1));
    group.add(kit.cluster(spot[0] * 0.7, spot[1]));
  });
  var beam = kit.mesh(new THREE.BoxGeometry(5, 0.12, 0.2), kit.materials.gold, false);
  beam.position.set(0, 3.15, 0);
  group.add(beam);
  group.add(kit.lantern(0, 2.7, 0));
  return { group: group, view: { x: 0, y: 1.2, z: 0, radius: 6.2, theta: 0.2, phi: 0.38 } };
};
