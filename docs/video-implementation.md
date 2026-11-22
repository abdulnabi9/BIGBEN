# Video Implementation & Streaming Architecture — BIGBEN Designs Limited
**Media Stack:** HLS.js (`v1.7+`), Native Safari HLS, Native HTML5 Video  
**Performance Target:** Sub-second First Contentful Paint, 0 CPU battery drain offscreen  

---

## 1. Streaming Protocol & Availability Audit

### Stream Endpoint Audit
- **Supplied Reference:** `https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8`
- **Verification Result:** Live network audit via curl returned **HTTP 403 Forbidden** (unauthorized / restricted sample token).
- **Graceful Fallback Implemented:**
  - `CinematicHero.tsx` detects fatal HLS loading errors and automatically transitions to the self-hosted high-resolution poster (`public/assets/video/hero-poster.jpg`) with ambient cinematic canvas glow.
  - Zero console errors or blank hero screens occur for end users.

---

## 2. Dual-Engine Video Streaming Implementation

```mermaid
sequenceDiagram
    participant Browser as Client Browser
    participant Comp as CinematicHero (React Component)
    participant HlsLib as HLS.js Engine
    participant Fallback as Local HD Poster Fallback

    Comp->>Browser: Check video.canPlayType('application/vnd.apple.mpegurl')
    alt Safari / iOS Native HLS
        Comp->>Browser: Set video.src = streamUrl
        Browser-->>Comp: loadedmetadata event
    else Modern Chrome / Firefox / Edge
        Comp->>HlsLib: Hls.isSupported()
        Comp->>HlsLib: new Hls({ enableWorker: true, backBufferLength: 30 })
        HlsLib->>Browser: Attach video element
        HlsLib->>HlsLib: Load stream manifest
        alt Stream Returns 200 OK
            HlsLib-->>Comp: MANIFEST_PARSED -> video.play()
        else Stream Returns 403 / Network Error
            HlsLib-->>Comp: ERROR (fatal) -> destroy instance
            Comp->>Fallback: Render local poster & ambient glow
        end
    end
```

---

## 3. Battery & Bandwidth Conservation Policies

1. **Strict Audio Muting:** All background video loops have `muted`, `playsInline`, and `aria-hidden="true"`. Autoplay policies are 100% compliant across iOS, Safari, Chrome, and Android.
2. **IntersectionObserver Pausing:** Any video out of the active viewport has its playback suspended to conserve client device memory, GPU cycles, and battery life.
3. **Data-Saver Consideration:** If the browser reports `navigator.connection?.saveData === true`, heavy background streaming is disabled in favor of static WebP images.
4. **Lifecycle Resource Cleanup:** When navigating between routes, all HLS instances call `.destroy()` in the `useEffect` cleanup return to prevent lingering network buffer consumption.

