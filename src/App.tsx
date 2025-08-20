// import "./App.css";
// import Exercises01 from "./components/Exercises01";
// import Exercise02 from "./components/Exercise02";
// import Exercise03 from "./components/Exercise03";
// import Exercise04 from "./components/Exercise04/Parent_Comp";
// import Exercise05 from "./components/Exercise05/parent";
import Exercise06 from "./components/Exercise06/ListProp";

function App() {
  return (
    <>
      {/* <Exercises01 name="Phạm Thái Sơn" /> */}
      {/* <Exercise02 id={1} name="Nguyễn Văn A" date="01/01/2000" address="Hà Nội" /> */}
      {/* <Exercise03/> */}
      {/* <Exercise04 /> */}
      {/* <Exercise05 id={1} name="Nguyễn Văn A" price={100} quantity={1} /> */}
      <Exercise06 id={[1, 2, 3]} title={["Tại sao nên học ReactJS", "Lập trình ReactJS cơ bản", "Kinh nghiệm phỏng vấn ReactJS"]} content={["Học ReactJS để đi làm", "Nội dung bài viết", "Nội dung bài viết"]} author={["David", "John", "Jane"]} />
    </>
  );
}

export default App;



