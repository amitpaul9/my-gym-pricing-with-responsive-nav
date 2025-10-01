import React from 'react';
import PricingFeatures from './PricingFeatures';


const PricingCard = ({pricing}) => {
    const {name, price, info, features} = pricing;
    return (
        <div className='flex flex-col border bg-amber-600 rounded-2xl p-4'>
            <div>
                <h1 className='text-7xl'>{name}</h1>
                <h4 className='text-3xl'>{price}</h4>
            </div>


            <div className=' flex-1'>
                <p className='bg-amber-400 p-4 rounded-2xl mb-3'>{info}</p>
                {
                    features.map((feature, index) => <PricingFeatures key={index} feature={feature}></PricingFeatures>)
                }
            </div>
            <button className='btn w-full'>Subscribe</button>
        </div>
    );
};

export default PricingCard;