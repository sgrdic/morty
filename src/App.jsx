import { Routes, Route, Link } from "react-router";
import ListPage from "./components/ListPage/ListPage";
import DetailPage from "./components/DetailPage/DetailPage";

function App() {
  return (
    <>
      <nav>
        <Link to="/">ListPage</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/character/:id" element={<DetailPage />} />
      </Routes>
    </>
  );
}
export default App;
