import { SpineStage } from "../spine/SpineStage";

type Props = {
  skeleton?: string;
  version?: string | number;
  title: string;
  className?: string;
  onClick?: () => void;
};

/**
 * Game card component that displays a Spine animation with title
 */
export function AnimatedGameCard({
  skeleton = "spineboy",
  version = "pma",
  title,
  className = "",
  onClick,
}: Props) {
  return (
    <div className={`animated-game-card ${className}`} onClick={onClick}>
      <SpineStage skeleton={skeleton} version={version} scale={0.25} />
      <div className="card-overlay">
        <div className="card-title">{title}</div>
      </div>
    </div>
  );
}
