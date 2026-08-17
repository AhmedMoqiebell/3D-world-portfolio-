import { useEffect, useRef, useState } from "react";

interface TouchControlsProps {
  onJump: () => void;
  onInteract: () => void;
}

export function TouchControls({ onJump, onInteract }: TouchControlsProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const joystickKnobRef = useRef<HTMLDivElement>(null);
  const touchIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Detect touch capability or mobile screen
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 1024) {
      setIsTouchDevice(true);
    }
  }, []);

  const dispatchKeyEvent = (code: string, type: "keydown" | "keyup") => {
    window.dispatchEvent(new KeyboardEvent(type, { code, key: code }));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (touchIdRef.current !== null) return;
    const touch = e.changedTouches[0];
    touchIdRef.current = touch.identifier;
    updateJoystick(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === touchIdRef.current) {
        updateJoystick(touch.clientX, touch.clientY);
        break;
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === touchIdRef.current) {
        touchIdRef.current = null;
        resetJoystick();
        break;
      }
    }
  };

  const updateJoystick = (clientX: number, clientY: number) => {
    if (!joystickBaseRef.current || !joystickKnobRef.current) return;
    const rect = joystickBaseRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxRadius = rect.width / 2 - 10;

    const angle = Math.atan2(dy, dx);
    const clampedDist = Math.min(dist, maxRadius);

    const knobX = Math.cos(angle) * clampedDist;
    const knobY = Math.sin(angle) * clampedDist;

    joystickKnobRef.current.style.transform = `translate(${knobX}px, ${knobY}px)`;

    // Map angle to WASD keys
    const threshold = 12;
    const moveX = clampedDist > threshold ? Math.cos(angle) : 0;
    const moveY = clampedDist > threshold ? Math.sin(angle) : 0;

    // Dispatch synthetic keydown / keyup
    if (moveX > 0.35) dispatchKeyEvent("KeyD", "keydown");
    else dispatchKeyEvent("KeyD", "keyup");

    if (moveX < -0.35) dispatchKeyEvent("KeyA", "keydown");
    else dispatchKeyEvent("KeyA", "keyup");

    if (moveY > 0.35) dispatchKeyEvent("KeyS", "keydown");
    else dispatchKeyEvent("KeyS", "keyup");

    if (moveY < -0.35) dispatchKeyEvent("KeyW", "keydown");
    else dispatchKeyEvent("KeyW", "keyup");
  };

  const resetJoystick = () => {
    if (joystickKnobRef.current) {
      joystickKnobRef.current.style.transform = "translate(0px, 0px)";
    }
    dispatchKeyEvent("KeyW", "keyup");
    dispatchKeyEvent("KeyA", "keyup");
    dispatchKeyEvent("KeyS", "keyup");
    dispatchKeyEvent("KeyD", "keyup");
  };

  if (!isTouchDevice) return null;

  return (
    <div className="mobile-touch-overlay">
      {/* Left Virtual Analog Joystick */}
      <div
        ref={joystickBaseRef}
        className="virtual-joystick-base"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div ref={joystickKnobRef} className="virtual-joystick-knob" />
      </div>

      {/* Right Action Buttons: Jump & Interact */}
      <div className="mobile-action-buttons">
        <button
          className="mobile-action-btn jump-btn"
          onTouchStart={(e) => {
            e.preventDefault();
            onJump();
          }}
          title="Jump"
        >
          🦘 JUMP
        </button>
        <button
          className="mobile-action-btn interact-btn"
          onTouchStart={(e) => {
            e.preventDefault();
            onInteract();
          }}
          title="Interact"
        >
          ✦ [E]
        </button>
      </div>
    </div>
  );
}
