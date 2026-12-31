/* Full-screen viewer shared by the photo gallery and the logos. */
export function viewer({ dialog, name, items }) {
  const q = (s) => dialog.querySelector(`[data-${name}-${s}]`);
  let i = 0, from = null;
  const show = (n) => { const list = items(); i = (n + list.length) % list.length; from = list[i]; q("count").textContent = `${i + 1} of ${list.length}`; q("title").textContent = paint(from); };
  let paint = () => "";
  q("close").addEventListener("click", () => dialog.close());
  q("prev").addEventListener("click", () => show(i - 1));
  q("next").addEventListener("click", () => show(i + 1));
  dialog.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); show(i + step); }
  });
  dialog.addEventListener("close", () => { document.documentElement.style.overflow = ""; from?.focus(); });
  return (fn) => {
    paint = fn;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a"), n = items().indexOf(a);
      if (n < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(n);
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    });
  };
}
