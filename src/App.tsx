import { PetalScene } from "./components/petal-scene";
import { LuckyDrawContainer } from "./features/lucky-draw/lucky-draw-container";

/**
 * Root application component
 *
 * Architecture:
 * - Clean separation of concerns
 * - Feature-based structure
 * - Composition over inheritance
 *
 * @returns JSX.Element - The main application interface
 */
export default function App() {
  return (
    <>
      <PetalScene />
      <LuckyDrawContainer />
    </>
  );
}
