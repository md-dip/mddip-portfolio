import { Icon } from "./Icons";
import { isCodeLink, safeUrl } from "../lib/util";

/** Standard "Demo" + "Code" buttons. Demo always comes first. */
export default function LinkButtons({ links }) {
  if (!links || !links.length) return null;
  const sorted = [...links].sort((a, b) => isCodeLink(a.url) - isCodeLink(b.url));
  return (
    <div className="lrow">
      {sorted.map(({ url }) => {
        const code = isCodeLink(url);
        return (
          <a key={url} className={`lbtn${code ? "" : " demo"}`} href={safeUrl(url)} target="_blank" rel="noopener noreferrer">
            <Icon name={code ? "github" : "external"} />
            {code ? "Code" : "Demo"}
          </a>
        );
      })}
    </div>
  );
}
