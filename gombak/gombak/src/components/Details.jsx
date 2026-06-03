import { useParams, useNavigate } from "react-router-dom";

function Details({ gombak }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const gomba = gombak.find(
    (item) => item.id === Number(id)
  );

  if (!gomba) {
    return <h1>Nincs ilyen gomba</h1>;
  }

  return (
    <div>
      <h1>{gomba.name}</h1>

      <img src={gomba.img} alt={gomba.name} width="500"
      />

      <p>
        <strong>Típus:</strong> {gomba.type}
      </p>

      <p>
        <strong>Kategória:</strong> {gomba.category}
      </p>

      <p>
        <strong>Ár:</strong> {gomba.price} Ft
      </p>

      <p>
        <strong>Leírás:</strong> {gomba.description}
      </p>

      <button onClick={() => navigate(-1)}> Vissza</button>
    </div>
  );
}

export default Details;