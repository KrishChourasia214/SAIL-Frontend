export default function SailLogo({ className = "w-12 h-12" }) {
  // Try transparent version first, then regular, then fallback to SVG
  const logoPath = "/assets/sail-logo-transparent.png";

  return (
    <img
      src={logoPath}
      alt="SAIL Logo"
      className={`${className} logo-image`}
      style={{
        objectFit: "contain",
        minWidth: "2rem",
        minHeight: "2rem",
      }}
      onError={(e) => {
        // Try regular logo if transparent version not found
        if (e.target.src.includes("transparent")) {
          e.target.src = "/assets/sail-logo.png";
          return;
        }
        // Fallback to old SVG if new image not found
        e.target.onerror = null; // Prevent infinite loop
        e.target.src = "/assets/sail-logo.svg";
      }}
    />
  );
}


