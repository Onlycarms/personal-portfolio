import type { PreviewSheet, Project } from "../types/project.types";

/**
 * Returns 3 curated preview sheets [left, centerHero, right] for a project folder,
 * preserving each sheet's original slideIndex for deep-linking into ProjectDetailModal.
 */
export function getProjectPreviewSheets(project: Project): PreviewSheet[] {
  const images = Array.isArray(project?.images) ? project.images : [];

  if (images.length === 0) {
    const fallbackSrc = project?.image || null;
    return [0, 1, 2].map((slot) => ({
      slot,
      slideIndex: 0,
      title: project?.title || "Preview",
      src: fallbackSrc,
    }));
  }

  const defaultOrder: readonly [number, number, number] =
    images.length >= 3
      ? [1, 0, 2]
      : images.length === 2
        ? [1, 0, 1]
        : [0, 0, 0];

  const indices: readonly [number, number, number] =
    Array.isArray(project.previewIndices) && project.previewIndices.length === 3
      ? project.previewIndices
      : defaultOrder;

  return indices.map((rawIdx, slot) => {
    const safeIdx = rawIdx >= 0 && rawIdx < images.length ? rawIdx : 0;
    const item = images[safeIdx];
    const src =
      typeof item === "string"
        ? item
        : item?.src || item?.url || item?.image || project?.image || null;
    const title =
      typeof item === "object" && item?.title
        ? item.title
        : `${project?.title || "Screen"} ${safeIdx + 1}`;

    return {
      slot,
      slideIndex: safeIdx,
      title,
      src,
    };
  });
}
