export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__text">
          Built with precision by{' '}
          <a href="#" className="footer__link">ResearchMind</a>
          {' · '}Powered by Groq, Tavily, arXiv & Wikipedia
          {' · '}© {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
