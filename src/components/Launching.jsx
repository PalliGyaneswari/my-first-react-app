
import React from 'react';
import './Launching.css';
function Launching(){
  return (
    <div className='launching'>
      <h1 className='h'>🔒 Password K</h1>
      <h1 className='h1'>Coming Soon</h1>
      <p className='p'>A smart, secure password system designed by <strong>Palli Gyaneswari</strong>.</p>
      <p className='p1'>we're launching soon.Stay tuned!</p>
      <button className='button' onClick={() => window.open("https://forms.gle/TNtn1hSXnpRDxGdd6", "_blank")}>Notify me</button>

     <footer className="footer">
        © {new Date().getFullYear()} Palli Gyaneswari | All rights reserved.
      </footer>
    </div>
  );
};
export default Launching;