window.Vivah = window.Vivah || {};

Vivah.petals = function (THREE, count) {
  var total = count || 24;
  var positions = new Float32Array(total * 3);
  var speeds = new Float32Array(total);
  for (var i = 0; i < total; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = Math.random() * 4.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    speeds[i] = 0.12 + (i % 5) * 0.03;
  }
  var geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  var points = new THREE.Points(geometry, new THREE.PointsMaterial({
    color: 0xe6d09b,
    size: 0.055,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  }));
  return {
    points: points,
    update: function (dt) {
      var attr = geometry.getAttribute("position");
      for (var n = 0; n < total; n++) {
        var y = attr.getY(n) - speeds[n] * dt;
        var x = attr.getX(n) + Math.sin(y * 2 + n) * 0.002;
        if (y < 0) y = 4.2;
        attr.setY(n, y);
        attr.setX(n, x);
      }
      attr.needsUpdate = true;
    },
    dispose: function () {
      geometry.dispose();
      points.material.dispose();
    }
  };
};
