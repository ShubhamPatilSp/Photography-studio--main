import { scrollTo } from "@/utils/scroll";

const Navigation = () => {
  return (
    <nav>
      <button onClick={() => scrollTo("#services", 80)} className="nav-link">
        Services
      </button>
      <button onClick={() => scrollTo("#portfolio", 80)} className="nav-link">
        Portfolio
      </button>
      {/* ... other navigation items */}
    </nav>
  );
};
