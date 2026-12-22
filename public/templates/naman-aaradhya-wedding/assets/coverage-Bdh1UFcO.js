import{$n as e,Bn as t,Nn as n,On as r,Un as i,nr as a,rr as o}from"./index-BGVs_WMX.js";import{t as s}from"./skirt-DgWVcr4E.js";var c=o(`fn windfoil_vertex_skirt(colX: vec4f, colY: vec4f, clip: vec4f, viewport: vec2f, quad: vec2f, skirt: f32) -> vec2f {let safeW = max(clip.w, 1e-6);let sx = (colX.xy * safeW - clip.xy * colX.w) * viewport;let sy = (colY.xy * safeW - clip.xy * colY.w) * viewport;let absDet = max(abs(fma(sx.x, sy.y, -sx.y * sy.x)), 1e-20);let u = fma(quad, vec2f(2.0), vec2f(-1.0)) * vec2f(length(sy), length(sx)) * (skirt * 2.0 * safeW * safeW);let mult = max(clip.w, 0.0) / max(fma(-u.x, colX.w, fma(-u.y, colY.w, absDet * clip.w)), absDet * safeW * 0.0625);return u * mult;}`),l=o(`fn windfoil_vertex_dilated(colX: vec4f, colY: vec4f, clip: vec4f, viewport: vec2f, quad: vec2f, skirt: f32, em: f32, law: vec3f) -> vec3f {let safeW = max(clip.w, 1e-6);let sx = (colX.xy * safeW - clip.xy * colX.w) * viewport;let sy = (colY.xy * safeW - clip.xy * colY.w) * viewport;let det = fma(sx.x, sy.y, -sx.y * sy.x);let absDet = max(abs(det), 1e-20);let twoW2 = 2.0 * safeW * safeW;let len = vec2f(length(sy), length(sx));let emPixels = (em * absDet) / max(twoW2 * max(len.x, len.y), 1e-20);let signed = select(-1.0, min(emPixels * law.x, law.y), emPixels <= law.z - 0.5);let amount = max(signed, 0.0);let signedAmount = select(-amount, amount, det >= 0.0);let u = (fma(quad, vec2f(2.0), vec2f(-1.0)) * len * (skirt + amount) + vec2f(-sy.x, sx.x) * signedAmount) * twoW2;let mult = max(clip.w, 0.0) / max(fma(-u.x, colX.w, fma(-u.y, colY.w, absDet * clip.w)), absDet * safeW * 0.0625);return vec3f(u * mult, signed);}`),u=o(`
fn windfoil_integrate_linear(q1: vec2f, q3: vec2f, lo: f32, hi: f32, hx: f32) -> f32 {
  let d = q3 - q1;
  let y_rising = d.y >= 0.0;
  let x_rising = d.x >= 0.0;
  let V = vec4f(
    select(vec2f(hi, lo), vec2f(lo, hi), y_rising),
    select(vec2f(hx, -hx), vec2f(-hx, hx), x_rising)
  );
  let T = saturate((V - q1.yyxx) / d.yyxx);
  if (T.y <= T.x) { return 0.0; }
  let tc = clamp(T.zw, T.xx, T.yy);
  let t1 = tc.x;
  let t2 = max(tc.y, t1);
  let dt = t2 - t1;
  let x_mid = fma(d.x, 0.5 * (t1 + t2), q1.x + hx);
  var acc = dt * x_mid * d.y;
  let tq = select(t1, t2, x_rising);
  let yq = select(select(fma(d.y, tq, q1.y), V.y, tq >= T.y), V.x, tq <= T.x);
  return fma(select(yq - V.x, V.y - yq, x_rising), hx * 2.0, acc);
}
`)({}).functionNode,d=o(`
fn windfoil_integrate_piece(q1: vec2f, q2: vec2f, q3: vec2f, lo: f32, hi: f32, hx: f32) -> f32 {
  let b1 = q2 - q1;
  let a2 = (q3 - q2) - b1;
  let y_rising = q3.y >= q1.y;
  let x_rising = q3.x >= q1.x;
  let A2 = a2.yyxx;
  let B1 = b1.yyxx;
  let V = vec4f(
    select(vec2f(hi, lo), vec2f(lo, hi), y_rising),
    select(vec2f(hx, -hx), vec2f(-hx, hx), x_rising)
  );
  let R = vec2<bool>(y_rising, x_rising).xxyy;
  let C = q1.yyxx - V;
  let sat0 = select(C <= vec4f(0.0), C >= vec4f(0.0), R);
  let sat1 = select(q3.yyxx >= V, q3.yyxx <= V, R);
  let sq = sqrt(max(fma(-A2, C, B1 * B1), vec4f(0.0)));
  let den = B1 + select(-sq, sq, R);
  let raw = saturate(select(vec4f(0.0), -C / den, den != vec4f(0.0)));
  let T = select(select(raw, vec4f(1.0), sat1), vec4f(0.0), sat0);
  if (T.y <= T.x) { return 0.0; }
  let tc = clamp(T.zw, T.xx, T.yy);
  let t1 = tc.x;
  let t2 = max(tc.y, t1);
  var acc = 0.0;
  let dt = t2 - t1;
  if (dt > 0.0) {
    let tm = 0.5 * (t1 + t2);
    let hmid = fma(a2, vec2f(tm), b1);
    let x_mid = fma(hmid.x + b1.x, tm, q1.x + hx);
    acc = dt * fma(x_mid, hmid.y, (dt * dt * (1.0 / 12.0)) * fma(a2.x, hmid.y, 2.0 * a2.y * hmid.x));
  }
  // The stretch right of the pixel spans its full width, times its rise: from the window's
  // start to the crossing of the pixel's right side on a piece moving right, from that crossing
  // to the window's end on one moving left. A crossing outside the window is the window's own
  // bound there, taken as given: a piece that only passes beside the pixel then adds exactly
  // what the full-width shortcut would, and one on the far side exactly nothing. The difference
  // of two roots loses that under magnification, where it is a few units in their last place.
  let tq = select(t1, t2, x_rising);
  let yq = select(select(fma(fma(a2.y, tq, 2.0 * b1.y), tq, q1.y), V.y, tq >= T.y), V.x, tq <= T.x);
  acc = fma(select(yq - V.x, V.y - yq, x_rising), hx, acc);
  return acc + acc;
}
`)({}).functionNode;function f(r,o,u,d){let f=i;return(i,p,m,h,g)=>{let _=n.mul(f.element(0)).toConst(),v=n.mul(f.element(1)).toConst(),y=_.mul(m.x).add(v.mul(m.y)).add(n.mul(f.element(2).mul(h).add(f.element(3)))).toConst(),b=r.zw.sub(r.xy),x=p.zw.sub(p.xy).max(e(1e-6)),S=g.value===1?x:x.mul(t(g,1e-4)),C;if(u){let e=l({colX:_,colY:v,clip:y,viewport:a,quad:i,skirt:s(),em:u.em,law:u.law}).toConst();u.amount.assign(e.z),C=e.xy.toConst()}else C=c({colX:_,colY:v,clip:y,viewport:a,quad:i,skirt:s()}).toConst();return d?.({clip0:y,colX:_,colY:v,offset:C}),o.assign(r.xy.add(b.mul(i.add(C.div(S))))),m.add(C)}}function p(e){let t=new WeakMap;return n=>{let r=t.get(n);return r||t.set(n,r=e(n)),r}}var m=class extends r{static type=`UltraWindfoilBoundStorageNode`;#e;#t;#n=null;constructor(e,t,n=`float`){super(n),this.#e=p(e),this.#t=t}setup(e){return this.#n=this.#e(e)}analyze(e,t){for(let t of this.#t)t.build(e);super.analyze(e,t)}generate(e,t){for(let t of this.#t)t.build(e);return this.#e(e).build(e,t??void 0)??``}getChildren(){return this.#n?[...this.#t,this.#n]:[...this.#t]}},h=`let lenSq = max(vec2f(fma(dx.x, dx.x, dy.x * dy.x), fma(dx.y, dx.y, dy.y * dy.y)), vec2f(1e-18));let inv = inverseSqrt(lenSq);return vec4f(lenSq * inv, inv);}`,g=o(`fn windfoil_pixel_metrics_auto(p: vec2f) -> vec4f {let dx = dpdx(p);let dy = dpdy(p);`+h),_=o(`fn windfoil_pixel_metrics(p: vec2f, dy: vec2f) -> vec4f {let dx = dpdx(p);`+h);function v(e,t){return t?_({p:e,dy:t}):g({p:e})}function y(e,t,n){let r=`${e}.value`,i=`${t}.value`,a=n?`let base = listStart + (k << 1u);let q1 = ${r}[base] - center;let q3 = ${r}[base + 1u] - center;`:`let curve = ${r}[listStart + k];let q1 = curve.xy - center;let q3 = curve.zw - center;`,s=e=>`for (var k = 0u; k < pieceCount; k++) {`+a+`let sx1 = q1.x * direction;let sx3 = q3.x * direction;if (max(sx1, sx3) <= -halfX) { break; }let yMinimum = min(q1.y, q3.y);let yMaximum = max(q1.y, q3.y);let low = max(windowLow, yMinimum);let high = min(windowHigh, yMaximum);let spanY = high - low;if (spanY <= 0.0) { continue; }if (min(sx1, sx3) >= halfX) {let rise = spanY * select(-1.0, 1.0, q3.y >= q1.y);bandAcc = fma(size.x, rise, bandAcc);continue;}if (abs(sx3 - sx1) + (yMaximum - yMinimum) <= ulp16) {let rise = spanY * select(-1.0, 1.0, q3.y >= q1.y);bandAcc = fma(clamp((sx1 + sx3) * 0.5, -halfX, halfX) + halfX, rise, bandAcc);continue;}${e}}`,c=n?`let pieceCount = rawCount;if (pieceCount == 0u) { continue; }let split = bitcast<f32>(${i}[row + 5u]);let leftward = center.x < split;let listStart = (${i}[row] + select(0u, pieceCount, leftward)) * 3u;let q2Base = listStart + (pieceCount << 1u);let direction = select(1.0, -1.0, leftward);var bandAcc = 0.0;`+s(`let q2 = ${r}[q2Base + k] - center;bandAcc += windfoil_integrate_piece(vec2f(sx1, q1.y), vec2f(q2.x * direction, q2.y), vec2f(sx3, q3.y), low, high, halfX);`):`let pieceCount = rawCount & 0x7fffffffu;if (pieceCount == 0u) { continue; }let rowXMin = bitcast<f32>(${i}[row + 3u]);let rowXMax = bitcast<f32>(${i}[row + 4u]);if (center.x + halfX <= rowXMin || center.x - halfX >= rowXMax) { continue; }let allLinear = (rawCount & 0x80000000u) != 0u;let split = bitcast<f32>(${i}[row + 5u]);let leftward = center.x < split;let listStart = ${i}[row] + select(0u, pieceCount + select((pieceCount + 1u) >> 1u, 0u, allLinear), leftward);let direction = select(1.0, -1.0, leftward);var bandAcc = 0.0;if (allLinear) {`+s(`bandAcc += windfoil_integrate_linear(vec2f(sx1, q1.y), vec2f(sx3, q3.y), low, high, halfX);`)+`} else {let q2Base = listStart + pieceCount;`+s(`let q2Pair = ${r}[q2Base + (k >> 1u)];let q2 = select(q2Pair.xy, q2Pair.zw, (k & 1u) != 0u) - center;bandAcc += windfoil_integrate_piece(vec2f(sx1, q1.y), vec2f(q2.x * direction, q2.y), vec2f(sx3, q3.y), low, high, halfX);`)+`}`,l=o(`fn windfoil_integrate_face(header: vec4f, y0: f32, center: vec2f, size: vec2f) -> f32 {let rowBase = u32(header.x);let count = u32(header.y);if (count == 0u) { return 0.0; }let halfX = size.x * 0.5;let halfY = size.y * 0.5;let relativeOrigin = y0 - center.y;let ulp16 = max(abs(center.x), abs(center.y)) * 1.92e-6;let limit = f32(count) - 1.0;var first = u32(clamp(floor((-relativeOrigin - halfY) * header.w), 0.0, limit));var last = u32(clamp(floor((-relativeOrigin + halfY) * header.w), 0.0, limit));first -= select(0u, 1u, first > 0u && fma(f32(first), header.z, relativeOrigin) > -halfY);last += select(0u, 1u, last + 1u < count && fma(f32(last + 1u), header.z, relativeOrigin) < halfY);var accumulated = 0.0;for (var i = first; i <= last; i++) {var windowLow = -halfY;var windowHigh = halfY;if (count > 1u) {windowLow = max(windowLow, fma(f32(i), header.z, relativeOrigin));windowHigh = min(windowHigh, fma(f32(i + 1u), header.z, relativeOrigin));}if (windowHigh <= windowLow) { continue; }let row = (rowBase + i) * 6u;let rawCount = ${i}[row + 1u];`+c+`accumulated = fma(direction, bandAcc, accumulated);}return accumulated;}`,n?[d]:[u,d]),f=l({}).functionNode,p=o(`fn windfoil_profile_face(header: vec4f, box: vec4f, center: vec2f, size: vec2f) -> f32 {let half = size * 0.5;let pixelLow = center - half;let pixelHigh = center + half;if (min(pixelHigh.x, box.z) <= max(pixelLow.x, box.x)) { return 0.0; }let rowBase = u32(header.x);let count = u32(header.y);if (count == 0u) { return 0.0; }let limit = header.y - 1.0;let first = u32(clamp(floor((pixelLow.y - box.y) * header.w), 0.0, limit));let last = u32(clamp(floor((pixelHigh.y - box.y) * header.w), 0.0, limit));var ink = 0.0;for (var i = first; i <= last; i++) {let row = (rowBase + i) * 6u;let edgeLow = fma(f32(i), header.z, box.y);let edgeHigh = edgeLow + header.z;let overlapY = max(min(pixelHigh.y, edgeHigh) - max(pixelLow.y, edgeLow), 0.0);let rowXMin = bitcast<f32>(${i}[row + 3u]);let rowXMax = bitcast<f32>(${i}[row + 4u]);let density = bitcast<f32>(${i}[row + 2u]);let overlapX = max(min(pixelHigh.x, rowXMax) - max(pixelLow.x, rowXMin), 0.0);ink = fma(density * overlapY, overlapX, ink);}return ink;}`),m=p({}).functionNode,h=o(`fn windfoil_evaluate_face(header: vec4f, box: vec4f, center: vec2f, size: vec2f, invArea: f32) -> f32 {if (all(size * 3.7 >= box.zw - box.xy)) {return saturate(abs(windfoil_profile_face(header, box, center, size) * invArea));}return saturate(abs(windfoil_integrate_face(header, box.y, center, size) * invArea));}`,[m,f]);return{integrateFace:l,profileFace:p,evaluateFace:h,integrateFaceNode:f,profileFaceNode:m,evaluateFaceNode:h({}).functionNode}}var b=[null,null];function x(e){let{curves:t,rows:n}=e,r=t.bufferType===`vec2`||t.nodeType===`vec2`,i=t.name||(t.setName(`ultraWindfoilCurves`),`ultraWindfoilCurves`),a=n.name||(n.setName(`ultraWindfoilRows`),`ultraWindfoilRows`),o=i===`ultraWindfoilCurves`&&a===`ultraWindfoilRows`?b[+!!r]??=y(i,a,r):y(i,a,r),s=[n,t];return{integrateFace:(e,t,n,r)=>new m(()=>o.integrateFace({header:e,y0:t,center:n,size:r}),s),profileFace:(e,t,n,r)=>new m(()=>o.profileFace({header:e,box:t,center:n,size:r}),s),evaluateFace:(e,t,n,r,i)=>new m(()=>o.evaluateFace({header:e,box:t,center:n,size:r,invArea:i}),s),wgsl:{integrateFaceNode:o.integrateFaceNode,profileFaceNode:o.profileFaceNode,evaluateFaceNode:o.evaluateFaceNode,buffers:s}}}var S=class extends r{static type=`UltraTextLazyFloatNode`;#e;#t=null;constructor(e){super(`float`),this.#e=p(e)}setup(e){return this.#t=this.#e(e)}getChildren(){return this.#t?[this.#t]:[]}};function C(e){return new S(e)}export{v as a,p as i,x as n,f as o,C as r,m as t};