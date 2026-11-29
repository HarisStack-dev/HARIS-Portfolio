export function removeWhiteBackgroundToBlobUrl(
  src: string,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';

    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (!width || !height) {
        reject(new Error('Invalid portrait image dimensions'));
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas 2D context unavailable'));
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const total = width * height;

      const isWhitePixel = (pixelIdx: number): boolean => {
        const i = pixelIdx * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
        const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
        return mn >= 214 && mx - mn <= 28;
      };

      // 1. Fast O(N) exterior BFS flood-fill from image borders
      const bg = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const trySeed = (idx: number) => {
        if (!bg[idx] && isWhitePixel(idx)) {
          bg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < width; x++) {
        for (let y = 0; y < 3; y++) {
          trySeed(y * width + x);
          trySeed((height - 1 - y) * width + x);
        }
      }
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < 3; x++) {
          trySeed(y * width + x);
          trySeed(y * width + (width - 1 - x));
        }
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % width;
        const y = (idx - x) / width;

        if (x > 0) trySeed(idx - 1);
        if (x < width - 1) trySeed(idx + 1);
        if (y > 0) trySeed(idx - width);
        if (y < height - 1) trySeed(idx + width);
      }

      // 2. Multi-ring distance field (1..6 px inside foreground)
      const ring = new Uint8Array(total);
      let ringCurr = queue.subarray(0, tail);
      let ringCurrLen = tail;
      const ringBufA = new Int32Array(total);
      const ringBufB = new Int32Array(total);

      for (let level = 1; level <= 6; level++) {
        const nextBuf = level % 2 === 1 ? ringBufA : ringBufB;
        let nextLen = 0;

        for (let k = 0; k < ringCurrLen; k++) {
          const idx = ringCurr[k];
          const x = idx % width;
          const y = (idx - x) / width;

          if (x > 0) {
            const n = idx - 1;
            if (!bg[n] && ring[n] === 0) {
              ring[n] = level;
              nextBuf[nextLen++] = n;
            }
          }
          if (x < width - 1) {
            const n = idx + 1;
            if (!bg[n] && ring[n] === 0) {
              ring[n] = level;
              nextBuf[nextLen++] = n;
            }
          }
          if (y > 0) {
            const n = idx - width;
            if (!bg[n] && ring[n] === 0) {
              ring[n] = level;
              nextBuf[nextLen++] = n;
            }
          }
          if (y < height - 1) {
            const n = idx + width;
            if (!bg[n] && ring[n] === 0) {
              ring[n] = level;
              nextBuf[nextLen++] = n;
            }
          }
        }

        ringCurr = nextBuf;
        ringCurrLen = nextLen;
      }

      // 3. Apply transparent exterior + halo-free white-matte decontamination
      const ringAlphaLookup = [1, 0, 0.22, 0.58, 0.88, 0.98];

      for (let idx = 0; idx < total; idx++) {
        const qi = idx * 4;
        const rl = ring[idx];

        if (bg[idx] || rl === 1) {
          data[qi + 3] = 0;
          continue;
        }

        if (rl === 0 || rl >= 6) {
          continue;
        }

        const r = data[qi];
        const g = data[qi + 1];
        const b = data[qi + 2];
        const x = idx % width;
        const y = (idx - x) / width;

        let sr = 0;
        let sg = 0;
        let sb = 0;
        let cnt = 0;

        for (let dy = -4; dy <= 4; dy++) {
          const yy = y + dy;
          if (yy < 0 || yy >= height) continue;
          for (let dx = -4; dx <= 4; dx++) {
            const xx = x + dx;
            if (xx < 0 || xx >= width) continue;
            const n = yy * width + xx;
            if (!bg[n] && (ring[n] === 0 || ring[n] >= 5)) {
              const ni = n * 4;
              sr += data[ni];
              sg += data[ni + 1];
              sb += data[ni + 2];
              cnt++;
            }
          }
        }

        const fr = cnt > 0 ? sr / cnt : 8;
        const fg = cnt > 0 ? sg / cnt : 10;
        const fb = cnt > 0 ? sb / cnt : 14;

        const lumP = 0.299 * r + 0.587 * g + 0.114 * b;
        const lumF = 0.299 * fr + 0.587 * fg + 0.114 * fb;
        const baseAlpha = ringAlphaLookup[rl] ?? 1;

        if (lumP > lumF + 20) {
          const t = Math.min(1, (lumP - lumF) / Math.max(255 - lumF, 30));
          const alpha = baseAlpha * Math.max(0, 1 - t * 1.15);
          data[qi] = Math.max(0, Math.min(255, Math.round(fr)));
          data[qi + 1] = Math.max(0, Math.min(255, Math.round(fg)));
          data[qi + 2] = Math.max(0, Math.min(255, Math.round(fb)));
          data[qi + 3] = Math.max(0, Math.min(255, Math.round(alpha * 255)));
        } else {
          data[qi + 3] = Math.max(
            0,
            Math.min(255, Math.round(baseAlpha * 255)),
          );
        }
      }

      ctx.putImageData(imageData, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Failed to encode transparent portrait blob'));
          return;
        }
        resolve(URL.createObjectURL(blob));
      }, 'image/png');
    };

    img.onerror = () => {
      reject(new Error('Failed to load portrait image'));
    };

    img.src = src;
  });
}
