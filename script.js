/* ==========================================================================
    PREMIUM WEB APPLICATION CORE ARCHITECTURE & ADVANCED ENGINE
   ========================================================================== */

/**
 * Global Application Namespace & State Management
 * Handles active states, performance metrics, and global event dispatching.
 */
const PremiumAppEngine = {
    version: "2.4.1",
    author: "Premium Dev",
    isInitialized: false,
    debugMode: false,
    
    // Core Application State Store
    state: {
        theme: "light",
        audio: {
            isPlaying: false,
            currentTrackIndex: 0,
            volume: 0.8,
            isMuted: false,
            playbackRate: 1.0,
            loopEnabled: true,
            shuffleEnabled: false,
            history: []
        },
        gallery: {
            currentActiveIndex: 0,
            isLightboxOpen: false,
            zoomLevel: 1.0,
            filterMode: "all",
            totalImages: 0
        },
        notes: {
            items: [],
            maxCharacters: 500,
            autoSaveInterval: 5000
        },
        analytics: {
            totalClicks: 0,
            sessionStartTime: null,
            interactionsTracked: 0
        }
    },

    // Central Log Pipeline for System Debugging
    log: function(message, type = "info") {
        if (!this.debugMode && type === "debug") return;
        const timestamp = new Date().toISOString().slice(11, 19);
        const prefix = `[PremiumEngine][${timestamp}][${type.toUpperCase()}]`;
        
        switch(type) {
            case "error": console.error(`${prefix} ${message}`); break;
            case "warn": console.warn(`${prefix} ${message}`); break;
            case "success": console.log(`%c${prefix} ${message}`, "color: #2ecc71; font-weight: bold;"); break;
            default: console.log(`%c${prefix} ${message}`, "color: #3498db;");
        }
    }
};

// Standard Core Environment Bootloader
document.addEventListener("DOMContentLoaded", () => {
    try {
        PremiumAppEngine.state.analytics.sessionStartTime = Date.now();
        PremiumAppEngine.log("Bootloader initiated. Loading essential core sub-systems...", "info");
        
        // Parallel Core Engines Initialization Trigger
        CoreDOMSanitizer.init();
        AmbientParticleEngine.init();
        LuxuryThemeController.init();
        AdvancedScrollManager.init();
        
        PremiumAppEngine.isInitialized = true;
        PremiumAppEngine.log("Core Sub-systems (Part 1) successfully mounted.", "success");
    } catch (criticalError) {
        PremiumAppEngine.log(`Critical Engine Failure during boot sequence: ${criticalError.message}`, "error");
    }
});

/* ----------------------------------------------------------------------
   🛡️ DOM SANITIZATION & SECURITY UTILITY UTILS
   ---------------------------------------------------------------------- */
const CoreDOMSanitizer = {
    init: function() {
        PremiumAppEngine.log("Security Sanitizer Module injection successful.", "success");
    },
    escapeHTML: function(unsafeString) {
        if (typeof unsafeString !== 'string') return '';
        return unsafeString
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;")
            .replace(/\//g, "&#x2F;");
    },
    generateUUID: function() {
        return 'ui-xxxxxx-4xxx-yxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
};

/* ----------------------------------------------------------------------
   🌸 1. HIGH-PERFORMANCE FLOATING AMBIENT PARTICLES ENGINE
   ---------------------------------------------------------------------- */
const AmbientParticleEngine = {
    canvasWrapper: null,
    particleSymbols: ["❤", "✨", "🌸", "⭐", "🔮", "🍃"],
    activeParticles: [],
    config: {
        density: 35,
        minSize: 12,
        maxSize: 28,
        minDuration: 8,
        maxDuration: 18,
        maxSafeLimit: 60
    },

    init: function() {
        this.canvasWrapper = document.querySelector(".background-canvas-wrapper");
        if (!this.canvasWrapper) {
            PremiumAppEngine.log("Particle Engine aborted: '.background-canvas-wrapper' context missing.", "warn");
            return;
        }
        this.clearExistingParticles();
        this.generateParticleMatrix();
        this.bindResizeObserver();
    },

    clearExistingParticles: function() {
        if (this.canvasWrapper) {
            this.canvasWrapper.innerHTML = "";
            this.activeParticles = [];
        }
    },

    generateParticleMatrix: function() {
        PremiumAppEngine.log(`Generating active particle cluster matrix (Density: ${this.config.density})...`, "debug");
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < this.config.density; i++) {
            const particleNode = this.createSingleParticleNode();
            fragment.appendChild(particleNode);
            this.activeParticles.push(particleNode);
        }

        this.canvasWrapper.appendChild(fragment);
    },

    createSingleParticleNode: function() {
        const node = document.createElement("div");
        node.className = "floating-heart-particle";
        node.setAttribute("data-uuid", CoreDOMSanitizer.generateUUID());
        
        // Random Mathematical Variances Allocation
        const randomSymbol = this.particleSymbols[Math.floor(Math.random() * this.particleSymbols.length)];
        const viewportX = Math.random() * 100;
        const fontSize = Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize;
        const animationDuration = Math.random() * (this.config.maxDuration - this.config.minDuration) + this.config.minDuration;
        const animationDelay = Math.random() * 10;
        const randomBlurOpacity = Math.random() * (0.45 - 0.12) + 0.12;

        // Apply Optimized Styles Properties
        node.innerText = randomSymbol;
        node.style.left = `${viewportX}vw`;
        node.style.fontSize = `${fontSize}px`;
        node.style.animationDuration = `${animationDuration}s`;
        node.style.animationDelay = `-${animationDelay}s`;
        node.style.opacity = randomBlurOpacity;
        
        // 3D Perspective Depth Simulation
        if (fontSize > 22) {
            node.style.filter = "blur(0.5px)";
            node.style.zIndex = "2";
        } else {
            node.style.filter = "blur(0px)";
            node.style.zIndex = "1";
        }

        return node;
    },

    bindResizeObserver: function() {
        let resizeDebounceTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeDebounceTimer);
            resizeDebounceTimer = setTimeout(() => {
                PremiumAppEngine.log("Viewport reconfiguration detected. Re-calibrating particle systems...", "debug");
                this.init();
            }, 400);
        });
    }
};

/* ----------------------------------------------------------------------
   🌓 2. LUXURY PREMIUM THEME CONFIGURATION CONTROLLER
   ---------------------------------------------------------------------- */
const LuxuryThemeController = {
    bodyElement: null,
    themeToggleBtn: null,
    storageKey: "premium-app-theme",

    init: function() {
        this.bodyElement = document.body;
        this.themeToggleBtn = document.querySelector(".premium-switch-btn");
        
        if (!this.themeToggleBtn) {
            PremiumAppEngine.log("Theme Controller bound partially: Trigger elements absent.", "warn");
            return;
        }

        this.evaluateTargetThemeConfiguration();
        this.registerInteractions();
    },

    evaluateTargetThemeConfiguration: function() {
        const cachedThemeSetting = localStorage.getItem(this.storageKey);
        const userSystemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        PremiumAppEngine.log(`Evaluating local storage theme tokens. Found: ${cachedThemeSetting}`, "debug");

        if (cachedThemeSetting === "dark" || (!cachedThemeSetting && userSystemPrefersDark)) {
            this.applyDarkThemeMatrix();
        } else {
            this.applyLightThemeMatrix();
        }
    },

    applyDarkThemeMatrix: function() {
        if (!this.bodyElement) return;
        this.bodyElement.classList.add("dark");
        PremiumAppEngine.state.theme = "dark";
        this.updateToggleButtonUI("dark");
    },

    applyLightThemeMatrix: function() {
        if (!this.bodyElement) return;
        this.bodyElement.classList.remove("dark");
        PremiumAppEngine.state.theme = "light";
        this.updateToggleButtonUI("light");
    },

    updateToggleButtonUI: function(activeMode) {
        if (!this.themeToggleBtn) return;
        const internalIcon = this.themeToggleBtn.querySelector("i");
        if (internalIcon) {
            if (activeMode === "dark") {
                internalIcon.className = "fas fa-moon";
                this.themeToggleBtn.setAttribute("aria-label", "Switch to Light Mode");
            } else {
                internalIcon.className = "fas fa-sun";
                this.themeToggleBtn.setAttribute("aria-label", "Switch to Dark Mode");
            }
        }
    },

    registerInteractions: function() {
        this.themeToggleBtn.addEventListener("click", (event) => {
            event.preventDefault();
            PremiumAppEngine.state.analytics.totalClicks++;
            
            if (this.bodyElement.classList.contains("dark")) {
                this.applyLightThemeMatrix();
                localStorage.setItem(this.storageKey, "light");
                window.showToastNotification("Switched to LIGHT MODE theme interface ✨");
            } else {
                this.applyDarkThemeMatrix();
                localStorage.setItem(this.storageKey, "dark");
                window.showToastNotification("Switched to PREMIUM DARK theme interface 🌓");
            }
        });
    }
};

/* ----------------------------------------------------------------------
   🚀 3. SCROLL PERFORMANCE MANAGER & NAVIGATION HIGH-LIGHTER
   ---------------------------------------------------------------------- */
const AdvancedScrollManager = {
    scrollTopBtn: null,
    heroDownIndicator: null,
    navigationBar: null,
    navigationLinks: [],
    viewableSections: [],
    isScrollingActive: false,

    init: function() {
        this.scrollTopBtn = document.querySelector(".scroll-top");
        this.heroDownIndicator = document.querySelector(".scroll-indicator-downward");
        this.navigationBar = document.querySelector(".main-navigation-bar");
        this.navigationLinks = document.querySelectorAll(".main-navigation-bar a");
        this.viewableSections = document.querySelectorAll("section[id], div[data-scroll-destination]");

        this.setupInitialState();
        this.attachScrollPipelines();
    },

    setupInitialState: function() {
        if (this.scrollTopBtn) {
            this.scrollTopBtn.style.display = "none";
            this.scrollTopBtn.style.opacity = "0";
            this.scrollTopBtn.style.transition = "opacity 0.35s ease, transform 0.3s ease";
        }
    },

    attachScrollPipelines: function() {
        // High Performance Throttled Wheel Event Loop
        window.addEventListener("scroll", () => {
            if (!this.isScrollingActive) {
                window.requestAnimationFrame(() => {
                    this.executeScrollCalculations();
                    this.isScrollingActive = false;
                });
                this.isScrollingActive = true;
            }
        }, { passive: true });

        // Event Trigger: Smooth Back To Top Scroll
        if (this.scrollTopBtn) {
            this.scrollTopBtn.addEventListener("click", (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        // Event Trigger: Downward Bounce Hero Chevron Anchor Interceptor
        if (this.heroDownIndicator) {
            this.heroDownIndicator.addEventListener("click", (e) => {
                e.preventDefault();
                const landingTarget = document.querySelector(".quick-menu, #main-content-zone");
                if (landingTarget) {
                    landingTarget.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
        }
    },

    executeScrollCalculations: function() {
        const topOffsetPosition = window.scrollY;
        
        // Context 1: Control Back To Top Button State Realtime Visibility
        if (this.scrollTopBtn) {
            if (topOffsetPosition > 450) {
                if (this.scrollTopBtn.style.display === "none") {
                    this.scrollTopBtn.style.display = "flex";
                }
                setTimeout(() => this.scrollTopBtn.style.opacity = "1", 10);
            } else {
                this.scrollTopBtn.style.opacity = "0";
                setTimeout(() => {
                    if (this.scrollTopBtn.style.opacity === "0") this.scrollTopBtn.style.display = "none";
                }, 350);
            }
        }

        // Context 2: Sticky Header Box Shadow Dynamic Transformation
        if (this.navigationBar) {
            if (topOffsetPosition > 60) {
                this.navigationBar.classList.add("nav-scrolled-active");
            } else {
                this.navigationBar.classList.remove("nav-scrolled-active");
            }
        }

        // Context 3: Active Menu Hyperlink Synchronization Engine
        this.synchronizeActiveNavigationLinks(topOffsetPosition);
    },

    synchronizeActiveNavigationLinks: function(currentScrollPosition) {
        const verticalBufferOffset = 140; // Safe-space boundary clearance
        
        this.viewableSections.forEach(section => {
            const height = section.offsetHeight;
            const topBoundary = section.offsetTop - verticalBufferOffset;
            const sectionIdentifier = section.getAttribute("id") || section.getAttribute("data-scroll-destination");

            if (currentScrollPosition >= topBoundary && currentScrollPosition < topBoundary + height) {
                this.navigationLinks.forEach(hyperlink => {
                    hyperlink.classList.remove("active");
                    const targetHrefToken = hyperlink.getAttribute("href");
                    if (targetHrefToken === `#${sectionIdentifier}`) {
                        hyperlink.classList.add("active");
                    }
                });
            }
        });
    }
};


/* ==========================================================================
   🖼️ 4. ULTRA-CLEAN IMAGES LIGHTBOX & GALLERY MATRIX ENGINE
   ========================================================================== */
const LuxuryGalleryManager = {
    galleryContainers: [],
    lightboxModal: null,
    lightboxImage: null,
    lightboxCloseBtn: null,
    lightboxCaption: null,
    zoomInBtn: null,
    zoomOutBtn: null,
    prevPhotoBtn: null,
    nextPhotoBtn: null,

    init: function() {
        this.galleryContainers = document.querySelectorAll(".photo, .gallery-item-card");
        if (this.galleryContainers.length === 0) {
            PremiumAppEngine.log("Gallery Manager partially suspended: No valid photo elements found.", "warn");
            return;
        }

        PremiumAppEngine.state.gallery.totalImages = this.galleryContainers.length;
        this.injectDynamicLightboxMarkup();
        this.registerGalleryTriggers();
    },

    injectDynamicLightboxMarkup: function() {
        // Prevent duplicate generation loops
        if (document.querySelector(".premium-lightbox-overlay")) return;

        this.lightboxModal = document.createElement("div");
        this.lightboxModal.className = "premium-lightbox-overlay";
        this.lightboxModal.setAttribute("role", "dialog");
        this.lightboxModal.setAttribute("aria-hidden", "true");
        
        this.lightboxModal.innerHTML = `
            <div class="lightbox-master-container">
                <div class="lightbox-top-actions">
                    <span class="lightbox-counter-span">0 / 0</span>
                    <button class="lightbox-action-btn zoom-in-trigger" aria-label="Zoom In"><i class="fas fa-search-plus"></i></button>
                    <button class="lightbox-action-btn zoom-out-trigger" aria-label="Zoom Out"><i class="fas fa-search-minus"></i></button>
                    <button class="lightbox-close-trigger" aria-label="Close Lightbox">&times;</button>
                </div>
                <div class="lightbox-viewport-wrapper">
                    <button class="gallery-nav-arrow arrow-left-trigger" aria-label="Previous Photo"><i class="fas fa-chevron-left"></i></button>
                    <div class="lightbox-image-stage">
                        <img src="" alt="Premium Visual Content" class="main-lightbox-render-img">
                    </div>
                    <button class="gallery-nav-arrow arrow-right-trigger" aria-label="Next Photo"><i class="fas fa-chevron-right"></i></button>
                </div>
                <div class="lightbox-bottom-caption">
                    <p class="lightbox-caption-text">Premium Asset Preview</p>
                </div>
            </div>
        `;

        document.body.appendChild(this.lightboxModal);
        
        // Target structural elements reference points
        this.lightboxImage = this.lightboxModal.querySelector(".main-lightbox-render-img");
        this.lightboxCloseBtn = this.lightboxModal.querySelector(".lightbox-close-trigger");
        this.zoomInBtn = this.lightboxModal.querySelector(".zoom-in-trigger");
        this.zoomOutBtn = this.lightboxModal.querySelector(".zoom-out-trigger");
        this.prevPhotoBtn = this.lightboxModal.querySelector(".arrow-left-trigger");
        this.nextPhotoBtn = this.lightboxModal.querySelector(".arrow-right-trigger");
        this.lightboxCaption = this.lightboxModal.querySelector(".lightbox-caption-text");
    },

    registerGalleryTriggers: function() {
        this.galleryContainers.forEach((item, index) => {
            item.setAttribute("data-gallery-index", index);
            item.addEventListener("click", (e) => {
                e.preventDefault();
                PremiumAppEngine.state.gallery.currentActiveIndex = index;
                this.launchLightboxSequence(item);
            });
        });

        // Close triggers wireframes
        this.lightboxCloseBtn.addEventListener("click", () => this.terminateLightboxSequence());
        
        this.lightboxModal.addEventListener("click", (e) => {
            if (e.target === this.lightboxModal || e.target.classList.contains("lightbox-viewport-wrapper")) {
                this.terminateLightboxSequence();
            }
        });

        // Navigation controls wiring
        this.nextPhotoBtn.addEventListener("click", (e) => { e.stopPropagation(); this.navigateGallerySequence(1); });
        this.prevPhotoBtn.addEventListener("click", (e) => { e.stopPropagation(); this.navigateGallerySequence(-1); });

        // Zoom processors wiring
        this.zoomInBtn.addEventListener("click", (e) => { e.stopPropagation(); this.adjustZoomLevel(0.2); });
        this.zoomOutBtn.addEventListener("click", (e) => { e.stopPropagation(); this.adjustZoomLevel(-0.2); });

        // Keyboard navigation router mapping
        document.addEventListener("keydown", (e) => {
            if (!PremiumAppEngine.state.gallery.isLightboxOpen) return;
            switch(e.key) {
                case "Escape": this.terminateLightboxSequence(); break;
                case "ArrowRight": this.navigateGallerySequence(1); break;
                case "ArrowLeft": this.navigateGallerySequence(-1); break;
            }
        });
    },

    launchLightboxSequence: function(activeDomNode) {
        try {
            const targetImageElement = activeDomNode.querySelector("img");
            if (!targetImageElement) throw new Error("Image node parsing failure inside structural grid wrapper.");

            const sourceUrl = targetImageElement.src;
            const captionContent = targetImageElement.alt || "Premium Collection Capture";

            this.lightboxImage.src = sourceUrl;
            this.lightboxCaption.innerText = captionContent;
            PremiumAppEngine.state.gallery.zoomLevel = 1.0;
            this.lightboxImage.style.transform = `scale(${PremiumAppEngine.state.gallery.zoomLevel})`;

            this.lightboxModal.classList.add("lightbox-visible-active");
            this.lightboxModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // App Layout Viewport Lockdown
            
            PremiumAppEngine.state.gallery.isLightboxOpen = true;
            this.recalculateCounterDisplay();
        } catch (error) {
            PremiumAppEngine.log(`Lightbox failure deployment: ${error.message}`, "error");
        }
    },

    navigateGallerySequence: function(directionalVector) {
        let activePointer = PremiumAppEngine.state.gallery.currentActiveIndex + directionalVector;
        const total = PremiumAppEngine.state.gallery.totalImages;

        if (activePointer >= total) activePointer = 0;
        if (activePointer < 0) activePointer = total - 1;

        PremiumAppEngine.state.gallery.currentActiveIndex = activePointer;
        const targetNode = document.querySelector(`[data-gallery-index="${activePointer}"]`);
        if (targetNode) this.launchLightboxSequence(targetNode);
    },

    adjustZoomLevel: function(scaleStep) {
        let currentScale = PremiumAppEngine.state.gallery.zoomLevel + scaleStep;
        if (currentScale < 0.8) currentScale = 0.8;
        if (currentScale > 2.6) currentScale = 2.6;

        PremiumAppEngine.state.gallery.zoomLevel = currentScale;
        this.lightboxImage.style.transform = `scale(${currentScale})`;
    },

    recalculateCounterDisplay: function() {
        const counterSpan = this.lightboxModal.querySelector(".lightbox-counter-span");
        if (counterSpan) {
            counterSpan.innerText = `${PremiumAppEngine.state.gallery.currentActiveIndex + 1} / ${PremiumAppEngine.state.gallery.totalImages}`;
        }
    },

    terminateLightboxSequence: function() {
        this.lightboxModal.classList.remove("lightbox-visible-active");
        this.lightboxModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // App Layout Viewport Release
        PremiumAppEngine.state.gallery.isLightboxOpen = false;
    }
};

/* ----------------------------------------------------------------------
   🎵 5. LUXURY NEON AUDIO PLAYBACK LOGIC & CONTROLLER ENGINE
   ---------------------------------------------------------------------- */
const LuxuryAudioEngine = {
    audioElement: null,
    playerContainer: null,
    playPauseBtn: null,
    prevTrackBtn: null,
    nextTrackBtn: null,
    progressBar: null,
    currentTimeLabel: null,
    totalDurationLabel: null,
    playlistTracks: [
        { id: 1, title: "Romantic Horizon Beats", source: "music33.mp3" },
        { id: 2, title: "Midnight Ambient Sonata", source: "music33.mp3" },
        { id: 3, title: "Premium Acoustic Harmony", source: "music33.mp3" }
    ],

    init: function() {
        this.playerContainer = document.querySelector(".premium-glass-player");
        this.playPauseBtn = document.getElementById("play");
        this.progressBar = document.getElementById("progress");
        this.currentTimeLabel = document.getElementById("current-time");
        this.totalDurationLabel = document.getElementById("duration");
        this.prevTrackBtn = document.getElementById("prev");
        this.nextTrackBtn = document.getElementById("next");

        if (!this.playPauseBtn || !this.progressBar) {
            PremiumAppEngine.log("Audio Engine terminated: Core player control layout fragments missing from DOM.", "warn");
            return;
        }

        this.instantiateAudioCore();
        this.bindPlayerEventInteractions();
    },

    instantiateAudioCore: function() {
        try {
            const currentTrackIndex = PremiumAppEngine.state.audio.currentTrackIndex;
            const targetTrack = this.playlistTracks[currentTrackIndex];
            
            this.audioElement = new Audio(targetTrack.source);
            this.audioElement.volume = PremiumAppEngine.state.audio.volume;
            this.audioElement.preload = "metadata";

            PremiumAppEngine.log(`Audio Stream instantiated for Track: ${targetTrack.title}`, "success");
        } catch (initializationFailure) {
            PremiumAppEngine.log(`Audio pipeline building failed: ${initializationFailure.message}`, "error");
        }
    },

    bindPlayerEventInteractions: function() {
        this.playPauseBtn.addEventListener("click", () => this.togglePlaybackState());

        this.audioElement.addEventListener("timeupdate", () => {
            if (!this.audioElement.duration) return;
            const progressRatio = (this.audioElement.currentTime / this.audioElement.duration) * 100;
            this.progressBar.value = progressRatio;
            
            if (this.currentTimeLabel) {
                this.currentTimeLabel.innerText = this.formatTimeMetrics(this.audioElement.currentTime);
            }
        });

        this.audioElement.addEventListener("loadedmetadata", () => {
            if (this.totalDurationLabel) {
                this.totalDurationLabel.innerText = this.formatTimeMetrics(this.audioElement.duration);
            }
        });

        this.progressBar.addEventListener("input", () => {
            const scrubTargetTime = (this.progressBar.value / 100) * this.audioElement.duration;
            this.audioElement.currentTime = scrubTargetTime;
        });

        this.audioElement.addEventListener("ended", () => {
            PremiumAppEngine.log("Current stream trajectory completed. Router pushing forward.", "debug");
            this.executeTrackTransition(1);
        });

        if (this.nextTrackBtn) this.nextTrackBtn.addEventListener("click", () => this.executeTrackTransition(1));
        if (this.prevTrackBtn) this.prevTrackBtn.addEventListener("click", () => this.executeTrackTransition(-1));
    },

    togglePlaybackState: function() {
        if (PremiumAppEngine.state.audio.isPlaying) {
            this.audioElement.pause();
            PremiumAppEngine.state.audio.isPlaying = false;
            this.playerContainer.classList.remove("playing");
            this.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            this.audioElement.play().catch(e => PremiumAppEngine.log(`Interaction block bypass active: ${e.message}`, "debug"));
            PremiumAppEngine.state.audio.isPlaying = true;
            this.playerContainer.classList.add("playing");
            this.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            window.showToastNotification(`Playing: ${this.playlistTracks[PremiumAppEngine.state.audio.currentTrackIndex].title} 🎵`);
        }
    },

    executeTrackTransition: function(directionVector) {
        const wasPlaying = PremiumAppEngine.state.audio.isPlaying;
        this.audioElement.pause();

        let indexPointer = PremiumAppEngine.state.audio.currentTrackIndex + directionVector;
        if (indexPointer >= this.playlistTracks.length) indexPointer = 0;
        if (indexPointer < 0) indexPointer = this.playlistTracks.length - 1;

        PremiumAppEngine.state.audio.currentTrackIndex = indexPointer;
        this.audioElement.src = this.playlistTracks[indexPointer].source;
        this.audioElement.load();

        if (wasPlaying) {
            PremiumAppEngine.state.audio.isPlaying = false;
            this.togglePlaybackState();
        } else {
            const trackNameDisplay = this.playlistTracks[indexPointer].title;
            window.showToastNotification(`Loaded: ${trackNameDisplay}`);
        }
    },

    formatTimeMetrics: function(totalSeconds) {
        if (isNaN(totalSeconds)) return "0:00";
        const totalMinutes = Math.floor(totalSeconds / 60);
        const remainingSeconds = Math.floor(totalSeconds % 60);
        return `${totalMinutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
    }
};

/* ----------------------------------------------------------------------
   💌 6. INTERACTIVE MODAL ENVELOPE LETTER REVEAL CORE SYSTEM
   ---------------------------------------------------------------------- */
const LuxuryEnvelopeManager = {
    envelopeWrapper: null,
    actionOpenBtn: null,
    letterModalContainer: null,
    actionCloseBtn: null,
    modalPaperBody: null,

    init: function() {
        this.envelopeWrapper = document.querySelector(".envelope");
        this.actionOpenBtn = document.querySelector(".open-btn");
        this.letterModalContainer = document.querySelector(".letter-modal");
        this.actionCloseBtn = document.querySelector(".close-letter");
        this.modalPaperBody = document.querySelector(".letter-content-box");

        if (!this.envelopeWrapper || !this.letterModalContainer) {
            PremiumAppEngine.log("Envelope Engine paused: Critical letter elements absent from active template view.", "warn");
            return;
        }

        this.configureInterfaceHooks();
    },

    configureInterfaceHooks: function() {
        const deploySequence = (e) => {
            e.preventDefault();
            this.executeEnvelopeOpeningSequence();
        };

        const retractSequence = (e) => {
            e.preventDefault();
            this.executeEnvelopeClosingSequence();
        };

        this.envelopeWrapper.addEventListener("click", deploySequence);
        if (this.actionOpenBtn) this.actionOpenBtn.addEventListener("click", deploySequence);
        if (this.actionCloseBtn) this.actionCloseBtn.addEventListener("click", retractSequence);

        this.letterModalContainer.addEventListener("click", (e) => {
            if (e.target === this.letterModalContainer) {
                this.executeEnvelopeClosingSequence();
            }
        });
    },

    executeEnvelopeOpeningSequence: function() {
        this.envelopeWrapper.classList.add("envelope-disassembled-state");
        window.showToastNotification("Opening your premium custom envelope document... 💌");

        setTimeout(() => {
            this.letterModalContainer.classList.add("show");
            if (this.modalPaperBody) {
                this.modalPaperBody.classList.add("paper-reveal-active");
            }
            document.body.style.overflow = "hidden"; // Main thread UI Layout Lock
        }, 550);
    },

    executeEnvelopeClosingSequence: function() {
        this.letterModalContainer.classList.remove("show");
        if (this.modalPaperBody) {
            this.modalPaperBody.classList.remove("paper-reveal-active");
        }
        document.body.style.overflow = ""; // Main thread UI Layout Release
        
        setTimeout(() => {
            this.envelopeWrapper.classList.remove("envelope-disassembled-state");
        }, 400);
    }
};

// Injection of Part 2 systems inside standard boot lifecycle
document.addEventListener("DOMContentLoaded", () => {
    if (PremiumAppEngine) {
        LuxuryGalleryManager.init();
        LuxuryAudioEngine.init();
        LuxuryEnvelopeManager.init();
        PremiumAppEngine.log("Core Framework Extension (Part 2) initialized successfully.", "success");
    }
});

/* ==========================================================================
   🎁 7. 3D SHAKING SURPRISE BOX & DYNAMIC GRID REVEAL ENGINE
   ========================================================================== */
const LuxuryGiftBoxEngine = {
    giftBoxTrigger: null,
    hiddenRevealZone: null,
    confettiContainer: null,
    isBoxOpened: false,

    init: function() {
        this.giftBoxTrigger = document.querySelector(".gift-box-wrapper");
        this.hiddenRevealZone = document.querySelector(".romantic-gallery-reveal");
        this.confettiContainer = document.querySelector(".confetti-canvas-overlay");

        if (!this.giftBoxTrigger || !this.hiddenRevealZone) {
            PremiumAppEngine.log("Gift Box System inactive: Selector structural classes not found.", "warn");
            return;
        }

        this.registerGiftInteractions();
    },

    registerGiftInteractions: function() {
        this.giftBoxTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            if (this.isBoxOpened) return;

            PremiumAppEngine.state.analytics.totalClicks++;
            this.executeSurpriseRevealSequence();
        });
    },

    executeSurpriseRevealSequence: function() {
        this.isBoxOpened = true;
        this.giftBoxTrigger.classList.add("gift-box-detonating-shake");
        window.showToastNotification("✨ Dynamic Core: Shaking your secret gift box container... ✨");

        // CSS Transition Interval Lock
        setTimeout(() => {
            this.giftBoxTrigger.classList.remove("gift-box-detonating-shake");
            this.giftBoxTrigger.classList.add("gift-box-completely-open");
            
            window.showToastNotification("🎉 CONGRATULATIONS! Premium Media Grid Unlocked Successfully.");
            this.fireSimulatedConfettiBurst();
            this.transitionViewports();
        }, 950);
    },

    transitionViewports: function() {
        setTimeout(() => {
            // Fade out Gift Box container
            this.giftBoxTrigger.style.opacity = "0";
            this.giftBoxTrigger.style.transform = "scale(0.8) translateY(-30px)";
            this.giftBoxTrigger.style.transition = "all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)";

            setTimeout(() => {
                this.giftBoxTrigger.style.display = "none";
                
                // Mounting hidden content grid safely
                this.hiddenRevealZone.style.display = "block";
                this.hiddenRevealZone.offsetHeight; // Force DOM layout reflow calculation
                this.hiddenRevealZone.classList.add("show");
                
                PremiumAppEngine.log("Surprise layout viewports cross-faded successfully.", "success");
            }, 600);
        }, 400);
    },

    fireSimulatedConfettiBurst: function() {
        PremiumAppEngine.log("Confetti simulation particles engine fired to active overlay.", "debug");
        if (!this.confettiContainer) return;

        this.confettiContainer.classList.add("active-raining");
        setTimeout(() => {
            this.confettiContainer.classList.remove("active-raining");
        }, 6000); // Clear track memory after 6 seconds boundary limit
    }
};

/* ----------------------------------------------------------------------
   🗒️ 8. LOCALSTORAGE PERSISTENT WORKSPACE NOTES FEED STORAGE
   ---------------------------------------------------------------------- */
const LuxuryNotesFeedManager = {
    notesFormElement: null,
    feedDisplayTarget: null,
    storageKeyToken: "app-persistent-notes-v2",

    init: function() {
        this.notesFormElement = document.querySelector(".notes-form");
        this.feedDisplayTarget = document.querySelector(".notes-feed-display");

        if (!this.notesFormElement || !this.feedDisplayTarget) {
            PremiumAppEngine.log("Notes Engine offline: Form entry nodes not discovered.", "warn");
            return;
        }

        this.extractLocalCacheStore();
        this.registerFormPipelines();
    },

    extractLocalCacheStore: function() {
        try {
            const dynamicCache = localStorage.getItem(this.storageKeyToken);
            if (dynamicCache) {
                PremiumAppEngine.state.notes.items = JSON.parse(dynamicCache);
            } else {
                // Instantiating standard initial state records setup
                PremiumAppEngine.state.notes.items = [
                    { id: "init-1", author: "Cloud Server Admin", content: "Welcome to your active memory wall feed! Notes stored safely here stay forever.", created: Date.now() }
                ];
                this.updateLocalCacheStore();
            }
            this.renderNotesUIWorkspace();
        } catch (jsonExtractionFault) {
            PremiumAppEngine.log(`Cache allocation malfunction: ${jsonExtractionFault.message}`, "error");
            PremiumAppEngine.state.notes.items = [];
        }
    },

    updateLocalCacheStore: function() {
        localStorage.setItem(this.storageKeyToken, JSON.stringify(PremiumAppEngine.state.notes.items));
    },

    registerFormPipelines: function() {
        this.notesFormElement.addEventListener("submit", (event) => {
            event.preventDefault();
            
            const authorInput = this.notesFormElement.querySelector(".input-premium");
            const contentInput = this.notesFormElement.querySelector(".textarea-premium");

            if (!authorInput || !contentInput) return;

            const structuredAuthorName = authorInput.value.trim();
            const structuredContentMessage = contentInput.value.trim();

            // Strict Field Integrity Validations Checking
            if (structuredAuthorName.length < 2 || structuredContentMessage.length < 5) {
                window.showToastNotification("⚠️ Input Verification Denied: Content length too short!");
                return;
            }

            if (structuredContentMessage.length > PremiumAppEngine.state.notes.maxCharacters) {
                window.showToastNotification("⚠️ Input Limit Breached: Max characters constraint active.");
                return;
            }

            // Sanitizing Inputs against Cross-Site Scripting Injection Attacks
            const securedAuthor = CoreDOMSanitizer.escapeHTML(structuredAuthorName);
            const securedContent = CoreDOMSanitizer.escapeHTML(structuredContentMessage);

            const newNotePayload = {
                id: CoreDOMSanitizer.generateUUID(),
                author: securedAuthor,
                content: securedContent,
                created: Date.now()
            };

            PremiumAppEngine.state.notes.items.unshift(newNotePayload);
            this.updateLocalCacheStore();
            
            this.renderNotesUIWorkspace();
            this.notesFormElement.reset();
            
            window.showToastNotification("📝 Custom memory card successfully written to storage pipeline!");
        });
    },

    renderNotesUIWorkspace: function() {
        this.feedDisplayTarget.innerHTML = "";
        
        if (PremiumAppEngine.state.notes.items.length === 0) {
            this.feedDisplayTarget.innerHTML = `<div class="empty-feed-placeholder"><p>No custom memories found in active segment.</p></div>`;
            return;
        }

        const compositeFragment = document.createDocumentFragment();

        PremiumAppEngine.state.notes.items.forEach(note => {
            const cardNode = document.createElement("div");
            cardNode.className = "note-feed-card element-fade-in-bounce";
            cardNode.setAttribute("data-note-id", note.id);

            const formattedTime = new Date(note.created).toLocaleDateString(undefined, {
                month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit'
            });

            cardNode.innerHTML = `
                <div class="badge-note"><i class="fas fa-thumbtack"></i></div>
                <div class="note-card-meta-header">
                    <h4 class="note-author-title">${note.author}</h4>
                    <span class="note-timestamp-label">${formattedTime}</span>
                </div>
                <p class="note-content-body-paragraph">${note.content}</p>
                <button class="note-delete-btn-trigger" aria-label="Delete Note" onclick="LuxuryNotesFeedManager.purgeSpecificNote('${note.id}')">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;

            compositeFragment.appendChild(cardNode);
        });

        this.feedDisplayTarget.appendChild(compositeFragment);
    },

    purgeSpecificNote: function(targetUUID) {
        PremiumAppEngine.state.notes.items = PremiumAppEngine.state.notes.items.filter(item => item.id !== targetUUID);
        this.updateLocalCacheStore();
        this.renderNotesUIWorkspace();
        window.showToastNotification("🗑️ Memory record removed from application cache successfully.");
    }
};

/* ----------------------------------------------------------------------
   🧬 9. NESTED INTERFACES COMPONENTS ENGINE (TABS & ACCORDIONS)
   ---------------------------------------------------------------------- */
const LuxuryLayoutComponentsEngine = {
    tabSelectors: [],
    tabPanels: [],
    accordionHeads: [],

    init: function() {
        this.tabSelectors = document.querySelectorAll(".tab-nav-item");
        this.tabPanels = document.querySelectorAll(".tab-pane-content");
        this.accordionHeads = document.querySelectorAll(".accordion-header-trigger");

        this.wireTabNavigationLogic();
        this.wireAccordionToggleLogic();
    },

    wireTabNavigationLogic: function() {
        this.tabSelectors.forEach(tabTrigger => {
            tabTrigger.addEventListener("click", (e) => {
                e.preventDefault();
                const destinationPaneId = tabTrigger.getAttribute("data-tab");

                this.tabSelectors.forEach(btn => btn.classList.remove("active"));
                this.tabPanels.forEach(pane => pane.classList.remove("active"));

                tabTrigger.classList.add("active");
                const targetPanelNode = document.getElementById(destinationPaneId);
                if (targetPanelNode) {
                    targetPanelNode.classList.add("active");
                    PremiumAppEngine.log(`Tab Context Workspace updated to layout element: ${destinationPaneId}`, "debug");
                }
            });
        });
    },

    wireAccordionToggleLogic: function() {
        this.accordionHeads.forEach(triggerElement => {
            triggerElement.addEventListener("click", (e) => {
                e.preventDefault();
                const accordionContainerBox = triggerElement.parentElement;
                const checkStateOpen = accordionContainerBox.classList.contains("open");

                // Layout Engine Architecture Choice: Mutex closing other sibling cards
                document.querySelectorAll(".accordion-item-box").forEach(box => {
                    box.classList.remove("open");
                });

                if (!checkStateOpen) {
                    accordionContainerBox.classList.add("open");
                }
            });
        });
    }
};

/* --------------------------------------------------------------------------
   📢 10. GLOBAL APPLICATION INTERACTION FEEDBACK METRIC (TOAST PIPELINE)
   -------------------------------------------------------------------------- */
window.showToastNotification = function(textPayload) {
    let containerOverlayNode = document.querySelector(".premium-toast-notification");

    if (!containerOverlayNode) {
        containerOverlayNode = document.createElement("div");
        containerOverlayNode.className = "premium-toast-notification";
        containerOverlayNode.setAttribute("role", "alert");
        containerOverlayNode.innerHTML = `
            <div class="toast-flex-aligner">
                <i class="fas fa-bell active-ringing-bell"></i>
                <span class="toast-message-span"></span>
            </div>
        `;
        document.body.appendChild(containerOverlayNode);
    }

    const payloadTextSpanNode = containerOverlayNode.querySelector(".toast-message-span");
    payloadTextSpanNode.innerText = textPayload;

    containerOverlayNode.classList.add("active");
    PremiumAppEngine.state.analytics.interactionsTracked++;

    // Clear background async timers before re-executing transitions
    clearTimeout(window.globalActiveToastTimerReference);
    window.globalActiveToastTimerReference = setTimeout(() => {
        containerOverlayNode.classList.remove("active");
    }, 4500);
};

/* ==========================================================================
   🏁 APPLICATION MAIN SYSTEM STARTUP INTEGRATION ROUTER
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    if (typeof PremiumAppEngine !== "undefined" && PremiumAppEngine.isInitialized === false) {
        LuxuryGiftBoxEngine.init();
        LuxuryNotesFeedManager.init();
        LuxuryLayoutComponentsEngine.init();
        
        PremiumAppEngine.log(`Premium Workspace Lifecycle Complete. Total interactions logs: [${PremiumAppEngine.state.analytics.interactionsTracked}]`, "success");
    }
});