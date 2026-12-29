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
    title:"Precision Built For Rough Terrain",
    content:"Off-highway equipment operates under heavy loads, vibration and demanding duty cycles. PMAC machines components for these applications, focusing on dimensional accuracy, consistent quality and dependable fit.",
    bgImage:"/assets/images/off-road-bg.webp",
    mobileImage:"/assets/images/off-road-bg.webp"
}

const specs = [
    {
        count: "50+ Years",
        text: "Engineering Experience"
    },
    {
        count: "XX",
        text: "Component Weight Range"
    },
    {
        count: "20 Tonne",
        text: "Large-Component Turning Capacity"
    },
    {
        count: "[XX] μm",
        text: "Precision Capability"
    }, 
];

const mates = [
    { 
        text: "Cast Iron | Ductile Iron | Cast Steel | Alloy Steel"
    }, 
];


const products = [
    {
        image:"/assets/images/off-road-1.png",
        productName:"TC Housing",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-2.png",
        productName:"Steering Box",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-3.png",
        productName:"Steering Arm",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-4.png",
        productName:"Piston",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-5.png",
        productName:"Piston Housing",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-6.png",
        productName:"Spindle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-7.png",
        productName:"L - Spindle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-8.png",
        productName:"Gearbox",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-9.png",
        productName:"Gear Box Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-10.png",
        productName:"Banjo",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-11.png",
        productName:"Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-12.png",
        productName:"Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-13.png",
        productName:"Backplate",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-14.png",
        productName:"Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-15.png",
        productName:"Spindle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-16.png",
        productName:"Horse Collor",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-17.png",
        productName:"Horse Collor",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-18.png",
        productName:"A - Frame",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-19.png",
        productName:"H Frame - CAT - Off Road",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-20.png",
        productName:"A Frame- CAT- Off Raod",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-21.png",
        productName:"Horse Collor",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-22.png",
        productName:"Torque Convertor - CAT - Truck",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-23.png",
        productName:"Rear Support - CAT - Off Road",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-24.png",
        productName:"H Frame- CAT - Off Road",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-25.png",
        productName:"Retainer - CAT",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-26.png",
        productName:"A - Frame",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-27.png",
        productName:"Ring - CAT",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-28.png",
        productName:"Cage Bearing - CAT",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-29.png",
        productName:"Banjo",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },  
    {
        image:"/assets/images/off-road-30.png",
        productName:"Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
    {
        image:"/assets/images/off-road-31.png",
        productName:"Housing Diff- CAT",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },  
    {
        image:"/assets/images/off-road-32.png",
        productName:"Yoke - Off Road - CAT",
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
                <h2 className='common_heading blue'>Engineered For Off-Highway Demands</h2>
                <p>Off-road vehicles and equipment face heavy loads, constant vibration and continuous duty cycles. We support off-highway equipment manufacturers and off-road vehicle component manufacturers with precision-machined castings and components, from axle and transmission housings to hydraulic and drivetrain parts, machined for reliable fit and long service life.</p>
                <h3 className="blue">Specifications</h3>
                <ProductStats specs={specs}/>
                <h3 className="blue">Materials</h3>
                <ProductStats specs={mates}/>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/offroad-outline.svg" width={682} height={540} alt=''/>
            </div>
        </div>
    </section>




      {/* product  */}
    <section className={`common_section blue_bg ${style.products_section}`}>
        <div className={`${style.container} container section_container`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading white'>Precision For Off-Highway Components</h2>
                <p className='white'>As experienced off-highway component manufacturers, we focus on the machining precision, dimensional control and consistency needed for components that operate under demanding field conditions.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>
            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
