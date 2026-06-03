import { useRef } from "react";
import Card from "../wrappers/Card";
import Swal from "sweetalert2";
import styles from "./GombakForm.module.css";

const GombakForm = ({ adatKuldeseAppnak }) => {
  const nevRef = useRef();
  const arRef = useRef();
  const mennyisegRef = useRef();
  const leirasRef = useRef();
  const imgRef = useRef();

  const urlapKuldese = (event) => {
    event.preventDefault();
    osszegzes();
  };

  const osszegzes = () => {
    const nev = nevRef.current.value.trim();
    const ar = Number(arRef.current.value);
    const mennyiseg = Number(mennyisegRef.current.value);
    const leiras = leirasRef.current.value.trim();
    const img = imgRef.current.value.trim();

    if (!nev || !ar || !mennyiseg || !leiras || !img) {
      Swal.fire({
        icon: "error",
        title: "Hiba",
        text: "Kérem töltse ki az összes mezőt!",
      });
      return;
    }

    if (ar <= 0) {
      Swal.fire({
        icon: "error",
        title: "Hiba",
        text: "Az árnak nagyobbnak kell lennie 0-nál!",
      });
      return;
    }

    if (mennyiseg <= 0) {
      Swal.fire({
        icon: "error",
        title: "Hiba",
        text: "A mennyiségnek legalább 1-nek kell lennie!",
      });
      return;
    }

    const mentesAdatbazisba = async () => {
      try {
        const valasz = await fetch("http://localhost:3000/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("token"),
          },
          body: JSON.stringify({
            name: nev,
            description: leiras,
            img_url: img,
            stock: mennyiseg,
            price: ar,
          }),
        });

        if (valasz.ok) {
          const adat = await valasz.json();

          Swal.fire({
            icon: "success",
            title: "Siker",
            text: "A termék sikeresen mentve!",
          });

          adatKuldeseAppnak(adat);

          nevRef.current.value = "";
          arRef.current.value = "";
          mennyisegRef.current.value = "";
          leirasRef.current.value = "";
          imgRef.current.value = "";
        } else {
          Swal.fire({
            icon: "error",
            title: "Hiba",
            text: "A termék mentése nem sikerült!",
          });
        }
      } catch (error) {
        console.error("Hiba:", error);

        Swal.fire({
          icon: "error",
          title: "Hiba",
          text: "Nem sikerült kapcsolódni a szerverhez!",
        });
      }
    };

    mentesAdatbazisba();
  };

  return (
    <Card>
      <div className={styles.container}>
        <h2 className={styles.title}>Gomba webshop - termék felvitele</h2>

        <form className={styles.form} onSubmit={urlapKuldese}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="nev">Termék neve</label>
            <input className={styles.input} type="text"  id="nev" ref={nevRef}/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="img">Kép URL</label>
            <input className={styles.input} type="text" id="img" ref={imgRef}placeholder="https://pelda.hu/kep.jpg"/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="ar">Ár (Ft)</label>
            <input className={styles.input} type="number" id="ar" ref={arRef}/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="mennyiseg"> Mennyiség</label>
            <input className={styles.input} type="number" id="mennyiseg" ref={mennyisegRef}/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="leiras"> Leírás</label>
            <textarea className={styles.textarea} id="leiras" ref={leirasRef} ></textarea>
          </div>

          <button className={styles.button} type="submit"> Hozzáadás</button>
        </form>
      </div>
    </Card>
  );
};

export default GombakForm;