import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Sparkles } from 'lucide-react';
import { birthdayConfig, type GalleryPhoto } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { LilySvg, PhotoPlaceholderArtwork } from './CuteIllustrations';

interface PolaroidImageProps {
  photo: GalleryPhoto;
}

const PolaroidImage: React.FC<PolaroidImageProps> = ({ photo }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <PhotoPlaceholderArtwork
        motif={photo.motif}
        label={`Add ${photo.src.replace('/photos/', '')}`}
      />
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.caption}
      onError={() => setImgFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

export const PhotoGallerySection: React.FC = () => {
  const [favImgFailed, setFavImgFailed] = useState(false);

  return (
    <MorphSection id="gallery" className="flex flex-col justify-center">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Camera className="h-3.5 w-3.5" />
          <span>Slide 02 · Friendship Scrapbook</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          {birthdayConfig.galleryTitle}
        </h2>
      </div>

      {/* MY FAVORITE HUMAN — ME & HINI SPOTLIGHT FRAME */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="scrapbook-card relative mx-auto mb-14 grid max-w-4xl grid-cols-1 items-center gap-7 rounded-3xl p-6 text-purple-950 sm:grid-cols-12 sm:p-8"
      >
        {/* Washi Tape & Rotating Lily */}
        <div className="pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-1 rounded-sm bg-purple-400/60 shadow-sm" />
        <div className="pointer-events-none absolute -top-6 -right-4 hidden sm:block">
          <LilySvg size={68} spin />
        </div>

        {/* Duo Photo Frames (both-1.jpg & both-2.jpg) */}
        <div className="relative flex flex-col gap-4 sm:col-span-6 sm:flex-row sm:items-center">
          <div className="flex-1 rotate-[-3deg] rounded-sm bg-white p-2.5 pb-4 shadow-xl ring-1 ring-purple-200 transition hover:rotate-0">
            <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[2px] bg-purple-950">
              {favImgFailed ? (
                <PhotoPlaceholderArtwork motif="star" label="both-1.jpg" />
              ) : (
                <img
                  src={birthdayConfig.favoriteHumanPhoto.src}
                  alt={birthdayConfig.favoriteHumanPhoto.caption}
                  onError={() => setFavImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <p className="font-script mt-2 text-center text-xl font-bold text-purple-900">
              {birthdayConfig.favoriteHumanPhoto.caption}
            </p>
          </div>

          <div className="flex-1 rotate-[3deg] rounded-sm bg-white p-2.5 pb-4 shadow-xl ring-1 ring-purple-200 transition hover:rotate-0">
            <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[2px] bg-purple-950">
              <img
                src={birthdayConfig.favoriteHumanPhoto.secondarySrc}
                alt={birthdayConfig.favoriteHumanPhoto.secondaryCaption}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-script mt-2 text-center text-xl font-bold text-purple-900">
              {birthdayConfig.favoriteHumanPhoto.secondaryCaption}
            </p>
          </div>
        </div>

        {/* Favorite Human Message */}
        <div className="sm:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-200/80 px-3 py-1 text-xs font-bold tracking-wider text-purple-900 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-purple-700" />
            <span>{birthdayConfig.favoriteHumanPhoto.title}</span>
          </span>
          <h3 className="font-serif-display mt-3 text-3xl font-bold text-purple-950 sm:text-4xl">
            Best Friends Through Every Season 💜
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-purple-900/85 sm:text-base">
            {birthdayConfig.favoriteHumanPhoto.note}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['Bestie Since Day One', 'Endless Laughs', 'Forever Gratitude'].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-purple-300 bg-purple-100/70 px-3 py-1 text-xs font-semibold text-purple-800"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Friendship Polaroid Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {birthdayConfig.photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30, rotate: photo.rotation * 1.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: index * 0.06,
              type: 'spring',
              stiffness: 120,
              damping: 18,
            }}
            whileHover={{ rotate: 0, y: -6 }}
            className="scrapbook-card group relative rounded-sm p-3.5 pb-6 text-left"
          >
            {/* Washi Tape */}
            <div
              className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] opacity-85 shadow-sm"
              style={{
                background: `linear-gradient(90deg, ${photo.themeColor}99, ${photo.themeColor}66)`,
              }}
            />

            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[2px] bg-purple-950">
              <PolaroidImage photo={photo} />
            </div>

            <div className="mt-4 flex items-center justify-between px-1">
              <div>
                <p className="font-script text-2xl leading-none text-purple-950">
                  {photo.caption}
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-wider text-purple-500 uppercase">
                  {photo.dateLabel}
                </p>
              </div>
              <Heart className="h-4 w-4 text-purple-400 transition group-hover:fill-purple-500 group-hover:text-purple-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </MorphSection>
  );
};
