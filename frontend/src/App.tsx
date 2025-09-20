//Import useState

import { useState } from 'react'
import TextField from '@mui/material/TextField';
import Fab from '@mui/material/Fab';
import Box from '@mui/material/Box';



import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';

export default function App() {
  const [grundgehalt, setGrundgehalt] = useState("")
  const [sonstigesPlus, setSonstigesPlus] = useState("")

  const [lohnsteuer, setLohnsteuer] = useState("")
  const [kirchensteuer, setKirchensteuer] = useState("0")
  const [alter, setAlter] = useState("0")
  const [kinder, setKinder] = useState("1")

  const [vorschuss, setVorschuss] = useState("")
  const [sonstiges, setSonstiges] = useState("")

  return (
    <div>
      <h1>Lohnabrechnungs-Rechner</h1>
      <Box sx={{ '& > :not(style)': { m: 0.5 } }}>
        <TextField autoComplete="off" id="outlined-basic" label="Grundgehalt" variant="outlined" type="number" value={grundgehalt} onChange={(e) => setGrundgehalt(e.target.value)} />
        <br />
        <TextField autoComplete="off" id="outlined-basic" label="Sonstiges Einkommen" variant="outlined" type="number" value={sonstigesPlus} onChange={(e) => setSonstigesPlus(e.target.value)} />
        <br />
        <TextField autoComplete="off" id="outlined-basic" label="Lohnsteuer" variant="outlined" type="number" value={lohnsteuer} onChange={(e) => setLohnsteuer(e.target.value)} />
        <br />
        <Fab variant="extended">
          <Box sx={{ '& > :not(style)': { m: 0.25 } }}>
            Kirchensteuer:&nbsp;
            <Fab sx={{ border: Number(kirchensteuer) === 8 ? "2px solid #000000ff" : "" }} variant="extended" size="small" onClick={() => setKirchensteuer("8")}>Baden-Württemberg / Bayern</Fab>
            <Fab sx={{ border: Number(kirchensteuer) === 9 ? "2px solid #000000ff" : "" }} variant="extended" size="small" onClick={() => setKirchensteuer("9")}>Anderes Bundesland</Fab>
            <Fab sx={{ border: Number(kirchensteuer) === 0 ? "2px solid #000000ff" : "" }} size="small" onClick={() => setKirchensteuer("0")}><CloseIcon /></Fab>
          </Box>
        </Fab>
        <br />
        <Fab variant="extended">
          <Box sx={{ '& > :not(style)': { m: 0.25 } }}>
            Alter &nbsp;
            <Fab sx={{ border: Number(alter) === 0 ? "2px solid #000000ff" : "" }} size="small" color="primary" onClick={() => setAlter("0")}>0-23</Fab>
            <Fab sx={{ border: Number(alter) === 1 ? "2px solid #000000ff" : "" }} size="small" color="primary" onClick={() => setAlter("1")}>24+</Fab>
          </Box>
        </Fab>
        <br />
        <Fab variant="extended">
          <Box sx={{ '& > :not(style)': { m: 0.25 } }}>
            Kinder &nbsp;
            <Fab sx={{ border: Number(kinder) === 1 ? "2px solid #000000ff" : "" }} size="small" color="error" onClick={() => setKinder("1")}><CloseIcon /></Fab>
            <Fab sx={{ border: Number(kinder) === 0 ? "2px solid #000000ff" : "" }} size="small" color="success" onClick={() => setKinder("0")}><DoneIcon /></Fab>
          </Box>
        </Fab>
        <br />
        <TextField autoComplete="off" id="outlined-basic" label="Vorschussverrechung" variant="outlined" type="number" value={vorschuss} onChange={(e) => setVorschuss(e.target.value)} />
        <br />
        <TextField autoComplete="off" id="outlined-basic" label="Sonstige Abzüge" variant="outlined" type="number" value={sonstiges} onChange={(e) => setSonstiges(e.target.value)} />
      </Box>

      <>

        <br /><br /><br />
        <Box sx={{ border: "2px solid #000000ff", '& > :not(style)': { m: 1 } }}>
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
        </Box>
      </>
    </div>
  );
}