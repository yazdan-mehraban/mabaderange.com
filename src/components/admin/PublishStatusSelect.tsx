import type { PublishStatus } from "@prisma/client";
import { publishStatusLabels } from "@/lib/admin/labels";

export function PublishStatusSelect({
  name = "status",
  defaultValue = "draft",
}: {
  name?: string;
  defaultValue?: PublishStatus | string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={name}>
        وضعیت انتشار
      </label>
      <select id={name} name={name} defaultValue={defaultValue} className="field">
        {(Object.keys(publishStatusLabels) as PublishStatus[]).map((key) => (
          <option key={key} value={key}>
            {publishStatusLabels[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
