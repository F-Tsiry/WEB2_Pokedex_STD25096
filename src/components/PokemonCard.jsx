
const PokemonCard = ({ id, name, image }) => {
  return (
    <li className="card">
      <span className="card-id">#{id.toString().padStart(3, '0')}</span>
      <img src={image} alt={name} className="card-image"/>
      <h3 className="card-name">{name}</h3>
    </li>
  );
};

export default PokemonCard;