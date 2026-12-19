import type { ExperienceRole } from "@/types/portfolio";
import { External, Tags } from "./EntryParts";

export default function ExperienceTimeline({ roles }: { roles: ExperienceRole[] }) {
  return (
    <ol className="entries">
      {roles.map(({ title, company, period, summary, detail, url, tags }) => {
        const heading = <>{title} <span className="middot">·</span> {company}</>;
        return (
          <li className={url ? "row linked" : "row"} key={title + period}>
            <span className="date">{period}</span>
            <div>
              <h3>{url ? <External url={url}>{heading}</External> : heading}</h3>
              <p>{summary}</p>
              {detail && <p>{detail}</p>}
              <Tags tags={tags} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
