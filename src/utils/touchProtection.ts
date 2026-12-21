/**
 * Native App Zoom & Touch Protection Utility
 * 
 * - 100% fluid, unrestricted vertical scrolling (up/down) with full 60fps/120fps compositor acceleration.
 * - Prevents Safari iOS gesture pinch-to-zoom (2+ fingers) via native WebKit gesture events.
 * - Prevents trackpad pinch zoom (Ctrl/Cmd + wheel) on PC/desktops.
 * - Prevents keyboard zoom shortcuts (+, -, =, 0).
 * - Mobile pinch & double-tap zoom are natively disabled via CSS `touch-action: pan-y` on html/body.
 */

export function setupTouchProtection(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  // 1. Prevent Safari iOS gesture pinch-to-zoom (2+ fingers)
  // WebKit iOS emits gesturestart/change/end exclusively when 2+ fingers pinch.
  // It NEVER fires during normal 1-finger vertical scrolling.
  const handleGesture = (e: Event) => {
    if (e.cancelable) {
      e.preventDefault();
    }
  };

  // 2. Prevent trackpad pinch-to-zoom (Ctrl/Cmd + Wheel on PC/laptop trackpads)
  // Normal wheel or trackpad vertical scrolling (ctrlKey === false) is completely untouched.
  const handleWheel = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.cancelable) {
        e.preventDefault();
      }
    }
  };

  // 3. Prevent keyboard zoom shortcuts (Ctrl/Cmd + Plus/Minus/Zero)
  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
      e.preventDefault();
    }
  };

  // Attach iOS Safari gesture listeners
  document.addEventListener('gesturestart', handleGesture, { passive: false });
  document.addEventListener('gesturechange', handleGesture, { passive: false });
  document.addEventListener('gestureend', handleGesture, { passive: false });

  // Attach trackpad pinch and keydown zoom blockers
  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('gesturestart', handleGesture);
    document.removeEventListener('gesturechange', handleGesture);
    document.removeEventListener('gestureend', handleGesture);
    window.removeEventListener('wheel', handleWheel);
    window.removeEventListener('keydown', handleKeyDown);
  };
}




