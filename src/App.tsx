import DogImage from "./DogImage";
import NewDogButton from "./NewDogButton";

export default function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>TanStack Query fetching Doggy Demo 🐕</h2>

      <DogImage />
      <NewDogButton />
    </div>
  );
}
