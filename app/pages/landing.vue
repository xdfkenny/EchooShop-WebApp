<template>
  <div class="welcome-root">
    <div class="welcome-inner">
      <header class="welcome-header">
        <h1 class="welcome-title">{{ $t('welcome.title') }}</h1>
        <div class="welcome-sub">{{ $t('welcome.to') }}</div>
        <NuxtLink to="/home" aria-label="Go to Home">
          <EchooLogo size="large" />
        </NuxtLink>
      </header>

      <section class="wave-area" aria-hidden="true">
        <svg class="wave-svg" viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden>
          <path class="wave-path" d="M0 120 C150 20, 350 220, 500 120 C650 20, 800 120, 1000 120" />
        </svg>
        <div class="wave-label left">{{ $t('welcome.bestPrices') }}</div>
        <div class="wave-label right">{{ $t('welcome.goodQuality') }} <span class="arrow">→</span></div>
      </section>

      <footer class="welcome-cta">
        <div class="start-text">{{ $t('welcome.startShopping') }}</div>
        <BaseButton 
          to="/home" 
          tag="NuxtLink"
          size="lg"
          aria-label="In Store"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden>
            <path fill="currentColor" d="M21.999 8a1 1 0 0 0-.143-.515L19.147 2.97A2.01 2.01 0 0 0 17.433 2H6.565c-.698 0-1.355.372-1.714.971L2.142 7.485A1 1 0 0 0 1.999 8c0 1.005.386 1.914 1 2.618V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-5h4v5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-9.382c.614-.704 1-1.613 1-2.618m-2.016.251A2 2 0 0 1 17.999 10c-1.103 0-2-.897-2-2c0-.068-.025-.128-.039-.192l.02-.004L15.219 4h2.214zm-9.977-.186L10.818 4h2.361l.813 4.065C13.957 9.138 13.079 10 11.999 10s-1.958-.862-1.993-1.935M6.565 4h2.214l-.76 3.804l.02.004c-.015.064-.04.124-.04.192c0 1.103-.897 2-2 2a2 2 0 0 1-1.984-1.749zm3.434 12h-4v-3h4z"/>
          </svg>
          {{ $t('welcome.inStore') }}
        </BaseButton>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'main'
})
</script>

<style scoped>
/* Full-viewport white page with thin black border */
.welcome-root {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  box-sizing: border-box;
  padding: 24px;
  border: 1px solid #000; /* thin black border around viewport */
}

.welcome-inner {
  max-width: 920px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}

.welcome-header { text-align: center; }
.welcome-title { font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; font-size: 48px; margin: 0; color: #000; }
.welcome-sub { font-size: 18px; margin-top: 4px; color: #000; }
.welcome-logo { display:block; margin-top: 6px; height: 64px; width: auto; transition: transform 0.2s ease; }
.welcome-logo:hover { transform: scale(1.05); }
.infty { font-size: 36px; vertical-align: middle; }
.infty { display: none; }

.wave-area { position: relative; width: 100%; height: 160px; display:flex; align-items:center; justify-content:center; }
.wave-svg { width: 100%; height: 100%; overflow: visible; }
.wave-path { fill: none; stroke: #000; stroke-width: 2; stroke-dasharray: 8 8; stroke-linecap: round; }

/* animate dash offset to create motion */
@keyframes dash-move { to { stroke-dashoffset: -48; } }
.wave-path { animation: dash-move 3s linear infinite; }

.wave-label { position: absolute; top: 28px; font-size: 14px; color: #000; background: #fff; padding: 4px 8px; }
.wave-label.left { left: 8%; }
.wave-label.right { right: 8%; display:flex; align-items:center; gap:6px; }
.wave-label .arrow { font-size: 16px; transform: translateY(-1px); }

.welcome-cta { display:flex; flex-direction: column; align-items: center; gap: 12px; margin-top: 8px; }
.start-text { font-size: 13px; color: #000; }
.instore-btn { display:flex; align-items:center; gap:10px; background: #000; color: #fff; border: none; padding: 10px 18px; border-radius: 999px; font-size: 16px; cursor: pointer; text-decoration: none; transition: all 0.2s ease; }
.instore-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
.store-icon path { fill: #fff; }

.curved-arrow { width: 220px; height: 44px; }
.curved-arrow { display: none; }

/* Landing page theme toggle positioning */
.landing-theme-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

/* Responsive tweaks */
@media (max-width: 640px) {
  .welcome-title { font-size: 34px; }
  .welcome-logo { height: 48px; }
  .wave-area { height: 120px; }
  .wave-label { font-size: 12px; }
  .instore-btn { padding: 8px 14px; font-size: 14px; }
  .landing-theme-toggle {
    top: 16px;
    right: 16px;
  }
}

@media (max-width: 480px) {
  .welcome-root { padding: 16px; }
  .welcome-title { font-size: 28px; }
  .welcome-sub { font-size: 16px; }
  .welcome-logo { height: 40px; }
  .wave-area { height: 100px; }
  .wave-label { font-size: 11px; top: 20px; }
  .instore-btn { padding: 6px 12px; font-size: 13px; }
}
</style>
