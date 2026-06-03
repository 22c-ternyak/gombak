import Swal from "sweetalert2";
import Card from "../wrappers/Card";
import styles from "./GombakItem.module.css";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/LoginContext";

const GombakItem = ({ gomba, torlesGomba }) => {
  const { isLogged } = useAuth();

  const handleDelete = async (id) => {
    const torlesMegerositese = window.confirm(
      "Biztosan törölni szeretnéd ezt a terméket?"
    );

    if (torlesMegerositese) {
      try {
        const valasz = await fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("token"),
          },
        });

        if (valasz.ok) {
          Swal.fire({
            icon: "success",
            title: "Sikeres törlés",
            text: "A termék sikeresen törölve lett!",
          });

          torlesGomba(id);
        } else {
          Swal.fire({
            icon: "error",
            title: "Hiba",
            text: "A termék törlése nem sikerült!",
          });
        }
      } catch (error) {
        console.error(error);

        Swal.fire({
          icon: "error",
          title: "Hiba",
          text: "Szerverhiba történt!",
        });
      }
    }
  };

  return (
    <Card>
      <div className={styles.container}>
        <h3 className={styles.nev}>{gomba.name}</h3>

        <img src={gomba.img_url}alt={gomba.name}className={styles.kep}/>

        <p className={styles.leiras}>{gomba.description}</p>

        <p className={styles.adatok}>Készlet: {gomba.stock} db </p>

        <p className={styles.ar}>Ár: {gomba.price} Ft</p>
      </div>

      {isLogged && (<button onClick={() => handleDelete(gomba.id)}>Törlés</button>)}

      <NavLink to={`/gomba/${gomba.id}`}><button>Részletek</button></NavLink>
    </Card>
  );
};

export default GombakItem;