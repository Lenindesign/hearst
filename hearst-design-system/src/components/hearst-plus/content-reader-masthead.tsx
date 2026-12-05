"use client";

import React from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { ReaderContinuousStories, ReaderFullPage, ReaderModal, ReaderRelatedStories, SpinnerGap, X } from "@/components/ui/icons";
import { LinkComponent } from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { ReaderMastheadCarousel } from "./reader-masthead-carousel";
import {
  type ReaderEndOfArticle,
  setReaderEndOfArticle,
  setReaderPresentation,
  useReaderEndOfArticle,
  useReaderPresentation,
} from "./reader-presentation";

export interface ContentReaderMastheadItem {
  key: string;
  label: string;
  active: boolean;
  disabled: boolean;
  loading?: boolean;
}

export interface ContentReaderFilterItem {
  label: string;
  active: boolean;
  disabled: boolean;
}

interface ContentReaderMastheadProps {
  logoHref: string;
  contextLabel: string;
  logoSlug: string;
  logoColor?: string;
  forceLogoColor?: boolean;
  visibleStoryCount: number;
  storyCount: number;
  activeMastheadKey?: string;
  mastheadItems: ContentReaderMastheadItem[];
  mastheadNavigationLabel: string;
  filterItems: ContentReaderFilterItem[];
  sectionLabel: string;
  onSelectMastheadItem: (key: string) => void | Promise<void>;
  onSelectFilter: (label: string) => void;
  onClose: () => void;
  closeLabel?: string;
  statusLabel?: string;
  sectionNavigationLabel?: string;
  /** Show the modal / full-page toggle left of Close (from 640px; phones are always full screen). */
  showPresentationToggle?: boolean;
  /** Show the next-story / related-cards toggle left of the presentation toggle. Only readers that render related cards at the end of an article opt in. */
  showEndOfArticleToggle?: boolean;
  /** Handle a mode change at the currently active article. */
  onEndOfArticleChange?: (mode: ReaderEndOfArticle) => void;
}

export function ContentReaderMasthead({
  logoHref,
  contextLabel,
  logoSlug,
  logoColor,
  forceLogoColor = false,
  visibleStoryCount,
  storyCount,
  activeMastheadKey,
  mastheadItems,
  mastheadNavigationLabel,
  filterItems,
  sectionLabel,
  onSelectMastheadItem,
  onSelectFilter,
  onClose,
  closeLabel = "Close story reader",
  statusLabel,
  sectionNavigationLabel = `${sectionLabel} reader sections`,
  showPresentationToggle = true,
  showEndOfArticleToggle = false,
  onEndOfArticleChange,
}: ContentReaderMastheadProps) {
  const presentation = useReaderPresentation();
  const isFullPage = presentation === "page";
  const endOfArticle = useReaderEndOfArticle();
  const showsRelated = endOfArticle === "related";
  const [hasScrolled, setHasScrolled] = React.useState(false);

  React.useEffect(() => {
    const scrollContainer = document.querySelector<HTMLElement>(
      "[data-reader-scroll-container]",
    );
    if (!scrollContainer) return;

    const updateScrollState = () => setHasScrolled(scrollContainer.scrollTop > 12);
    updateScrollState();
    scrollContainer.addEventListener("scroll", updateScrollState, { passive: true });

    return () => scrollContainer.removeEventListener("scroll", updateScrollState);
  }, []);

  const handleStaticNavigationWheel = React.useCallback(
    (event: React.WheelEvent<HTMLElement>) => {
      const isHorizontalIntent =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.15
        && Math.abs(event.deltaX) > 1;

      if (!isHorizontalIntent) return;

      const scrollLeft = event.currentTarget.scrollLeft;
      event.preventDefault();
      event.stopPropagation();
      window.requestAnimationFrame(() => {
        event.currentTarget.scrollLeft = scrollLeft;
      });
    },
    [],
  );

  return (
    <div className="sticky top-0 z-[110] border-b border-border bg-background" data-reader-masthead>
      <div className="flex min-h-16 items-center justify-between gap-4 border-b border-border/70 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <LinkComponent
            href={logoHref}
            variant="neutral"
            underline={false}
            className="flex h-6 min-w-0 max-w-[230px] flex-1 items-center rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-7 sm:flex-none sm:basis-[230px]"
            aria-label={`Go to ${contextLabel} homepage`}
            data-reader-logo-link
          >
            <BrandLogo
              slug={logoSlug}
              color={logoColor}
              forceColor={forceLogoColor}
              className="flex h-full w-full items-center justify-start [&_svg]:block [&_svg]:h-full [&_svg]:w-full [&_svg]:max-w-full lg:[&_svg]:w-auto"
            />
          </LinkComponent>
          <div className="hidden min-w-0 border-l border-border pl-4 sm:block">
            <p className="whitespace-nowrap text-xs font-medium text-foreground">
              {statusLabel ?? `Reading ${visibleStoryCount} of ${storyCount} stories`}
            </p>
          </div>
        </div>
        <ReaderMastheadCarousel
          activeKey={activeMastheadKey}
          ariaLabel={mastheadNavigationLabel}
          onWheelCapture={handleStaticNavigationWheel}
        >
          {mastheadItems.map((item) => (
            <button
              key={item.key}
              type="button"
              disabled={item.disabled}
              onClick={() => void onSelectMastheadItem(item.key)}
              className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                item.active
                  ? "border-primary text-[var(--content-reader-active-label,var(--primary))]"
                  : "border-transparent text-muted-foreground hover:text-primary",
              )}
              aria-label={
                item.loading
                  ? `Loading ${item.label} stories`
                  : `Show ${item.label} stories in reader`
              }
              aria-current={item.active ? "page" : undefined}
              aria-busy={item.loading || undefined}
              data-reader-masthead-key={item.key}
            >
              {item.loading ? (
                <SpinnerGap
                  className="h-3.5 w-3.5 motion-safe:animate-spin"
                  aria-hidden
                />
              ) : null}
              {item.label}
              {item.loading ? (
                <span className="sr-only" role="status" aria-live="polite">
                  Loading {item.label} stories
                </span>
              ) : null}
            </button>
          ))}
        </ReaderMastheadCarousel>
        <div className="flex shrink-0 items-center gap-2">
        {showEndOfArticleToggle ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const nextMode: ReaderEndOfArticle = showsRelated ? "next" : "related";
              if (onEndOfArticleChange) {
                onEndOfArticleChange(nextMode);
              } else {
                setReaderEndOfArticle(nextMode);
              }
            }}
            aria-label="What follows this article"
            aria-pressed={showsRelated}
            title={showsRelated
              ? "Related stories follow this article. Click to continue to the next story."
              : "The next story follows this article. Click to show related stories instead."}
            data-reader-end-of-article-toggle
            className="h-11 shrink-0 gap-1.5 rounded-full px-3 sm:h-7 sm:px-2.5"
          >
            {showsRelated ? (
              <ReaderRelatedStories className="h-4 w-4" aria-hidden />
            ) : (
              <ReaderContinuousStories className="h-4 w-4" aria-hidden />
            )}
            <span className="text-xs">{showsRelated ? "Related stories" : "Next story"}</span>
          </Button>
        ) : null}
        {showPresentationToggle ? (
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setReaderPresentation(isFullPage ? "modal" : "page")}
            aria-label={isFullPage ? "View stories in a modal" : "View stories on a full page"}
            title={isFullPage ? "Modal" : "Full page"}
            data-reader-presentation-toggle
            className="hidden h-7 w-7 rounded-full sm:inline-flex"
          >
            {isFullPage ? (
              <ReaderModal className="h-4 w-4" aria-hidden />
            ) : (
              <ReaderFullPage className="h-4 w-4" aria-hidden />
            )}
          </Button>
        ) : null}
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onClose}
          aria-label={closeLabel}
          data-reader-close
          className="h-11 w-11 rounded-full sm:h-7 sm:w-7"
        >
          <X className="h-4 w-4" aria-hidden />
        </Button>
        </div>
      </div>
      <nav
        className={cn(
          "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-[max-height,opacity] duration-200 ease-out",
          hasScrolled ? "pointer-events-none max-h-0 overflow-hidden opacity-0" : "max-h-16 opacity-100",
        )}
        aria-label={sectionNavigationLabel}
        data-reader-filter-navigation
        aria-hidden={hasScrolled}
        inert={hasScrolled}
        onWheelCapture={handleStaticNavigationWheel}
      >
        <div className="mx-auto flex min-w-max items-center gap-6 px-4 sm:justify-center sm:px-6">
          {filterItems.map((filter) => (
            <button
              key={filter.label}
              type="button"
              disabled={filter.disabled}
              onClick={() => onSelectFilter(filter.label)}
              className={cn(
                "whitespace-nowrap border-b-2 px-0.5 py-3 text-sm font-semibold transition-colors",
                filter.active
                  ? "border-primary text-[var(--content-reader-active-label,var(--primary))]"
                  : "border-transparent text-foreground hover:border-primary/40 hover:text-primary",
                filter.disabled && "cursor-not-allowed opacity-40",
              )}
              aria-current={filter.active ? "page" : undefined}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
