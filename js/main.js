/**
 * DEEN Anime Streaming Website — Core Logic & Dynamic Systems v4.0
 * - Live GitHub Releases API Integration (v2.2 Android APKs & Linux Desktop Packages)
 * - Dynamic Download Modal with Android / Linux Desktop Tab Switcher
 * - 3D Multi-Plane Perspective Tilt & Parallax Engine for New Player Mockup
 * - Redesigned Cinema Player Interactive Hotspots & Telemetry Popovers (5 Hotspots)
 * - One-Click Terminal Command Copy with Instant Toast Feedback
 * - Ambient Starlight Particles & Dynamic Obsidian Border Spotlights
 * - Mobile Navigation Drawer & Lightbox Zoom Preview
 */

// GitHub Releases API Endpoints for DEEN
const GITHUB_REPO = 'Deep007h/DEEN';
const GITHUB_TAG = 'v2.2';
const GITHUB_API_RELEASE_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/tags/${GITHUB_TAG}`;
const GITHUB_API_LATEST_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

// State tracking for the latest release (initialized with known stable v2.2 direct assets)
let releaseData = {
  version: 'v2.2',
  linuxVersion: 'v2.1.0',
  publishedAt: 'Nov 15, 2026',
  assets: {
    android: {
      arm64: {
        name: 'app-arm64-v8a-release.apk',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/app-arm64-v8a-release.apk',
        size: '39.3 MB',
        checksum: 'a36ebf94fec14222599bc2b7f29b6e256386bc228c476a49d3a50c31191df9f5',
        archLabel: 'Android ARM64 (v8a) — Recommended for modern smartphones & tablets'
      },
      armv7: {
        name: 'app-armeabi-v7a-release.apk',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/app-armeabi-v7a-release.apk',
        size: '36.4 MB',
        checksum: '75fdebe4ce5c8cbd8c3b649e844799f1b1fec8194469ba48b9ca4e694821cb11',
        archLabel: 'Android ARMv7 (32-bit) — For older hardware & legacy TV boxes'
      },
      x86_64: {
        name: 'app-x86_64-release.apk',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/app-x86_64-release.apk',
        size: '44.1 MB',
        checksum: '3c89972239fcbfb46508921e096c95821acb53f4bd3ab88d9b10a48b1e1243c4',
        archLabel: 'Android x86_64 — PC Emulators (BlueStacks, LDPlayer) & Chromebooks'
      }
    },
    linux: {
      appimage: {
        name: 'DEEN-2.1.0-x86_64.AppImage',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/DEEN-2.1.0-x86_64.AppImage',
        size: '11.4 MB',
        checksum: '594349c39d3ed524af5cdb2dea382d5920730cda376c3b3950e5c4afadb79ca8',
        label: 'Universal AppImage — Standalone executable for all Linux distributions',
        cmd: 'chmod +x DEEN-2.1.0-x86_64.AppImage && ./DEEN-2.1.0-x86_64.AppImage'
      },
      deb: {
        name: 'deen_2.1.0_amd64.deb',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/deen_2.1.0_amd64.deb',
        size: '9.7 MB',
        checksum: 'f29cd7a5b358fd677b383e5b4821ae9e772b4832a6e70811780d51711491c7ba',
        label: 'Debian / Ubuntu / Mint / Pop!_OS (.deb native package)',
        cmd: 'sudo dpkg -i deen_2.1.0_amd64.deb || sudo apt-get install -f'
      },
      rpm: {
        name: 'deen-2.1.0-1.x86_64.rpm',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/deen-2.1.0-1.x86_64.rpm',
        size: '10.4 MB',
        checksum: '21096fb5f5768c640349c015e44544742f0efb3d235130744813b10da5ef5ac8',
        label: 'Fedora / RHEL / CentOS / openSUSE (.rpm native package)',
        cmd: 'sudo dnf install ./deen-2.1.0-1.x86_64.rpm'
      },
      arch: {
        name: 'deen-2.1.0-1-x86_64.pkg.tar.zst',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/deen-2.1.0-1-x86_64.pkg.tar.zst',
        size: '11.5 MB',
        checksum: '9d8a04a6558406aa1709aae3c5a942d35608ed9aa91ffcdf25db45ec99019bf6',
        label: 'Arch Linux / Manjaro / SteamOS (pacman package)',
        cmd: 'sudo pacman -U deen-2.1.0-1-x86_64.pkg.tar.zst'
      },
      tarball: {
        name: 'deen-2.1.0-linux-x64.tar.gz',
        url: 'https://github.com/Deep007h/DEEN/releases/download/v2.2/deen-2.1.0-linux-x64.tar.gz',
        size: '12.4 MB',
        checksum: 'c83cb3629e72948293fc0ee510bfec1ed073e3dac26d46940a72496a4e676727',
        label: 'Portable Tarball (.tar.gz) — Standalone portable binary bundle',
        cmd: 'tar -xzf deen-2.1.0-linux-x64.tar.gz && cd deen-2.1.0-linux-x64 && ./deen'
      }
    }
  }
};

// Redesigned Cinema Player Hotspot Configuration (Aligned to actual deen-player.png HUD)
const CINEMA_HOTSPOTS_CONFIG = [
  {
    id: 1,
    top: '6%',
    left: '86%',
    tipPos: 'bottom-left',
    icon: '⚡',
    title: 'Minimalist Top Bar ([• HLS] [1080P])',
    badge: 'Telemetry',
    desc: 'Discreet live adaptive stream indicators [• HLS] and crisp [1080P] badge with title breadcrumbs.'
  },
  {
    id: 2,
    top: '50%',
    left: '50%',
    tipPos: 'top',
    icon: '🎮',
    title: 'Tactile 3-Button Center Controls',
    badge: 'Playback',
    desc: 'Instant 10s backward seek (⟲ 10), oversized center Play/Pause, and 10s forward skip (⟳ 10).'
  },
  {
    id: 3,
    top: '90%',
    left: '26%',
    tipPos: 'top',
    icon: '⏱️',
    title: 'Electric Lime Scrubber Rail (00:34 / 23:40)',
    badge: 'Scrubber Rail',
    desc: 'Vivid neon lime timeline with millisecond precision, timestamp memory, and buffer caching.'
  },
  {
    id: 4,
    top: '90%',
    left: '90%',
    tipPos: 'top-left',
    icon: '🎛️',
    title: 'Quick Action Pills ([ |<< ], [ >>| ], [ CC ], ⚙, [ ])',
    badge: 'Quick Controls',
    desc: 'One-tap subtitle/dub toggle [CC], hardware playback settings ⚙, fullscreen [ ], and chapter skips.'
  },
  {
    id: 5,
    top: '81%',
    left: '81%',
    tipPos: 'top-left',
    icon: '⏩',
    title: "Floating 'Next Episode ⏩' Pill",
    badge: 'Smart Cue',
    desc: 'Smart floating prompt that glides in for effortless, zero-click uninterrupted binge streaming.'
  }
];

// Active modal state
let activeModalPlatform = 'android'; // 'android' | 'linux'
let activeAndroidArch = 'arm64';
let activeLinuxPkg = 'appimage';

// Display Engine & Refresh Rate State
let detectedMonitorHz = 60;
let maxSupportedHz = 60;
let liveFps = 60;
let frameTimeMs = 16.67;
let isSmoothPhysicsEnabled = true;

document.addEventListener('DOMContentLoaded', () => {
  initDisplayRefreshEngine();
  initUnboundSmoothScroll();
  initHudTelemetry();
  initScrollProgress();
  initAmbientParticles();
  initScrollReveal();
  initMobileMenu();
  initSmoothScroll();
  initMouseSpotlight();
  init3DParallaxTilt();
  initTabSlider();
  initHotspots();
  initMagneticButtons();
  initCardSpotlights();
  initBackToTop();
  initTerminalCopy();
  initPlatformTabs();
  initTopAnimeShowcase();
  initInteractivePhoneMockup();
  initNavbarScrollSpy();
  fetchLatestRelease();
});

/* =========================================================
   1. DYNAMIC GITHUB RELEASES API FETCHER (v2.2 & Linux)
   ========================================================= */
async function fetchLatestRelease() {
  try {
    let res = await fetch(GITHUB_API_RELEASE_URL);
    if (!res.ok) {
      res = await fetch(GITHUB_API_LATEST_URL);
    }
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();

    if (data.tag_name) {
      releaseData.version = data.tag_name;
    }

    if (data.published_at) {
      const d = new Date(data.published_at);
      releaseData.publishedAt = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    if (Array.isArray(data.assets) && data.assets.length > 0) {
      data.assets.forEach(asset => {
        const nameLower = asset.name.toLowerCase();
        const sizeMb = (asset.size / (1024 * 1024)).toFixed(1) + ' MB';
        let checksum = '';
        if (asset.digest && asset.digest.startsWith('sha256:')) {
          checksum = asset.digest.replace('sha256:', '');
        }

        // Match Android APK architectures
        if (nameLower.endsWith('.apk')) {
          if (nameLower.includes('arm64') || nameLower.includes('v8a')) {
            releaseData.assets.android.arm64.name = asset.name;
            releaseData.assets.android.arm64.url = asset.browser_download_url;
            releaseData.assets.android.arm64.size = sizeMb;
            if (checksum) releaseData.assets.android.arm64.checksum = checksum;
          } else if (nameLower.includes('armeabi') || nameLower.includes('v7a') || nameLower.includes('armv7')) {
            releaseData.assets.android.armv7.name = asset.name;
            releaseData.assets.android.armv7.url = asset.browser_download_url;
            releaseData.assets.android.armv7.size = sizeMb;
            if (checksum) releaseData.assets.android.armv7.checksum = checksum;
          } else if (nameLower.includes('x86_64') || nameLower.includes('x86-64')) {
            releaseData.assets.android.x86_64.name = asset.name;
            releaseData.assets.android.x86_64.url = asset.browser_download_url;
            releaseData.assets.android.x86_64.size = sizeMb;
            if (checksum) releaseData.assets.android.x86_64.checksum = checksum;
          }
        }

        // Match Linux packages
        if (nameLower.endsWith('.appimage')) {
          releaseData.assets.linux.appimage.name = asset.name;
          releaseData.assets.linux.appimage.url = asset.browser_download_url;
          releaseData.assets.linux.appimage.size = sizeMb;
          if (checksum) releaseData.assets.linux.appimage.checksum = checksum;
          releaseData.assets.linux.appimage.cmd = `chmod +x ${asset.name} && ./${asset.name}`;
        } else if (nameLower.endsWith('.deb')) {
          releaseData.assets.linux.deb.name = asset.name;
          releaseData.assets.linux.deb.url = asset.browser_download_url;
          releaseData.assets.linux.deb.size = sizeMb;
          if (checksum) releaseData.assets.linux.deb.checksum = checksum;
          releaseData.assets.linux.deb.cmd = `sudo dpkg -i ${asset.name} || sudo apt-get install -f`;
        } else if (nameLower.endsWith('.rpm')) {
          releaseData.assets.linux.rpm.name = asset.name;
          releaseData.assets.linux.rpm.url = asset.browser_download_url;
          releaseData.assets.linux.rpm.size = sizeMb;
          if (checksum) releaseData.assets.linux.rpm.checksum = checksum;
          releaseData.assets.linux.rpm.cmd = `sudo dnf install ./${asset.name}`;
        } else if (nameLower.includes('pkg.tar')) {
          releaseData.assets.linux.arch.name = asset.name;
          releaseData.assets.linux.arch.url = asset.browser_download_url;
          releaseData.assets.linux.arch.size = sizeMb;
          if (checksum) releaseData.assets.linux.arch.checksum = checksum;
          releaseData.assets.linux.arch.cmd = `sudo pacman -U ${asset.name}`;
        } else if (nameLower.endsWith('.tar.gz') || nameLower.endsWith('.tar.xz')) {
          releaseData.assets.linux.tarball.name = asset.name;
          releaseData.assets.linux.tarball.url = asset.browser_download_url;
          releaseData.assets.linux.tarball.size = sizeMb;
          if (checksum) releaseData.assets.linux.tarball.checksum = checksum;
          const folderName = asset.name.replace(/\.tar\.(gz|xz)$/, '');
          releaseData.assets.linux.tarball.cmd = `tar -xzf ${asset.name} && cd ${folderName} && ./deen`;
        }
      });
    }

    updateDOMReleaseInfo();
  } catch (err) {
    console.log('Using pre-cached release configuration:', err);
    updateDOMReleaseInfo();
  }
}

function updateDOMReleaseInfo() {
  // Update version badges across hero & cards
  const versionPills = document.querySelectorAll('.dynamic-version-pill, .dynamic-version-tag');
  versionPills.forEach(el => {
    el.textContent = `Android v${releaseData.version.replace('v', '')} & Linux v${releaseData.linuxVersion.replace('v', '')} Available • 100% Free & Open Source`;
  });

  // Update Android file size & names in download cards
  const arm64File = document.getElementById('meta-arm64-file');
  const arm64Size = document.getElementById('meta-arm64-size');
  if (arm64File) arm64File.textContent = releaseData.assets.android.arm64.name;
  if (arm64Size) arm64Size.textContent = releaseData.assets.android.arm64.size;

  const armv7File = document.getElementById('meta-armv7-file');
  const armv7Size = document.getElementById('meta-armv7-size');
  if (armv7File) armv7File.textContent = releaseData.assets.android.armv7.name;
  if (armv7Size) armv7Size.textContent = releaseData.assets.android.armv7.size;

  const x86File = document.getElementById('meta-x86-file');
  const x86Size = document.getElementById('meta-x86-size');
  if (x86File) x86File.textContent = releaseData.assets.android.x86_64.name;
  if (x86Size) x86Size.textContent = releaseData.assets.android.x86_64.size;

  // Keep modal version tag accurate without overwriting the Hero CTA icon/label
  const modalVer = document.getElementById('modal-version-tag');
  if (modalVer) modalVer.textContent = releaseData.version;
}

/* =========================================================
   2. DYNAMIC DOWNLOAD TRIGGER & MODAL PLATFORM TABS
   ========================================================= */

/**
 * Trigger download for Android APK or Linux Package
 * @param {string} target - 'arm64' | 'armv7' | 'x86_64' | 'appimage' | 'deb' | 'rpm' | 'arch' | 'tarball' | 'android' | 'linux'
 */
function triggerDownload(target = 'arm64') {
  if (['appimage', 'deb', 'rpm', 'arch', 'tarball', 'linux'].includes(target)) {
    const pkg = target === 'linux' ? 'appimage' : target;
    triggerLinuxDownload(pkg);
    return;
  }

  const arch = target === 'android' ? 'arm64' : target;
  activeModalPlatform = 'android';
  activeAndroidArch = arch;

  const asset = releaseData.assets.android[arch] || releaseData.assets.android.arm64;

  const modalVer = document.getElementById('modal-version-tag');
  const modalFile = document.getElementById('modal-filename');
  const modalArch = document.getElementById('modal-arch');
  const modalSize = document.getElementById('modal-filesize');
  const modalRetry = document.getElementById('modal-retry-link');

  if (modalVer) modalVer.textContent = releaseData.version;
  if (modalFile) modalFile.textContent = asset.name;
  if (modalArch) modalArch.textContent = asset.archLabel;
  if (modalSize) modalSize.textContent = asset.size;
  if (modalRetry) modalRetry.href = asset.url;

  document.querySelectorAll('.arch-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-arch') === arch);
  });

  switchModalTab('android');
  openDownloadModal('android');
  executeBrowserDownload(asset.url, asset.name);
  showToast(`Downloading ${asset.name} (${asset.size})...`);
}

/**
 * Trigger download for Linux package
 * @param {string} pkgType - 'appimage' | 'deb' | 'rpm' | 'arch' | 'tarball'
 */
function triggerLinuxDownload(pkgType = 'appimage') {
  activeModalPlatform = 'linux';
  activeLinuxPkg = pkgType;

  const asset = releaseData.assets.linux[pkgType] || releaseData.assets.linux.appimage;

  switchModalTab('linux');
  openDownloadModal('linux');
  executeBrowserDownload(asset.url, asset.name);
  showToast(`Downloading ${asset.name} (${asset.size})...`);
}

function executeBrowserDownload(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Switch tabs inside Download Modal (Android vs Linux)
 */
function switchModalTab(tabName) {
  activeModalPlatform = tabName;

  const btnAndroid = document.getElementById('modal-tab-btn-android');
  const btnLinux = document.getElementById('modal-tab-btn-linux');
  const paneAndroid = document.getElementById('modal-pane-android');
  const paneLinux = document.getElementById('modal-pane-linux');

  if (btnAndroid) btnAndroid.classList.toggle('active', tabName === 'android');
  if (btnLinux) btnLinux.classList.toggle('active', tabName === 'linux');

  if (paneAndroid) {
    paneAndroid.classList.toggle('active', tabName === 'android');
    paneAndroid.style.display = tabName === 'android' ? 'flex' : 'none';
  }
  if (paneLinux) {
    paneLinux.classList.toggle('active', tabName === 'linux');
    paneLinux.style.display = tabName === 'linux' ? 'flex' : 'none';
  }

  // Generic fallback for any other modal tab buttons/panes
  document.querySelectorAll('.modal-platform-tab').forEach(b => {
    const isTarget = b.id.includes(tabName) || b.textContent.toLowerCase().includes(tabName);
    b.classList.toggle('active', isTarget);
  });
}
const switchDownloadTab = switchModalTab;

/**
 * Switch tabs in the on-page Download section
 */
function switchPlatformDownloadTab(platform) {
  const btnAndroid = document.getElementById('platform-tab-android-btn');
  const btnLinux = document.getElementById('platform-tab-linux-btn');
  const paneAndroid = document.getElementById('download-pane-android');
  const paneLinux = document.getElementById('download-pane-linux');

  if (btnAndroid) btnAndroid.classList.toggle('active', platform === 'android');
  if (btnLinux) btnLinux.classList.toggle('active', platform === 'linux');

  if (paneAndroid) paneAndroid.style.display = platform === 'android' ? 'grid' : 'none';
  if (paneLinux) paneLinux.style.display = platform === 'linux' ? 'grid' : 'none';

  document.querySelectorAll('.platform-tab-btn').forEach(btn => {
    const isMatch = btn.id.includes(platform) || btn.textContent.toLowerCase().includes(platform);
    btn.classList.toggle('active', isMatch);
  });
}

function openDownloadModal(platform = 'android') {
  const modal = document.getElementById('downloadModal') || document.getElementById('download-modal');
  if (modal) {
    modal.style.display = 'flex';
    requestAnimationFrame(() => {
      modal.classList.add('active');
    });
    document.body.style.overflow = 'hidden';
    switchModalTab(platform);
  }
}

function closeDownloadModal(e) {
  const modal = document.getElementById('downloadModal') || document.getElementById('download-modal');
  if (!modal) return;

  if (!e || e.target.id === 'downloadModal' || e.target.id === 'download-modal' || e.target.classList.contains('modal-close-btn') || e.target.closest('.modal-close-btn')) {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 200);
    document.body.style.overflow = '';
  }
}

/* =========================================================
   3. PLATFORM TABS FOR ON-PAGE DOWNLOAD SECTION
   ========================================================= */
function initPlatformTabs() {
  const platformTabBtns = document.querySelectorAll('.platform-tab-btn');
  platformTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const platform = btn.id.includes('linux') || btn.textContent.toLowerCase().includes('linux') ? 'linux' : 'android';
      switchPlatformDownloadTab(platform);
    });
  });
}

/* =========================================================
   4. ONE-CLICK TERMINAL COMMAND COPY WITH FEEDBACK
   ========================================================= */
function initTerminalCopy() {
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.btn-copy-code, .copy-btn, [data-copy-cmd], .terminal-copy');
    if (!copyBtn) return;

    // If it already has an inline onclick handler, let it execute without interfering
    if (copyBtn.getAttribute('onclick')) return;

    e.preventDefault();
    e.stopPropagation();

    let cmd = copyBtn.getAttribute('data-copy-cmd') || copyBtn.getAttribute('data-clipboard-text');

    if (!cmd) {
      const parent = copyBtn.closest('.terminal-snippet-box, .terminal-box, .pkg-card, .terminal-window');
      if (parent) {
        const textEl = parent.querySelector('.terminal-snippet-text, code, .terminal-code');
        if (textEl) {
          cmd = textEl.textContent.replace(/^\$\s*/, '').trim();
        }
      }
    }

    if (cmd) {
      copyTerminalCommand(cmd, copyBtn);
    }
  });
}

/**
 * Copy terminal command to clipboard with visual and toast feedback
 */
function copyTerminalCommand(cmd, btnElement) {
  if (!cmd) return;

  function onCopied() {
    showToast(`Copied to clipboard: ${cmd.length > 45 ? cmd.slice(0, 42) + '...' : cmd}`);
    if (btnElement) {
      const origHtml = btnElement.innerHTML;
      btnElement.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Copied!</span>
      `;
      btnElement.classList.add('btn-copied');
      setTimeout(() => {
        btnElement.innerHTML = origHtml;
        btnElement.classList.remove('btn-copied');
      }, 2000);
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cmd).then(onCopied).catch(() => {
      fallbackCopy(cmd);
      onCopied();
    });
  } else {
    fallbackCopy(cmd);
    onCopied();
  }
}

/**
 * Universal copy helper supporting both:
 * copyCommand('command text', this) and copyCommand(this, 'command text')
 */
function copyCommand(arg1, arg2) {
  let cmd = '';
  let btn = null;

  if (typeof arg1 === 'string') {
    cmd = arg1;
    btn = arg2;
  } else if (typeof arg2 === 'string') {
    cmd = arg2;
    btn = arg1;
  } else if (arg1 && arg1.nodeType) {
    btn = arg1;
    cmd = btn.getAttribute('data-copy-cmd') || btn.getAttribute('data-cmd') || '';
  }

  if (!cmd && btn) {
    const parent = btn.closest('.terminal-snippet-box, .terminal-box, .pkg-card, .terminal-window');
    if (parent) {
      const textEl = parent.querySelector('.terminal-snippet-text, code, .terminal-code');
      if (textEl) {
        cmd = textEl.textContent.replace(/^\$\s*/, '').trim();
      }
    }
  }

  copyTerminalCommand(cmd, btn);
}

/* =========================================================
   5. 3D PERSPECTIVE TILT & MULTI-PLANE PARALLAX ENGINE
   ========================================================= */
function init3DParallaxTilt() {
  if (window.innerWidth < 992) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scenes = document.querySelectorAll(
    '#heroParallaxScene, .showcase-parallax-scene, #cinemaStageScene, .parallax-scene, #linuxShowcaseScene, .mockup-scene'
  );

  scenes.forEach(scene => {
    const tiltTarget = scene.querySelector('.tilt-target') || scene.querySelector('.phone-frame') || scene.querySelector('.interactive-mockup') || scene;
    const glare = scene.querySelector('.specular-glare');
    const layers = scene.querySelectorAll('.parallax-layer, .floating-badge, .showcase-floating-badge, .distro-floating-badge, .player-telemetry-badge, .badge-plane, .floating-card');

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let currentScale = 1;
    let targetScale = 1;
    let normX = 0;
    let normY = 0;
    let isHovering = false;
    let animId = null;
    let lastTiltTime = performance.now();

    function renderParallax(now) {
      const dt = Math.min((now - (lastTiltTime || now)) / 1000, 0.08);
      lastTiltTime = now;

      // Delta-time exponential decay (unbound to 60Hz: runs at native 144Hz/240Hz)
      const factor = 1 - Math.exp(-14 * dt);
      currentRotX += (targetRotX - currentRotX) * factor;
      currentRotY += (targetRotY - currentRotY) * factor;
      currentScale += (targetScale - currentScale) * factor;

      // Rotate and scale the main device mockup
      tiltTarget.style.transform = `perspective(1200px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) scale3d(${currentScale.toFixed(3)}, ${currentScale.toFixed(3)}, ${currentScale.toFixed(3)})`;

      // Multi-plane parallax translation for floating badges and UI planes
      layers.forEach(layer => {
        const depthX = parseFloat(layer.getAttribute('data-depth-x')) || 0.65;
        const depthY = parseFloat(layer.getAttribute('data-depth-y')) || 0.65;
        const zVal = parseFloat(layer.getAttribute('data-z')) || 70;

        const transX = (normX * depthX * 36).toFixed(2);
        const transY = (normY * depthY * 36).toFixed(2);
        const badgeRotX = (normY * -6).toFixed(2);
        const badgeRotY = (normX * 8).toFixed(2);

        layer.style.transform = `translate3d(${transX}px, ${transY}px, ${zVal}px) rotateX(${badgeRotX}deg) rotateY(${badgeRotY}deg)`;
      });

      const isResting = Math.abs(targetRotX - currentRotX) < 0.02 && 
                        Math.abs(targetRotY - currentRotY) < 0.02 && 
                        Math.abs(targetScale - currentScale) < 0.002;

      if (isHovering || !isResting) {
        animId = requestAnimationFrame(renderParallax);
      } else {
        animId = null;
        tiltTarget.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        layers.forEach(layer => {
          const zVal = parseFloat(layer.getAttribute('data-z')) || 70;
          layer.style.transform = `translate3d(0px, 0px, ${zVal}px) rotateX(0deg) rotateY(0deg)`;
        });
      }
    }

    scene.addEventListener('mousemove', (e) => {
      const rect = scene.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      normX = Math.max(-1, Math.min(1, (x - centerX) / centerX));
      normY = Math.max(-1, Math.min(1, (y - centerY) / centerY));

      targetRotX = normY * -12;
      targetRotY = normX * 14;
      targetScale = 1.025;
      isHovering = true;

      if (glare) {
        glare.style.setProperty('--glare-x', `${(x / rect.width * 100).toFixed(1)}%`);
        glare.style.setProperty('--glare-y', `${(y / rect.height * 100).toFixed(1)}%`);
        glare.style.opacity = '0.85';
      }

      if (!animId) {
        animId = requestAnimationFrame(renderParallax);
      }
    });

    scene.addEventListener('mouseleave', () => {
      isHovering = false;
      targetRotX = 0;
      targetRotY = 0;
      targetScale = 1;
      normX = 0;
      normY = 0;

      if (glare) {
        glare.style.opacity = '0';
      }

      if (!animId) {
        animId = requestAnimationFrame(renderParallax);
      }
    });
  });
}
const init3DTilt = init3DParallaxTilt;

/* =========================================================
   6. REDESIGNED CINEMA PLAYER INTERACTIVE HOTSPOTS & POPOVERS
   ========================================================= */
function initHotspots() {
  const containers = document.querySelectorAll('.hotspot-container');
  if (!containers.length) return;

  containers.forEach(container => {
    const existingPins = container.querySelectorAll('.hotspot-pin');
    existingPins.forEach(p => p.remove());

    CINEMA_HOTSPOTS_CONFIG.forEach(item => {
      const pin = document.createElement('div');
      pin.className = 'hotspot-pin';
      pin.style.top = item.top;
      pin.style.left = item.left;
      pin.setAttribute('data-hotspot-id', item.id);
      pin.setAttribute('data-tip', item.tipPos || 'top');
      pin.setAttribute('tabindex', '0');
      pin.setAttribute('role', 'button');
      pin.setAttribute('aria-expanded', 'false');
      pin.setAttribute('title', `${item.title}: Click to inspect`);

      pin.innerHTML = `
        <span class="hotspot-beacon"></span>
        <span class="hotspot-dot"></span>
        <div class="hotspot-tooltip">
          <div class="hotspot-tt-title">${item.icon} ${item.title}</div>
          <div class="hotspot-tt-desc">${item.desc}</div>
        </div>
      `;

      container.appendChild(pin);
    });
  });

  // Attach event handlers to all hotspot pins on the page
  const allPins = document.querySelectorAll('.hotspot-pin');
  allPins.forEach(pin => {
    pin.onclick = (e) => {
      e.stopPropagation();
      toggleHotspot(pin);
    };

    pin.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        toggleHotspot(pin);
      }
    };
  });

  // Global dismiss when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.hotspot-pin') && !e.target.closest('.cinema-dock-btn')) {
      closeAllHotspots();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllHotspots();
    }
  });
}

/**
 * Global function to toggle an interactive hotspot pin
 */
function toggleHotspot(pinElement) {
  if (!pinElement) return;
  const isCurrentlyActive = pinElement.classList.contains('active');
  const hotspotId = pinElement.getAttribute('data-hotspot-id');

  closeAllHotspots();

  if (!isCurrentlyActive) {
    pinElement.classList.add('active');
    pinElement.setAttribute('aria-expanded', 'true');
    syncDockButtonState(hotspotId);
  }
}

function activateCinemaHotspot(hotspotId, event) {
  if (event) event.stopPropagation();
  const stage = document.getElementById('cinemaStageScene');
  if (!stage) return;
  const targetPin = stage.querySelector(`.hotspot-pin[data-hotspot-id="${hotspotId}"]`);
  if (!targetPin) return;
  const wasActive = targetPin.classList.contains('active');
  closeAllHotspots();
  if (!wasActive) {
    targetPin.classList.add('active');
    targetPin.setAttribute('aria-expanded', 'true');
    syncDockButtonState(String(hotspotId));
  }
}

function syncDockButtonState(activeId) {
  document.querySelectorAll('.cinema-dock-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-dock-id') === String(activeId));
  });
}

function closeAllHotspots() {
  document.querySelectorAll('.hotspot-pin.active').forEach(p => {
    p.classList.remove('active');
    p.setAttribute('aria-expanded', 'false');
  });
  document.querySelectorAll('.cinema-dock-btn.active').forEach(btn => btn.classList.remove('active'));
}

/* =========================================================
   7. SCROLL PROGRESS TRACKER (Unbound GPU scaleX Compositing)
   ========================================================= */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  function updateProgress() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) : 0;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}

/* =========================================================
   8. MOUSE SPOTLIGHT FOLLOWER (Delta-Time with Idle Sleep)
   ========================================================= */
function initMouseSpotlight() {
  const spotlight = document.querySelector('.mouse-spotlight');
  if (!spotlight || window.innerWidth < 1024) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  let isTicking = false;
  let lastMoveTime = performance.now();

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    lastMoveTime = performance.now();
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(render);
    }
  }, { passive: true });

  function render(now) {
    const dt = Math.min((now - lastMoveTime) / 1000, 0.08);
    lastMoveTime = now;
    const factor = 1 - Math.exp(-18 * dt);
    currentX += (mouseX - currentX) * factor;
    currentY += (mouseY - currentY) * factor;
    spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

    if (Math.abs(mouseX - currentX) > 0.4 || Math.abs(mouseY - currentY) > 0.4) {
      requestAnimationFrame(render);
    } else {
      isTicking = false;
    }
  }
}

/* =========================================================
   9. AMBIENT PARTICLES (Ultra-Fast Hardware Starlight)
   ========================================================= */
function initAmbientParticles() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 20 : 45;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -Math.random() * 0.4 - 0.1;
      this.opacity = Math.random() * 0.45 + 0.15;
      this.color = Math.random() > 0.3 ? '184, 242, 58' : '56, 189, 248';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset();
        this.y = height + 10;
      }
    }

    draw() {
      // Dual-concentric alpha glow (Zero CPU shadowBlur overhead)
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.28})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let animationFrameId;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let p of particles) {
      p.update();
      p.draw();
    }
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      animate();
    }
  });
}

/* =========================================================
   10. SCROLL REVEAL (Pure Asynchronous IntersectionObserver)
   ========================================================= */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px 80px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('active'));
  }
}

/* =========================================================
   11. BACK TO TOP BUTTON (rAF Pacing)
   ========================================================= */
function initBackToTop() {
  const bttBtn = document.getElementById('back-to-top-btn');
  if (!bttBtn) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollY > 400) {
          bttBtn.style.display = 'flex';
          bttBtn.classList.add('show');
        } else {
          bttBtn.classList.remove('show');
          if (scrollY < 100) {
            bttBtn.style.display = 'none';
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* =========================================================
   12. MOBILE NAVIGATION DRAWER
   ========================================================= */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function toggleMenu() {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('open');
      toggleBtn.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  toggleBtn.addEventListener('click', toggleMenu);

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggleBtn.contains(e.target) && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* =========================================================
   13. SHOWCASE TAB SWITCHER WITH SMOOTH SLIDING PILL
   ========================================================= */
function initTabSlider() {
  const tabsWrapper = document.querySelector('.showcase-tabs');
  const activeBtn = document.querySelector('.showcase-tabs .tab-btn.active');
  const pill = document.querySelector('.tabs-slider-pill');

  if (!tabsWrapper || !pill || !activeBtn) return;

  tabsWrapper.classList.add('has-slider');
  updateTabSlider(activeBtn);

  window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.showcase-tabs .tab-btn.active');
    if (currentActive) updateTabSlider(currentActive);
  }, { passive: true });
}

function updateTabSlider(btnElement) {
  const pill = document.querySelector('.tabs-slider-pill');
  if (!pill || !btnElement) return;

  pill.style.transform = `translateX(${btnElement.offsetLeft}px)`;
  pill.style.width = `${btnElement.offsetWidth}px`;
  pill.style.height = `${btnElement.offsetHeight}px`;
  pill.style.top = `${btnElement.offsetTop}px`;
}

function switchTab(tabId, btnElement) {
  const contents = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-btn');

  contents.forEach(content => content.classList.remove('active'));
  buttons.forEach(btn => btn.classList.remove('active'));

  const target = document.getElementById(tabId);
  if (target) {
    target.classList.add('active');
  }
  if (btnElement) {
    btnElement.classList.add('active');
    updateTabSlider(btnElement);
  }
}

/* =========================================================
   14. LIGHTBOX PREVIEW
   ========================================================= */
function openLightbox(imgSrc) {
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-image');
  if (!modal || !img) return;

  img.src = imgSrc;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  const modal = document.getElementById('lightbox');
  if (!modal) return;

  if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('active')) {
      lb.classList.remove('active');
      document.body.style.overflow = '';
    }
    const dm = document.getElementById('downloadModal') || document.getElementById('download-modal');
    if (dm && dm.classList.contains('active')) {
      dm.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

/* =========================================================
   15. FAQ ACCORDION
   ========================================================= */
function toggleFaq(btnElement) {
  const item = btnElement.parentElement;
  const isActive = item.classList.contains('active');

  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('active');
  });

  if (!isActive) {
    item.classList.add('active');
  }
}

/* =========================================================
   16. COPY CHECKSUM
   ========================================================= */
function copyChecksum(hash, btnElement) {
  function onCopied() {
    showToast("SHA-256 Checksum copied to clipboard!");
    if (btnElement) {
      const origText = btnElement.innerHTML;
      btnElement.innerHTML = `<span>✓ Copied</span>`;
      setTimeout(() => {
        btnElement.innerHTML = origText;
      }, 2000);
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(hash).then(onCopied).catch(() => {
      fallbackCopy(hash);
      onCopied();
    });
  } else {
    fallbackCopy(hash);
    onCopied();
  }
}

function fallbackCopy(text) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* =========================================================
   17. HIGH-REFRESH UNBOUND SMOOTH ANCHOR SCROLL
   ========================================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#top') {
        e.preventDefault();
        smoothScrollTo(0);
        return;
      }
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        smoothScrollTo(offsetPosition);
      }
    });
  });
}

/**
 * High-precision quintic smooth scroll animation running at native display Hz
 */
function smoothScrollTo(targetY, duration = 600) {
  const startY = window.pageYOffset || document.documentElement.scrollTop;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    // Quintic ease out: fast start, buttery deceleration
    const ease = 1 - Math.pow(1 - progress, 5);

    window.scrollTo(0, startY + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

/* =========================================================
   20. UNBOUND HIGH-REFRESH DELTA-TIME MOMENTUM SCROLL ENGINE
   ========================================================= */
function initUnboundSmoothScroll() {
  let targetY = window.pageYOffset || document.documentElement.scrollTop;
  let currentY = targetY;
  let isScrolling = false;
  let animId = null;
  let lastTime = performance.now();

  window.addEventListener('wheel', (e) => {
    if (!isSmoothPhysicsEnabled) return;

    // Pass through if hovering inside an open modal or scrollable sub-element
    if (e.target.closest('.download-modal-card, .mobile-nav-drawer, .hotkeys-table, pre, code, textarea')) return;

    // Detect precision trackpads vs discrete mouse wheels
    // Trackpads emit continuous low-magnitude deltas or non-integer deltas
    const isTrackpad = Math.abs(e.deltaY) < 38 || (e.deltaY % 1 !== 0 && Math.abs(e.deltaY) < 60);
    if (isTrackpad) {
      targetY = window.pageYOffset || document.documentElement.scrollTop;
      currentY = targetY;
      return; // 100% native hardware compositor scrolling for trackpads
    }

    e.preventDefault();

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 40; // Line mode
    else if (e.deltaMode === 2) delta *= window.innerHeight; // Page mode

    // Exponential velocity response: multiple wheel ticks accelerate naturally
    targetY = Math.max(0, Math.min(maxScroll, targetY + delta));

    if (!isScrolling) {
      isScrolling = true;
      lastTime = performance.now();
      animId = requestAnimationFrame(scrollLoop);
    }
  }, { passive: false });

  function scrollLoop(now) {
    if (!isScrolling) return;

    // Frame-rate independent delta time (unbound to 60Hz: runs at 144Hz, 240Hz, etc.)
    const dt = Math.min((now - lastTime) / 1000, 0.08);
    lastTime = now;

    // Exponential decay smoothing (15 gives responsive, buttery deceleration)
    const factor = 1 - Math.exp(-15 * dt);
    currentY += (targetY - currentY) * factor;

    window.scrollTo(0, currentY);

    if (Math.abs(targetY - currentY) > 0.4) {
      animId = requestAnimationFrame(scrollLoop);
    } else {
      window.scrollTo(0, targetY);
      currentY = targetY;
      isScrolling = false;
      animId = null;
    }
  }

  // Synchronize targetY on manual scrollbar drag or keyboard navigation
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      targetY = window.pageYOffset || document.documentElement.scrollTop;
      currentY = targetY;
    }
  }, { passive: true });
}

/* =========================================================
   21. HARDWARE DISPLAY REFRESH RATE & MAX FPS ENGINE
   ========================================================= */
function initDisplayRefreshEngine() {
  let frameCount = 0;
  let startTime = null;
  const sampleFrames = 75; // sample ~75 frames for rapid sub-ms calibration
  const standardRates = [60, 75, 90, 120, 144, 165, 240, 360, 480];

  function calibrateStep(timestamp) {
    if (!startTime) startTime = timestamp;
    frameCount++;

    if (frameCount >= sampleFrames) {
      const elapsed = timestamp - startTime;
      const avgInterval = elapsed / (frameCount - 1);
      const measuredHz = 1000 / avgInterval;

      let closestHz = Math.round(measuredHz);
      for (const standard of standardRates) {
        if (Math.abs(measuredHz - standard) <= 4.5) {
          closestHz = standard;
          break;
        }
      }

      detectedMonitorHz = closestHz;
      maxSupportedHz = Math.max(maxSupportedHz, closestHz);
      updateDisplayHzDOM(maxSupportedHz);
      startLiveFpsLoop();
    } else {
      requestAnimationFrame(calibrateStep);
    }
  }

  requestAnimationFrame(calibrateStep);
}

function startLiveFpsLoop() {
  let lastTimestamp = performance.now();
  let frameTicks = 0;
  const hudLiveFps = document.getElementById('hudLiveFps');
  const popoverLiveFps = document.getElementById('popoverLiveFps');
  const popoverFrameTime = document.getElementById('popoverFrameTime');

  function tick(now) {
    frameTicks++;
    const delta = now - lastTimestamp;

    if (delta >= 400) {
      liveFps = Math.round((frameTicks * 1000) / delta);
      frameTicks = 0;
      lastTimestamp = now;

      if (liveFps > maxSupportedHz) {
        maxSupportedHz = liveFps;
        updateDisplayHzDOM(maxSupportedHz);
      }

      frameTimeMs = (1000 / Math.max(1, liveFps)).toFixed(2);

      if (hudLiveFps) hudLiveFps.textContent = liveFps;
      if (popoverLiveFps) popoverLiveFps.textContent = `${liveFps} FPS`;
      if (popoverFrameTime) popoverFrameTime.textContent = `${frameTimeMs} ms`;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function updateDisplayHzDOM(hz) {
  const hudMaxHz = document.getElementById('hudMaxHz');
  const popoverMonitorHz = document.getElementById('popoverMonitorHz');
  const heroRefreshBadge = document.getElementById('heroRefreshBadge');
  const metaRefreshText = document.getElementById('metaRefreshText');
  const linuxLiveHzTag = document.getElementById('linuxLiveHzTag');
  const hudPacingStatus = document.getElementById('hudPacingStatus');

  if (hudMaxHz) hudMaxHz.textContent = `${hz}Hz Max`;
  if (popoverMonitorHz) popoverMonitorHz.textContent = `${hz} Hz`;
  if (heroRefreshBadge) heroRefreshBadge.textContent = `${hz}Hz Max Monitor Refresh Detected`;
  if (metaRefreshText) metaRefreshText.textContent = `${hz}Hz Max Frame Pacing`;
  if (linuxLiveHzTag) linuxLiveHzTag.innerHTML = `<span class="pulse-dot-sm"></span> Native Display: ${hz}Hz Active`;
  if (hudPacingStatus) hudPacingStatus.textContent = `Unbound ${hz}Hz`;
}

/* =========================================================
   22. HUD TELEMETRY CONTROLS & POPUP
   ========================================================= */
function initHudTelemetry() {
  const pill = document.getElementById('hudRefreshPill');
  const popover = document.getElementById('hudTelemetryPopover');
  if (!pill || !popover) return;

  pill.addEventListener('click', (e) => {
    if (e.target.closest('#scrollModeToggle')) return;
    e.stopPropagation();
    popover.classList.toggle('active');
  });

  pill.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      popover.classList.toggle('active');
    } else if (e.key === 'Escape') {
      popover.classList.remove('active');
    }
  });

  document.addEventListener('click', (e) => {
    if (!pill.contains(e.target)) {
      popover.classList.remove('active');
    }
  });
}

function toggleScrollPhysics(e) {
  if (e) {
    e.stopPropagation();
  }
  isSmoothPhysicsEnabled = !isSmoothPhysicsEnabled;
  const label = document.getElementById('scrollModeLabel');
  const toggleBtn = document.getElementById('scrollModeToggle');

  if (isSmoothPhysicsEnabled) {
    if (label) label.textContent = '⚡ Unbound 144Hz Smooth';
    if (toggleBtn) toggleBtn.classList.add('active');
    showToast('Scroll Engine: Unbound High-Refresh Smooth Physics Active');
  } else {
    if (label) label.textContent = '⚡ Direct Hardware 1:1';
    if (toggleBtn) toggleBtn.classList.remove('active');
    showToast('Scroll Engine: Direct GPU 1:1 Native Mode Active');
  }
}

/* =========================================================
   18. MAGNETIC BUTTONS PHYSICS
   ========================================================= */
function initMagneticButtons() {
  if (window.innerWidth < 1024) return;
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* =========================================================
   19. CARD BORDER SPOTLIGHT GLOW
   ========================================================= */
function initCardSpotlights() {
  const cards = document.querySelectorAll(
    '.pillar-card, .bento-card, .why-card, .anime-preview-card, .p-feature-card, .arch-card, .step-item, .linux-hero-card, .terminal-window, .linux-modal-item, .pkg-card, .shortcut-card, .faq-item, .linux-pkg-card'
  );
  if (!cards.length || window.innerWidth < 1024) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }, { passive: true });
  });
}

// Global exposure for event attributes & inline callers
window.triggerDownload = triggerDownload;
window.triggerLinuxDownload = triggerLinuxDownload;
window.switchModalTab = switchModalTab;
window.switchDownloadTab = switchModalTab;
window.switchPlatformDownloadTab = switchPlatformDownloadTab;
window.openDownloadModal = openDownloadModal;
window.closeDownloadModal = closeDownloadModal;
window.copyCommand = copyCommand;
window.copyTerminalCommand = copyTerminalCommand;
window.copyChecksum = copyChecksum;
window.toggleHotspot = toggleHotspot;
window.closeAllHotspots = closeAllHotspots;
window.switchTab = switchTab;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.toggleFaq = toggleFaq;
window.showToast = showToast;
window.toggleScrollPhysics = toggleScrollPhysics;
window.smoothScrollTo = smoothScrollTo;

/* =========================================================
   20. INTERACTIVE AMOLED PHONE UI & GACHA SIMULATOR
   ========================================================= */
const DEEN_MOCK_CATALOG = [
  {
    eyebrow: 'Continue • Ep. 12',
    title: 'Solo Leveling',
    sub: 'Sub & 5-Audio • 1080p',
    img: 'assets/anime/solo-cover.jpg',
  },
  {
    eyebrow: 'Top Rated • #1',
    title: 'Frieren: Beyond Journey',
    sub: '1080p HEVC • Dual Audio',
    img: 'assets/anime/frieren-cover.jpg',
  },
  {
    eyebrow: 'Featured • Ufotable',
    title: 'Demon Slayer',
    sub: 'Sub • Hindi • Tamil • Telugu',
    img: 'assets/anime/demonslayer-cover.jpg',
  },
  {
    eyebrow: 'Trending • MAPPA',
    title: 'Jujutsu Kaisen',
    sub: 'Zero Paywalls • 120Hz UI',
    img: 'assets/anime/jjk-cover.jpg',
  },
];

let currentMockHeroIdx = 0;
let currentMockGachaIdx = 1;
let mockHeroAutoTimer = null;

function initInteractivePhoneMockup() {
  const heroTargets = document.querySelectorAll('[data-phone-hero]');
  if (!heroTargets.length) return;

  renderHeroMockSlide(0);
  if (mockHeroAutoTimer) clearInterval(mockHeroAutoTimer);
  mockHeroAutoTimer = setInterval(() => {
    renderHeroMockSlide((currentMockHeroIdx + 1) % DEEN_MOCK_CATALOG.length);
  }, 5200);
}

function renderHeroMockSlide(idx) {
  const safeIdx = ((idx % DEEN_MOCK_CATALOG.length) + DEEN_MOCK_CATALOG.length) % DEEN_MOCK_CATALOG.length;
  currentMockHeroIdx = safeIdx;
  const item = DEEN_MOCK_CATALOG[safeIdx];

  document.querySelectorAll('[data-phone-hero]').forEach((root) => {
    const bg = root.querySelector('.phone-hero-bg');
    const eyebrow = root.querySelector('.phone-hero-eyebrow');
    const title = root.querySelector('.phone-hero-title');
    if (bg) bg.style.backgroundImage = `url('${item.img}')`;
    if (eyebrow) eyebrow.textContent = item.eyebrow;
    if (title) title.textContent = item.title;

    const dots = root.querySelectorAll('.phone-hero-dot');
    dots.forEach((dot, dIdx) => {
      dot.classList.toggle('active', dIdx === safeIdx);
    });
  });

  // Keep bottom monochrome mini-player synced cleanly
  document.querySelectorAll('[data-phone-mini]').forEach((mini) => {
    const thumbImg = mini.querySelector('.phone-mini-thumb img');
    const titleEl = mini.querySelector('.phone-mini-meta strong');
    const subEl = mini.querySelector('.phone-mini-meta span');
    if (thumbImg) thumbImg.src = item.img;
    if (titleEl) titleEl.textContent = item.title;
    if (subEl) subEl.textContent = item.sub;
  });
}

function selectHeroMockSlide(idx, event) {
  if (event) event.stopPropagation();
  renderHeroMockSlide(idx);
  if (mockHeroAutoTimer) {
    clearInterval(mockHeroAutoTimer);
    mockHeroAutoTimer = setInterval(() => {
      renderHeroMockSlide((currentMockHeroIdx + 1) % DEEN_MOCK_CATALOG.length);
    }, 5200);
  }
}

function rollGachaPreview(event) {
  if (event) event.stopPropagation();
  currentMockGachaIdx = (currentMockGachaIdx + 1 + Math.floor(Math.random() * 2)) % DEEN_MOCK_CATALOG.length;
  const pick = DEEN_MOCK_CATALOG[currentMockGachaIdx];

  // Animate AMOLED phone gacha stack(s)
  document.querySelectorAll('[data-phone-gacha-card]').forEach((card) => {
    card.classList.add('rolling');
    setTimeout(() => {
      const img = card.querySelector('img');
      const label = card.querySelector('.phone-gacha-card-label');
      if (img) img.src = pick.img;
      if (label) label.textContent = pick.title;
      card.classList.remove('rolling');
    }, 180);
  });

  // Sync Bento Gacha widget inside Features section
  const bentoThumb = document.getElementById('bentoGachaThumb');
  const bentoTitle = document.getElementById('bentoGachaTitle');
  const bentoSub = document.getElementById('bentoGachaSub');
  if (bentoThumb) bentoThumb.src = pick.img;
  if (bentoTitle) bentoTitle.textContent = pick.title;
  if (bentoSub) bentoSub.textContent = pick.sub;

  showToast(`Rolled: ${pick.title}`, 'success');
}

function selectPhoneNavTab(el, tabLabel, event) {
  if (event) event.stopPropagation();
  const pill = el.closest('.phone-nav-pill');
  if (pill) {
    pill.querySelectorAll('.phone-nav-item').forEach((btn) => btn.classList.remove('active'));
    el.classList.add('active');
  }
  if (tabLabel) {
    showToast(`DEEN App • ${tabLabel} Tab`, 'info');
  }
}

window.rollGachaPreview = rollGachaPreview;
window.selectHeroMockSlide = selectHeroMockSlide;
window.selectPhoneNavTab = selectPhoneNavTab;

/* =========================================================
   21. TOP ANIME 4-SECOND AUTO-ROTATING SHOWCASE & HERO ENGINE
   ========================================================= */
const TOP_ANIME_ROSTER = [
  {
    rank: '#1',
    title: 'Jujutsu Kaisen',
    meta: '★ 8.7 • Shonen Action',
    banner: 'assets/anime/jjk-banner.jpg',
    cover: 'assets/anime/jjk-cover.jpg',
  },
  {
    rank: '#2',
    title: 'Solo Leveling',
    meta: '★ 8.8 • Dark Fantasy',
    banner: 'assets/anime/solo-banner.jpg',
    cover: 'assets/anime/solo-cover.jpg',
  },
  {
    rank: '#3',
    title: 'One Piece',
    meta: '★ 8.9 • Adventure',
    banner: 'assets/anime/onepiece-banner.jpg',
    cover: 'assets/anime/onepiece-cover.jpg',
  },
  {
    rank: '#4',
    title: 'Bleach: TYBW',
    meta: '★ 9.0 • Supernatural',
    banner: 'assets/anime/bleach-banner.jpg',
    cover: 'assets/anime/bleach-cover.jpg',
  },
  {
    rank: '#5',
    title: 'Demon Slayer',
    meta: '★ 8.6 • Ufotable 1080p',
    banner: 'assets/anime/demonslayer-banner.jpg',
    cover: 'assets/anime/demonslayer-cover.jpg',
  },
  {
    rank: '#6',
    title: 'Attack on Titan',
    meta: '★ 9.1 • Complete Series',
    banner: 'assets/anime/aot-banner.jpg',
    cover: 'assets/anime/aot-cover.jpg',
  },
  {
    rank: '#7',
    title: 'Frieren: Beyond Journey',
    meta: '★ 9.3 • Top Rated #1',
    banner: 'assets/anime/frieren-banner.jpg',
    cover: 'assets/anime/frieren-cover.jpg',
  },
  {
    rank: '#8',
    title: 'Chainsaw Man',
    meta: '★ 8.6 • MAPPA 1080p',
    banner: 'assets/anime/csm-banner.jpg',
    cover: 'assets/anime/csm-cover.jpg',
  },
  {
    rank: '#9',
    title: 'Hunter x Hunter',
    meta: '★ 9.0 • 148 Episodes',
    banner: 'assets/anime/hxh-banner.jpg',
    cover: 'assets/anime/hxh-cover.jpg',
  },
  {
    rank: '#10',
    title: 'One-Punch Man',
    meta: '★ 8.5 • Action Comedy',
    banner: 'assets/anime/opm-banner.jpg',
    cover: 'assets/anime/opm-cover.jpg',
  },
  {
    rank: '#11',
    title: 'FMA: Brotherhood',
    meta: '★ 9.2 • Classic Masterpiece',
    banner: 'assets/anime/fmab-banner.jpg',
    cover: 'assets/anime/fmab-cover.jpg',
  },
  {
    rank: '#12',
    title: 'Death Note',
    meta: '★ 8.9 • Psychological Thriller',
    banner: 'assets/anime/deathnote-banner.jpg',
    cover: 'assets/anime/deathnote-cover.jpg',
  },
];

let topAnimeCursor = 0;
let activeBgLayer = 'A';
let topAnimeTimer = null;
let isTrendingHovered = false;

function initTopAnimeShowcase() {
  const grid = document.getElementById('trendingGrid');
  if (!grid) return;

  renderTopAnimeView(0, false);

  // Pause auto-rotation while cursor inspects a panel
  grid.addEventListener('mouseenter', () => {
    isTrendingHovered = true;
    const fill = document.getElementById('heroTimerFill');
    if (fill) fill.classList.add('paused');
  });
  grid.addEventListener('mouseleave', () => {
    isTrendingHovered = false;
    const fill = document.getElementById('heroTimerFill');
    if (fill) fill.classList.remove('paused');
  });

  startTopAnimeTimer();
}

function startTopAnimeTimer() {
  if (topAnimeTimer) clearInterval(topAnimeTimer);
  topAnimeTimer = setInterval(() => {
    if (isTrendingHovered || document.hidden) return;
    renderTopAnimeView((topAnimeCursor + 1) % TOP_ANIME_ROSTER.length, true);
  }, 4000);
}

function restartTimerAnimation() {
  const fill = document.getElementById('heroTimerFill');
  if (!fill) return;
  fill.style.animation = 'none';
  void fill.offsetWidth; // trigger reflow to restart 4s bar from 0%
  fill.style.animation = 'animeCycleProgress 4s linear infinite';
  if (isTrendingHovered) fill.classList.add('paused');
}

function renderTopAnimeView(cursorIdx, animateGrid = true) {
  topAnimeCursor = ((cursorIdx % TOP_ANIME_ROSTER.length) + TOP_ANIME_ROSTER.length) % TOP_ANIME_ROSTER.length;
  const featured = TOP_ANIME_ROSTER[topAnimeCursor];

  // Crossfade dual full-bleed Hero backdrop layers
  const layerA = document.getElementById('heroBgLayerA');
  const layerB = document.getElementById('heroBgLayerB');
  if (layerA && layerB) {
    const incoming = activeBgLayer === 'A' ? layerB : layerA;
    const outgoing = activeBgLayer === 'A' ? layerA : layerB;
    incoming.style.backgroundImage = `url('${featured.banner}')`;
    incoming.classList.add('is-active');
    outgoing.classList.remove('is-active');
    activeBgLayer = activeBgLayer === 'A' ? 'B' : 'A';
  }

  // Update floating spotlight telemetry badge
  const rankEl = document.getElementById('heroSpotlightRank');
  const nameEl = document.getElementById('heroSpotlightName');
  const subEl = document.getElementById('heroSpotlightSub');
  if (rankEl) rankEl.textContent = `${featured.rank} • Trending Preview`;
  if (nameEl) nameEl.textContent = featured.title;
  if (subEl) subEl.textContent = `${featured.meta} • Next in 4s`;
  restartTimerAnimation();

  // Render 6 sliding preview panels advancing across top anime every 4s
  const grid = document.getElementById('trendingGrid');
  if (!grid) return;

  const paintCards = () => {
    let html = '';
    for (let slot = 0; slot < 6; slot++) {
      const idx = (topAnimeCursor + slot) % TOP_ANIME_ROSTER.length;
      const item = TOP_ANIME_ROSTER[idx];
      const spotlightCls = slot === 0 ? ' is-spotlight' : '';
      html += `
        <article class="anime-preview-card${spotlightCls}" onclick="selectTopAnime(${idx})" title="Preview ${item.title}">
          <span class="anime-preview-rank">${item.rank}</span>
          <img src="${item.cover}" alt="${item.title}" loading="eager">
          <div class="anime-preview-caption">
            <div class="anime-preview-title">${item.title}</div>
            <div class="anime-preview-meta">${item.meta}</div>
          </div>
        </article>`;
    }
    grid.innerHTML = html;
  };

  if (animateGrid) {
    grid.classList.add('is-switching');
    setTimeout(() => {
      paintCards();
      grid.classList.remove('is-switching');
    }, 150);
  } else {
    paintCards();
  }
}

function selectTopAnime(idx) {
  renderTopAnimeView(idx, true);
  startTopAnimeTimer();
}

function cycleTrendingBatch() {
  renderTopAnimeView((topAnimeCursor + 6) % TOP_ANIME_ROSTER.length, true);
  startTopAnimeTimer();
}

window.selectTopAnime = selectTopAnime;
window.cycleTrendingBatch = cycleTrendingBatch;
window.activateCinemaHotspot = activateCinemaHotspot;

/* =========================================================
   22. SMOOTH NAVBAR SCROLL SPY
   ========================================================= */
function initNavbarScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  if (!navLinks.length) return;

  const sections = navLinks
    .map(link => {
      const id = (link.getAttribute('href') || '').replace('#', '');
      return { link, el: id === 'top' ? document.querySelector('.cinema-hero') : document.getElementById(id) };
    })
    .filter(item => item.el);

  const updateActive = () => {
    const scrollPos = window.scrollY + 140;
    let current = sections[0];
    for (const sec of sections) {
      if (sec.el.offsetTop <= scrollPos) {
        current = sec;
      }
    }
    navLinks.forEach(l => l.classList.toggle('active', current && l === current.link));
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}
