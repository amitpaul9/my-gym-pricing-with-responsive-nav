import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeatures = ({feature}) => {
    console.log(feature)
    return (
        <div className=''>
            <p className='flex gap-1 m-3'> <CircleCheckBig></CircleCheckBig> {feature}</p>
        </div>
    );
};

export default PricingFeatures;