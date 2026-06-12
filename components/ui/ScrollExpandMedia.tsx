'use client';

import {
  useEffect,
  useRef,
  useState,
  ReactNode,
  TouchEvent,
  WheelEvent,
  useCallback,
} from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';

// Crisp Heart motion tokens
const EASE_BRAND = [0.76, 0, 0.24, 1] as const;

// Hero scrollytelling frame sequence range.
// Files exist as frames 1..240; we skip the first 20 and play 21..240.
const FRAME_START = 21;
const FRAME_END = 240;

const isTouchOrMobile = () => {
  if (typeof window === 'undefined') return false;
  // Width under 1024px or coarse pointers (touch devices like tablets/mobiles)
  return window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;
};

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = 'video',
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  const reduceMotion = useReducedMotion();

  const [mounted, setMounted] = useState<boolean>(false);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const mediaFullyExpandedRef = useRef<boolean>(false);
  const touchStartYRef = useRef<number>(0);

  // Set up motion values for performance and buttery smooth animations
  const progressValue = useMotionValue(0);
  const smoothProgress = useSpring(progressValue, {
    damping: 30,
    stiffness: 150,
    mass: 1,
    restDelta: 0.001,
  });

  // Track mediaFullyExpanded in a ref to keep event listeners from recreating
  useEffect(() => {
    mediaFullyExpandedRef.current = mediaFullyExpanded;
  }, [mediaFullyExpanded]);

  // Set initial state if reduced motion is preferred
  useEffect(() => {
    if (reduceMotion) {
      progressValue.set(1);
      const timer = setTimeout(() => {
        setShowContent(true);
        setMediaFullyExpanded(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [reduceMotion, progressValue]);

  // Handle mobile check and mount status
  useEffect(() => {
    setMounted(true);
    setIsMobileState(isTouchOrMobile());

    const checkIfMobile = (): void => {
      setIsMobileState(isTouchOrMobile());
    };

    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Update showing content and release scroll lock based on smooth progress
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (reduceMotion) return;

    if (latest >= 0.999) {
      setShowContent(true);
      if (!mediaFullyExpanded) {
        setMediaFullyExpanded(true);
      }
    } else if (latest < 0.75) {
      setShowContent(false);
    }
  });

  // Scroll hijacking for the expansion phase (DESKTOP ONLY, no touch/reduced motion)
  useEffect(() => {
    if (reduceMotion || isMobileState) return;

    const handleWheel = (e: WheelEvent) => {
      const isExpanded = mediaFullyExpandedRef.current;
      const currentProgress = progressValue.get();

      if (isExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        progressValue.set(1); // Set start of collapse
        e.preventDefault();
      } else if (!isExpanded) {
        e.preventDefault();
        const scrollDelta = e.deltaY * 0.0006; // Controlled sensitivity
        const newProgress = Math.min(
          Math.max(currentProgress + scrollDelta, 0),
          1
        );
        progressValue.set(newProgress);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const startY = touchStartYRef.current;
      if (!startY) return;

      const touchY = e.touches[0].clientY;
      const deltaY = startY - touchY;
      const isExpanded = mediaFullyExpandedRef.current;
      const currentProgress = progressValue.get();

      if (isExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        progressValue.set(1);
        e.preventDefault();
      } else if (!isExpanded) {
        e.preventDefault();
        // Dynamic touch factor for mobile scrolling smoothness
        const scrollFactor = deltaY < 0 ? 0.005 : 0.003;
        const scrollDelta = deltaY * scrollFactor;
        const newProgress = Math.min(
          Math.max(currentProgress + scrollDelta, 0),
          1
        );
        progressValue.set(newProgress);
        touchStartYRef.current = touchY;
      }
    };

    const handleTouchEnd = (): void => {
      touchStartYRef.current = 0;
    };

    const handleScroll = (): void => {
      if (!mediaFullyExpandedRef.current) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('wheel', handleWheel as unknown as EventListener, {
      passive: false,
    });
    window.addEventListener('scroll', handleScroll as EventListener);
    window.addEventListener(
      'touchstart',
      handleTouchStart as unknown as EventListener,
      { passive: false }
    );
    window.addEventListener(
      'touchmove',
      handleTouchMove as unknown as EventListener,
      { passive: false }
    );
    window.addEventListener('touchend', handleTouchEnd as EventListener);

    return () => {
      window.removeEventListener(
        'wheel',
        handleWheel as unknown as EventListener
      );
      window.removeEventListener('scroll', handleScroll as EventListener);
      window.removeEventListener(
        'touchstart',
        handleTouchStart as unknown as EventListener
      );
      window.removeEventListener(
        'touchmove',
        handleTouchMove as unknown as EventListener
      );
      window.removeEventListener('touchend', handleTouchEnd as EventListener);
    };
  }, [progressValue, reduceMotion, isMobileState]);

  // Track scroll position on mobile/touch to expand media naturally (NO LOCK/HIJACK)
  useEffect(() => {
    if (!isMobileState || reduceMotion) return;

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const currentScroll = window.scrollY;
      const scrollThreshold = 400; // expand completely over 400px of scroll
      const progress = Math.min(Math.max(currentScroll / scrollThreshold, 0), 1);
      
      progressValue.set(progress);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileState, reduceMotion, progressValue]);

  // Canvas preloading and rendering logic for scrollytelling frame sequence
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);

  const getFrameUrl = (index: number) => {
    const padded = String(index).padStart(3, '0');
    return `/videos/Frames/ezgif-frame-${padded}.png`;
  };

  // Preload frames logic (DESKTOP ONLY)
  useEffect(() => {
    if (isMobileState || reduceMotion) {
      return;
    }

    let active = true;
    const loadedImages: HTMLImageElement[] = [];

    // Preload key frames first to display instantly
    const priorityIndices = [FRAME_START, 60, 120, 180, FRAME_END];

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.src = getFrameUrl(index);
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
      });
    };

    const loadAll = async () => {
      // Load priority images first
      try {
        await Promise.all(
          priorityIndices.map(async (idx) => {
            const img = await loadImage(idx);
            if (active) {
              loadedImages[idx] = img;
              setLoadedCount((prev) => prev + 1);
            }
          })
        );
      } catch (e) {
        console.error('Error loading priority frames:', e);
      }

      // Load rest of frames in batches of 15
      const batchSize = 15;
      for (let i = FRAME_START; i <= FRAME_END; i += batchSize) {
        if (!active) break;
        const batch: Promise<void>[] = [];
        for (let j = i; j < i + batchSize && j <= FRAME_END; j++) {
          if (priorityIndices.includes(j)) continue;
          const idx = j;
          batch.push(
            loadImage(idx)
              .then((img) => {
                if (active) {
                  loadedImages[idx] = img;
                  setLoadedCount((prev) => prev + 1);
                }
              })
              .catch((err) => console.warn(err))
          );
        }
        await Promise.all(batch);
      }

      if (active) {
        imagesRef.current = loadedImages;
      }
    };

    loadAll();

    return () => {
      active = false;
    };
  }, [isMobileState, reduceMotion]);

  const renderImage = useCallback((
    canvas: HTMLCanvasElement,
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement
  ) => {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  const drawCurrentFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const progressVal = smoothProgress.get();
    const frameIndex = Math.min(
      Math.max(Math.round(progressVal * (FRAME_END - FRAME_START)) + FRAME_START, FRAME_START),
      FRAME_END
    );

    const img = imagesRef.current[frameIndex];
    if (!img) {
      // Find nearest loaded frame
      let fallbackImg = null;
      for (let offset = 1; offset <= FRAME_END - FRAME_START; offset++) {
        const prev = frameIndex - offset;
        const next = frameIndex + offset;
        if (prev >= FRAME_START && imagesRef.current[prev]) {
          fallbackImg = imagesRef.current[prev];
          break;
        }
        if (next <= FRAME_END && imagesRef.current[next]) {
          fallbackImg = imagesRef.current[next];
          break;
        }
      }

      if (fallbackImg) {
        renderImage(canvas, ctx, fallbackImg);
      } else {
        // Draw poster/fallback until first frame loads
        const posterImg = new window.Image();
        posterImg.src = posterSrc || bgImageSrc;
        posterImg.onload = () => {
          renderImage(canvas, ctx, posterImg);
        };
      }
      return;
    }

    renderImage(canvas, ctx, img);
  }, [smoothProgress, posterSrc, bgImageSrc, renderImage]);

  // Redraw when progress changes
  useMotionValueEvent(smoothProgress, 'change', () => {
    drawCurrentFrame();
  });

  // Redraw when resize occurs
  useEffect(() => {
    const handleResize = () => {
      drawCurrentFrame();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawCurrentFrame]);

  // Redraw when loadedCount changes (more images load)
  useEffect(() => {
    drawCurrentFrame();
  }, [loadedCount, drawCurrentFrame]);

  // Observer to track section visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(el);
    return () => {
      observer.unobserve(el);
    };
  }, []);

  // Redraw on intersection change
  useEffect(() => {
    if (isIntersecting) {
      drawCurrentFrame();
    }
  }, [isIntersecting, drawCurrentFrame]);

  // Framer Motion transforms mapped from smoothProgress
  const bgOpacity = useTransform(smoothProgress, [0, 1], [1, 0]);
  const overlayOpacity = useTransform(smoothProgress, [0, 1], [0.5, 0.2]);

  const mediaWidth = useTransform(smoothProgress, (p) => {
    if (isMobileState && typeof window !== 'undefined') {
      const targetW = window.innerWidth * 0.92;
      return `${280 + p * (targetW - 280)}px`;
    }
    return `${300 + p * 1250}px`;
  });

  const mediaHeight = useTransform(smoothProgress, (p) => {
    if (isMobileState && typeof window !== 'undefined') {
      const targetH = window.innerHeight * 0.7;
      return `${380 + p * (targetH - 380)}px`;
    }
    return `${400 + p * 400}px`;
  });

  const translateXLeft = useTransform(smoothProgress, (p) => {
    const multiplier = isMobileState ? 120 : 150;
    return `-${p * multiplier}vw`;
  });

  const translateXRight = useTransform(smoothProgress, (p) => {
    const multiplier = isMobileState ? 120 : 150;
    return `${p * multiplier}vw`;
  });

  const contentVisible = reduceMotion ? true : showContent;

  const firstWord = title ? title.split(' ')[0] : '';
  const restOfTitle = title ? title.split(' ').slice(1).join(' ') : '';

  return (
    <div
      ref={sectionRef}
      className='bg-ch-deep transition-colors duration-700 ease-in-out overflow-x-hidden'
    >
      <section className='relative flex flex-col items-center justify-start min-h-[100dvh]'>
        <div className='relative w-full flex flex-col items-center min-h-[100dvh]'>
          <motion.div
            className='absolute inset-0 z-0 h-full'
            style={{ opacity: bgOpacity }}
          >
            <Image
              src={bgImageSrc}
              alt=''
              width={1920}
              height={1080}
              sizes='100vw'
              className='w-screen h-screen'
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
              preload
            />
            {/* Brand wash — deep green-black, matches the rest of the page */}
            <div
              className='absolute inset-0 pointer-events-none'
              style={{
                background:
                  'linear-gradient(to bottom, rgba(13,20,16,0.35) 0%, rgba(13,20,16,0.15) 40%, rgba(13,20,16,0.75) 100%)',
              }}
            />
          </motion.div>

          <div className='container mx-auto flex flex-col items-center justify-start relative z-10'>
            <div className='flex flex-col items-center justify-center w-full h-[100dvh] relative'>
              <motion.div
                className='absolute z-0 top-1/2 left-1/2 rounded-2xl'
                style={{
                  x: '-50%',
                  y: '-50%',
                  width: mediaWidth,
                  height: mediaHeight,
                  maxWidth: '95vw',
                  maxHeight: '85vh',
                  boxShadow: '0px 0px 60px rgba(13, 20, 16, 0.6)',
                }}
              >
                {!mounted ? (
                  <div className='relative w-full h-full'>
                    <Image
                      src={bgImageSrc}
                      alt={title || 'Media content'}
                      fill
                      className='w-full h-full object-cover rounded-2xl'
                    />
                  </div>
                ) : isMobileState ? (
                  <div className='relative w-full h-full pointer-events-none'>
                    <video
                      src={mediaSrc}
                      poster={posterSrc || bgImageSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className='w-full h-full object-cover rounded-2xl'
                    />
                    <motion.div
                      className='absolute inset-0 bg-ch-deep/40 rounded-2xl'
                      style={{ opacity: overlayOpacity }}
                    />
                  </div>
                ) : mediaType === 'video' ? (
                  <div className='relative w-full h-full pointer-events-none'>
                    <canvas
                      ref={canvasRef}
                      className='w-full h-full object-cover rounded-2xl'
                      style={{ display: 'block' }}
                    />
                    <div
                      className='absolute inset-0 z-10'
                      style={{ pointerEvents: 'none' }}
                    />
                    <motion.div
                      className='absolute inset-0 bg-ch-deep/40 rounded-2xl'
                      style={{ opacity: overlayOpacity }}
                    />
                  </div>
                ) : (
                  <div className='relative w-full h-full'>
                    <Image
                      src={mediaSrc}
                      alt={title || 'Media content'}
                      fill
                      className='w-full h-full object-cover rounded-2xl'
                    />

                    <motion.div
                      className='absolute inset-0 bg-ch-deep/50 rounded-2xl'
                      style={{ opacity: overlayOpacity }}
                    />
                  </div>
                )}

                <div className='flex flex-col items-center text-center relative z-10 mt-5 transition-none select-none'>
                  {date && (
                    <motion.p
                      className='font-body font-bold text-[13px] uppercase tracking-[0.25em] text-white/95 transition-all duration-300 hover:text-white hover:[text-shadow:0_0_15px_rgba(255,255,255,0.85),0_0_5px_rgba(255,255,255,0.5)] hover:scale-105 cursor-pointer'
                      style={{ x: translateXLeft }}
                    >
                      {date}
                    </motion.p>
                  )}
                  {scrollToExpand && (
                    <motion.p
                      className='font-body font-bold text-[11px] uppercase tracking-[0.25em] text-white/95 transition-all duration-300 hover:text-white hover:[text-shadow:0_0_15px_rgba(255,255,255,0.85),0_0_5px_rgba(255,255,255,0.5)] hover:scale-105 cursor-pointer'
                      style={{ x: translateXRight }}
                    >
                      {scrollToExpand}
                    </motion.p>
                  )}
                </div>
              </motion.div>

              <div
                className={`flex items-center justify-center text-center gap-2 w-full relative z-10 transition-none flex-col ${
                  textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
                }`}
              >
                <motion.h1
                  className='font-display font-light italic text-ch-cream leading-[0.9] transition-none'
                  style={{
                    fontSize: 'clamp(64px, 11vw, 168px)',
                    letterSpacing: '-0.02em',
                    x: translateXLeft,
                  }}
                >
                  {firstWord}
                </motion.h1>
                <motion.h1
                  className='font-display font-light italic text-center text-ch-cream leading-[0.9] transition-none'
                  style={{
                    fontSize: 'clamp(64px, 11vw, 168px)',
                    letterSpacing: '-0.02em',
                    x: translateXRight,
                  }}
                >
                  {restOfTitle}
                </motion.h1>
              </div>
            </div>

            <motion.section
              className='flex flex-col w-full px-8 py-10 md:px-16 lg:py-20'
              initial={{ opacity: 0 }}
              animate={{ opacity: contentVisible ? 1 : 0 }}
              transition={{ duration: 0.7, ease: EASE_BRAND }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
