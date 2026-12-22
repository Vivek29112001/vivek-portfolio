"use client";

import { career } from "@/content/work";
import { useSeen } from "@/lib/hooks";

function Entry({ job }: { job: (typeof career)[number] }) {
  const { ref, seen } = useSeen<HTMLLIElement>(0.4);
  return (
    <li ref={ref} data-seen={seen}>
      <p className="career-when">{job.when}</p>
      <div>
        <h3>{job.role}</h3>
        <p className="career-where">{job.where}</p>
        <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </li>
  );
}

export function Career() {
  return <ol className="career">{career.map((j) => <Entry key={j.when} job={j} />)}</ol>;
}
