import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccount() {
    return ( 
        
        <div className='container text-center text-muted p-5'>
           <h2 className='mt-5'>Open a Zerodha account</h2>
           <p className='mt-3 fs-5'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
           <Link to="/signup
           "><button className='btn btn-primary btn-lg mt-4'>Sign Up for free</button></Link>
        </div>
        
        
       
     );
}

export default OpenAccount;