export interface TimelineItem {
  id: string;
  institution: string;
  role: string;
  period: string;
  category: string;
  logo: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  videoUrl?: string;
  imageUrl?: string;
  techStack: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'certificate' | 'award';
  imageUrl: string;
  credentialNote?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  rotation?: number;
}

export interface SocialLink {
  id: string;
  platform: 'Instagram' | 'GitHub';
  handle: string;
  url: string;
}