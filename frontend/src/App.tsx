//Import useState

import { useState } from 'react'


export default function App() {
  const [grundgehalt, setGrundgehalt] = useState("")
  const [sonstigesPlus, setSonstigesPlus] = useState("")

  const [lohnsteuer, setLohnsteuer] = useState("")
  const [kirchensteuer, setKirchensteuer] = useState("")
  const [alter, setAlter] = useState("")
  const [kinder, setKinder] = useState("")

  const [vorschuss, setVorschuss] = useState("")
  const [sonstiges, setSonstiges] = useState("")

  return (
    <div>
      <h1>Lohnabrechnungs-Rechner</h1>
      Grundgehalt: <input type="number" placeholder="Grundgehalt" value={grundgehalt} onChange={(e) => setGrundgehalt(e.target.value)} />
      <br />
      Sonstiges Einkommen: <input type="number" placeholder="Sonstiges Einkommen" value={sonstigesPlus} onChange={(e) => setSonstigesPlus(e.target.value)} />
      <br />
      Lohnsteuer: <input type="number" placeholder="Lohnsteuer" value={lohnsteuer} onChange={(e) => setLohnsteuer(e.target.value)} />
      <br />
      Kirchensteuer:&nbsp;
      <button onClick={() => setKirchensteuer("8")}>Baden-Württemberg / Bayern</button>
      <button onClick={() => setKirchensteuer("9")}>Anderes Bundesland</button>
      <button onClick={() => setKirchensteuer("0")}>Keine Kirchensteuern</button>
      <br />
      Alter:
      <button onClick={() => setAlter("0")}>0-23</button>
      <button onClick={() => setAlter("1")}>24+</button>
      <br />
      Kinder
      <button onClick={() => setKinder("0")}>Ja</button>
      <button onClick={() => setKinder("1")}>Nein</button>
      <br />
      Vorschussverrechung: <input type="number" placeholder="Vorschussverrechung" value={vorschuss} onChange={(e) => setVorschuss(e.target.value)} />
      <br />
      Sonstige Abzüge: <input type="number" placeholder="Sonstige Abzüge" value={sonstiges} onChange={(e) => setSonstiges(e.target.value)} />


      <>

        <br /><br /><br />
        Grundgehalt: {Number(grundgehalt) > 0 ? grundgehalt : 0}€
        <br />
        VWL: {Number(sonstigesPlus) > 0 ? sonstigesPlus : 0}€
        <br />
        <b>Bruttolohn: {Number(grundgehalt) + Number(sonstigesPlus)}€</b>
        <br /><br />
        Lohnsteuer: {Number(lohnsteuer) > 0 ? lohnsteuer : 0}€
        <br />
        Kirchensteuer ({Number(kirchensteuer) > 0 ? kirchensteuer : 0}%): {Number(kirchensteuer) / 100 * Number(lohnsteuer)}€
        <br />
        Krankenversicherung (7,3%): {0.073 * (Number(grundgehalt) + Number(sonstigesPlus))}€
        <br />
        Pflegeversicherung (1,8%): {0.018 * (Number(grundgehalt) + Number(sonstigesPlus))}€
        <br />
        - Beitragszuschlag: (0,6%): {0.006 * (Number(grundgehalt) + Number(sonstigesPlus)) * Number(kinder) * Number(alter)}€
        <br />
        Rentenversicherung (9,3%): {0.093 * (Number(grundgehalt) + Number(sonstigesPlus))}€
        <br />
        Arbeitslosenversicherung (1,3%): {0.013 * (Number(grundgehalt) + Number(sonstigesPlus))}€
        <br />
        <b>Nettolohn: {(Number(grundgehalt) + Number(sonstigesPlus)) - ((Number(lohnsteuer)) * (1 + (Number(kirchensteuer) / 100)) + ((0.197 + (0.006 * Number(alter) * Number(kinder))) * (Number(grundgehalt) + Number(sonstigesPlus))))}€</b>
        <br /><br />
        Vorschussverrechnung: {Number(vorschuss) > 0 ? vorschuss : 0}€
        <br />
        Sonstige Abzüge: {Number(sonstiges) > 0 ? sonstiges : 0}€
        <br />
        <b>Ausbezahlter Lohn: {((Number(grundgehalt) + Number(sonstigesPlus)) - ((Number(lohnsteuer)) * (1 + (Number(kirchensteuer) / 100)) + ((0.197 + (0.006 * Number(alter) * Number(kinder))) * (Number(grundgehalt) + Number(sonstigesPlus))))) - Number(vorschuss) - Number(sonstiges)}€</b>
      </>
    </div>
  );
}