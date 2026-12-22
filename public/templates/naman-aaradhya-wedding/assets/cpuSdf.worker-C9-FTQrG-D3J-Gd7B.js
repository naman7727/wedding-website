// src/atlas/cpuSdfWasm.ts
const PAGE_BYTES = 65536;
const MAX_WASM_PAGES = 1024;
const MAX_WASM_BYTES = MAX_WASM_PAGES * PAGE_BYTES;
const RETAIN_WASM_BYTES = 25165824;
/** Sub-pixel seed cost lookup shared by JS and WASM encoders. */
const SEED_COST = Float32Array.from({ length: 256 }, (_, coverage) => {
	const edgeOffset = .5 - coverage / 255;
	const sq = Math.fround(edgeOffset * edgeOffset);
	return coverage < 128 ? sq : -sq;
});
const WASM_B64 = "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";
function decodeBase64(b64) {
	const bin = atob(b64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return bytes;
}
let cachedModule = null;
let compileFailed = false;
let wasmMemory = null;
let wasmEncodeFn = null;
function hasWebAssemblySupport() {
	return typeof atob === "function" && typeof WebAssembly !== "undefined" && typeof WebAssembly.Module === "function" && typeof WebAssembly.Memory === "function" && typeof WebAssembly.Instance === "function";
}
function getModule() {
	if (cachedModule) return cachedModule;
	if (compileFailed) return null;
	try {
		cachedModule = new WebAssembly.Module(decodeBase64(WASM_B64));
		return cachedModule;
	} catch {
		compileFailed = true;
		return null;
	}
}
function ensureInstance(mod, initialPages) {
	try {
		if (!wasmMemory || !wasmEncodeFn) {
			wasmMemory = new WebAssembly.Memory({
				initial: initialPages,
				maximum: MAX_WASM_PAGES
			});
			new Float32Array(wasmMemory.buffer, 0, 256).set(SEED_COST);
			wasmEncodeFn = new WebAssembly.Instance(mod, { e: { m: wasmMemory } }).exports["e"];
		} else {
			const currentPages = wasmMemory.buffer.byteLength >>> 16;
			if (initialPages > currentPages) wasmMemory.grow(initialPages - currentPages);
		}
		return wasmEncodeFn;
	} catch {
		wasmMemory = null;
		wasmEncodeFn = null;
		return null;
	}
}
function runEncodeSdfWasm(first, second, width, height, pxRange, stride, outYStart, outYEnd) {
	if (!hasWebAssemblySupport()) return null;
	const mod = getModule();
	if (!mod) return null;
	const scale255 = 255 / pxRange;
	const clampSqDist = .25 * pxRange * pxRange * (1 + 1e-6);
	const maxRadius = Math.max(1, Math.ceil(.5 * pxRange) - 1);
	if (maxRadius > 64) return null;
	const searchHalo = Math.ceil(.5 * pxRange + 1);
	const distStride = (width & 63) === 0 ? width + 16 : width;
	const effStartY = outYStart > searchHalo ? outYStart - searchHalo : 0;
	const effEndY = outYEnd + searchHalo < height ? outYEnd + searchHalo : height;
	const effH = effEndY - effStartY;
	const rowCap = Math.min(height, effH + 2 * maxRadius) + 3 & -4;
	const outLen = width * (outYEnd - outYStart);
	const srcFirst = !second && effStartY === 0 && effEndY < height ? first.subarray(0, effEndY * width * stride) : first;
	const firstBytes = srcFirst.byteLength;
	const secondBytes = second ? second.byteLength : 0;
	const pixelsPtr = 1024;
	const outPtr = pixelsPtr + firstBytes + secondBytes + 15 & -16;
	const rowPtr = outPtr + outLen + 15 & -16;
	const distPtr = rowPtr + rowCap * 48 + 15 & -16;
	const tilePtr = distPtr + distStride * effH * 4 + 15 & -16;
	const totalBytes = tilePtr + 8 * rowCap * 4;
	if (!Number.isSafeInteger(totalBytes) || totalBytes > MAX_WASM_BYTES) return null;
	const encodeFn = ensureInstance(mod, Math.ceil(totalBytes / PAGE_BYTES));
	if (!encodeFn || !wasmMemory) return null;
	const mem = new Uint8Array(wasmMemory.buffer);
	if (firstBytes > 0) mem.set(srcFirst, pixelsPtr);
	if (second && secondBytes > 0) mem.set(second, pixelsPtr + firstBytes);
	encodeFn(pixelsPtr, outPtr, distPtr, rowPtr, rowCap, tilePtr, width, height, stride, outYStart, outYEnd, maxRadius, effStartY, effEndY, distStride, clampSqDist, scale255);
	const out = mem.slice(outPtr, outPtr + outLen);
	if (wasmMemory.buffer.byteLength > RETAIN_WASM_BYTES) {
		wasmMemory = null;
		wasmEncodeFn = null;
	}
	return out;
}
/**
* Runs the 2D SDF encoder in WebAssembly SIMD for `skipEmptyRows` little-endian inputs.
* Returns `null` when WebAssembly or WASM SIMD is unavailable, blocked by CSP, or exceeds 64 MiB.
*/
function encodeSdfWasm(pixels, width, height, pxRange, stride, outYStart, outYEnd) {
	return runEncodeSdfWasm(pixels, void 0, width, height, pxRange, stride, outYStart, outYEnd);
}
// src/atlas/cpuSdf.ts
/**
* A finite stand-in for infinity in the squared-distance grids.
*
* Keeping the sentinel finite avoids `Infinity - Infinity` while constructing
* the lower envelope of parabolas. Its square root is far beyond any practical
* atlas extent, so missing inside/outside pixels still saturate at the correct
* encoded endpoint.
*/
const FAR_DISTANCE_SQUARED = 1e20;
const LITTLE_ENDIAN = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
function isAlphaPixels(pixels) {
	return pixels instanceof Uint8Array || pixels instanceof Uint8ClampedArray;
}
function assertGrid(actualLength, width, height, pxRange, stride, name) {
	if (!Number.isInteger(width) || width <= 0) throw new RangeError(`${name}: width must be a positive integer`);
	if (!Number.isInteger(height) || height <= 0) throw new RangeError(`${name}: height must be a positive integer`);
	const pixelCount = width * height;
	if (!Number.isSafeInteger(pixelCount)) throw new RangeError(`${name}: width * height exceeds the safe integer range`);
	if (actualLength !== pixelCount * stride) throw new RangeError(`${name}: alpha length ${actualLength} does not match ${stride === 1 ? "width * height" : "width * height * 4"} (${pixelCount * stride})`);
	if (!Number.isFinite(pxRange) || pxRange <= 0) throw new RangeError(`${name}: pxRange must be a positive finite number`);
	return pixelCount;
}
function assertInputs(pixels, width, height, pxRange, stride, name) {
	if (!isAlphaPixels(pixels)) throw new TypeError(`${name}: alpha must be a Uint8Array or Uint8ClampedArray`);
	return assertGrid(pixels.length, width, height, pxRange, stride, name);
}
let edtMinOut = 0;
let edtMaxOut = -1;
/**
* Exact one-dimensional squared Euclidean distance transform.
*
* This is the lower-envelope algorithm from Felzenszwalb and Huttenlocher. It
* runs in O(length), performs no allocations, and accepts non-zero seed costs
* so fractional alpha coverage can place the glyph edge between pixel centres.
* The envelope retains the original costs before writing back into the grid,
* avoiding a copy of each column in both directions.
*/
function edt1d(grid, startSeed, endSeed, outStart, outEnd, clampSqDist, maxRadius) {
	let first = startSeed;
	while (first <= endSeed && grid[first] >= clampSqDist) first++;
	if (first > endSeed) {
		edtMinOut = outEnd + 1;
		edtMaxOut = outStart - 1;
		return;
	}
	const firstCost = grid[first];
	if (first === outStart) {
		let different = first + 1;
		if (firstCost <= 1) while (different <= endSeed && grid[different] <= 1) different++;
		else while (different <= endSeed && grid[different] === firstCost) different++;
		if (different > endSeed && endSeed >= outEnd) {
			edtMinOut = outStart;
			edtMaxOut = outEnd;
			return;
		}
	}
	const parabolaIndices = scratchParabolaIndices;
	const parabolaCosts = scratchParabolaCosts;
	const parabolaOffsets = scratchParabolaOffsets;
	const boundaries = scratchBoundaries;
	let envelopeEnd = 0;
	parabolaIndices[0] = first;
	parabolaCosts[0] = firstCost;
	parabolaOffsets[0] = firstCost + first * first;
	let prevCost = firstCost;
	for (let q = first + 1; q <= endSeed; q++) {
		let cost = grid[q];
		if (cost >= clampSqDist) {
			prevCost = cost;
			while (q < endSeed && grid[q + 1] >= clampSqDist) q++;
			continue;
		}
		if (cost <= 1 && prevCost <= 1) {
			while (q < endSeed && grid[q + 1] <= 1) q++;
			cost = grid[q];
		} else if (cost === prevCost) while (q < endSeed && grid[q + 1] === cost) q++;
		prevCost = cost;
		const costPlusQSquared = cost + q * q;
		while (envelopeEnd > 0 && costPlusQSquared - parabolaOffsets[envelopeEnd] <= boundaries[envelopeEnd] * (q - parabolaIndices[envelopeEnd])) envelopeEnd--;
		const twiceIntersection = (costPlusQSquared - parabolaOffsets[envelopeEnd]) / (q - parabolaIndices[envelopeEnd]);
		envelopeEnd++;
		parabolaIndices[envelopeEnd] = q;
		parabolaCosts[envelopeEnd] = cost;
		parabolaOffsets[envelopeEnd] = costPlusQSquared;
		boundaries[envelopeEnd] = twiceIntersection;
	}
	const minOut = first - maxRadius > outStart ? first - maxRadius : outStart;
	const lastSeed = parabolaIndices[envelopeEnd];
	const maxOut = lastSeed + maxRadius < outEnd ? lastSeed + maxRadius : outEnd;
	let b0 = minOut;
	for (let e = 0; e <= envelopeEnd; e++) {
		let b1 = maxOut;
		if (e < envelopeEnd) {
			const half = boundaries[e + 1] * .5;
			if (half < b0) continue;
			if (half < maxOut) b1 = half | 0;
		}
		if (b1 >= b0) {
			const nearest = parabolaIndices[e];
			const cost = parabolaCosts[e];
			const r0 = nearest - maxRadius;
			const r1 = nearest + maxRadius;
			const segStart = b0 > r0 ? b0 : r0;
			const segEnd = b1 < r1 ? b1 : r1;
			for (let q = segStart, delta = segStart - nearest; q <= segEnd; q++, delta++) {
				const d = delta * delta + cost;
				if (d < grid[q]) grid[q] = d;
			}
			b0 = b1 + 1;
			if (b0 > maxOut) break;
		}
	}
	edtMinOut = minOut;
	edtMaxOut = maxOut;
}
let narrowRange = 0;
const narrowBytes = /* @__PURE__ */ new Uint8Array(256);
/** At ranges up to two, a seed in another texel is at least one pixel away and saturates. */
function encodeNarrowSdf(pixels, encoded, stride, pxRange, startPixel) {
	if (pxRange !== narrowRange) {
		const scale = 255 / pxRange;
		for (let alpha = 1; alpha < 255; alpha++) {
			const cost = SEED_COST[alpha];
			const distance = Math.sqrt(Math.abs(cost)) * scale;
			narrowBytes[alpha] = Math.max(0, Math.min(255, cost < 0 ? 128 + distance : 128 - distance));
		}
		narrowBytes[255] = 255;
		narrowRange = pxRange;
	}
	for (let index = 0, at = startPixel * stride + stride - 1; index < encoded.length; index++, at += stride) {
		const a = pixels[at];
		if (a) encoded[index] = narrowBytes[a];
	}
	return encoded;
}
let scratchDistances = /* @__PURE__ */ new Float32Array(0);
let scratchParabolaIndices = /* @__PURE__ */ new Int32Array(0);
let scratchParabolaCosts = /* @__PURE__ */ new Float64Array(0);
let scratchParabolaOffsets = /* @__PURE__ */ new Float64Array(0);
let scratchBoundaries = /* @__PURE__ */ new Float64Array(0);
let scratchInside = /* @__PURE__ */ new Float32Array(0);
let scratchOutside = /* @__PURE__ */ new Float32Array(0);
let scratchSentinel = -1;
let scratchActiveRows = /* @__PURE__ */ new Int32Array(0);
let scratchFirstInk = /* @__PURE__ */ new Int32Array(0);
let scratchLastInk = /* @__PURE__ */ new Int32Array(0);
/**
* Alpha seeds cost less than 0.25. A closer seed therefore always beats a
* farther seed in the same direction (squared integer distances differ by at
* least one). Each empty or solid run is bounded by at most one seed on each
* side, so one pass splits each run at its midpoint and fills both ends.
*/
function horizontalRowDistances(pixels, pixelRow, stride, distances, distRow, colStart, colEnd, firstNonZero, lastNonZero, maxRadius, width) {
	const base = pixelRow * stride + (stride === 4 ? 3 : 0);
	for (let x = colStart; x <= colEnd; x++) {
		const coverage = pixels[base + x * stride];
		if (coverage === 0 || coverage === 255) {
			const a = x;
			if (x < firstNonZero) x = firstNonZero - 1;
			else if (x > lastNonZero) x = colEnd;
			else while (x + 1 <= lastNonZero && pixels[base + (x + 1) * stride] === coverage) x++;
			const sign = coverage === 0 ? 1 : -1;
			const lCov = a > 0 && a >= firstNonZero ? pixels[base + (a - 1) * stride] : -1;
			const rCov = x < lastNonZero ? pixels[base + (x + 1) * stride] : x === lastNonZero && x + 1 < width ? 0 : -1;
			const lSc = lCov < 0 ? FAR_DISTANCE_SQUARED : sign * SEED_COST[lCov];
			const rSc = rCov < 0 ? FAR_DISTANCE_SQUARED : sign * SEED_COST[rCov];
			const lCost = lSc > 0 ? lSc : 0;
			const rCost = rSc > 0 ? rSc : 0;
			const mid = rCov < 0 ? x : lCov < 0 ? a - 1 : a + x - (rCost < lCost ? 1 : 0) >> 1;
			const lEnd = lCov < 0 ? a - 1 : mid < a + maxRadius - 1 ? mid : a + maxRadius - 1;
			const rStart = rCov < 0 ? x + 1 : mid + 1 > x - maxRadius + 1 ? mid + 1 : x - maxRadius + 1;
			for (let p = a, d = 1; p <= lEnd; p++, d++) distances[distRow + p] = sign * (d * d + lCost);
			if (lEnd + 1 < rStart) distances.fill(sign * FAR_DISTANCE_SQUARED, distRow + lEnd + 1, distRow + rStart);
			for (let p = rStart, d = x + 1 - rStart; p <= x; p++, d--) distances[distRow + p] = sign * (d * d + rCost);
		} else distances[distRow + x] = SEED_COST[coverage];
	}
}
let scanBandCount = 0;
let scanBandMinX = 0;
let scanBandMaxX = -1;
let scanLastActiveY = -1;
function scanBand(pixels, stride, width, scanY, effectiveEndY, skipEmptyRows, maxRadius) {
	let bandCount = 0;
	let bandMinX = width;
	let bandMaxX = -1;
	let lastActiveY = -1;
	const gapLimit = 2 * maxRadius;
	const alphaOff = stride === 4 ? 3 : 0;
	for (; scanY < effectiveEndY; scanY++) {
		const rowBase = scanY * width * stride + alphaOff;
		let firstNonZero = 0;
		while (firstNonZero < width && pixels[rowBase + firstNonZero * stride] === 0) firstNonZero++;
		if (firstNonZero === width) {
			if (!skipEmptyRows) {
				scratchFirstInk[bandCount] = width;
				scratchLastInk[bandCount] = -1;
				scratchActiveRows[bandCount++] = scanY;
				lastActiveY = scanY;
			} else if (bandCount > 0 && scanY - lastActiveY >= gapLimit) {
				scanY++;
				break;
			}
			continue;
		}
		let lastNonZero = width - 1;
		while (lastNonZero > firstNonZero && pixels[rowBase + lastNonZero * stride] === 0) lastNonZero--;
		scratchFirstInk[bandCount] = firstNonZero;
		scratchLastInk[bandCount] = lastNonZero;
		scratchActiveRows[bandCount++] = scanY;
		lastActiveY = scanY;
		if (firstNonZero < bandMinX) bandMinX = firstNonZero;
		if (lastNonZero > bandMaxX) bandMaxX = lastNonZero;
	}
	scanBandCount = bandCount;
	scanBandMinX = bandMinX;
	scanBandMaxX = bandMaxX;
	scanLastActiveY = lastActiveY;
	return scanY;
}
function encodeBandColumns(distances, inside, outside, activeRows, encoded, colStart, colEnd, bandCount, distStride, contiguousBand, firstActiveY, yBase, lastLocal, bandHeight, clampSqDist, maxRadius, width, outYStart, outLastY, scale255, sentinel) {
	const localBase = firstActiveY - yBase;
	for (let x = colStart; x <= colEnd; x++) {
		let r = 0;
		let offset = x;
		while (r < bandCount && distances[offset] >= clampSqDist) {
			r++;
			offset += distStride;
		}
		if (r === bandCount) continue;
		const firstInSeed = contiguousBand ? localBase + r : activeRows[r] - yBase;
		let lastInSeed = firstInSeed;
		let firstNeg = -1;
		let lastNeg = -1;
		let negCount = 0;
		let maxNegDist = 0;
		for (; r < bandCount; r++, offset += distStride) {
			const distance = distances[offset];
			if (distance >= clampSqDist) continue;
			const ly = contiguousBand ? localBase + r : activeRows[r] - yBase;
			lastInSeed = ly;
			if (distance >= 0) inside[ly] = distance;
			else {
				const negDist = -distance;
				inside[ly] = 0;
				outside[ly] = negDist;
				if (negDist > maxNegDist) maxNegDist = negDist;
				if (firstNeg < 0) firstNeg = ly;
				lastNeg = ly;
				negCount++;
			}
		}
		let yStart = 0;
		let yEnd = lastLocal;
		if (negCount < bandHeight) {
			edt1d(inside, firstInSeed, lastInSeed, 0, lastLocal, clampSqDist, maxRadius);
			yStart = edtMinOut;
			yEnd = edtMaxOut;
		}
		if (maxNegDist > 1) edt1d(outside, firstNeg > 0 ? firstNeg - 1 : 0, lastNeg < lastLocal ? lastNeg + 1 : lastLocal, firstNeg, lastNeg, clampSqDist, maxRadius);
		const globalYStart = yBase + yStart;
		const globalYEnd = yBase + yEnd;
		const gqStart = globalYStart > outYStart ? globalYStart : outYStart;
		const gqEnd = globalYEnd < outLastY ? globalYEnd : outLastY;
		if (gqStart <= gqEnd) {
			let ly = gqStart - yBase;
			const qEnd = gqEnd - yBase;
			let idx = (gqStart - outYStart) * width + x;
			for (; ly <= qEnd; ly++, idx += width) {
				const inSq = inside[ly];
				if (inSq > 0) {
					if (inSq < clampSqDist) encoded[idx] = 128 - Math.sqrt(inSq) * scale255 | 0;
				} else {
					const outSq = outside[ly];
					encoded[idx] = outSq >= clampSqDist ? 255 : 128 + Math.sqrt(outSq) * scale255 | 0;
				}
			}
		}
		if (firstNeg >= 0) for (let c = firstNeg; c <= lastNeg; c++) outside[c] = 0;
		for (let c = yStart; c <= yEnd; c++) inside[c] = sentinel;
	}
}
function encodeSdf(pixels, width, height, pxRange, stride, outYStart = 0, outYEnd = height) {
	const pixelCount = assertInputs(pixels, width, height, pxRange, stride, stride === 1 ? "encodeSdfFromAlpha" : "encodeSdfFromRgba");
	if (!Number.isInteger(outYStart) || !Number.isInteger(outYEnd) || outYStart < 0 || outYEnd > height || outYStart >= outYEnd) throw new RangeError("encodeSdf: invalid strip row bounds");
	const outLength = outYStart === 0 && outYEnd === height ? pixelCount : width * (outYEnd - outYStart);
	const scale255 = 255 / pxRange;
	const clampSqDist = .25 * pxRange * pxRange * (1 + 1e-6);
	if (pxRange <= 2 && clampSqDist > 0) return encodeNarrowSdf(pixels, new Uint8Array(outLength), stride, pxRange, outYStart * width);
	const skipEmptyRows = clampSqDist <= FAR_DISTANCE_SQUARED;
	if (skipEmptyRows && LITTLE_ENDIAN) {
		const wasmEncoded = encodeSdfWasm(pixels, width, height, pxRange, stride, outYStart, outYEnd);
		if (wasmEncoded) return wasmEncoded;
	}
	const encoded = new Uint8Array(outLength);
	const maxRadius = skipEmptyRows ? Math.max(1, Math.ceil(.5 * pxRange) - 1) : Math.max(width, height);
	const searchHalo = skipEmptyRows ? Math.ceil(.5 * pxRange + 1) : height;
	const distStride = (width & 63) === 0 ? width + 16 : width;
	const effectiveStartY = skipEmptyRows && outYStart > searchHalo ? outYStart - searchHalo : 0;
	const effectiveEndY = skipEmptyRows && outYEnd + searchHalo < height ? outYEnd + searchHalo : height;
	if (scratchActiveRows.length < height) {
		const cap = height < 512 ? 512 : height;
		scratchActiveRows = new Int32Array(cap);
		scratchFirstInk = new Int32Array(cap);
		scratchLastInk = new Int32Array(cap);
	}
	const activeRows = scratchActiveRows;
	const sentinel = skipEmptyRows ? FAR_DISTANCE_SQUARED : clampSqDist;
	const lastRow = height - 1;
	let anyNonZero = false;
	let scanY = effectiveStartY;
	while (scanY < effectiveEndY) {
		scanY = scanBand(pixels, stride, width, scanY, effectiveEndY, skipEmptyRows, maxRadius);
		const bandCount = scanBandCount;
		const bandMinX = scanBandMinX;
		const bandMaxX = scanBandMaxX;
		const lastActiveY = scanLastActiveY;
		if (bandCount === 0) break;
		if (bandMaxX >= 0) anyNonZero = true;
		if (!anyNonZero) {
			const byte = 128 - Math.sqrt(FAR_DISTANCE_SQUARED) * scale255;
			const fillByte = byte <= 0 ? 0 : byte | 0;
			if (fillByte !== 0) encoded.fill(fillByte);
			if (scratchDistances.length > 45e5) scratchDistances = /* @__PURE__ */ new Float32Array(0);
			return encoded;
		}
		const firstActiveY = activeRows[0];
		const contiguousBand = lastActiveY - firstActiveY === bandCount - 1;
		const bandMinY = skipEmptyRows ? firstActiveY > maxRadius ? firstActiveY - maxRadius : 0 : 0;
		const bandMaxY = skipEmptyRows ? lastActiveY + maxRadius < lastRow ? lastActiveY + maxRadius : lastRow : lastRow;
		if (bandMaxY < outYStart || bandMinY >= outYEnd) continue;
		const colStart = skipEmptyRows ? bandMinX > maxRadius ? bandMinX - maxRadius : 0 : 0;
		const colEnd = skipEmptyRows ? bandMaxX + maxRadius < width - 1 ? bandMaxX + maxRadius : width - 1 : width - 1;
		const needed = distStride * bandCount;
		if (scratchDistances.length < needed) scratchDistances = new Float32Array(needed);
		const distances = scratchDistances;
		for (let r = 0; r < bandCount; r++) {
			const distRow = r * distStride;
			const pixelRow = activeRows[r] * width;
			const first = scratchFirstInk[r];
			if (first === width) {
				distances.fill(FAR_DISTANCE_SQUARED, distRow + colStart, distRow + colEnd + 1);
				continue;
			}
			horizontalRowDistances(pixels, pixelRow, stride, distances, distRow, colStart, colEnd, first, scratchLastInk[r], maxRadius, width);
		}
		const bandHeight = bandMaxY - bandMinY + 1;
		if (scratchInside.length < bandHeight) {
			const cap = bandHeight < 512 ? 512 : bandHeight;
			scratchParabolaIndices = new Int32Array(cap);
			scratchParabolaCosts = new Float64Array(cap);
			scratchParabolaOffsets = new Float64Array(cap);
			scratchBoundaries = new Float64Array(cap);
			scratchInside = new Float32Array(cap);
			scratchOutside = new Float32Array(cap);
			scratchInside.fill(sentinel);
			scratchSentinel = sentinel;
		} else if (scratchSentinel !== sentinel) {
			scratchInside.fill(sentinel);
			scratchSentinel = sentinel;
		}
		encodeBandColumns(distances, scratchInside, scratchOutside, activeRows, encoded, colStart, colEnd, bandCount, distStride, contiguousBand, firstActiveY, bandMinY, bandHeight - 1, bandHeight, clampSqDist, maxRadius, width, outYStart, outYEnd - 1, scale255, sentinel);
	}
	if (scratchDistances.length > 45e5) scratchDistances = /* @__PURE__ */ new Float32Array(0);
	return encoded;
}
/**
* @internal Equivalent to `encodeSdfFromAlpha(alphaOfRgba(rgba, width * height), ...)`,
* reading the alpha channel directly from packed RGBA bytes without an intermediate buffer.
*/
function encodeSdfFromRgba(rgba, width, height, pxRange, outYStart, outYEnd) {
	return encodeSdf(rgba, width, height, pxRange, 4, outYStart, outYEnd);
}
// src/atlas/cpuSdf.worker.ts
const scope = globalThis;
scope.onmessage = ({ data }) => {
	const result = encodeSdfFromRgba(data.rgba, data.width, data.height, data.pxRange, data.outStart, data.outEnd);
	scope.postMessage(result, [result.buffer]);
};

//# sourceMappingURL=cpuSdf.worker-C9-FTQrG.js.map