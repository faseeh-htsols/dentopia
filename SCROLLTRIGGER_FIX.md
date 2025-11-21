# ScrollTrigger + Lenis Fix - Complete Solution

## Problem Fixed

ScrollTrigger was getting confused when switching pages because:

- Scroll position wasn't resetting to top
- ScrollTrigger calculations were based on old scroll positions
- Horizontal scroll sections (like "Our Work") weren't recalculating dimensions properly
- "AWESOME DESIGNS" text wasn't appearing due to timing issues
- **Content was hiding when navigating away** because GSAP transforms persisted

## Solution Applied

### 1. Updated Lenis Hook (`src/hooks/use-lenis-scroll.ts`)

- **Reset scroll to top** when route changes (using pathname detection)
- **Kill orphaned ScrollTriggers** after 10ms (triggers no longer in DOM)
- **Refresh ScrollTrigger** after 150ms delay to let new components mount

### 2. Fixed GSAP Hook (`src/hooks/use-gsap-with-lenis.ts`)

- Added missing ScrollTrigger import and gsap import
- Increased initialization delay to 100ms for better timing
- **Added cleanup function** that:
  - Kills all ScrollTrigger instances in the component's scope
  - **Clears all GSAP transforms when component unmounts**
  - **Prevents transforms from persisting when navigating away**

### 3. Updated Our Work Component (`src/views/home/our-work.tsx`)

- Changed from `useGSAP` to `useGsapWithLenis` for better timing
- Added `invalidateOnRefresh: true` to all ScrollTrigger instances
- This ensures horizontal scroll recalculates properly on route changes

## Changes Made

- ✅ `src/hooks/use-lenis-scroll.ts` - Scroll reset with orphan cleanup + 150ms refresh
- ✅ `src/hooks/use-gsap-with-lenis.ts` - Added cleanup to prevent content hiding
- ✅ `src/views/home/our-work.tsx` - Better timing hook + invalidateOnRefresh

## How It Works

### Route Change Handler

```typescript
// In use-lenis-scroll.ts - when pathname changes:
useEffect(() => {
  if (!lenisRef.current) return;

  // 1. Reset scroll to top immediately
  lenisRef.current.scrollTo(0, { immediate: true, force: true });

  // 2. Kill orphaned ScrollTriggers after 10ms (lets components unmount first)
  const killTimer = setTimeout(() => {
    ScrollTrigger.getAll().forEach((st) => {
      if (!st.trigger || !document.body.contains(st.trigger as Node)) {
        st.kill(); // Only kill if trigger element is no longer in DOM
      }
    });
  }, 10);

  // 3. Refresh ScrollTrigger after 150ms (lets new components mount)
  const refreshTimer = setTimeout(() => {
    ScrollTrigger.refresh(true);
  }, 150);

  return () => {
    clearTimeout(killTimer);
    clearTimeout(refreshTimer);
  };
}, [pathname]);
```

### Animation Initialization & Cleanup

```typescript
// In use-gsap-with-lenis.ts - waits for complete load:
const init = () => {
  animationFn();
  ScrollTrigger.refresh();
};

if (document.readyState === "complete") {
  setTimeout(init, 100); // Give time for layout to settle
} else {
  window.addEventListener("load", () => setTimeout(init, 100), {
    once: true,
  });
}

// ⭐ Cleanup on unmount - prevents content from hiding
return () => {
  if (scope?.current) {
    // Kill ScrollTriggers in this scope
    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger && scope.current?.contains(st.trigger as Node)) {
        st.kill();
      }
    });

    // Clear all GSAP transforms (x, y, opacity, etc.)
    gsap.set(scope.current.querySelectorAll("*"), {
      clearProps: "all",
    });
  }
};
```

### Horizontal Scroll Fix

```typescript
// In our-work.tsx - ensures recalculation on refresh:
scrollTrigger: {
  trigger: section,
  start: "top top",
  end: () => `+=${totalWidth + 200}`,
  scrub: true,
  pin: true,
  anticipatePin: 1,
  invalidateOnRefresh: true, // ← This is key!
}
```

## Testing Checklist

1. Start your dev server: `npm run dev`
2. Navigate to homepage
3. Scroll through the horizontal "Our Work" section
4. Verify "AWESOME DESIGNS" text appears at the end
5. **Navigate to another page** (e.g., About, Contact)
6. **Navigate back to homepage**
7. Check that:
   - ✅ Page scrolls to top on navigation
   - ✅ Content is NOT hidden (all cards visible)
   - ✅ Horizontal scroll works correctly
   - ✅ "AWESOME DESIGNS" text appears
   - ✅ All animations trigger at correct positions
   - ✅ No design changes or broken animations
   - ✅ Footer markers don't overlap the section

## What "invalidateOnRefresh" Does

- Forces ScrollTrigger to **recalculate** the `end` value when `refresh()` is called
- Essential for horizontal scroll sections where dimensions are calculated dynamically
- Without it, the `end: () => \`+=${totalWidth + 200}\`` calculation uses stale values

## Timing Breakdown

1. **Route changes** → Lenis scrolls to top immediately
2. **10ms delay** → Old components unmount, orphaned ScrollTriggers are killed
3. **100ms after load** → New page animations initialize via useGsapWithLenis
4. **150ms delay** → ScrollTrigger.refresh() recalculates all positions
5. **On component unmount** → ScrollTriggers killed, GSAP transforms cleared
6. **invalidateOnRefresh** → Ensures horizontal scroll recalculates dimensions

## Why Content Was Hiding

The problem was that when you navigated away from the homepage:

1. GSAP had applied transforms like `x: -2000px`, `opacity: 0.2`, `yPercent: -400`
2. These transforms stayed on the elements as inline styles
3. When you returned to the homepage, elements started with these transforms
4. Content appeared hidden or misplaced

**The fix:** The cleanup function in `useGsapWithLenis` now clears all GSAP transforms when the component unmounts, so elements return to their original state.

## Notes

- The 150ms delay is a balance between too fast (breaks animations) and too slow (noticeable delay)
- `invalidateOnRefresh: true` is crucial for any animation with dynamic calculations
- `useGsapWithLenis` provides better timing than plain `useGSAP` for complex animations
- **Clearing transforms on unmount** prevents the "content hiding" issue
- All other components continue to work as before

## If Issues Persist

### If content still hides when navigating back:

1. Check browser console for errors
2. Open dev tools and inspect elements for lingering inline `transform` or `opacity` styles
3. Verify the component is using `useGsapWithLenis` instead of `useGSAP`
4. Make sure you pass the `scope` parameter as the third argument

### If "AWESOME DESIGNS" still doesn't appear:

1. Increase the delay in `use-lenis-scroll.ts` from 150ms to 200ms
2. Check browser console for errors
3. Open dev tools and run: `ScrollTrigger.getAll()` to see all active triggers

### If horizontal scroll feels jumpy:

1. Check that all ScrollTriggers in the section have `invalidateOnRefresh: true`
2. Try increasing the `useGsapWithLenis` delay from 100ms to 150ms

### If footer overlaps:

1. This means the pin is ending too early
2. Increase the `end` calculation: `end: () => \`+=${totalWidth + 400}\``
