type LanguageSwitchProps = {
  // "light" is for the dark footer. The header uses the dark letters.
  light?: boolean;
};

// English is the live language. Swahili will use these same pages later.
export function LanguageSwitch({ light = false }: LanguageSwitchProps) {
  const active = light ? "text-white" : "text-heading";
  const idle = light ? "text-footer-text" : "text-secondary/70";

  return (
    <p className={`text-sm font-semibold ${idle}`}>
      <span className={active}>EN</span>
      <span className="px-2 font-normal">|</span>
      <span>SW</span>
    </p>
  );
}
