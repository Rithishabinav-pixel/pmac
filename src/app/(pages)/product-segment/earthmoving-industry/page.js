"use client"

import React, { useEffect, useState } from 'react'
import '../../../components/UI/innerpage.css'
import style from "../product-segment.module.css"
import Button from '@/app/components/Button';
import Image from 'next/image';
import ProductsGrid from '../ProductsGrid';
import ProductHero from '../ProductHero';
import ProductStats from '../ProductStats';


const heroContent = {
    title:"Precision For Heavy-Duty Performance",
    content:"Earthmoving equipment relies on large, complex components that must meet demanding requirements for strength, dimensional accuracy and fit. PMAC applies its machining experience and specialised capabilities to support the manufacture of components for heavy-duty equipment.",
    bgImage:"/assets/images/agriculture-farm-bg.png",
    mobileImage:"/assets/images/agriculture-farm-bg.png"
}

const specs = [
    {
        count: "800 × 1000",
        text: "HMC Machining Capability"
    },
    {
        count: "50+ Years",
        text: "Engineering Experience"
    },
    {
        count: "Complex",
        text: "Heavy Equipment Components"
    },
    {
        count: "[XX]",
        text: "Component Weight Range"
    },
];



const products = [
    {
        image:"/assets/images/case-transmission.png",
        productName:"Case Transmission",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/centre-housing.png",
        productName:"Centre Housing",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/multispeed-gearbox.png",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/front-axle.png",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/hydraulic-lift-cover.png",
        productName:"Hydraulic Lift Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/front-engine-support.png",
        productName:"Front Engine Support",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
]

export default function page() {

      

  return (
    <>
    
        {/* hero section  */}

  <ProductHero heroContent={heroContent}/>

  {/* about  */}
    <section className={`common_section ${style.about_section}`}>
        <div className={`${style.container} container`}>
            <div className={style.content}>
                <h2 className='common_heading blue'>Built For Bigger Manufacturing Challenges</h2>
                <p>Heavy equipment components demand more than scale. They require controlled machining, dimensional accuracy and consistency across complex geometries. PMAC has developed specialised machining capabilities for demanding earthmoving applications, including major Caterpillar Backhoe Loader castings, helping construction equipment manufacturers and heavy equipment manufacturers meet exacting component requirements.</p>
            <h3 className="blue">Specifications</h3>
            <ProductStats specs={specs}/>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/truck.svg" width={682} height={540} alt=''/>
            </div>
        </div>
    </section>








      {/* product  */}
    <section className={`common_section blue_bg ${style.products_section}`}>
        <div className={`${style.container} container section_container`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading white'>Precision For Heavy Equipment Components</h2>
                <p className='white'>As experienced earthmoving equipment manufacturers' component partners, we focus on the machining precision, dimensional control and consistency required for complex castings and components used in demanding construction and heavy equipment applications.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>


            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
