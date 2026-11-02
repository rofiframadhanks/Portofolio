import { profile } from "../data/portfolio";

export function WorkspacePortrait({
  greeting,
  portraitAlt,
}: {
  greeting: string;
  portraitAlt: string;
}) {
  return (
    <div className="about-workspace">
      <div className="workspace-glow" aria-hidden="true" />
      <img
        className="workspace-illustration"
        src="/workspace.svg"
        width="484"
        height="376"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="workspace-screen" aria-hidden="true" />
      <div className="workspace-popout">
        <img
          className="workspace-cutout"
          src={profile.portraitCutout}
          width="1120"
          height="1400"
          alt={portraitAlt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <p className="workspace-greeting">
        {greeting}
        <span aria-hidden="true">_</span>
      </p>
    </div>
  );
}
