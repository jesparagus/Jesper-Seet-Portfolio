import { Link, useLocation } from "react-router-dom";

export const Navigation = () => {
  const location = useLocation();
  
  const links = [
    { path: "/", label: "HOME" },
    { path: "/cinematography", label: "CINEMATOGRAPHY" },
    { path: "/photography", label: "PHOTOGRAPHY" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-border bg-background/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold px-2 py-1">
          PORTFOLIO
        </Link>
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm px-3 py-2 transition-all ${
                location.pathname === link.path
                  ? "border-b-2 border-primary"
                  : "border-b-2 border-transparent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
