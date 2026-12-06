window.Vivah = window.Vivah || {};
Vivah.scenes = Vivah.scenes || {};

Vivah.scenes.couple = function (THREE, kit) {
  var group = new THREE.Group();
  group.visible = false;
  var floor = kit.mesh(new THREE.CircleGeometry(5, 16), kit.materials.floor, false);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);
  var bride = kit.frame(1.15, 1.55);
  bride.group.position.set(-2.45, 1.55, -0.4);
  var groom = kit.frame(1.15, 1.55);
  groom.group.position.set(-0.95, 1.55, -0.4);
  group.add(bride.group, groom.group);
  group.add(kit.pillar(-3.8, 1.4, 0.85));
  group.add(kit.pillar(3.4, 1.4, 0.85));
  group.add(kit.lantern(0, 2.6, -0.2));
  return {
    group: group,
    screens: { bride: bride.screen, groom: groom.screen },
    views: {
      both: { x: -0.65, y: 1.45, z: -0.2, radius: 5.5, theta: 0, phi: 0.18 },
      bride: { x: -1.6, y: 1.5, z: -0.4, radius: 3.2, theta: 0, phi: 0.12 },
      groom: { x: -0.15, y: 1.5, z: -0.4, radius: 3.2, theta: 0, phi: 0.12 }
    },
    view: { x: -0.65, y: 1.45, z: -0.2, radius: 5.5, theta: 0, phi: 0.18 }
  };
};
