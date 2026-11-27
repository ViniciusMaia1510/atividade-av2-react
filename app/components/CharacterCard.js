export default function CharacterCard({ personagem }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "220px"
    }}>
      <img
        src={personagem.image}
        alt={personagem.name}
        width="100%"
      />

      <h2>{personagem.name}</h2>
      <p>Espécie: {personagem.species}</p>
      <p>Status: {personagem.status}</p>
    </div>
  );
}