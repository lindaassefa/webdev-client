"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import {
  createModuleForCourse,
  deleteModule,
  findModulesForCourse,
  updateModule,
  type CourseModule,
} from "../../../courses/client";

export default function Modules() {
  const { cid } = useParams();
  const courseId = String(cid);
  const [modules, setModules] = useState<CourseModule[]>([]);

  useEffect(() => {
    findModulesForCourse(courseId).then(setModules);
  }, [courseId]);

  const onCreate = async (name: string) => {
    const created = await createModuleForCourse(courseId, {
      name,
      course: courseId,
    });
    setModules([...modules, created]);
  };
  const onRemove = async (moduleId: string) => {
    await deleteModule(moduleId);
    setModules(modules.filter((module) => module._id !== moduleId));
  };
  const onEdit = (moduleId: string) => {
    setModules(
      modules.map((module) =>
        module._id === moduleId ? { ...module, editing: true } : module,
      ),
    );
  };
  const onUpdate = async (module: CourseModule) => {
    const saved = await updateModule({ ...module, editing: false });
    setModules(
      modules.map((item) =>
        item._id === module._id ? { ...saved, editing: false } : item,
      ),
    );
  };

  return (
    <div>
      <ModulesControls onCreate={onCreate} />
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module) => (
          <Module
            key={module._id}
            module={module}
            onRemove={onRemove}
            onEdit={onEdit}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </div>
  );
}
