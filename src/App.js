import "./styles.css";
import VirtualizedList from "./VirtualizedList";

export default function App() {
  const list = Array.from({ length: 100000 }).map((_, i) => i);
  return (
    <div className="App">
      <VirtualizedList height={420} width={200} data={list} itemHeight={35} />
    </div>
  );
}
