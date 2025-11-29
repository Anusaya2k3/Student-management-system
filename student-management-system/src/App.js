import React from "react";
import Header from "./components/Header";
import MainContent from "./components/Maincontent";
import StudentList from "./components/StudentList";
import AddStudentForm from "./components/AddStudentForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <MainContent />
      <StudentList />
      <AddStudentForm />
      <Footer />
    </>
  );
}

export default App;
