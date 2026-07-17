import type { ReactNode } from "react";

import styles from "./styles.module.css";

interface ShimmerProps {
  children?: ReactNode;
}

function Shimmer({ children = "Thinking" }: ShimmerProps) {
  return <span className={styles.shimmer}>{children}</span>;
}

export { Shimmer };
