import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row mb-5'>
                <div className='col-6 p-5'>
                    <img src='media/largestBroker.svg' alt='Award1'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5 mt-3'>2+ million Zerodha users contribute to over 15% of the Indian retail trading market</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>Futures and Options</li>
                                <li>Commodities derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>Stocks</li>
                                <li>ETFs</li>
                                <li>Mutual Funds</li>
                            </ul>
                        </div>
                    </div>
                   <img src='media/pressLogos.png' alt='Award1' style={{ width: '90%' }}/>
                </div>
            </div>
        </div>
    );
}

export default Awards;