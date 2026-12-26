import { siteConfig as cfg } from "../site.config.ts";
import type { Messages } from "./messages.ts";

// Where a project was done. A current job shows no dates: the project itself may be finished.
export function workplace(m: Messages, id?: string) {
  const job = cfg.experienceNodes.find((n) => n.id === id);
  if (job) {
    const { year } = m.experienceNodes[job.id as keyof Messages["experienceNodes"]];
    return job.active ? job.org : `${job.org} · ${year}`;
  }
  const degree = cfg.educationNodes.find((n) => n.id === id);
  return degree && `${m.educationNodes[degree.id as keyof Messages["educationNodes"]].school} · ${degree.year}`;
}
