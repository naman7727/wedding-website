window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.events = function (THREE, kit, count) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(6, 16), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  group.add(kit.tree(-3.6, -1.2));
  group.add(kit.tree(3.6, -1.2));
  group.add(kit.lantern(0, 2.5, -1));
  var total = Math.max(count || 0, 0);
  var marks = [];
  for (var i = 0; i < total; i++) {
    var x = (i - (total - 1) / 2) * 1.55;
    var stand = kit.pedestal(x, 0.4);
    stand.traverse(function (node) {
      node.userData.vivah = { type: "event", index: i };
    });
    group.add(stand);
    marks.push(stand);
  }
  return {
    group: group,
    marks: marks,
    view: { x: 0, y: 1.1, z: 0.2, radius: 6.4, theta: 0, phi: 0.42 }
  };
};
