export function Footer() {
  return (
    <footer className="footer">
      <div className="container footerContent">
        <p>© {new Date().getFullYear()} SportsNow. All rights reserved.</p>
        <div>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
