import { memo, useCallback } from "react";
import type { OrbitTechnology } from "./techData";

type TechIconProps = {
  technology: OrbitTechnology;
  selected: boolean;
  positionStyle?: React.CSSProperties;
  className: string;
  iconSize: number;
  setButtonRef?: (id: string, node: HTMLButtonElement | null) => void;
  onSelect: (technology: OrbitTechnology) => void;
};

export const TechIcon = memo(function TechIcon({
  technology,
  selected,
  positionStyle,
  className,
  iconSize,
  setButtonRef,
  onSelect,
}: TechIconProps) {
  const buttonRef = useCallback(
    (node: HTMLButtonElement | null) => setButtonRef?.(technology.id, node),
    [setButtonRef, technology.id],
  );
  const Icon = technology.Icon;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={className}
      style={{ ...positionStyle, color: technology.color }}
      aria-label={technology.name}
      aria-pressed={selected}
      title={technology.name}
      onClick={() => onSelect(technology)}
    >
      <Icon aria-hidden="true" focusable="false" size={iconSize} />
    </button>
  );
});
