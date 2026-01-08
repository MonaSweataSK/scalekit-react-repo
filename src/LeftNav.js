import React from 'react';
import NavItem from './NavItem';

export default function LeftNav({ data }) {
  console.log('dta', data);
  return (
    <div>
      <h1>LeftNav</h1>
      <NavItem val={data} key={data.id} />
    </div>
  );
}
