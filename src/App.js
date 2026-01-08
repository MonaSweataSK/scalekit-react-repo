import React from 'react';
import './style.css';
import data from './data.json';
import LeftNav from './LeftNav';

export default function App() {
  return (
    <div>
      <LeftNav data={data} />
    </div>
  );
}
