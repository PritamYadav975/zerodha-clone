
import React from 'react';

function QuickLinks() {
    return (
        <div className='container mt-5 mb-5 fs-5 quick-links'>

            <div className='updates'>
                <ul className='p-4'>
                    <a href="">
                        <li>Surveillance measure on scrips - December 2026</li>
                    </a>
                    <a href="">
                        <li>Latest Intraday leverages and Square-off timings</li>
                    </a>
                </ul>
            </div>

            <div className='mt-3'>
                <h5>Quick links</h5>

                <table className="table table-border">
                    <tbody>
                        <tr>
                            <td><a href="#">1. Track account opening</a></td>
                        </tr>
                        <tr>
                            <td><a href="#">2. Track segment activation</a></td>
                        </tr>
                        <tr>
                            <td><a href="#">3. Intraday margins</a></td>
                        </tr>
                        <tr>
                            <td><a href="#">4. Kite user manual</a></td>
                        </tr>
                        <tr>
                            <td><a href="#">5. Learn how to create a ticket</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default QuickLinks;
