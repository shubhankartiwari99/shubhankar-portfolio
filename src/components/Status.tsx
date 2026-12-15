import { statusLabel, type ProjectStatus } from "@/lib/content";

export default function Status({ status }: { status: ProjectStatus }) {
  return <span className={`status status-${status}`}>{statusLabel[status]}</span>;
}
