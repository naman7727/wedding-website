window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.garden = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(6, 16), kit.materials.green, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var fountain = Vivah.fountain(THREE, kit);
  group.add(fountain.group);
  [[-2.8, -1.5], [2.8, -1.5], [-2.2, 2.2], [2.2, 2.2], [0, 2.8]].forEach(function (spot) {
    group.add(kit.tree(spot[0], spot[1]));
  });
  [[-1.2, 1.2], [1.2, 1.2], [-1.6, -0.4], [1.6, -0.4]].forEach(function (spot) {
    group.add(kit.cluster(spot[0], spot[1]));
  });
  [[-1.8, 2.2, 0.6], [1.8, 2.2, 0.6], [0, 2.5, -1.6]].forEach(function (spot) {
    group.add(kit.lantern(spot[0], spot[1], spot[2]));
  });
  return {
    group: group,
    update: function (time) { fountain.update(time); },
    view: { x: 0, y: 1.1, z: 0, radius: 6.8, theta: 0.4, phi: 0.46 }
  };
};
