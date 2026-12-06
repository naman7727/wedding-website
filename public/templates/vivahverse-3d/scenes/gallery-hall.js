window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.gallery = function (THREE, kit, count) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(5.5, 16), kit.materials.night, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var wall = kit.mesh(new THREE.BoxGeometry(8.5, 3.2, 0.2), kit.materials.maroon, true);
  wall.position.set(0, 1.6, -1.4);
  group.add(wall);
  var screens = [];
  var total = count || 0;
  var sizes = [[1.05, 1.35], [1.45, 0.95], [0.85, 1.15]];
  for (var i = 0; i < total; i++) {
    var size = sizes[i % sizes.length];
    var frame = kit.frame(size[0], size[1]);
    var column = i % 5;
    var row = Math.floor(i / 5);
    frame.group.position.set((column - 2) * 1.28 - 0.55, row ? 2.4 : 1.05, -1.22);
    frame.screen.userData.vivah = { type: "gallery", index: i };
    frame.group.traverse(function (node) {
      node.userData.vivah = { type: "gallery", index: i };
    });
    group.add(frame.group);
    screens.push(frame.screen);
  }
  group.add(kit.lantern(-3.2, 2.4, 0.4));
  group.add(kit.lantern(3.2, 2.4, 0.4));
  return {
    group: group,
    screens: screens,
    view: { x: 1.15, y: 1.45, z: -0.6, radius: 5.4, theta: 0, phi: 0.16 }
  };
};
