import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BRAND, CONTAINER, r } from "@/lib/theme";

interface PageHeaderProps {
  label: string;
}

// Fixed top bar used by the Cart, Story and Menu pages: a Back button and the page name
export default function PageHeader({ label }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "rgba(255,249,241,0.96)",
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${r(0.12)}`,
        boxShadow: `0 1px 12px ${r(0.06)}`,
      }}
    >
      <nav className={`${CONTAINER} flex items-center justify-between`} style={{ height: 68 }}>
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 hover:opacity-60 transition-opacity"
        >
          <ArrowLeft size={20} style={{ color: BRAND }} />
          <span className="text-sm tracking-[0.12em] uppercase" style={{ color: r(0.55) }}>
            Back
          </span>
        </button>

        <span className="text-sm tracking-[0.12em] uppercase" style={{ color: r(0.55) }}>
          {label}
        </span>
      </nav>
    </header>
  );
}
