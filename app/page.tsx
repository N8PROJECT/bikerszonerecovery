import { readFileSync } from "node:fs";
import path from "node:path";
import TemplateInteractions from "./template-interactions";

export default function HomePage() {
  const markup = readFileSync(path.join(process.cwd(), "template-body.html"), "utf8");

  return (
    <TemplateInteractions>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </TemplateInteractions>
  );
}
