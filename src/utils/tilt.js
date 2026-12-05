/**
 * Shared 3D card tilt handlers throttled via requestAnimationFrame.
 * Skips touch/non-hover pointers and prevents synchronous mousemove layout thrashing.
 */
export const createTiltHandlers = (maxDeg = 6) => {
  const rafByCard = new WeakMap();

  const handleTilt = (e) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const card = e.currentTarget;
    const { clientX, clientY } = e;

    const prevRaf = rafByCard.get(card);
    if (prevRaf !== undefined) {
      cancelAnimationFrame(prevRaf);
    }

    const nextRaf = requestAnimationFrame(() => {
      rafByCard.delete(card);
      if (!card.isConnected) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * maxDeg;
      const rotateY = ((centerX - x) / centerX) * maxDeg;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    rafByCard.set(card, nextRaf);
  };

  const handleTiltReset = (e) => {
    const card = e.currentTarget;
    const prevRaf = rafByCard.get(card);
    if (prevRaf !== undefined) {
      cancelAnimationFrame(prevRaf);
      rafByCard.delete(card);
    }
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return { handleTilt, handleTiltReset };
};
