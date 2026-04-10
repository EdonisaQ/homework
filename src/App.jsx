import State from "./components/State";
import React from "react";
import UseEffect from "./components/UseEffect";
// import UseStateComponent from "./components/useStateComponent";
// import ClickEvent from "./components/ClickEvent";
// import OnChangeEvent from "./components/OnChangeEvent";
// import TwoStateComponents from "./components/TwoStateComponents";
// import DarkMode from "./components/DarkMode";
// import RenderList from "./components/Lists/RenderList";
// import RenderListObjects from "./components/Lists/RenderListObjects";
// import Courses from "./components/Lists/Courses";
import Header from "./components/Project/Header";
import StudentCounter from "./components/Project/StudentCounter";
import Courses from "./components/Project/Courses";
import StudentList from "./components/Project/StudentList";
import FormSubmit from "./components/form/FormSubmit";
import Homework from "./components/homework/Homework";
function App() {
    // const courses = [
    //     {
    //         id: 1,
    //         title: "React",
    //         instructor: "leotrimi",
    //         price: 200
    //     }, {
    //         id: 2,
    //         title: "Javascript",
    //         instructor: "leoni",
    //         price: 200
    //     }, {
    //         id: 1,
    //         title: "Html & Css",
    //         instructor: "edonisa",
    //         price: 300
    //     },
    // ]
    return (
        <>
            <Header />
            <StudentCounter />
            <Courses />
            <StudentList />
            <FormSubmit/>
            <hr/>
            <Homework/>
            {/* <State /> */}
            {/* <UseEffect /> */}
            {/* <UseStateComponent /> */}
            {/* <hr /> */}
            {/* <ClickEvent /> */}
            {/* <OnChangeEvent /> */}
            {/* <TwoStateComponents /> */}
            {/* <DarkMode /> */}
            {/* <hr /> */}
            {/* <hr /> */}
            {/* <RenderList /> */}
            {/* <RenderListObjects /> */}
            {/* <hr /> */}
        </>
    );
}
export default App;