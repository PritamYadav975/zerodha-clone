import React from 'react';
function Hero() {
    return ( 
        <>
        
        <section className='container  p-4'>
            <div className='row text-center text-muted mt-5 mb-4 p-3'>
                 <h1 >Charges</h1>
            <p className='fs-3' style={{opacity:'0.6'}}>List of all charges and taxes</p>
            </div>
        </section>
        <div className='container'>
            <div className='row text-center'>
                <div className='col '>
                <img src="media/pricing0.svg" alt="" width='300' />
                <h2 className='mt-3' style={{opacity:'0.7'}}>Free equity delivery</h2>
                <p className='fs-5 text-muted mt-4'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col '>
                <img src="media/pricing2.svg" alt="" width='300'/>
                <h2 className='mt-3' style={{opacity:'0.7'}}>Intraday and F&O trades</h2>
                <p className='fs-5 text-muted mt-4'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col '>
                <img src="media/pricingMF.svg" alt="" width='300'/>
                <h2 className='mt-3' style={{opacity:'0.7'}}>Free direct MF</h2>
                <p className='fs-5 text-muted  mt-4'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>

            </div>

        </div>
       </>
     );
}

export default Hero;