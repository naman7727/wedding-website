window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.rsvp = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(4.6, 16), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var desk = kit.mesh(new THREE.BoxGeometry(2.2, 0.72, 0.7), kit.materials.maroon, true);
  desk.position.set(0, 0.36, -0.8);
  var top = kit.mesh(new THREE.BoxGeometry(2.3, 0.06, 0.78), kit.materials.gold, false);
  top.position.set(0, 0.74, -0.8);
  group.add(desk, top);
  group.add(kit.pillar(-2.4, 0.2, 0.75));
  group.add(kit.pillar(2.4, 0.2, 0.75));
  group.add(kit.lantern(0, 2.3, -0.4));
  group.add(kit.cluster(-1.4, 1.1));
  group.add(kit.cluster(1.4, 1.1));
  return { group: group, view: { x: 0, y: 1.05, z: -0.4, radius: 4.8, theta: 0, phi: 0.34 } };
};
