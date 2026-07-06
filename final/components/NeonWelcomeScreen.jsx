export default function NeonWelcomeScreen({
  active = false,
  showWelcome = true,
  welcomeLogo = '/neon-ai-hero.png',
  welcomeTitle = 'Neon.ai',
  promptText = 'Ask me anything...',
  children,
  className = '',
  /** @deprecated Use showWelcome */
  showHero,
  /** @deprecated Use welcomeLogo */
  heroLogo,
  /** @deprecated Use welcomeTitle */
  heroTitle,
}) {
  const show = showHero ?? showWelcome
  const logo = heroLogo ?? welcomeLogo
  const title = heroTitle ?? welcomeTitle

  return (
    <footer
      className={`neon-welcome-screen${className ? ` ${className}` : ''}`}
      data-active={active || undefined}
    >
      <div className="neon-welcome-screen__inner">
        {show && (
          <div className="neon-welcome-screen__hero">
            {logo && <img src={logo} alt="" className="neon-welcome-screen__logo" />}
            {title && <h1 className="neon-welcome-screen__title">{title}</h1>}
            {promptText ? <p className="neon-welcome-screen__prompt">{promptText}</p> : null}
          </div>
        )}
        <div className="neon-welcome-screen__body">{children}</div>
      </div>
    </footer>
  )
}
