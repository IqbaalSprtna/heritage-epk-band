// src/types/index.ts
import { ReactNode } from "react";

export interface Track {
  id: number;
  title: string;
  album: string;
  duration: string;
  file: string;
}

export interface Asset {
  name: string;
  size: string;
  type: string;
  icon: ReactNode;
  href: string;
}

export interface Review {
  quote: string;
  author: string;
  year: string;
}

export interface BandData {
  name: string;
  established: string;
  bio: string;
  slogan: string;
  heroImage: string;
  videoUrl: string;
  tracks: Track[];
  assets: Asset[];
  reviews: Review[];
  socials: {
    instagram: string;
    spotify: string;
  };
}
