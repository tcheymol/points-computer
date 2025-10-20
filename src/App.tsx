import React from 'react';
import './App.css';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';


const valuePoint = 9.52;

const initialIndexes = [190, 195, 210, 235, 245, 265, 280, 285, 290, 295, 305, 320, 330, 350, 355, 360, 365, 480, 515];

const years = Array(22).fill(0).map((x, i) => i);

const computeM1H2Bonus = (n: number) => {
    return Math.floor(n / 2) * 10;
}

const computeM1Bonus = (n: number) => {
    if (n < 1) return 0;
    if (n < 3) return 5;
    if (n < 5) return 10;
    if (n < 7) return 15;
    if (n < 9) return 20;
    if (n < 11) return 25;
    if (n < 14) return 30;
    if (n < 17) return 35;
    if (n < 21) return 40;
    return 45;
}


const computeM2Bonus = (n: number) => {
    if (n < 3) return 1;
    if (n < 6) return 1.03;
    if (n < 9) return 1.06;
    if (n < 12) return 1.09;
    if (n < 15) return 1.12;
    if (n < 18) return 1.15;
    return 1.18;
}

const computeDiff = (index: number, year: number) => {
    const M1 = computeM1Bonus(year);
    const M1H2 = computeM1H2Bonus(year);
    const M2 = computeM2Bonus(year);

    return (Math.trunc((index + M1H2) * valuePoint) - Math.trunc((index + M1) * M2 * valuePoint));
}


const computeDiffYear = (index: number, year: number) => 13 * computeDiff(index, year);

const computeCumul = (index: number, year: number) => years.slice(0, year + 1).reduce((acc, y) => acc + computeDiffYear(index, y), 0);

const computeM1Salary = (index: number, year: number) => Math.trunc((index + computeM1Bonus(year)) * computeM2Bonus(year) * valuePoint);
const computeM2Salary = (index: number, year: number) => Math.trunc((index + computeM1H2Bonus(year)) * valuePoint);

const computeTotalH1 = (index: number, year: number) => years.slice(0, year + 1).reduce((acc, y) => acc + 13 * computeM1Salary(index, y), 0);
const computeTotalH2 = (index: number, year: number) => years.slice(0, year + 1).reduce((acc, y) => acc + 13 * computeM2Salary(index, y), 0);


const App = () => {
    const [newIndex, setNewIndex] = React.useState<number>(190);
    const [indexes, setIndexes] = React.useState<number[]>(initialIndexes);

    return (
        <div className="App" style={{ padding: '2em' }}>
            <div>
                <TextField
                    id="outlined-controlled"
                    label="Nouvel indice"
                    value={newIndex}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                        setNewIndex(parseInt(event.target.value));
                    }}

                />

                <Button variant="contained" onClick={() => setIndexes([...indexes, newIndex])} >
                    Ajouter cet indice
                </Button>

                <hr />


                <Typography variant="h2" gutterBottom>
                    Hypothèses 1 et 2
                </Typography>

                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Indice</TableCell>
                                {years.map(year => <TableCell>{year + 1}</TableCell>)}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {indexes.map((index) =>
                                <TableRow
                                    key={index}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell key={0}>{index}</TableCell>
                                    {years.map((year: number) => {
                                        const M1 = computeM1Bonus(year);
                                        const M1H2 = computeM1H2Bonus(year);
                                        const M2 = computeM2Bonus(year);

                                        const M1Salary = computeM1Salary(index, year);
                                        const M2Salary = computeM2Salary(index, year);

                                        const diff = computeDiff(index, year);
                                        const diffYear = computeDiffYear(index, year);

                                        const cumul = computeCumul(index, year);
                                        const totalH1 = computeTotalH1(index, year);
                                        const totalH2 = computeTotalH2(index, year);

                                        return (
                                            <TableCell key={year}>
                                                <div>
                                                    H1(
                                                    <span style={{ color: 'red' }}>+{M1}</span>/
                                                    <span style={{ color: 'green' }}>{index + M1}</span>x
                                                    <span style={{ color: 'purple' }}>{M2}</span>x{valuePoint})
                                                    <span style={{ color: 'blue' }}>{M1Salary}</span>
                                                    <hr />
                                                    H2(
                                                    <span style={{ color: 'red' }}>+{M1H2}</span>/
                                                    <span style={{ color: 'green' }}>{index + M1H2}</span>x{valuePoint})
                                                    <span style={{ color: 'blue' }}>{M2Salary}</span>
                                                    <hr />
                                                    DIFF MOIS:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold', color: diff > 0 ? 'green' : 'red' }}>
                                                        {diff}
                                                    </span><br />
                                                    DIFF AN:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold', color: diffYear > 0 ? 'green' : 'red' }}>
                                                        {diffYear}
                                                    </span><br />
                                                    CUMUL DIFF:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold', color: cumul > 0 ? 'green' : 'red' }}>
                                                        {cumul}
                                                    </span><br /><hr />
                                                    TOTAL 1A H1:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>
                                                        {13 * computeM1Salary(index, year)}
                                                    </span><br />
                                                    TOTAL {year + 1}A H1:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>
                                                        {totalH1}
                                                    </span><br /><hr />
                                                    TOTAL 1A H2:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>
                                                        {13 * computeM2Salary(index, year)}
                                                    </span><br />
                                                    TOTAL {year + 1}A H2:
                                                    <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>
                                                        {totalH2}
                                                    </span><br />
                                                </div>
                                            </TableCell>
                                        )
                                    })}
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

            </div>
        </div>
    );
}

export default App;
