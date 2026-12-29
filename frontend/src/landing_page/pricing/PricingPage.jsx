import React from 'react';
import Hero from './Hero';

import Navbar from '../home/Navbar';
import Footer from '../footer';
import ChargesTable from './ChargesTable';

function PricingPage() {
    return ( 
        <>
        <Hero/>
        <ChargesTable/>
        </>
     );
}

export default PricingPage;