import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

export default function Navbar () {
  return (
   <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/10 backdrop-blur-md">
    <Container>
        <nav className="flex h-16 items-center justify-between cursor-pointer">
            <h1 className="text-xl font-semibold">Sanmesh</h1>
            <ul className="hidden gap-8 md:flex">
                <li>Home</li>
                <li>About</li>
                <li>Projects</li>
                <li>Contact</li>
            </ul>
            <ThemeToggle />
        </nav>
    </Container>
   </header>
  )
}

