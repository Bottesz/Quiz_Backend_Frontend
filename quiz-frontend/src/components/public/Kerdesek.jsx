import { useContext } from "react";
import { KerdesekContext } from "../context/KerdesekContext";

function Kerdesek() {
  const { kerdesekLista, loading } = useContext(KerdesekContext);

  if (loading) return <p>Betöltés...</p>;

  return (
    <div>
      <h2>Kérdések listája</h2>
      <ul>
        {kerdesekLista.map((kerdes) => (
          <li key={kerdes.id}>{kerdes.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default Kerdesek;
