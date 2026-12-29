import React from 'react';
function Education() {
    return ( 
        <div className="container mb-5 my-5">
            <div className="row">
                <div className="col-6 "> 
                  <img src='media/education.svg' alt='Award1'/>
                 </div>   
                <div className="col-6  mt-5 text-muted ">
                     <h2>Free and open market education</h2>
                    <p className="mt-3">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href="" style={{textDecoration: 'none'}}>Versality<i class="fa-solid fa-arrow-right"></i></a>
                    <p className="mt-3">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="" style={{textDecoration: 'none'}}>TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>
                
                 </div>
            </div>    
        </div>    
     );
}

export default Education;