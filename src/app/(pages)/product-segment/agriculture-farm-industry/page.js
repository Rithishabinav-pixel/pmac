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
    title:"Precision That Powers Agricultural Machinery",
    content:"Agricultural machinery depends on components that perform reliably under demanding conditions. As experienced agricultural machinery manufacturers, PMAC focuses on the precision, consistency and care needed to deliver components customers can build with confidence.",
    bgImage:"/assets/images/agriculture-farm-bg.png",
    mobileImage:"/assets/images/agriculture-farm-bg.png"
}

const specs = [
    {
        count: "25–500 kg",
        text: "Component Weight Range"
    },
    {
        count: "5–10 μm",
        text: "Precision Capability"
    },
    {
        count: "4",
        text: "Material Categories"
    },
    {
        count: "6+",
        text: "Key Component Types"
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
                <h2 className='common_heading blue'>Built For The Demands Of Farming</h2>
                <p>From tractor components to critical farm equipment parts, we manufacture complex components with close attention to fit, form and dimensional accuracy. Our machining expertise supports agricultural equipment manufacturers with components engineered for reliable integration, from housings and transmission components to axle and hydraulic assemblies.</p>
                <p>With component weights ranging from 25 kg to 500 kg and micron-level precision, we bring manufacturing discipline to every component we deliver. </p>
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
                <h2 className='common_heading white'>Precision Built Into Every Component</h2>
                <p className='white'>As experienced agricultural machinery parts manufacturers, we produce precision components for tractors and farm equipment, supporting agricultural equipment manufacturers with reliable fit, dimensional accuracy and consistent machining.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>


            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
