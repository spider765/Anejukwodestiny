export default function Navbar() {
  return (
    <nav className="nav-body">
      <div className="nav-container">
        
        <h1 className="logo">AD</h1>
      </div>

      <div className="">
        <a href="#projects" className="project">PROJECTS</a>
        <a href="#dashboard" className="systems">SYSTEMS</a>
        <a href="#contact" className="contact">CONTACT</a>
      </div>

      <button
  onClick={() => {
    const section = document.getElementById("contact");
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }}
  className="hire"
>
  HIRE ME
</button>
    </nav>
  );
}