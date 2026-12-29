import React from 'react';
function Team() {
    return (  
        <>
         <div className='container mb-5'>
            <div className='row '>
                <div className='col-1'></div>
                <div className='col-5 text-center mt-3'>
                    <img className='rounded-circle mb-2 mt-5' height='300'  src="media/profile.jpg" alt="profile.jpg" />
                    <h3>Pritam Yadav</h3>
                    <p>Founder,CEO</p>
                </div>
                <div className='col-5 fs-5 text-muted'>
                    <h2 className='mb-4 mt-2'>People</h2>
                    <p className='mt-5' >Pritam bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                   <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing football is his zen.</p>

              <p>Connect on <a style={{textDecoration:'none'}} href="">Homepage</a> / <a style={{textDecoration:'none'}} href="">TradingQnA</a> / <a style={{textDecoration:'none'}} href="">Twitter</a></p>
                </div>
                <div className='col-1'></div>
            </div>
         </div>
        </>
    );
}

export default Team;