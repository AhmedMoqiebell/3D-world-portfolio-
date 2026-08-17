import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { AppTheme, CharacterId, ModalData } from "../types/game";
import { CollectibleStar } from "../state/gameState";
import { ThreeEngine } from "./engine/ThreeEngine";
import { Target3D } from "./world/Interactions3D";

export interface Game3DRef {
  teleportTo: (x: number, z: number) => void;
}

interface Game3DProps {
  character: CharacterId;
  theme: AppTheme;
  onInteract: (data: ModalData) => void;
  onZoneChange: (zoneName: string) => void;
  onProximityChange: (target: Target3D | null) => void;
  onStarCollected: (star: CollectibleStar, totalCollected: number) => void;
  onOpenGuideBotDialog: () => void;
  onUnlockAchievement: (id: string) => void;
  onPlayerPositionUpdate?: (pos: { x: number; z: number; angle: number }) => void;
  isModalOpen: boolean;
}

export const Game3D = forwardRef<Game3DRef, Game3DProps>(function Game3D(
  {
    character,
    theme,
    onInteract,
    onZoneChange,
    onProximityChange,
    onStarCollected,
    onOpenGuideBotDialog,
    onUnlockAchievement,
    onPlayerPositionUpdate,
    isModalOpen,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ThreeEngine | null>(null);

  useImperativeHandle(ref, () => ({
    teleportTo: (x: number, z: number) => {
      if (engineRef.current) {
        engineRef.current.teleportTo(x, z);
      }
    },
  }));

  useEffect(() => {
    if (!containerRef.current) return;

    const engine = new ThreeEngine({
      container: containerRef.current,
      character,
      theme,
      onInteract,
      onZoneChange,
      onProximityChange,
      onStarCollected,
      onOpenGuideBotDialog,
      onUnlockAchievement,
      onPlayerPositionUpdate,
    });
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [character]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setModalState(isModalOpen);
    }
  }, [isModalOpen]);

  return <div ref={containerRef} className="three-host" id="game-3d-canvas-container" />;
});
