import { publications, unpublished } from "@/content/publications";
import { PublicationItem } from "./publication-item";

/** One list: published papers newest first, then submitted manuscripts and those in preparation. */
export function PublicationList() {
  const papers = [...publications].sort((a, b) => b.year - a.year);

  return (
    <ul className="space-y-5">
      {[...papers, ...unpublished].map((pub) => (
        <li key={pub.id}>
          <PublicationItem pub={pub} />
        </li>
      ))}
    </ul>
  );
}
