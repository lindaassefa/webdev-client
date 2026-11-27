"use client";

import Lesson from "./Lesson";
import ModuleControlButtons from "./ModuleControlButtons";
import type { CourseModule } from "../../../courses/client";

export default function Module({
  module,
  onRemove,
  onEdit,
  onUpdate,
}: {
  module: CourseModule;
  onRemove: (moduleId: string) => void;
  onEdit: (moduleId: string) => void;
  onUpdate: (module: CourseModule) => void;
}) {
  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        {module.editing ? (
          <input
            className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
            defaultValue={module.name}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onUpdate({ ...module, name: e.currentTarget.value, editing: false });
              }
            }}
          />
        ) : (
          <span>{module.name}</span>
        )}
        <ModuleControlButtons
          moduleId={module._id}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      </div>
      <ul className="wd-lessons m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson key={lesson._id} title={lesson.name} />
        ))}
      </ul>
    </li>
  );
}
