import type { ReactNode } from "react";
import { publicMetadata } from "../../lib/public-locale";

export const metadata = publicMetadata(
  "/concept-example/",
  "Пример концепции сайта — BYPCMS",
  "От задачи проекта до структуры сайта, визуального решения и реализации.",
  "ru",
);

export default function ConceptLayout({ children }: { children: ReactNode }) {
  return children;
}
