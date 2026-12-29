
import React from 'react';
import './Charges-table.css';
function ChargesTable() {
    return (
        <div className="container mt-5">

            {/* Navigation tabs */}
            <b><ul className="nav nav-tabs mb-4 fs-3  ">
                <li className="nav-item">
                    <a className="nav-link active" href="#">Equity</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Currency</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Commodity</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">US Equity</a>
                </li>
            </ul></b>

            {/* Pricing table */}
            <div className="table-responsive mb-5">
                <table className="table charges-table">

                    <thead>
                        <tr>
                            <th></th>
                            <th>Equity delivery</th>
                            <th>Equity intraday</th>
                            <th>F&O - Futures</th>
                            <th>F&O - Options</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <th>Brokerage</th>
                            <td>Zero Brokerage</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>Flat Rs. 20 per executed order</td>
                        </tr>

                        <tr>
                            <th>STT/CTT</th>
                            <td>0.1% on buy & sell</td>
                            <td>0.025% on the sell side</td>
                            <td>0.05% on the sell side</td>
                            <td>
                                0.15% of intrinsic value on options bought and exercised
                                <br /><br />
                                0.15% on sell side (on premium)
                            </td>
                        </tr>

                        <tr>
                            <th>Transaction charges</th>
                            <td>NSE: 0.00307%<br />BSE: 0.00375%</td>
                            <td>NSE: 0.00307%<br />BSE: 0.00375%</td>
                            <td>NSE: 0.00183%<br />BSE: 0</td>
                            <td>NSE: 0.03553%<br />BSE: 0.0325%</td>
                        </tr>

                        <tr>
                            <th>GST</th>
                            <td>18% on brokerage + SEBI charges + transaction charges</td>
                            <td>18% on brokerage + SEBI charges + transaction charges</td>
                            <td>18% on brokerage + SEBI charges + transaction charges</td>
                            <td>18% on brokerage + SEBI charges + transaction charges</td>
                        </tr>

                        <tr>
                            <th>SEBI charges</th>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                        </tr>

                        <tr>
                            <th>Stamp charges</th>
                            <td>0.015% on buy side</td>
                            <td>0.003% on buy side</td>
                            <td>0.002% on buy side</td>
                            <td>0.003% on buy side</td>
                        </tr>
                    </tbody>

                </table>
            </div>
             
        </div>
        
    );
}

export default ChargesTable;
