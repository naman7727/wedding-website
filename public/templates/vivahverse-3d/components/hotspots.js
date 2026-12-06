window.Vivah = window.Vivah || {};

Vivah.hotspot = function (THREE, kit, x, y, z, id) {
  var group = new THREE.Group();
  var ring = kit.mesh(kit.ring, kit.materials.gold, false);
  ring.rotation.x = Math.PI / 2;
  var gem = kit.mesh(kit.gem, kit.materials.glow, false);
  gem.position.y = 0.42;
  group.add(ring, gem);
  group.position.set(x, y, z);
  var tag = { type: "go", id: id };
  group.userData.vivah = tag;
  ring.userData.vivah = tag;
  gem.userData.vivah = tag;
  group.userData.gem = gem;
  return group;
};
