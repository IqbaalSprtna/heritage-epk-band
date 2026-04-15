"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { bandData } from "../lib/data";
import { useAudio } from "../hook/UseAudio";
import type { Track } from "../types/Index";

function TrackItem({
  track,
  isActive,
  isPlaying,
  onClick,
}: {
  track: Track;
  isActive: boolean;
  isPlaying: boolean;
  onClick: () => void;
}) {
  return (
    <div className="group flex items-center justify-between border-b border-heritage-cream/20 py-4 hover:bg-heritage-cream/5 transition-colors px-4">
      <div className="flex items-center gap-4">
        <span className="font-header text-heritage-cream/40">
          {track.id.toString().padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-header text-xl font-bold group-hover:text-heritage-gold transition-colors">
            {track.title}
          </h3>
          <p className="font-body text-sm opacity-60 uppercase tracking-widest">
            {track.album}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <span className="font-body text-sm opacity-60">{track.duration}</span>
        <button
          type="button"
          onClick={onClick}
          className="p-2 rounded-full border border-heritage-cream/40 group-hover:bg-heritage-cream group-hover:text-heritage-ink transition-all hover:cursor-pointer"
          aria-label={
            isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
          }
        >
          {isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
        </button>
      </div>
    </div>
  );
}

export default function Discography() {
  const [activeTrackId, setActiveTrackId] = useState<number | null>(null);
  const activeTrack = bandData.tracks.find(
    (track) => track.id === activeTrackId,
  );
  const activeFile = activeTrack?.file ?? "";
  const autoPlay = activeTrackId !== null;
  const { playing, toggle, play } = useAudio(activeFile, autoPlay);

  const handleTrackClick = (track: Track) => {
    if (track.id === activeTrackId) {
      toggle();
      return;
    }

    setActiveTrackId(track.id);
  };

  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12 bg-heritage-ink text-heritage-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Sisi Kiri: Visual Vinyl */}
        <div className="flex justify-center relative">
          {/* Cover Album */}
          <div className="z-10 w-64 h-64 md:w-80 md:h-80 bg-white shadow-2xl photo-frame relative overflow-hidden">
            <img
              src="/assets/images/album-cover.jpg"
              alt="Album Cover"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Piringan Hitam (Vinyl) yang nongol di belakang cover */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 md:right-[-40px] z-0 w-64 h-64 md:w-80 md:h-80 bg-[#121212] rounded-full border-4 border-heritage-ink shadow-2xl flex items-center justify-center"
          >
            {/* Tekstur Vinyl */}
            <div className="w-full h-full rounded-full border-[20px] border-white/5 opacity-50 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-4 border-heritage-cream/20 bg-heritage-ink flex items-center justify-center">
                <div className="w-4 h-4 bg-heritage-cream rounded-full"></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sisi Kanan: Daftar Lagu */}
        <div>
          <h2 className="font-header text-5xl font-bold mb-8 uppercase tracking-tighter">
            Selected Discography
          </h2>

          <div className="space-y-4">
            {bandData.tracks.map((track) => (
              <TrackItem
                key={track.id}
                track={track}
                isActive={track.id === activeTrackId}
                isPlaying={track.id === activeTrackId && playing}
                onClick={() => handleTrackClick(track)}
              />
            ))}
          </div>

          <p className="mt-12 font-body italic text-heritage-cream/60">
            * All tracks recorded using 2-inch tape machines at 15ips.
          </p>
        </div>
      </div>
    </section>
  );
}
