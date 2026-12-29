import React from 'react';
function Footer() {
    return (
        <div className='footer border-top bg-light py-5'>
            <div className='container'>
                <div className='row '>
                    <div className='col-3'>
                        <img src="media/logo.svg" alt="Logo.img" style={{ width: '60%' }} />
                        <p className="mt-3">&copy; 2010 - 2026, Zerodha Broking Ltd.
                            <br />All rights reserved.</p>
                        <div className='d-flex flex-wrap gap-2 mt-3 social-icons'>    
                        <i className="fa-brands fa-x-twitter"></i>
                        <i className="fa-brands fa-facebook"></i>
                        <i className="fa-brands fa-linkedin"></i>
                        <i className="fa-brands fa-youtube"></i>
                        <i className="fa-brands fa-instagram"></i>
                        <i className="fa-brands fa-whatsapp"></i>
                        <i className="fa-brands fa-telegram"></i>
                        </div>
                        <img  src="media/appstoreBadge.svg" alt="QR Code" style={{ width: '40%',marginTop: '20px' }} />&nbsp;&nbsp;&nbsp;&nbsp;
                        <img  src="media/googlePlayBadge.svg" alt="QR Code" style={{ width: '40%',marginTop: '20px' }} />

                    </div>
                    <div id='footerHead' className='col'>
                        <p className="fw-bold"  >Account</p>
                        <a href="#">Open demat account</a><br />
                        <a href="#" >Minor demat account</a><br />
                        <a href="#" >NRI demat account</a><br />
                        <a href="#" >HUF demat account</a><br />
                        <a href="#" >Commodity</a><br />
                        <a href="#" >Dematerialisation</a><br />
                        <a href="#" >Fund transfer</a><br />
                        <a href="#" >MTF</a>

                    </div>
                    <div id='footerHead' className='col'>
                        <p className="fw-bold"  >Support</p>
                        <a href="#" >Contact us</a><br />
                        <a href="#" >Support portal</a><br />
                        <a href="#" >How to file a complaint?</a><br />
                        <a href="#" >Status of your complaints</a><br />
                        <a href="#" >Bulletin</a><br />
                        <a href="#" >Circular</a><br />
                        <a href="#" >Z-Connect blog</a><br />
                        <a href="#" >Downloads</a>
                    </div>
                    <div id='footerHead' className='col'>
                        <p className="fw-bold"  >Company</p>
                        <a href="#" >About</a><br />
                        <a href="#" >Philosophy</a><br />
                        <a href="#" >Press & media</a><br />
                        <a href="#" >Careers</a><br />
                        <a href="#" >Zerodha Cares (CSR)</a><br />
                        <a href="#" >Zerodha.tech</a>
                        <a href="#" >Open source</a>
                        <a href="#" >Referral program</a>
                    </div>
                    <div id='footerHead' className='col'>
                        <p className="fw-bold"  >Quick Links</p>
                        <a href="#" >Upcoming IPOs</a><br />
                        <a href="#" >Brokerage charges</a><br />
                        <a href="#" >Market holidays</a><br />
                        <a href="#" >Economic calendar</a><br />
                        <a href="#" >Calculators</a><br />
                        <a href="#" >Markets</a><br />
                        <a href="#" >Sectors</a><br />
                        <a href="#" >Gift Nifty</a>
                    </div>

                </div>
                <div className='mt-5 text-muted' style={{ fontSize: '14px' }}>
                    <p>Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a style={{ textDecoration: 'none'}} href="mailto:complaints@zerodha.com">complaints@zerodha.com</a>, for DP related to <a style={{ textDecoration: 'none'}} href="mailto:dp@zerodha.com">dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

                    <p>Procedure to file a complaint on <a style={{ textDecoration: 'none'}} href="https://www.sebi.gov.in/sebiweb/intermediate/ScoreS/ScoreSAction.do?method=showScoreS" target="_blank" rel="noopener noreferrer">SEBI SCORES/SMARTODR</a>: Register on SCORES portal & SMARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances.</p>

                    <p><a style={{ textDecoration: 'none'}} href="https://www.sebi.gov.in/sebiweb/intermediate/ScoreS/ScoreSAction.do?method=showScoreS" target="_blank" rel="noopener noreferrer">Smart Online Dispute Resolution</a> | <a style={{ textDecoration: 'none'}} href="https://www.sebi.gov.in/sebiweb/intermediate/ScoreS/ScoreSAction.do?method=showScoreS" target="_blank" rel="noopener noreferrer">Grievances Redressal Mechanism</a> | <a style={{ textDecoration: 'none'}} href="https://www.sebi.gov.in/sebiweb/intermediate/ScoreS/ScoreSAction.do?method=showScoreS" target="_blank" rel="noopener noreferrer">Project Jagrook by SEBI</a></p>
                    <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

                    <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

                    <p>India's largest broker based on networth as per NSE. <a style={{ textDecoration: 'none'}} href="https://www.nseindia.com/" target="_blank" rel="noopener noreferrer">NSE broker factsheet</a></p>

                    <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a style={{ textDecoration: 'none'}} href="https://support.zerodha.com/" target="_blank" rel="noopener noreferrer">create a ticket here</a>.</p>

                    <p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>

                    <p>Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>
                </div>

            </div>
            <div id="footer-links" className='text-center mt-3  text-bold text-muted' style={{ fontSize: '14px' }}>
                <a  href="https://www.nseindia.com/" target="_blank" rel="noopener noreferrer">NSE</a>
                
                <a  href="https://www.bseindia.com/" target="_blank" rel="noopener noreferrer">BSE</a>
                
                <a  href="https://www.mcxindia.com/" target="_blank" rel="noopener noreferrer">MCX</a>
                
                <a  href="https://www.msei.in/" target="_blank" rel="noopener noreferrer">Terms & Conditions</a>
                
                <a  href="https://www.msei.in/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                
                <a  href="https://www.msei.in/" target="_blank" rel="noopener noreferrer">Risk Disclosure</a>
                
                <a href="https://www.msei.in/" target="_blank" rel="noopener noreferrer">For investor's attention</a>
                
                <a  href="https://www.msei.in/" target="_blank" rel="noopener noreferrer">Investor Charter</a>

            </div>
        </div>
    );
}

export default Footer;