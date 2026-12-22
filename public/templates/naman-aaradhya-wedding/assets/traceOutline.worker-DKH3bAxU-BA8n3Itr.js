// src/windfoil/abortable.ts
function throwIfAborted(signal) {
	if (signal?.aborted) throw signal.reason ?? new DOMException("The Windfoil build was aborted", "AbortError");
}
function chooseBandCount(pieceCount, targetPiecesPerBand) {
	if (pieceCount <= targetPiecesPerBand) return 1;
	return Math.min(Math.ceil(pieceCount / targetPiecesPerBand), 32);
}
function extremumParameter(start, control, end) {
	const secondDifference = start - 2 * control + end;
	if (Math.abs(secondDifference) <= 1e-7) return void 0;
	const parameter = (start - control) / secondDifference;
	return parameter > 1e-4 && parameter < .9999 ? parameter : void 0;
}
let scratchPieces = /* @__PURE__ */ new Float64Array(2048);
function pushSubdividedQuadratic(x0, y0, cx, cy, x1, y1, t, output, at) {
	const x01 = x0 + (cx - x0) * t;
	const y01 = y0 + (cy - y0) * t;
	const x12 = cx + (x1 - cx) * t;
	const y12 = cy + (y1 - cy) * t;
	const xMid = x01 + (x12 - x01) * t;
	const yMid = y01 + (y12 - y01) * t;
	output[at] = x0;
	output[at + 1] = y0;
	output[at + 2] = x01;
	output[at + 3] = y01;
	output[at + 4] = xMid;
	output[at + 5] = yMid;
	output[at + 6] = xMid;
	output[at + 7] = yMid;
	output[at + 8] = x12;
	output[at + 9] = y12;
	output[at + 10] = x1;
	output[at + 11] = y1;
	return at + 12;
}
function splitOutline(quadratics, signal) {
	const quadLen = quadratics.length;
	const maxOut = quadLen * 3;
	if (scratchPieces.length < maxOut) {
		let size = scratchPieces.length;
		while (size < maxOut) size *= 2;
		scratchPieces = new Float64Array(size);
	}
	const output = scratchPieces;
	let at = 0;
	for (let offset = 0; offset < quadLen; offset += 6) {
		if (signal && offset % 1536 === 0) throwIfAborted(signal);
		const x0 = quadratics[offset], y0 = quadratics[offset + 1], controlX = quadratics[offset + 2], controlY = quadratics[offset + 3], x1 = quadratics[offset + 4], y1 = quadratics[offset + 5];
		const insideBox = controlX >= (x0 < x1 ? x0 : x1) && controlX <= (x0 > x1 ? x0 : x1) && controlY >= (y0 < y1 ? y0 : y1) && controlY <= (y0 > y1 ? y0 : y1);
		const xExtremum = insideBox ? void 0 : extremumParameter(x0, controlX, x1);
		const yExtremum = insideBox ? void 0 : extremumParameter(y0, controlY, y1);
		if (xExtremum === void 0 && yExtremum === void 0) {
			output[at] = x0;
			output[at + 1] = y0;
			output[at + 2] = controlX;
			output[at + 3] = controlY;
			output[at + 4] = x1;
			output[at + 5] = y1;
			at += 6;
			continue;
		}
		const first = xExtremum === void 0 ? yExtremum : yExtremum === void 0 ? xExtremum : Math.min(xExtremum, yExtremum);
		at = pushSubdividedQuadratic(x0, y0, controlX, controlY, x1, y1, first, output, at);
		if (xExtremum === void 0 || yExtremum === void 0 || xExtremum === yExtremum) continue;
		const parameter = (Math.max(xExtremum, yExtremum) - first) / (1 - first);
		if (!(parameter > 0 && parameter < 1)) continue;
		at -= 6;
		at = pushSubdividedQuadratic(output[at], output[at + 1], output[at + 2], output[at + 3], output[at + 4], output[at + 5], parameter, output, at);
	}
	return at;
}
let bucketCapacity = 64;
let hBucketData = new Int32Array(32 * bucketCapacity);
let vBucketData = new Int32Array(32 * bucketCapacity);
const hBucketCounts = /* @__PURE__ */ new Int32Array(32);
const vBucketCounts = /* @__PURE__ */ new Int32Array(32);
let boundsScratch = /* @__PURE__ */ new Float32Array(2048);
let spanFlagsScratch = /* @__PURE__ */ new Uint8Array(512);
const MAX_ROW_CURVES = 63;
const bandClippedScratch = /* @__PURE__ */ new Float32Array(378);
const bandRayMaxScratch = new Float32Array(MAX_ROW_CURVES);
const bandLinearScratch = new Uint8Array(MAX_ROW_CURVES);
const descOrder = new Uint8Array(MAX_ROW_CURVES);
let scratchCurves = /* @__PURE__ */ new Float32Array(16384);
let scratchRows = /* @__PURE__ */ new Uint32Array(2048);
const dedupeKey = /* @__PURE__ */ new Int32Array(4);
const dedupeOffset = /* @__PURE__ */ new Int32Array(4);
const dedupeStart = /* @__PURE__ */ new Int32Array(4);
let pCurveLen = 0;
let pRowLen = 0;
let pCurveOffset = 0;
function growSlugScratch(buf, Ctor, required, currentLen, minSize) {
	if (required <= buf.length) return buf;
	const next = new Ctor(Math.max(buf.length * 2, required, minSize));
	if (currentLen > 0) next.set(buf.subarray(0, currentLen));
	return next;
}
function ensureSlugCurveCapacity(required, currentLen) {
	return scratchCurves = growSlugScratch(scratchCurves, Float32Array, required, currentLen, 16384);
}
function ensureSlugRowCapacity(required, currentLen) {
	return scratchRows = growSlugScratch(scratchRows, Uint32Array, required, currentLen, 2048);
}
function clipBandT(v0, vc, v1, target, invDv) {
	return invDv !== 0 ? Math.min(Math.max((target - v0) * invDv, 0), 1) : solveMonotoneT(v0, vc, v1, target);
}
function solveMonotoneT(v0, vc, v1, target) {
	const b = v0 - vc;
	const a = b - (vc - v1);
	if (Math.abs(a) <= 1e-7) {
		const dv = v1 - v0;
		return dv !== 0 ? Math.min(Math.max((target - v0) / dv, 0), 1) : 0;
	}
	const c = v0 - target;
	const d = Math.sqrt(Math.max(b * b - a * c, 0));
	const q = v0 < v1 ? b - d : b + d;
	return Math.abs(q) > 1e-12 ? Math.min(Math.max(c / q, 0), 1) : 0;
}
const SLUG_CURVE_START_LIMIT = 1 << 17;
const SLUG_CURVE_START_LIMIT_VEC2 = 1 << 18;
const SLUG_ALL_LINEAR_BIT = 16384;
const SLUG_LINEAR_EPS = 1e-6;
function throwBandStartLimit(curveStart, vec4Curves) {
	throw new RangeError(`Slug ${vec4Curves ? 17 : 18}-bit band start limit (${curveStart})`);
}
function packEmptyRow(curveStart, vec4Curves) {
	return curveStart >= (vec4Curves ? SLUG_CURVE_START_LIMIT : SLUG_CURVE_START_LIMIT_VEC2) ? 0 : curveStart << (vec4Curves ? 15 : 14) >>> 0;
}
function packBandRow(curveStart, count, bandUMin, bandUMax, uMinGlyph, uMaxGlyph, uScale16, allLinear, vec4Curves) {
	const shift = vec4Curves ? 15 : 14;
	if (curveStart >= (vec4Curves ? SLUG_CURVE_START_LIMIT : SLUG_CURVE_START_LIMIT_VEC2)) throwBandStartLimit(curveStart, vec4Curves);
	const linearBit = vec4Curves && allLinear ? SLUG_ALL_LINEAR_BIT : 0;
	if (count === 0 || uScale16 <= 0) return (curveStart << shift | linearBit | count) >>> 0;
	const clamp4 = (v) => Math.max(0, Math.min(15, Math.floor(v - .001)));
	return (curveStart << shift | linearBit | clamp4((uMaxGlyph - bandUMax) * uScale16) << 10 | clamp4((bandUMin - uMinGlyph) * uScale16) << 6 | count) >>> 0;
}
function pushBuckets(data, counts, stride, bandCount, lo, hi, origin, inv, eps, piece) {
	let first = 0;
	let last = 0;
	if (bandCount > 1 && inv > 0) {
		const f = Math.floor((lo - eps - origin) * inv);
		const l = Math.floor((hi + eps - origin) * inv);
		const max = bandCount - 1;
		first = f < 0 ? 0 : f > max ? max : f;
		last = l < 0 ? 0 : l > max ? max : l;
	}
	for (let band = first; band <= last; band++) {
		data[band * stride + counts[band]] = piece;
		counts[band] = counts[band] + 1;
	}
}
function emitDirectionalBands(bucketData, bucketCounts, bandCount, bandOrigin, bandStep, epsOrtho, uMinGlyph, uMaxGlyph, uInvSpan, vec4Curves) {
	const pieces = scratchPieces;
	const bucketStride = bucketCapacity;
	let bandedPieces = 0;
	let rowLen = pRowLen;
	let curveLen = pCurveLen;
	const rows = ensureSlugRowCapacity(rowLen + bandCount, rowLen);
	const multiBand = bandCount > 1 && bandStep > 0;
	const uScale16 = uInvSpan * 16;
	let dedupeCount = 0;
	for (let band = 0; band < bandCount; band++) {
		const count = bucketCounts[band];
		const curveStart = (vec4Curves ? curveLen >>> 2 : curveLen >>> 1) + pCurveOffset;
		if (count === 0) {
			rows[rowLen++] = packEmptyRow(curveStart, vec4Curves);
			continue;
		}
		const vLo = multiBand ? bandOrigin + band * bandStep - epsOrtho : 0;
		const vHi = multiBand ? bandOrigin + (band + 1) * bandStep + epsOrtho : 0;
		const bucketBase = band * bucketStride;
		let bandUMin = 1e400;
		let emitted = 0;
		for (let i = 0; i < count; i++) {
			const pieceIdx = bucketData[bucketBase + i];
			const offset = pieceIdx * 6;
			const u0 = pieces[offset];
			const v0 = pieces[offset + 1];
			const uc = pieces[offset + 2];
			const vc = pieces[offset + 3];
			const u1 = pieces[offset + 4];
			const v1 = pieces[offset + 5];
			let q0u = u0, q0v = v0, q1u = uc, q1v = vc, q2u = u1, q2v = v1;
			const collinear = (spanFlagsScratch[pieceIdx] & 4) !== 0;
			if (multiBand) {
				const vMin = v0 < v1 ? v0 : v1;
				const vMax = v0 < v1 ? v1 : v0;
				if (vMax <= vLo || vMin >= vHi) continue;
				if (!(u0 === u1 && u0 === uc) && (vMin < vLo || vMax > vHi)) {
					const rising = v0 < v1;
					const loBound = rising ? vLo : vHi;
					const hiBound = rising ? vHi : vLo;
					const invDv = collinear && v1 !== v0 ? 1 / (v1 - v0) : 0;
					const ta = (rising ? v0 < loBound : v0 > loBound) ? clipBandT(v0, vc, v1, loBound, invDv) : 0;
					const tb = (rising ? v1 > hiBound : v1 < hiBound) ? clipBandT(v0, vc, v1, hiBound, invDv) : 1;
					if (!(tb > ta)) continue;
					if (ta > 0 || tb < 1) {
						if (collinear) {
							const du = u1 - u0;
							q0u = u0 + du * ta;
							q2u = u0 + du * tb;
							q1u = (q0u + q2u) * .5;
							q0v = ta === 0 ? v0 : loBound;
							q2v = tb === 1 ? v1 : hiBound;
							q1v = (q0v + q2v) * .5;
						} else {
							const ua = 1 - ta;
							const ub = 1 - tb;
							q0u = ua * ua * u0 + 2 * ua * ta * uc + ta * ta * u1;
							q2u = ub * ub * u0 + 2 * ub * tb * uc + tb * tb * u1;
							q1u = ua * ub * u0 + (ua * tb + ta * ub) * uc + ta * tb * u1;
							q0v = ta === 0 ? v0 : loBound;
							q2v = tb === 1 ? v1 : hiBound;
							q1v = ua * ub * v0 + (ua * tb + ta * ub) * vc + ta * tb * v1;
						}
						if (Math.fround(q0v) === Math.fround(q2v)) continue;
					}
				}
			}
			const pieceUMin = q0u < q2u ? q0u : q2u;
			const pieceUMax = q0u > q2u ? q0u : q2u;
			if (!collinear) {
				const pieceVMin = q0v < q2v ? q0v : q2v;
				const pieceVMax = q0v > q2v ? q0v : q2v;
				if (q1u < pieceUMin) q1u = pieceUMin;
				else if (q1u > pieceUMax) q1u = pieceUMax;
				if (q1v < pieceVMin) q1v = pieceVMin;
				else if (q1v > pieceVMax) q1v = pieceVMax;
			}
			if (pieceUMin < bandUMin) bandUMin = pieceUMin;
			const key = Math.fround(pieceUMax);
			let slot = emitted;
			let j = emitted;
			if (emitted >= MAX_ROW_CURVES) {
				j = 62;
				if (key <= bandRayMaxScratch[j]) continue;
				slot = descOrder[j];
			} else emitted++;
			const linear = collinear || Math.fround(q0u) === Math.fround(q2u) || Math.abs(q0u - 2 * q1u + q2u) <= SLUG_LINEAR_EPS && Math.abs(q0v - 2 * q1v + q2v) <= SLUG_LINEAR_EPS;
			const outOffset = slot * 6;
			bandClippedScratch[outOffset] = q0u;
			bandClippedScratch[outOffset + 1] = q0v;
			bandClippedScratch[outOffset + 2] = q2u;
			bandClippedScratch[outOffset + 3] = q2v;
			bandClippedScratch[outOffset + 4] = q1u;
			bandClippedScratch[outOffset + 5] = q1v;
			bandLinearScratch[slot] = linear ? 1 : 0;
			while (j > 0 && bandRayMaxScratch[j - 1] < key) {
				bandRayMaxScratch[j] = bandRayMaxScratch[j - 1];
				descOrder[j] = descOrder[j - 1];
				j--;
			}
			bandRayMaxScratch[j] = key;
			descOrder[j] = slot;
		}
		if (emitted === 0) {
			rows[rowLen++] = packEmptyRow(curveStart, vec4Curves);
			continue;
		}
		const emitCount = emitted;
		let allLinear = vec4Curves;
		if (allLinear) {
			for (let i = 0; i < emitCount; i++) if (!bandLinearScratch[i]) {
				allLinear = false;
				break;
			}
		}
		const c2Floats = vec4Curves ? allLinear ? 0 : (emitCount + 1 >>> 1) * 4 : emitCount * 2;
		const needLen = curveLen + emitCount * 4 + c2Floats;
		const curves = needLen <= scratchCurves.length ? scratchCurves : ensureSlugCurveCapacity(needLen, curveLen);
		let curveWrite = curveLen;
		for (let i = 0; i < emitCount; i++) {
			const outOffset = descOrder[i] * 6;
			curves[curveWrite] = bandClippedScratch[outOffset];
			curves[curveWrite + 1] = bandClippedScratch[outOffset + 1];
			curves[curveWrite + 2] = bandClippedScratch[outOffset + 2];
			curves[curveWrite + 3] = bandClippedScratch[outOffset + 3];
			curveWrite += 4;
		}
		if (!allLinear) {
			for (let i = 0; i < emitCount; i++) {
				const outOffset = descOrder[i] * 6;
				curves[curveWrite] = bandClippedScratch[outOffset + 4];
				curves[curveWrite + 1] = bandClippedScratch[outOffset + 5];
				curveWrite += 2;
			}
			if (vec4Curves && (emitCount & 1) !== 0) {
				curves[curveWrite] = 0;
				curves[curveWrite + 1] = 0;
				curveWrite += 2;
			}
		}
		const dKey = emitCount << 1 | (allLinear ? 1 : 0);
		const floatLen = curveWrite - curveLen;
		let rowCurveStart = -1;
		if (emitCount <= 8) {
			const firstFloat = curves[curveLen];
			for (let p = Math.max(0, dedupeCount - 4); p < dedupeCount; p++) {
				const slot = p & 3;
				if (dedupeKey[slot] !== dKey) continue;
				const prevOff = dedupeOffset[slot];
				if (curves[prevOff] !== firstFloat) continue;
				let eq = true;
				for (let k = 1; k < floatLen; k++) if (curves[curveLen + k] !== curves[prevOff + k]) {
					eq = false;
					break;
				}
				if (eq) {
					rowCurveStart = dedupeStart[slot];
					break;
				}
			}
		}
		if (rowCurveStart < 0) {
			rowCurveStart = curveStart;
			const slot = dedupeCount & 3;
			dedupeKey[slot] = dKey;
			dedupeOffset[slot] = curveLen;
			dedupeStart[slot] = curveStart;
			dedupeCount++;
			curveLen = curveWrite;
		}
		rows[rowLen++] = packBandRow(rowCurveStart, emitCount, bandUMin, bandRayMaxScratch[0], uMinGlyph, uMaxGlyph, uScale16, allLinear, vec4Curves);
		bandedPieces += emitCount;
	}
	pRowLen = rowLen;
	pCurveLen = curveLen;
	return bandedPieces;
}
let bBandCount = 0;
let bBandH = 0;
let bInvH = 0;
let bMono = 0;
let bRows = 0;
let bPieces = 0;
function buildSlugBands(quadratics, bbox, targetPiecesPerBand, vec4Curves, signal) {
	const pieceLen = splitOutline(quadratics, signal);
	const pieces = scratchPieces;
	const monotonePieceCount = pieceLen / 6;
	if (monotonePieceCount === 0) {
		const emptyRow = packEmptyRow((vec4Curves ? pCurveLen >>> 2 : pCurveLen >>> 1) + pCurveOffset, vec4Curves);
		const rows = ensureSlugRowCapacity(pRowLen + 2, pRowLen);
		rows[pRowLen++] = emptyRow;
		rows[pRowLen++] = emptyRow;
		bBandCount = 257;
		bBandH = 0;
		bInvH = 0;
		bMono = 0;
		bRows = 2;
		bPieces = 0;
		return;
	}
	if (spanFlagsScratch.length < monotonePieceCount) {
		let size = spanFlagsScratch.length;
		while (size < monotonePieceCount) size *= 2;
		boundsScratch = new Float32Array(size * 4);
		spanFlagsScratch = new Uint8Array(size);
	}
	if (bucketCapacity < monotonePieceCount) {
		while (bucketCapacity < monotonePieceCount) bucketCapacity *= 2;
		hBucketData = new Int32Array(32 * bucketCapacity);
		vBucketData = new Int32Array(32 * bucketCapacity);
	}
	let hActivePieces = 0;
	let vActivePieces = 0;
	const isFloat32Input = quadratics instanceof Float32Array;
	const bounds = boundsScratch;
	for (let i = 0; i < monotonePieceCount; i++) {
		const offset = i * 6;
		const x0 = pieces[offset], y0 = pieces[offset + 1], cx = pieces[offset + 2], cy = pieces[offset + 3], x1 = pieces[offset + 4], y1 = pieces[offset + 5];
		const bo = i * 4;
		bounds[bo] = x0 < x1 ? x0 : x1;
		bounds[bo + 1] = x0 > x1 ? x0 : x1;
		bounds[bo + 2] = y0 < y1 ? y0 : y1;
		bounds[bo + 3] = y0 > y1 ? y0 : y1;
		const isLine = Math.abs(x0 - 2 * cx + x1) <= 1e-7 && Math.abs(y0 - 2 * cy + y1) <= 1e-7 || isFloat32Input && cx === Math.fround((x0 + x1) * .5) && cy === Math.fround((y0 + y1) * .5);
		const hActive = bounds[bo + 2] !== bounds[bo + 3] ? 1 : 0;
		const vActive = bounds[bo] !== bounds[bo + 1] ? 2 : 0;
		spanFlagsScratch[i] = hActive | vActive | (isLine ? 4 : 0);
		hActivePieces += hActive;
		vActivePieces += vActive >>> 1;
	}
	const hBandCount = chooseBandCount(Math.max(hActivePieces, 1), targetPiecesPerBand);
	const vBandCount = chooseBandCount(Math.max(vActivePieces, 1), targetPiecesPerBand);
	const width = bbox[2] - bbox[0];
	const height = bbox[3] - bbox[1];
	const invSpanX = width > 0 ? 1 / width : 0;
	const invSpanY = height > 0 ? 1 / height : 0;
	const invW = vBandCount * invSpanX;
	const invH = hBandCount * invSpanY;
	const epsX = width > 0 ? width * 1e-4 : 0;
	const epsY = height > 0 ? height * 1e-4 : 0;
	hBucketCounts.fill(0, 0, hBandCount);
	vBucketCounts.fill(0, 0, vBandCount);
	const rotY0 = -bbox[2];
	const stride = bucketCapacity;
	if (hBandCount === 1 && vBandCount === 1) for (let i = 0; i < monotonePieceCount; i++) {
		const flags = spanFlagsScratch[i];
		if (flags & 1) hBucketData[hBucketCounts[0]++] = i;
		if (flags & 2) vBucketData[vBucketCounts[0]++] = i;
	}
	else for (let i = 0; i < monotonePieceCount; i++) {
		const flags = spanFlagsScratch[i];
		const bo = i * 4;
		if (flags & 1) pushBuckets(hBucketData, hBucketCounts, stride, hBandCount, bounds[bo + 2], bounds[bo + 3], bbox[1], invH, epsY, i);
		if (flags & 2) pushBuckets(vBucketData, vBucketCounts, stride, vBandCount, -bounds[bo + 1], -bounds[bo], rotY0, invW, epsX, i);
	}
	const hBanded = emitDirectionalBands(hBucketData, hBucketCounts, hBandCount, bbox[1], height > 0 ? height / hBandCount : 0, epsY, bbox[0], bbox[2], invSpanX, vec4Curves);
	for (let i = 0; i < pieceLen; i += 2) {
		const x = pieces[i];
		pieces[i] = pieces[i + 1];
		pieces[i + 1] = -x;
	}
	const vBanded = emitDirectionalBands(vBucketData, vBucketCounts, vBandCount, rotY0, width > 0 ? width / vBandCount : 0, epsX, bbox[1], bbox[3], invSpanY, vec4Curves);
	bBandCount = hBandCount | vBandCount << 8;
	bBandH = invW;
	bInvH = invH;
	bMono = monotonePieceCount;
	bRows = hBandCount + vBandCount;
	bPieces = hBanded + vBanded;
}
/** @internal Precomputes vec4 Slug bands for one glyph into shared scratch views (copy before next call). */
function precomputeVec4SlugGlyphBandsView(quadratics, bbox, targetPiecesPerBand) {
	pCurveLen = 0;
	pRowLen = 0;
	pCurveOffset = 0;
	buildSlugBands(quadratics, bbox, targetPiecesPerBand, true);
	return [
		targetPiecesPerBand,
		scratchCurves.subarray(0, pCurveLen),
		scratchRows.subarray(0, pRowLen),
		bBandCount,
		bBandH,
		bInvH,
		bMono,
		bRows,
		bPieces
	];
}
// src/windfoil/trace/traceWorkerWasm.ts
const SINGLE_EDGE_BYTES = [
	-1,
	3,
	4,
	7,
	9,
	-1,
	8,
	11,
	14,
	2,
	-1,
	6,
	13,
	1,
	12,
	-1
];
const OFF_SINGLE_EDGE = 0;
const OFF_BYTE_COV = 16;
const RGBA_BASE = 2048;
const MAX_WASM_PAGES = 1024;
const TRACE_WORKER_WASM_B64 = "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";
function decodeTraceWorkerWasm() {
	const fromB64 = Uint8Array.fromBase64;
	if (typeof fromB64 === "function") return fromB64(TRACE_WORKER_WASM_B64);
	const bin = atob(TRACE_WORKER_WASM_B64);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}
let cachedInit;
function ensureInit() {
	if (cachedInit !== void 0) return cachedInit;
	try {
		if (typeof WebAssembly !== "object") return cachedInit = null;
		const module = new WebAssembly.Module(decodeTraceWorkerWasm());
		const mem = new WebAssembly.Memory({
			initial: 96,
			maximum: MAX_WASM_PAGES
		});
		const u8 = new Uint8Array(mem.buffer);
		for (let i = 0; i < 16; i++) u8[OFF_SINGLE_EDGE + i] = SINGLE_EDGE_BYTES[i] & 255;
		const f32 = new Float32Array(mem.buffer, OFF_BYTE_COV, 256);
		for (let i = 0; i < 256; i++) f32[i] = Math.fround(i * (1 / 255) - .5);
		cachedInit = {
			module,
			mem
		};
		return cachedInit;
	} catch {
		return cachedInit = null;
	}
}
function createWorkerWasmTracer() {
	const init = ensureInit();
	if (!init) return null;
	let instance;
	try {
		instance = new WebAssembly.Instance(init.module, { env: { mem: init.mem } });
	} catch {
		return null;
	}
	const msFn = instance.exports["ms"];
	const tfFn = instance.exports["tf"];
	let sheetBytes = 0;
	let cleanNextBytes = 0;
	let curBuf = init.mem.buffer;
	let memU8 = new Uint8Array(curBuf);
	let memI32 = new Int32Array(curBuf);
	let memF64 = new Float64Array(curBuf);
	const syncViews = () => {
		if (init.mem.buffer !== curBuf) {
			curBuf = init.mem.buffer;
			memU8 = new Uint8Array(curBuf);
			memI32 = new Int32Array(curBuf);
			memF64 = new Float64Array(curBuf);
		}
	};
	const ensureBytes = (need) => {
		if (need <= curBuf.byteLength) return true;
		const pagesNeeded = need - curBuf.byteLength + 65535 >>> 16;
		const curPages = curBuf.byteLength >>> 16;
		if (curPages + pagesNeeded > MAX_WASM_PAGES) return false;
		const growBy = Math.min(MAX_WASM_PAGES - curPages, Math.max(pagesNeeded, curPages));
		try {
			init.mem.grow(growBy);
			syncViews();
			return true;
		} catch {
			return false;
		}
	};
	const prepareTile = (offset, width, height, rowStride, extraBytes = 0) => {
		if (width <= 0 || height <= 0 || (offset - 3 & 3) !== 0 || (rowStride & 3) !== 0) return null;
		const columns = width + 2;
		if ((columns + 31 >>> 5) + 1 > 120) return null;
		let colShift = 2;
		while (1 << colShift < columns) colShift++;
		const nextBytes = (1 << colShift) * (height + 2) * 8;
		const maxCells = (width + 1) * (height + 1);
		const scratchPtr = RGBA_BASE + sheetBytes + 7 & -8;
		const maxPolyFloats = 4 * (width + 2) * (height + 2);
		const scratchBytes = nextBytes + maxCells * 12 + 16 + maxPolyFloats * 8 + extraBytes;
		if (!ensureBytes(scratchPtr + scratchBytes)) return null;
		return [
			scratchPtr,
			cleanNextBytes < nextBytes ? cleanNextBytes : nextBytes,
			nextBytes
		];
	};
	return {
		loadSheet(rgba) {
			const need = RGBA_BASE + rgba.byteLength + 7 & -8;
			if (!ensureBytes(need)) return false;
			memU8.set(rgba, RGBA_BASE);
			sheetBytes = rgba.byteLength;
			cleanNextBytes = 0;
			return true;
		},
		traceTile(offset, width, height, rowStride) {
			const prep = prepareTile(offset, width, height, rowStride);
			if (!prep) return null;
			const [scratchPtr, skipBytes, nextBytes] = prep;
			const count = msFn(RGBA_BASE + offset, width, height, rowStride, scratchPtr, skipBytes);
			if (nextBytes > cleanNextBytes) cleanNextBytes = nextBytes;
			if (count <= 0) return {
				count: 0,
				poly: /* @__PURE__ */ new Float64Array(0),
				polyStarts: /* @__PURE__ */ new Int32Array(0)
			};
			const polyLen = memI32[260];
			const startsPtr = memI32[261];
			const polyPtr = memI32[262];
			return {
				count,
				poly: new Float64Array(curBuf, polyPtr, polyLen),
				polyStarts: new Int32Array(curBuf, startsPtr, count * 2)
			};
		},
		traceAndFitTile(offset, width, height, rowStride, originX, baselineY, tolerance) {
			const prep = prepareTile(offset, width, height, rowStride, 131072);
			if (!prep) return null;
			const [scratchPtr, skipBytes, nextBytes] = prep;
			const resLen = tfFn(RGBA_BASE + offset, width, height, rowStride, scratchPtr, skipBytes, originX, baselineY, tolerance);
			syncViews();
			if (nextBytes > cleanNextBytes) cleanNextBytes = nextBytes;
			if (resLen < 0) return null;
			const bbox = [
				memF64[132],
				memF64[133],
				memF64[134],
				memF64[135]
			];
			if (resLen === 0) return {
				quadratics: /* @__PURE__ */ new Float32Array(0),
				bbox
			};
			const resPtr = memI32[263];
			return {
				quadratics: new Float32Array(curBuf, resPtr, resLen),
				bbox
			};
		}
	};
}
// src/windfoil/trace/traceOutline.worker.ts
const scope = globalThis;
const ALPHA_MASK_U32 = new Uint8Array(new Uint32Array([16909060]).buffer)[0] === 4 ? 0xff000000 : 255;
function tileTouchesEdge(rgba, width, height, rowStride, baseOffset, pixels32) {
	if (pixels32) {
		const rowWords = rowStride >>> 2;
		const baseWord = baseOffset >>> 2;
		const bottomWord = baseWord + (height - 1) * rowWords;
		for (let x = 0; x < width; x++) if ((pixels32[baseWord + x] & ALPHA_MASK_U32) !== 0 || (pixels32[bottomWord + x] & ALPHA_MASK_U32) !== 0) return true;
		const rightCol = width - 1;
		for (let y = 0; y < height; y++) {
			const row = baseWord + y * rowWords;
			if ((pixels32[row] & ALPHA_MASK_U32) !== 0 || (pixels32[row + rightCol] & ALPHA_MASK_U32) !== 0) return true;
		}
		return false;
	}
	for (let x = 0; x < width; x++) if (rgba[baseOffset + x * 4 + 3] > 0 || rgba[baseOffset + (height - 1) * rowStride + x * 4 + 3] > 0) return true;
	const rightOff = (width - 1) * 4 + 3;
	for (let y = 0; y < height; y++) {
		const row = baseOffset + y * rowStride;
		if (rgba[row + 3] > 0 || rgba[row + rightOff] > 0) return true;
	}
	return false;
}
let scratch;
let outlineModPromise;
let wasmTracer;
let warmedUp = false;
function loadOutlineMod() {
	return outlineModPromise ??= import("./outline-FiRdVumJ.js");
}
function getWasmTracer() {
	if (wasmTracer === void 0) wasmTracer = createWorkerWasmTracer();
	return wasmTracer;
}
function warmWorkerJit(postReady = false) {
	if (!warmedUp) {
		warmedUp = true;
		const wasm = getWasmTracer();
		const w0 = 20;
		const rgba0 = /* @__PURE__ */ new Uint8ClampedArray(1600);
		for (let y = 3; y < 17; y++) for (let x = 3; x < 17; x++) if (x <= 7 || y >= 13 || Math.hypot(x - 11, y - 8) <= 4.2) rgba0[(y * w0 + x) * 4 + 3] = 255;
		processRequest({
			rgba: rgba0,
			rowStride: 80,
			tolerance: .25,
			tiles: [{
				x: 0,
				y: 0,
				originX: 3,
				baselineY: 16,
				width: w0,
				height: w0
			}],
			slugTargetPiecesPerBand: 3
		}, false);
		if (wasm?.loadSheet(rgba0)) {
			const fitted = wasm.traceAndFitTile(3, w0, w0, 80, 3, 16, .25);
			if (fitted) for (let i = 0; i < 24; i++) precomputeVec4SlugGlyphBandsView(fitted.quadratics, fitted.bbox, 3);
		}
	}
	if (postReady) scope.postMessage({ ready: true }, []);
}
function processRequest(data, post) {
	const { rgba, rowStride, tolerance, tiles, slugTargetPiecesPerBand } = data;
	const wasmRaw = getWasmTracer();
	const wasm = wasmRaw && tiles.length > 0 && wasmRaw.loadSheet(rgba) ? wasmRaw : null;
	const doSlug = typeof slugTargetPiecesPerBand === "number" && Number.isFinite(slugTargetPiecesPerBand) && slugTargetPiecesPerBand > 0;
	const pixels32 = (rgba.byteOffset & 3) === 0 && (rgba.byteLength & 3) === 0 && (rowStride & 3) === 0 ? new Uint32Array(rgba.buffer, rgba.byteOffset, rgba.byteLength >>> 2) : void 0;
	const tileCount = tiles.length;
	const bboxes = new Float32Array(tileCount * 4);
	const counts = new Int32Array(tileCount);
	let packed = new Float32Array(Math.max(512, tileCount * 120));
	let totalFloats = 0;
	let slugCurves = doSlug ? new Float32Array(Math.max(1024, tileCount * 256)) : null;
	let slugRows = doSlug ? new Uint32Array(Math.max(128, tileCount * 16)) : null;
	const slugMeta = doSlug ? new Int32Array(tileCount * 6) : null;
	const slugScales = doSlug ? new Float64Array(tileCount * 2) : null;
	let totalSlugCurves = 0;
	let totalSlugRows = 0;
	const appendTile = (i, quadratics, bbox) => {
		const len = quadratics.length;
		counts[i] = len;
		if (len > 0) {
			if (totalFloats + len > packed.length) {
				const grown = new Float32Array(Math.max(packed.length * 2, totalFloats + len));
				grown.set(packed.subarray(0, totalFloats));
				packed = grown;
			}
			packed.set(quadratics, totalFloats);
			totalFloats += len;
		}
		const bo = i * 4;
		bboxes[bo] = bbox[0];
		bboxes[bo + 1] = bbox[1];
		bboxes[bo + 2] = bbox[2];
		bboxes[bo + 3] = bbox[3];
		if (doSlug) {
			const bands = precomputeVec4SlugGlyphBandsView(quadratics, bbox, slugTargetPiecesPerBand);
			const cLen = bands[1].length;
			const rLen = bands[2].length;
			if (cLen > 0) {
				if (totalSlugCurves + cLen > slugCurves.length) {
					const grown = new Float32Array(Math.max(slugCurves.length * 2, totalSlugCurves + cLen));
					grown.set(slugCurves.subarray(0, totalSlugCurves));
					slugCurves = grown;
				}
				slugCurves.set(bands[1], totalSlugCurves);
				totalSlugCurves += cLen;
			}
			if (rLen > 0) {
				if (totalSlugRows + rLen > slugRows.length) {
					const grown = new Uint32Array(Math.max(slugRows.length * 2, totalSlugRows + rLen));
					grown.set(slugRows.subarray(0, totalSlugRows));
					slugRows = grown;
				}
				slugRows.set(bands[2], totalSlugRows);
				totalSlugRows += rLen;
			}
			const mo = i * 6;
			slugMeta[mo] = cLen;
			slugMeta[mo + 1] = rLen;
			slugMeta[mo + 2] = bands[3];
			slugMeta[mo + 3] = bands[6];
			slugMeta[mo + 4] = bands[7];
			slugMeta[mo + 5] = bands[8];
			const so = i * 2;
			slugScales[so] = bands[4];
			slugScales[so + 1] = bands[5];
		}
	};
	const finishPost = () => {
		if (!post) return;
		const finalPacked = packed.byteLength === totalFloats * 4 ? packed : packed.slice(0, totalFloats);
		const transfer = [bboxes.buffer, counts.buffer];
		if (finalPacked.byteLength > 0) transfer.push(finalPacked.buffer);
		if (!doSlug) {
			scope.postMessage({
				quadratics: finalPacked,
				bboxes,
				counts
			}, transfer);
			return;
		}
		const finalSlugCurves = slugCurves.byteLength === totalSlugCurves * 4 ? slugCurves : slugCurves.slice(0, totalSlugCurves);
		const finalSlugRows = slugRows.byteLength === totalSlugRows * 4 ? slugRows : slugRows.slice(0, totalSlugRows);
		transfer.push(slugMeta.buffer, slugScales.buffer);
		if (finalSlugCurves.byteLength > 0) transfer.push(finalSlugCurves.buffer);
		if (finalSlugRows.byteLength > 0) transfer.push(finalSlugRows.buffer);
		scope.postMessage({
			quadratics: finalPacked,
			bboxes,
			counts,
			slug: {
				c: finalSlugCurves,
				r: finalSlugRows,
				m: slugMeta,
				s: slugScales
			}
		}, transfer);
	};
	const finishJsFallback = async (startIndex) => {
		const outlineMod = await loadOutlineMod();
		const localScratch = scratch ??= outlineMod.createTraceScratch();
		for (let i = startIndex; i < tileCount; i++) {
			const tile = tiles[i];
			const offset = tile.y * rowStride + tile.x * 4;
			if (tileTouchesEdge(rgba, tile.width, tile.height, rowStride, offset, pixels32)) {
				counts[i] = -1;
				continue;
			}
			const traced = wasm?.traceAndFitTile(offset + 3, tile.width, tile.height, rowStride, tile.originX, tile.baselineY, tolerance) ?? outlineMod.traceCoverageView({
				alpha: rgba,
				width: tile.width,
				height: tile.height,
				stride: 4,
				offset: offset + 3,
				rowStride,
				originX: tile.originX,
				baselineY: tile.baselineY
			}, tolerance, localScratch);
			appendTile(i, traced.quadratics, traced.bbox);
		}
		finishPost();
	};
	for (let i = 0; i < tileCount; i++) {
		const tile = tiles[i];
		const offset = tile.y * rowStride + tile.x * 4;
		if (tileTouchesEdge(rgba, tile.width, tile.height, rowStride, offset, pixels32)) {
			counts[i] = -1;
			continue;
		}
		const fitted = wasm?.traceAndFitTile(offset + 3, tile.width, tile.height, rowStride, tile.originX, tile.baselineY, tolerance);
		if (!fitted) {
			finishJsFallback(i);
			return;
		}
		appendTile(i, fitted.quadratics, fitted.bbox);
	}
	finishPost();
}
scope.onmessage = ({ data }) => {
	if ("warmup" in data) {
		warmWorkerJit(true);
		return;
	}
	warmedUp = true;
	processRequest(data, true);
};

//# sourceMappingURL=traceOutline.worker-DKH3bAxU.js.map