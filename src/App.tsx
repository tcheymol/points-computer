import React from 'react';
import logo from './logo.svg';
import './App.css';

const valuePoint = 9.52;
const indexes = [190, 320, 515];

const yearsM1 = [1, 3, 5, 6, 9, 11, 14, 17];
const yearsM2 = [3, 6, 9, 12, 15, 18];


const computeM1Bonus = (n) => yearsM1.includes(n) ? 1.05 : 1;
const computeM2Bonus = (n) => yearsM2.includes(n) ? 1 + n/100 : 1;

const computeSalaire  = (index, year) =>
    index * computeM1Bonus(year) * computeM2Bonus(year) * valuePoint;



function App() {
    const [initialIndex, setInitialIndex] = React.useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <input
            className="App-input" type="text" placeholder="Indice"
            onCha
        />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
