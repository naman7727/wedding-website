window.Vivah = window.Vivah || {};

Vivah.gate = function (THREE, kit, width) {
  var group = new THREE.Group();
  group.add(kit.pillar(-width, 0, 1));
  group.add(kit.pillar(width, 0, 1));
  group.add(kit.arch(width * 0.92, 0, 2.55, 0));
  return group;
};
