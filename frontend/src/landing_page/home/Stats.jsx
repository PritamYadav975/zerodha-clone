import React from 'react';
function Stats() {
    return ( 
        <div className='container p-5'>
           
            <div className='row '> 
                <div className='col-6 p-5'>
                   <h1 className='mb-4'>Trust With Confidence</h1>
                   <div className='text-muted fs-5'>
                    <h2>Customer-first always</h2>
                    <p>That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    <h2>No spam or gimmicks</h2>
                    <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href="" style={{textDecoration: 'none'}}>Our philosophies</a>.</p>
                    <h2>The Zerodha universe</h2>
                    <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h2>Do better with money</h2>
                    <p>With initiatives like <a href=""style={{textDecoration: 'none'}}>Nudge</a> and <a href=""style={{textDecoration: 'none'}}>Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                  </div>
                </div> 
                <div className='col-6 p-5 mt-3 fs-5'>
                    <img src='media/ecosystem.png' alt='Stats Image' style={{ height:'80%' ,width: '100%' }}/>
                    <div className='row text-center mt-3'>
                      <div className=' col-6'><a href="" style={{textDecoration: 'none'}}>Explore our products<i class="fa-solid fa-arrow-right"></i></a></div>
                     <div className='col-6'><a href=""style={{textDecoration: 'none'}}>Try Kite demo<i class="fa-solid fa-arrow-right"></i></a></div>
                    </div>
                </div> 
            </div>
        </div>       
     );
}

export default Stats;