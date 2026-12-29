import React from 'react';
function RightSection({imageURL,productName,productDescription,learnMore,kiteConnect}){
    return ( 
                // <div className='container mt-3 '>
                //     <div className='row' style={{alignItems:'center'}}>
                //         <div className='col-1'></div>
                //         <div className='col-5 my-5'>
                //             <h2 className=''>Console</h2>
                //             <p className='fs-5 text-muted' >The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.</p>
                            
                //             <a href=""style={{textDecoration: 'none'}}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
                //         </div>
                //         <div className='col-6'>
                //             <img  src="media/console.png" alt="kite.png" />

                //         </div>
                //     </div>
                    
                // </div>

        

        <div className="container">
            <div className="row align-items-center">
                <div className="col-1"></div>

                <div className="col-4 p-4 text-muted">
                    <h3>{productName}</h3>
                    <p className="fs-5">{productDescription}</p>

                    <div>
                        {learnMore && (
                            <a className="text-decoration-none me-4" href={learnMore}>
                                Learn More
                                <i className="fa-solid fa-arrow-right ms-2"></i>
                            </a>
                        )}

                        {kiteConnect && (
                            <a className="text-decoration-none" href={kiteConnect}>
                                Kite Connect
                                <i className="fa-solid fa-arrow-right ms-2"></i>
                            </a>
                        )}
                    </div>
                </div>

                <div className="col-6 mx-5">
                    <img src={imageURL} alt={productName} />
                </div>

                <div className="col-1"></div>
            </div>
        </div>
    );
}

export default RightSection;    