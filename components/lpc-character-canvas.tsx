'use client';

import { useEffect, useRef } from 'react';
import type { LPCPreviewData } from '@/features/lpc-preview/LPCPreviewScene';

interface LPCCharacterCanvasProps extends LPCPreviewData {
  size?: number;
  className?: string;
}

/**
 * Embeds a mini Phaser 3 scene that renders a layered LPC character
 * (body + hair) walking south. Uses assets from phaser-lpc-character.
 *
 * skinTone: light | amber | olive | taupe | bronze | brown | black
 * hairColor: raven | dark_brown | chestnut | ginger | red | blonde | platinum | gray | white
 */
export function LPCCharacterCanvas({
  skinTone,
  hairColor,
  size = 128,
  className = '',
}: LPCCharacterCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gameRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || typeof window === 'undefined') return;

    let cancelled = false;

    // Dynamic import to avoid SSR issues with Phaser
    Promise.all([
      import('phaser'),
      import('@/features/lpc-preview/LPCPreviewScene'),
    ]).then(([{ default: Phaser }, { LPCPreviewScene }]) => {
      if (cancelled || !containerRef.current) return;

      gameRef.current = new Phaser.Game({
        type: Phaser.AUTO,
        width: size,
        height: size,
        backgroundColor: 'rgba(0,0,0,0)',
        transparent: true,
        parent: containerRef.current,
        scene: new LPCPreviewScene(),
        scale: { mode: Phaser.Scale.NONE },
        render: { pixelArt: true, antialias: false },
        // Start with the initial appearance
        callbacks: {
          preBoot: (game) => {
            game.scene.start('LPCPreview', { skinTone, hairColor } satisfies LPCPreviewData);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  // When appearance changes, restart the scene with new data
  useEffect(() => {
    if (!gameRef.current) return;
    const scene = gameRef.current.scene?.getScene('LPCPreview');
    if (scene) {
      scene.scene.restart({ skinTone, hairColor } satisfies LPCPreviewData);
    }
  }, [skinTone, hairColor]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: size, height: size, imageRendering: 'pixelated' }}
    />
  );
}
