export type DeviceCategory = 'mobile' | 'tablet' | 'desktop';

const DEFAULT_VIEWPORT_CONTENT = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
const MOBILE_LOCKED_VIEWPORT_CONTENT =
  'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';

/**
 * Classifies the current environment into mobile phone, tablet, or desktop/laptop.
 * Desktop browsers remain classified as 'desktop' even when resized narrow,
 * so Chrome zoom controls (Ctrl+/−, Ctrl+Wheel, zoom menu) are never restricted.
 */
export function detectDeviceCategory(): DeviceCategory {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return 'desktop';

  const ua = navigator.userAgent || '';
  const hasCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const maxTouchPoints = navigator.maxTouchPoints ?? 0;

  const isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && maxTouchPoints > 1);
  const isAndroidTablet = /Android/i.test(ua) && !/Mobile/i.test(ua);
  const isMobilePhoneUA =
    /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|webOS/i.test(ua);

  const smallestScreenSide = Math.min(
    window.innerWidth || Infinity,
    window.screen?.width || Infinity,
  );

  if (isIPad || isAndroidTablet) {
    return 'tablet';
  }

  if (isMobilePhoneUA || (hasCoarsePointer && smallestScreenSide < 768)) {
    return 'mobile';
  }

  if (hasCoarsePointer && smallestScreenSide >= 768 && smallestScreenSide <= 1180) {
    return 'tablet';
  }

  return 'desktop';
}

function isInsideInteractiveMap(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('.gm-style'));
}

function setViewportMeta(content: string): void {
  if (typeof document === 'undefined') return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'viewport');
    document.head.appendChild(meta);
  }
  if (meta.getAttribute('content') !== content) {
    meta.setAttribute('content', content);
  }
}

/**
 * Applies pinch-to-zoom blocking strictly on mobile phones while preserving:
 * - Normal single-finger vertical and horizontal scrolling
 * - Interactive Google Maps gestures
 * - Full tablet responsive behavior
 * - Full desktop/laptop Chrome zoom controls (Ctrl+Plus, Ctrl+Minus, Ctrl+Wheel, menu zoom)
 */
export function setupMobilePinchZoomGuard(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let mobileListenersAttached = false;

  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 1 && !isInsideInteractiveMap(e.target)) {
      e.preventDefault();
    }
  };

  const onGesture = (e: Event) => {
    if (!isInsideInteractiveMap(e.target)) {
      e.preventDefault();
    }
  };

  const attachMobileListeners = () => {
    if (mobileListenersAttached) return;
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    document.addEventListener('gesturestart', onGesture, { passive: false });
    document.addEventListener('gesturechange', onGesture, { passive: false });
    document.addEventListener('gestureend', onGesture, { passive: false });
    mobileListenersAttached = true;
  };

  const detachMobileListeners = () => {
    if (!mobileListenersAttached) return;
    document.removeEventListener('touchmove', onTouchMove);
    document.removeEventListener('gesturestart', onGesture);
    document.removeEventListener('gesturechange', onGesture);
    document.removeEventListener('gestureend', onGesture);
    mobileListenersAttached = false;
  };

  const syncDeviceZoomPolicy = () => {
    const category = detectDeviceCategory();
    document.documentElement.dataset.device = category;

    if (category === 'mobile') {
      setViewportMeta(MOBILE_LOCKED_VIEWPORT_CONTENT);
      attachMobileListeners();
    } else {
      setViewportMeta(DEFAULT_VIEWPORT_CONTENT);
      detachMobileListeners();
    }
  };

  syncDeviceZoomPolicy();

  const pointerQuery = window.matchMedia?.('(pointer: coarse)');
  window.addEventListener('resize', syncDeviceZoomPolicy, { passive: true });
  window.addEventListener('orientationchange', syncDeviceZoomPolicy, { passive: true });
  pointerQuery?.addEventListener?.('change', syncDeviceZoomPolicy);

  return () => {
    detachMobileListeners();
    setViewportMeta(DEFAULT_VIEWPORT_CONTENT);
    delete document.documentElement.dataset.device;
    window.removeEventListener('resize', syncDeviceZoomPolicy);
    window.removeEventListener('orientationchange', syncDeviceZoomPolicy);
    pointerQuery?.removeEventListener?.('change', syncDeviceZoomPolicy);
  };
}
