// Custom cursor with trailing effect
class CustomCursor {
  constructor() {
    this.cursor = { x: 0, y: 0 };
    this.trail = { x: 0, y: 0 };
    this.dots = [];
    this.count = 6;
    this.enabled = window.matchMedia("(pointer: fine)").matches;
    if (!this.enabled) return;
    this.init();
  }

  init() {
    // Create trail dots
    for (let i = 0; i < this.count; i++) {
      const dot = document.createElement("div");
      dot.className = "cursor-trail-dot";
      dot.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: ${Math.max(4, 8 - i)}px;
        height: ${Math.max(4, 8 - i)}px;
        background: rgba(6, 214, 160, ${0.3 - i * 0.04});
        border-radius: 50%;
        pointer-events: none;
        z-index: 99999;
        transition: opacity 0.3s;
      `;
      document.body.appendChild(dot);
      this.dots.push({ el: dot, x: 0, y: 0 });
    }

    document.addEventListener("mousemove", this.onMouseMove.bind(this), { passive: true });
    document.addEventListener("mouseleave", this.onMouseLeave.bind(this));
    document.addEventListener("mouseenter", this.onMouseEnter.bind(this));

    // Animate
    this.animate();
  }

  onMouseMove(e) {
    this.cursor.x = e.clientX;
    this.cursor.y = e.clientY;
  }

  onMouseLeave() {
    this.dots.forEach((d) => (d.el.style.opacity = "0"));
  }

  onMouseEnter() {
    this.dots.forEach((d) => (d.el.style.opacity = "1"));
  }

  animate() {
    this.trail.x += (this.cursor.x - this.trail.x) * 0.3;
    this.trail.y += (this.cursor.y - this.trail.y) * 0.3;

    this.dots.forEach((dot, i) => {
      if (i === 0) {
        dot.x = this.cursor.x;
        dot.y = this.cursor.y;
      } else {
        const prev = this.dots[i - 1];
        dot.x += (prev.x - dot.x) * (0.4 - i * 0.05);
        dot.y += (prev.y - dot.y) * (0.4 - i * 0.05);
      }
      dot.el.style.transform = `translate(${dot.x - 4}px, ${dot.y - 4}px)`;
    });

    requestAnimationFrame(this.animate.bind(this));
  }
}

new CustomCursor();
