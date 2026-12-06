window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.courtyard = function (THREE, kit) {
  var group = new THREE.Group();
  group.position.z = -8;
  var floor = kit.mesh(new THREE.CircleGeometry(4.8, kit.mobile ? 16 : 24), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = !kit.mobile;
  group.add(floor);
  var back = kit.mesh(new THREE.BoxGeometry(12, 3.2, 0.4), kit.materials.maroon, true);
  back.position.set(0, 1.6, -4.6);
  group.add(back);
  group.add(kit.arch(1.5, 0, 2.2, -4.35));
  [-5.4, 5.4].forEach(function (x) {
    var side = kit.mesh(new THREE.BoxGeometry(0.35, 2.4, 8), kit.materials.burgundy, true);
    side.position.set(x, 1.2, 0);
    group.add(side);
    group.add(kit.pillar(x * 0.72, -3.4, 1));
    group.add(kit.pillar(x * 0.72, 2.2, 0.92));
  });
  for (var step = 0; step < 4; step++) {
    var stair = kit.mesh(new THREE.BoxGeometry(2.4 - step * 0.15, 0.12, 0.42), kit.materials.cream, true);
    stair.position.set(0, 0.08 + step * 0.12, -2.6 - step * 0.42);
    group.add(stair);
  }
  var fountain = Vivah.fountain(THREE, kit);
  group.add(fountain.group);
  [[-3.6, -1.4], [3.6, -1.4], [-3.2, 2.6], [3.2, 2.6]].forEach(function (spot) {
    group.add(kit.tree(spot[0], spot[1]));
    group.add(kit.cluster(spot[0] * 0.55, spot[1] * 0.4));
  });
  [[-2.2, 2.4, -1], [2.2, 2.4, -1], [0, 2.8, -3.6]].forEach(function (spot) {
    group.add(kit.lantern(spot[0], spot[1], spot[2]));
  });
  var places = {
    invite: [0, 0, -3.1],
    couple: [2.5, 0, -1.6],
    family: [-2.5, 0, -1.6],
    events: [3.15, 0, 1.1],
    gallery: [-3.15, 0, 1.1],
    mandap: [1.55, 0, 2.5],
    rsvp: [-1.55, 0, 2.5]
  };
  var hotspots = Object.keys(places).map(function (id, index) {
    var spot = places[id];
    var mark = Vivah.hotspot(THREE, kit, spot[0], spot[1], spot[2], id);
    mark.userData.phase = index * 0.7;
    group.add(mark);
    return mark;
  });
  return {
    group: group,
    hotspots: hotspots,
    update: function (time) {
      fountain.update(time);
      hotspots.forEach(function (mark) {
        mark.userData.gem.position.y = 0.42 + Math.sin(time * 1.4 + mark.userData.phase) * 0.05;
      });
    },
    view: { x: 0, y: 1.15, z: -8, radius: 7.4, theta: 0.2, phi: 0.5 }
  };
};
