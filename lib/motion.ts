export const easeOutQuint = [0.22, 1, 0.36, 1] as const;
export const easeInOutQuint = [0.65, 0, 0.35, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: easeOutQuint },
};

export const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: easeOutQuint, delay },
});
