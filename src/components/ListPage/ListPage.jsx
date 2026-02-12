import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "./ListPage.module.css"

function ListPage() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then(res => res.json())
      .then(data => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Učitavanje...</p>;
  if (error) return <p>Greška pri dohvaćanju podataka.</p>;

  return (
    <div className={styles.container}>
      {characters.map(character => (
        <Link
          key={character.id}
          to={`/character/${character.id}`}
          className={styles.cardLink}
        >
          <div className={styles.card}
            
          >
            <h3>{character.name}</h3>
            <p>Species: {character.species}</p>
            <p>Gender: {character.gender}</p>
            <p>Location: {character.location.name}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default ListPage;