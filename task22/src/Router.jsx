import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = () => {
  return (
    <>
      <h1>Home</h1>
    </>
  );
};
const About = () => {
  return (
    <>
      <h1>About</h1>
    </>
  );
};
const App = () => {
  return (
    <BrowserRouter>
      <Routes />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<Home />} />
      <Routes />
    </BrowserRouter>
  );
};
export default App;
