import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
};

/**
 * Apparition au defilement via les animations CSS pilotees par le scroll
 * (`animation-timeline: view()`), declarees dans globals.css.
 *
 * Amelioration progressive volontaire: le contenu est visible par defaut, et
 * seuls les navigateurs qui supportent `view()` jouent l'animation. Une version
 * a base d'IntersectionObserver masquait le contenu tant que le script
 * n'avait pas tourne, ce qui le rendait absent des captures et des rendus
 * sans JavaScript. Aucun composant client n'est necessaire ici.
 */
export function Reveal({ children, className, id, style }: RevealProps) {
  return (
    <div id={id} className={`landing-reveal ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}
