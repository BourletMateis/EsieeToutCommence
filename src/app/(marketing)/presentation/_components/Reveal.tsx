import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  /** Balise rendue, `div` par defaut (`li` dans une liste). */
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  id?: string;
  /** Rang dans une cascade: decale la plage d'animation (voir globals.css). */
  index?: number;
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
export function Reveal({
  as: Balise = "div",
  children,
  className,
  id,
  index,
  style,
}: RevealProps) {
  const styleCascade =
    index === undefined
      ? style
      : ({ ...style, "--i": index } as CSSProperties);

  return (
    <Balise
      id={id}
      className={`landing-reveal ${className ?? ""}`}
      style={styleCascade}
    >
      {children}
    </Balise>
  );
}
