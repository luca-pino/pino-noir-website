import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkle,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';

import { AudioPlayer } from '@/components/audio-player';
import { BookingForm } from '@/components/booking-form';

const instagramUrl = 'https://www.instagram.com/_pinonoir_/';
const bandcampUrl = 'https://lucapino.bandcamp.com/album/the-lafayette-sessions';

const heroSlides = [
  {
    src: '/images/hero-carousel-01.jpg',
    alt: 'Luca Pino in a rust suit posing with a guitar and rose on patterned tile',
  },
  {
    src: '/images/hero-carousel-05.jpg',
    alt: 'Luca Pino performing guitar with upright bass in black and white',
  },
  {
    src: '/images/hero-carousel-04.jpg',
    alt: 'Luca Pino performing guitar under magenta and blue stage lights',
  },
  {
    src: '/images/hero-carousel-06.jpg',
    alt: 'Luca Pino holding a guitar and a rose beside tall cacti',
  },
] as const;

type OutfitSlide = {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  transformOrigin?: string;
};

type OutfitGroup = {
  label: string;
  starColor: string;
  slides: readonly OutfitSlide[];
};

const outfitGroups: readonly OutfitGroup[] = [
  {
    label: 'Quartet',
    starColor: 'text-magenta',
    slides: [
      {
        src: '/images/pino-noir-garage.jpg',
        alt: 'Pino Noir quartet posed in front of a Los Angeles garage',
      },
      {
        src: '/images/pino-noir-quartet-live.jpg',
        alt: 'Pino Noir quartet performing live with clarinet, guitar, drums, and upright bass',
      },
      {
        src: '/images/pino-noir-band.webp',
        alt: 'Pino Noir quartet posed beside bougainvillea in Los Angeles',
        objectPosition: 'center 58%',
      },
    ],
  },
  {
    label: 'Trio',
    starColor: 'text-violet',
    slides: [
      {
        src: '/images/pino-noir-trio-new.jpg',
        alt: 'Pino Noir trio posed outdoors at night with upright bass, guitar, and accordion',
        scale: 1.15,
        transformOrigin: 'center 62%',
      },
      {
        src: '/images/pino-noir-trio-rooftop.jpg',
        alt: 'Pino Noir trio performing with violin, upright bass, and guitar on a rooftop',
      },
    ],
  },
  {
    label: 'Duo',
    starColor: 'text-magenta',
    slides: [
      {
        src: '/images/luca-hire-portrait-1.jpg',
        alt: 'Luca Pino and a vocalist posed together in vintage formalwear',
      },
      {
        src: '/images/pino-noir-duo-vocals.jpg',
        alt: 'Pino Noir guitarist and vocalist performing together in black and white',
      },
      {
        src: '/images/pino-noir-duo-live.jpg',
        alt: 'Pino Noir vocalist and guitarist performing live onstage',
      },
    ],
  },
  {
    label: 'Solo',
    starColor: 'text-violet',
    slides: [
      {
        src: '/images/luca-gold-curtain.jpg',
        alt: 'Luca Pino playing solo guitar in a white suit in front of a gold curtain',
      },
      {
        src: '/images/luca-hire-garden.jpg',
        alt: 'Luca Pino playing solo guitar in a garden',
      },
      {
        src: '/images/luca-rug.webp',
        alt: 'Luca Pino posed with a guitar and rose on patterned tile',
      },
      {
        src: '/images/luca-hire-agua-caliente.jpg',
        alt: 'Luca Pino performing solo guitar under magenta and blue stage lights',
      },
    ],
  },
];

function StarDotBand({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none absolute z-20 flex items-center justify-between ${className}`} aria-hidden="true">
      {Array.from({ length: 11 }, (_, index) => (
        index % 2 === 0
          ? <Sparkle key={index} className="size-4 fill-magenta text-magenta stroke-[1.5] sm:size-[1.15rem]" />
          : <span key={index} className="size-1.5 rotate-45 rounded-[1px] bg-violet sm:size-2" />
      ))}
    </div>
  );
}

function OutfitCarouselCard({ group }: { group: OutfitGroup }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = group.slides[slideIndex];
  const showPrevious = () => setSlideIndex((current) => (current - 1 + group.slides.length) % group.slides.length);
  const showNext = () => setSlideIndex((current) => (current + 1) % group.slides.length);

  return (
    <figure
      className="relative aspect-square overflow-hidden border border-magenta/55 bg-ink p-2 shadow-[0_24px_70px_rgb(0_0_0/42%)] sm:p-3"
      aria-roledescription="carousel"
      aria-label={`${group.label} photo carousel`}
    >
      <div className="relative h-full overflow-hidden ring-1 ring-violet/55">
        <img
          key={currentSlide.src}
          src={currentSlide.src}
          alt={currentSlide.alt}
          loading="lazy"
          className="h-full w-full animate-[hero-fade_450ms_ease-out] object-cover"
          style={{
            objectPosition: currentSlide.objectPosition ?? 'center',
            transform: currentSlide.scale ? `scale(${currentSlide.scale})` : undefined,
            transformOrigin: currentSlide.transformOrigin,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/10" />

        <figcaption className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 rounded-full border border-magenta/45 bg-ink/86 px-3 py-2 font-label text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:bottom-4 sm:left-4 sm:gap-2 sm:px-4 sm:text-[0.66rem]">
          <Sparkles className={`size-3 ${group.starColor} sm:size-3.5`} aria-hidden="true" />
          {group.label}
        </figcaption>

        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
          <button
            type="button"
            onClick={showPrevious}
            className="grid size-8 place-items-center rounded-full border border-violet/60 bg-ink/86 text-white backdrop-blur-md transition-colors hover:border-magenta hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:size-10"
            aria-label={`Show previous ${group.label.toLowerCase()} photo`}
          >
            <ArrowLeft className="size-3.5 sm:size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNext}
            className="grid size-8 place-items-center rounded-full border border-violet/60 bg-ink/86 text-white backdrop-blur-md transition-colors hover:border-magenta hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:size-10"
            aria-label={`Show next ${group.label.toLowerCase()} photo`}
          >
            <ArrowRight className="size-3.5 sm:size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2" aria-label={`Choose ${group.label.toLowerCase()} photo`}>
          {group.slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setSlideIndex(index)}
              className={`h-2 rounded-full shadow-[0_1px_6px_rgb(0_0_0/70%)] transition-all sm:h-2.5 ${index === slideIndex ? 'w-7 bg-magenta sm:w-8' : 'w-2 bg-violet/70 hover:bg-violet sm:w-2.5'}`}
              aria-label={`Show ${group.label.toLowerCase()} photo ${index + 1} of ${group.slides.length}`}
              aria-current={index === slideIndex ? 'true' : undefined}
            />
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          {group.label} photo {slideIndex + 1} of {group.slides.length}: {currentSlide.alt}
        </span>
      </div>
    </figure>
  );
}

export default function App() {
  const [heroSlide, setHeroSlide] = useState(0);
  const currentHero = heroSlides[heroSlide];
  const showPreviousHero = () => setHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  const showNextHero = () => setHeroSlide((current) => (current + 1) % heroSlides.length);
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-violet/30 bg-ink/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:h-24 sm:px-8 lg:px-12">
          <a href="#top" aria-label="Pino Noir home" className="shrink-0">
            <img
              src="/brand/pino-noir-wordmark.png"
              alt="Pino Noir"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            <a href="#top" className="nav-link">About</a>
            <a href="#about" className="nav-link">Bands</a>
            <a href="#watch" className="nav-link">Listen</a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              Instagram
            </a>
            <a
              href={bandcampUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              Bandcamp
            </a>
          </nav>
          <a
            href="#book"
            className="action-button-font group inline-flex min-h-11 items-center gap-2 rounded-full bg-magenta px-4 text-[0.62rem] uppercase text-white transition-all hover:-translate-y-0.5 hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet sm:px-5 sm:text-[0.68rem]"
          >
            <span>Book Now</span>
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <section id="top" className="hero-stage relative grid min-h-svh bg-ink lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hero-copy-panel relative z-10 flex items-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:px-12 lg:pb-24 lg:pt-36">
          <div className="mx-auto w-full max-w-3xl lg:mx-0">
            <p className="section-kicker mb-6 text-violet">About</p>
            <h1 className="font-display max-w-[11ch] text-[clamp(4rem,9vw,8.8rem)] font-black leading-[0.82] tracking-[-0.055em] text-paper">
              Pino Noir.
            </h1>
            <p className="mt-8 max-w-[42rem] text-base leading-7 text-paper/72 sm:text-lg sm:leading-8">
              Pino Noir is a red-hot &apos;electric&apos; gypsy jazz band, led by Los Angeles born guitarist Luca Pino. Their aim is to revitalize the atmosphere of the underground jazz scene in 1930&apos;s Paris, with nothing but virtuosity and panache. Available to hire for any occasion.
            </p>
            <figure className="mt-8 max-w-[42rem] overflow-hidden rounded-[1.5rem] border border-violet/35 bg-night shadow-[0_30px_80px_rgb(0_0_0/40%)]">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/pino-noir-video-poster.jpg"
                className="aspect-video w-full bg-black object-contain"
                aria-label="Pino Noir Quartet — live performance video"
              >
                <source src="/media/pino-noir-sizzle-vol-2.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </figure>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#book" className="primary-cta">
                Check availability
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <figure
          className="relative mx-5 mb-16 min-h-[34rem] self-center overflow-hidden border border-magenta/60 bg-ink shadow-[0_30px_90px_rgb(0_0_0/45%)] sm:mx-8 sm:min-h-[38rem] lg:mx-8 lg:mb-0 lg:h-[calc(100svh-10rem)] lg:min-h-0 lg:max-h-[56rem]"
          aria-roledescription="carousel"
          aria-label="Luca Pino photo carousel"
        >
          <StarDotBand className="inset-x-7 top-1.5 h-5 sm:inset-x-10 sm:top-2" />
          <StarDotBand className="inset-x-7 bottom-1.5 h-5 sm:inset-x-10 sm:bottom-2" />
          <div className="absolute inset-x-3 bottom-8 top-8 overflow-hidden bg-ink ring-1 ring-violet/55 sm:inset-x-4 sm:bottom-10 sm:top-10">
            <img
              key={currentHero.src}
              src={currentHero.src}
              alt={currentHero.alt}
              className="absolute inset-0 h-full w-full animate-[hero-fade_450ms_ease-out] object-cover object-center"
              fetchPriority={heroSlide === 0 ? 'high' : 'auto'}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/10 lg:bg-gradient-to-r lg:from-ink/55 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 sm:bottom-5 sm:right-5">
              <button
                type="button"
                onClick={showPreviousHero}
                className="grid size-10 place-items-center rounded-full border border-violet/60 bg-ink/82 text-white backdrop-blur-md transition-colors hover:border-magenta hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                aria-label="Show previous portrait"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNextHero}
                className="grid size-10 place-items-center rounded-full border border-violet/60 bg-ink/82 text-white backdrop-blur-md transition-colors hover:border-magenta hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                aria-label="Show next portrait"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="absolute bottom-5 left-4 z-20 flex items-center gap-2 sm:bottom-6 sm:left-5" aria-label="Choose portrait">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setHeroSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${index === heroSlide ? 'w-8 bg-magenta' : 'w-2.5 bg-violet/60 hover:bg-violet'}`}
                  aria-label={`Show portrait ${index + 1} of ${heroSlides.length}`}
                  aria-current={index === heroSlide ? 'true' : undefined}
                />
              ))}
            </div>
            <span className="sr-only" aria-live="polite">
              Portrait {heroSlide + 1} of {heroSlides.length}: {currentHero.alt}
            </span>
          </div>
        </figure>
      </section>

      <section id="about" className="about-stage scroll-mt-24 px-5 py-24 text-paper sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="mx-auto w-full max-w-5xl">
            <p className="section-kicker mb-6 text-magenta">Bands</p>
            <h2 className="font-display max-w-[10ch] text-[clamp(3.7rem,7vw,7.2rem)] font-black leading-[0.82] tracking-[-0.055em]">Outfits for hire</h2>
            <div className="mt-10 max-w-[42rem] text-base leading-7 text-paper/72 sm:text-lg sm:leading-8">
              <p>The Pino Noir quartet is available for any event, wedding, party, or gathering — but also, a smaller troupe can be assembled for more intimate occasions.</p>
            </div>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:gap-7">
            {outfitGroups.map((group) => (
              <OutfitCarouselCard key={group.label} group={group} />
            ))}
          </div>
        </div>
      </section>

      <section id="watch" className="scroll-mt-24 bg-night px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-center lg:gap-14">
            <div>
              <p className="section-kicker text-violet">Listen</p>
              <h2 className="font-display mt-5 text-[clamp(3.7rem,7vw,7.5rem)] font-black leading-[0.82] tracking-[-0.055em]">&quot;The Lafayette Sessions&quot;</h2>
            </div>
            <figure className="mx-auto w-full max-w-[20rem] border border-magenta/70 bg-black p-2 shadow-[0_24px_70px_rgb(0_0_0/45%)] ring-1 ring-violet/30 sm:max-w-[22rem] lg:mx-0 lg:max-w-none lg:justify-self-end">
              <img
                src="/images/lafayette-sessions-promo.png"
                alt="The Lafayette Sessions artwork featuring Pino Noir musicians in magenta and violet"
                className="aspect-square w-full object-cover"
              />
            </figure>
          </div>

          <div className="mt-14">
            <AudioPlayer />
          </div>
        </div>
      </section>

      <section id="book" className="booking-stage scroll-mt-24 px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="section-kicker text-magenta">Bookings</p>
            <h2 className="font-display mt-5 max-w-[8ch] text-[clamp(4rem,7vw,7.5rem)] font-black leading-[0.82] tracking-[-0.055em]">Have a date in mind?</h2>
            <figure className="mt-9 hidden w-full max-w-[18rem] rounded-[1.75rem] border border-magenta/55 bg-night p-2 shadow-[0_24px_70px_rgb(0_0_0/38%)] ring-1 ring-violet/25 lg:block">
              <img
                src="/images/booking-gypsy-wagon.jpg"
                alt="A guitar resting outside a brightly painted red gypsy wagon"
                loading="lazy"
                className="aspect-square w-full rounded-[1.3rem] object-cover"
              />
            </figure>
          </div>
          <BookingForm />
        </div>
      </section>

      <footer className="border-t border-violet/25 bg-ink px-5 py-14 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-5">
            <img src="/brand/pino-noir-wordmark.png" alt="Pino Noir" className="h-24 w-auto" />
            <p className="mb-2 font-label text-[0.66rem] font-bold uppercase leading-5 tracking-[0.15em] text-paper/42">Los Angeles<br />Gypsy Jazz</p>
          </div>
          <div className="flex flex-col gap-4 sm:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-3 sm:justify-end">
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.15em] text-violet transition-colors hover:text-magenta">
                Instagram @_pinonoir_
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href={bandcampUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.15em] text-magenta transition-colors hover:text-violet">
                Bandcamp
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <p className="text-sm text-paper/35">© 2026 Pino Noir · Los Angeles, CA</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
