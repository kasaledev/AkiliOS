import React from "react";
import { Nav, SystemDrawer, TopBar } from "./components/Chrome";
import { Exam } from "./teacher/Exam";
import { Lesson } from "./teacher/Lesson";
import { Classroom } from "./teacher/Classroom";
import { Mastery } from "./student/Mastery";
import { Today } from "./student/Today";
import { Tutor } from "./student/Tutor";
import { useStore } from "./state/store";

const App: React.FC = () => {
  const { role, tab } = useStore();
  return (
    <div className="app">
      <TopBar />
      <Nav />
      <main className="main">
        {role === "student" ? (
          <>
            <Today hidden={tab !== "today"} />
            <Tutor hidden={tab !== "tutor"} />
            <Mastery hidden={tab !== "mastery"} />
          </>
        ) : (
          <>
            <Classroom hidden={tab !== "class"} />
            <Lesson hidden={tab !== "lesson"} />
            <Exam hidden={tab !== "exam"} />
          </>
        )}
      </main>
      <SystemDrawer />
    </div>
  );
};

export default App;
