import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BRAND, CONTAINER, r } from "@/lib/theme";
import { CHRISTMAS_ON, NIGHT_TEXT } from "@/lib/christmas";

interface PageHeaderProps {
  label: string;
  /** Christmas: pine bar, for pages that start with the winter-night title area */
  night?: boolean;
}

// Fixed top bar used by the Cart, Story and Menu pages: a Back button and the page name
export default function PageHeader({ label, night = false }: PageHeaderProps) {
  const navigate = useNavigate();
  const dark = CHRISTMAS_ON && night;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: dark ? "rgba(31,53,42,0.94)" : "rgba(255,249,241,0.96)",
        backdropFilter: "blur(8px)",
        borderBottom: dark ? "1px solid rgba(201,162,75,0.35)" : `1px solid ${r(0.12)}`,
        boxShadow: dark ? "none" : `0 1px 12px ${r(0.06)}`,
      }}
    >
      <nav className={`${CONTAINER} flex items-center justify-between`} style={{ height: 68 }}>
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 hover:opacity-60 transition-opacity"
        >
          <ArrowLeft size={20} style={{ color: dark ? NIGHT_TEXT : BRAND }} />
          <span className="text-sm tracking-[0.12em] uppercase" style={{ color: dark ? NIGHT_TEXT : r(0.55) }}>
            Back
          </span>
        </button>

        <span className="text-sm tracking-[0.12em] uppercase" style={{ color: dark ? NIGHT_TEXT : r(0.55) }}>
          {label}
        </span>
      </nav>
    </header>
  );
}
