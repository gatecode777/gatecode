/* Pure-CSS intro curtain: plays once per session on a fresh landing on "/". */
export default function FlowIntro() {
  return (
    <div className="fl-intro" aria-hidden="true">
      <div className="fl-intro__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fl-intro__logo" src="/images/gatecode.webp" alt="Gatecode Technologies logo" title="Gatecode Technologies logo" width={767} height={384} decoding="sync" />
        <div className="fl-intro__bar">
          <span />
        </div>
        <div className="fl-intro__meta">
          <span>Gatecode Technologies</span>
          <span>Jaipur, India</span>
        </div>
      </div>
    </div>
  );
}
