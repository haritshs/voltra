import { CurrentLoadCard } from "./features/overview/CurrentLoadCard";

export default function App() {
  return (
    <main className="min-h-screen p-7">
      <CurrentLoadCard valueKw={842} deltaPct={-6} deltaKw={-54} />
    </main>
  );
}