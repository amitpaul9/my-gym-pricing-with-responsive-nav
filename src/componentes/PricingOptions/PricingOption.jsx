import React from 'react';
import { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingOption = ({pricingPromise}) => {
    const pricingData = use(pricingPromise)
    
    return (
        <div>
            <h2 className='md:text-5xl text-2xl mt-5 text-center'>Get Your Membership</h2>
            <div className='grid md:grid-cols-4 grid-cols-1 gap-6 p-6'>
                {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing = {pricing}></PricingCard>)
                }
            </div>
            
        </div>
    );
};

export default PricingOption;