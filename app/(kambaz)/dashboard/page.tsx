"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import { useAccountContext } from "../account/AccountContext";
import {
  createCourse,
  createCoursePublic,
  deleteCourse,
  emptyCourse,
  enrollIntoCourse,
  fetchAllCourses,
  findMyCourses,
  unenrollFromCourse,
  updateCourse,
  type Course,
} from "../courses/client";

export default function Dashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [mine, setMine] = useState<string[]>([]);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const { currentUser } = useAccountContext();
  const [showAll, setShowAll] = useState(false);

  async function loadCourses() {
    try {
      if (currentUser && !showAll) {
        const enrolled = await findMyCourses();
        setCourses(enrolled);
        setMine(enrolled.map((item) => item._id));
      } else {
        const all = await fetchAllCourses();
        setCourses(all);
        if (currentUser) {
          const enrolled = await findMyCourses();
          setMine(enrolled.map((item) => item._id));
        } else {
          setMine([]);
        }
      }
    } catch {
      setCourses([]);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, showAll]);

  async function addCourse() {
    if (currentUser) await createCourse(course);
    else await createCoursePublic(course);
    setCourse(emptyCourse);
    await loadCourses();
  }

  async function saveCourse() {
    await updateCourse(course);
    await loadCourses();
  }

  async function removeCourse(courseId: string) {
    await deleteCourse(courseId);
    await loadCourses();
  }

  async function toggleEnroll(courseId: string) {
    if (!currentUser) return;
    if (mine.includes(courseId)) await unenrollFromCourse(currentUser._id, courseId);
    else await enrollIntoCourse(currentUser._id, courseId);
    await loadCourses();
  }

  return (
    <div id="wd-dashboard">
      <div className="flex items-center justify-between gap-2">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        {/* on your own */}
        <button
          type="button"
          id="wd-show-enrollments"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={() => setShowAll(!showAll)}
        >
          Enrollments
        </button>
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={addCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={saveCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />
      {/* on your own */}
      <input
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.number}
        onChange={(e) => setCourse({ ...course, number: e.target.value })}
        id="wd-my-course-number"
      />
      <input
        type="date"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.startDate}
        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        id="wd-course-start-date"
      />
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolled={mine.includes(c._id)}
            onEdit={() => setCourse(c)}
            onDelete={() => removeCourse(c._id)}
            onToggleEnroll={() => toggleEnroll(c._id)}
          />
        ))}
      </div>
    </div>
  );
}
