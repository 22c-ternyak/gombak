import GombaItem from "./GombakItem";

const GombakLista = ({ gombak, gombaTorles }) => {
  return (
    <div className="gomba-lista">
      {gombak.length === 0 ? (<h2>Nincs megjeleníthető gomba</h2>) : (gombak.map((gomba) => (
          <GombaItem key={gomba.id} gomba={gomba} torlesGomba={gombaTorles}/>))
        )}
    </div>
  );
};

export default GombakLista;