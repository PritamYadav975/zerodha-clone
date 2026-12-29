import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return ( 
     <div className='container p-2 text-muted mb-5'>
        <div className='row text-center'>
            <img src='media/homeHero.png' className="mb-1 " alt='Hero Image' style={{width:'90%'}}/>
            <h1 className=' '>Invest in your future with confidence</h1>
            <p className="fs-5">Join millions of investors who trust our platform to grow their wealth. Start your investment journey today and take control of your financial future.</p>
            <Link  to="/signup"> <button className="btn btn-primary  fs-5" style={{width: '20%', margin:' 0 auto',opacity:'0.8'}}>Sign Up for free</button> </Link>
        </div>
     </div>
     );
}   

export default Hero;   