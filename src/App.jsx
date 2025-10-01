
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './componentes/DaisyNav'
import Navbar from './componentes/Navbar/Navbar'
import PricingOption from './componentes/PricingOptions/PricingOption'


const pricingPromise = fetch('pricingData.json').then(res => res.json())


function App() {


  return (
    <>

    <header>
      <Navbar></Navbar>
      {/* <DaisyNav></DaisyNav> */}
    </header>
    <main>
      <Suspense fallback={<span className="loading loading-spinner loading-xs"></span>}>
        <PricingOption pricingPromise={pricingPromise}></PricingOption>
      </Suspense>
    </main>


    
    </>
  )
}

export default App
