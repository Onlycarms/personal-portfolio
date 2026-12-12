export interface ProjectSlide {
  title: string;
  src?: string;
  url?: string;
  image?: string;
  type?: string;
}

export type ProjectImageItem = ProjectSlide | string;

export interface Project {
  id: string;
  number: string;
  category: string;
  tag: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: readonly string[];
  projectUrl?: string;
  image?: string;
  previewIndices?: readonly [number, number, number];
  images?: readonly ProjectImageItem[];
  isUnderNDA?: boolean;
  isCurrentlyViewing?: boolean;
}

export interface PreviewSheet {
  slot: number;
  slideIndex: number;
  title: string;
  src: string | null;
}

export type ProjectCardVariant = "featured" | "compact";

export interface ProjectFolderCardProps {
  project: Project;
  onOpenProject?: (project: Project, slideIndex?: number) => void;
  variant?: ProjectCardVariant;
}

export interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  initialSlide?: number;
}
