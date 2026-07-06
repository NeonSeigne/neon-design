export default function NeonFooter({
  active = false,
  showHero = true,
  heroLogo = '/neon-ai-hero.png',
  heroTitle = 'Neon.ai',
  children,
  className = '',
}) {
  return (
    <footer className={`neon-footer${className ? ` ${className}` : ''}`} data-active={active || undefined}>
      <div className="neon-footer__inner">
        {showHero && (
          <div className="neon-footer__hero">
            {heroLogo && <img src={heroLogo} alt="" className="neon-footer__logo" />}
            {heroTitle && <h1 className="neon-footer__title">{heroTitle}</h1>}
          </div>
        )}
        <div className="neon-footer__body">{children}</div>
      </div>
    </footer>
  )
}
