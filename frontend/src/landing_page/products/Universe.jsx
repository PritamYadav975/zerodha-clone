import React from 'react';
import { Link } from 'react-router-dom';

function Universe() {
    return ( 
        <div className='container text-center text-muted my-5 mb-4 p-4' >
            <h2 className='mt-5 '>The Zerodha Universe</h2>
            <p className='fs-5'>Extend your trading and investment experience even further with our partner platforms</p>
            <div className='row mt-5'>
                <div className='col mt-4 p-3'>
                    <img src="media/zerodhaFundhouse.png" alt="zerodha.png" width='200'/><br /><br />
                    <p>Our asset management venture
                    that is creating simple and transparent index funds to help you save for your goals.</p>
                </div>
                <div className='col mt-4 p-3'>
                    <img src="media/smallcaseLogo.png" alt="zerodha.png" width='210' height='60'/><br /><br />
                    <p>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
                </div>
                <div className='col mt-4 p-3'>
                    <img src="media/streakLogo.png" alt="xerodha.png" width='200' /><br /><br />
                    <p>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                </div>
                

            </div>
                       <Link to="/signup"><button className="btn btn-primary  fs-5 mt-4" style={{width: '20%', margin:' 0 auto',opacity:'0.8'}}>Sign Up for free</button></Link>  

        </div>
      );
    }

export default Universe;