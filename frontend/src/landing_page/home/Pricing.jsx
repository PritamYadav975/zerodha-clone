import React from 'react';


function Pricing() {
    return ( 
        <div className="container  my-5">
            <div className="row">
                <div className="col-4 text-muted">
                    <h1 className="mb-3">Unbeatable Pricing</h1>
                    <p>We charge a flat fee of ₹20 or 0.03% (whichever is lower) per executed order for equity delivery, intraday, and F&O trades across all segments. No hidden charges, no software fees, no maintenance costs.</p>
                    <a href="" style={{textDecoration: 'none'}}>See Pricing<i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-2"></div>
                <div className="col-6"> 
                    <div className="row text-center">
                        <div className="col-6">
                            <div className="card p-3 mb-3">
                                <h2 className='mb-3'>₹0</h2>
                                <p>Free equity delivery and mutual funds.</p>
                            </div>
                        </div>
                         <div className="col-6">
                            <div className="card p-3 mb-3">
                                <h2 className='mb-3'>₹0</h2>
                                <p>Free opening accounts.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}



export default Pricing;
