// The button stays in the page. back-to-top.js shows it after a scroll.
export function BackToTop() {
  return (
    <button
      type="button"
      id="back-to-top"
      aria-label="Back to top"
      className="fixed right-6 bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-2xl text-white shadow-lg hover:bg-heading cursor-pointer"
    >
      ↑
    </button>
  );
}
