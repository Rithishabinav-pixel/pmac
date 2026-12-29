"use client";

import React, { useEffect, useState } from 'react'
import style from './page.module.css'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Button from './components/Button';
import Header from './components/Header/Header';
import FancyText from './components/FancyText';
import Image from 'next/image';
import Link from 'next/link';
import MapLines from './components/MapLines';
import Aos from './components/Aos';




const HeroSliderData = [
  {
    title:"Precision That Simplifies Complexity. From India. Built For The World.",
    content:"With five decades of engineering experience, PMAC combines advanced manufacturing, precision machining and quality control to deliver complex components for OEMs and industrial customers worldwide.",
    links:[
      {label:"Explore Our Capabilities",link:"/capabilities"},
      {label:"Discuss Your Requirement",link:"/contact"},
    ]
  },
  // {
  //   title:"Engineered for Precision. Built for Global Industry.",
  //   content:"PMAC delivers precision-machined and engineered components for demanding OEM and industrial applications, combining advanced manufacturing, engineering expertise and globally aligned quality standards.",
  //   links:[
  //     {label:"Explore Our Capabilities",link:"#"},
  //     {label:"Discuss Your Requirement",link:"#"},
  //   ]
  // },
  // {
  //   title:"Engineered for Precision. Built for Global Industry.",
  //   content:"PMAC delivers precision-machined and engineered components for demanding OEM and industrial applications, combining advanced manufacturing, engineering expertise and globally aligned quality standards.",
  //   links:[
  //     {label:"Explore Our Capabilities",link:"#"},
  //     {label:"Discuss Your Requirement",link:"#"},
  //   ]
  // },
]


const Stats=[
  {
    text:"",
    count:50,
    increment:true,
    content:"Engineering & Manufacturing Experience"
  },
  {
    text:"2.5L Sq. Ft.", 
    increment:false,
    content:"Integrated Vayalur Manufacturing Facility"
  },
  {
    text:"",
    count:"100",
    increment:true,
    content:"Advanced CNC & Production Equipment"
  },
  // {
  //   text:"",
  //   count:"10+",
  //   increment:true,
  //   content:"Industries Served Worldwide"
  // },

  {
    text:"",
    count:"10",
    increment:true,
    content:"Industries Served Worldwide"
  }, 
]

const ManufactureData = [
  {
 title:"Engineering & Product Development",
 content:"From drawing interpretation and DFM to process planning and product development, we help translate complex requirements into practical, manufacturable solutions.",
 link:"/capabilities",
 image:"/assets/images/man1.png"
  },
    {
 title:"Precision Machining",
 content:"Advanced CNC machining capabilities enable us to produce complex and large engineering components with dimensional accuracy, consistency and repeatability.",
 link:"/capabilities",
 image:"/assets/images/man2.png"
  },
    {
 title:"Casting & Machined Castings",
 content:"Our machining expertise helps transform cast components into finished precision components, supporting demanding applications where accuracy, strength and reliability matter.",
 link:"/capabilities",
 image:"/assets/images/man3.png"
  },
    {
 title:"Specialised Processes",
 content:"Grinding, honing, washing, specialised machining and other value-added processes help us address the additional requirements needed to bring components closer to completion.",
 link:"/capabilities",
 image:"/assets/images/man4.png"

  },
    {
 title:"Quality & Metrology",
 content:"Advanced inspection and metrology capabilities help verify dimensional accuracy, maintain process control and deliver precision components that meet defined specifications.",
 link:"/capabilities",
 image:"/assets/images/man5.png"
  },
    {
 title:"Materials Expertise",
 content:"Our experience across cast iron, ductile iron, steel, aluminium and other applicable alloys helps us adapt manufacturing approaches to diverse component requirements.",
 link:"/capabilities",
 image:"/assets/images/man6.png"
  },

]

const IndustriesData = [
  {
    image:"/assets/images/agri.png",
    text:"Agriculture & Farm",
    link:"/product-segment/agriculture-farm-industry"
  },
   {
    image:"/assets/images/ind2.png",
    text:"Compressors",
    link:"/product-segment/compressor-industry"

  },
   
   {
    image:"/assets/images/ind3.png",
    text:"Earthmoving",
    link:"/product-segment/earthmoving-industry"
  },
   {
    image:"/assets/images/ind4.png",
    text:"Elevators & Construction",
    link:"/product-segment/elevators-construction-industry"
  },
  {
    image:"/assets/images/ind5.png",
    text:"Locomotive",
    link:"/product-segment/locomotive-industry"
  },
  {
    image:"/assets/images/shippy.png",
    text:"Shipping & Marine",
    link:"/product-segment/shipping-marine-industry"
  },
   {
    image:"/assets/images/ind1.png",
    text:"Off-Road",
    link:"/product-segment/off-road-industry"
  },
   {
    image:"/assets/images/onroad.png",
    text:"On-Road",
    link:"/product-segment/on-road-industry"
  },
   
   {
    image:"/assets/images/oily.png",
    text:"Oil & Gas",
    link:"/product-segment/oil-gas-industry"
  },
   {
    image:"/assets/images/inject.png",
    text:"Plastic Injection & Moulding",
    link:"/product-segment/plastic-injection-moulding-industry"
  },
  {
    image:"/assets/images/ind5.png",
    text:"Power Generation & General Engineering",
    link:"/product-segment/power-generation-general-engineering-industry"
  },
]

const EngineerData = [
  {
    icon:"/assets/images/e1.svg",
    title:"Advanced Infrastructure",
    content:"Manufacturing facilities designed to support diverse machining and production requirements."
  },
  {
    icon:"/assets/images/e2.svg",
    title:"Precision Machinery",
    content:"Horizontal and vertical machining, turning, boring, milling, grinding and specialised machining capabilities."
  },
  {
    icon:"/assets/images/e3.svg",
    title:"Quality & Metrology",
    content:"Advanced CMM and metrology capabilities help maintain accuracy throughout production."
  },
  {
    icon:"/assets/images/e4.svg",
    title:"Packaging & Global Logistics",
    content:"Supporting components beyond production through packaging and international delivery requirements."
  },
  {
    icon:"/assets/images/e5.svg",
    title:"Technology & Innovation",
    content:"Digital technologies, including Augmented Reality, enable greater collaboration and visibility across manufacturing activities."
  },
]


const ClientsData = [
  "/assets/images/client-logos/logo-1.png",
  "/assets/images/client-logos/logo-2.png",
  "/assets/images/client-logos/logo-3.png",
  "/assets/images/client-logos/logo-4.png",
  "/assets/images/client-logos/logo-5.png",
  "/assets/images/client-logos/logo-6.png",
  "/assets/images/client-logos/logo-7.png",
  "/assets/images/client-logos/logo-8.png",
  "/assets/images/client-logos/logo-9.png",
  "/assets/images/client-logos/logo-10.png",
  "/assets/images/client-logos/logo-11.png",
  "/assets/images/client-logos/logo-12.png",
  "/assets/images/client-logos/logo-13.png",
  "/assets/images/client-logos/logo-14.png",
  "/assets/images/client-logos/logo-15.png",
  "/assets/images/client-logos/logo-16.png",
  "/assets/images/client-logos/logo-17.png",
  "/assets/images/client-logos/logo-18.png",
  "/assets/images/client-logos/logo-19.png",
  "/assets/images/client-logos/logo-20.png",
  "/assets/images/client-logos/logo-21.png",
  "/assets/images/client-logos/logo-22.png",
  "/assets/images/client-logos/logo-23.png",
  "/assets/images/client-logos/logo-24.png",
  "/assets/images/client-logos/logo-25.png",
  "/assets/images/client-logos/logo-26.png",
  "/assets/images/client-logos/logo-27.png",
  "/assets/images/client-logos/logo-28.png",
  "/assets/images/client-logos/logo-29.png",

];


const PartnerData = [
  {
    icon:"/assets/images/partner.svg",
    title:"Experience That Understands Complexity",
    content:"More than five decades of hands-on engineering experience help us approach intricate and large component requirements with practical manufacturing understanding."
  },
    {
    icon:"/assets/images/partner-1.svg",
    title:"One Connected Manufacturing Journey",
    content:"From understanding the requirement and material preparation to machining, inspection and final delivery, we support the component through an integrated process."
  },
    {
    icon:"/assets/images/partner-2.svg",
    title:"Capability That Keeps Evolving",
    content:"We continually invest in advanced machinery, inspection systems and manufacturing capabilities to keep pace with increasingly complex customer requirements."
  },
    {
    icon:"/assets/images/partner-3.svg",
    title:"Precision You Can Verify",
    content:"Structured processes, quality controls and inspection systems help maintain dimensional accuracy, consistency and reliable outcomes throughout manufacturing."
  },
    {
    icon:"/assets/images/partner-4.svg",
    title:"Built Around Your Requirements",
    content:"Every component presents a different challenge. Our engineering and manufacturing approach adapts to the geometry, scale, material and precision required for the application."
  },
  {
    icon:"/assets/images/partner.svg",
    title:"Experience That Understands Complexity",
    content:"More than five decades of hands-on engineering experience help us approach intricate and large component requirements with practical manufacturing understanding."
  },
    
  //  {
  //   icon:"/assets/images/partner.svg",
  //   title:"Proven Engineering Expertise",
  //   content:"Decades of experience solving demanding machining requirements."
  // },
  //   {
  //   icon:"/assets/images/partner.svg",
  //   title:"End-to-End Capability",
  //   content:"Engineering, machining, inspection and manufacturing support under one ecosystem."
  // },
  //   {
  //   icon:"/assets/images/partner.svg",
  //   title:"Advanced Technology",
  //   content:"Modern machinery and digital technologies supporting accuracy and efficiency."
  // },
  //   {
  //   icon:"/assets/images/partner.svg",
  //   title:"Quality-Driven Manufacturing",
  //   content:"Defined systems and inspection processes focused on consistency."
  // },
  //   {
  //   icon:"/assets/images/partner.svg",
  //   title:"Diverse Industry Experience",
  //   content:"Manufacturing knowledge across multiple industrial applications."
  // },
    
]


export default function page() {


  



  return (
    <>
 <Aos/>

        <Header headerStyle="transparent" />

    
    {/* hero section  */}
    
    <section className={`common_section ${style.heroSection}`}>
      <div className={`container ${style.container}`}>

 <Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        speed={1000}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        // autoplay={false}
        loop={true}
        className={`${style.heroSwiper} white_pagination`}
      >

{HeroSliderData.map((item,index)=>(
<SwiperSlide key={index} className={style.slide}>
  {
    index===0 ? <h1 className='common_heading'>{item.title}</h1> : <h2 className='common_heading'>{item.title}</h2>
  }
          

          
          <p>{item.content}</p>
          <div className={style.buttons}>
            <Button link={item.links[0].link} classname="common_btn white_btn" text={item.links[0].label} />
            <Button link={item.links[1].link} classname="common_btn white_stroked_btn" text={item.links[1].label}/>

          </div>
        </SwiperSlide>
))}

      
      </Swiper>

      </div>
    </section>

    {/* stats section  */}
<section className={`common_section_inner blue_bg  ${style.statsSection}`}>

  <div className={`container ${style.container}`}>

    <div className={style.statsCounters}>
      {Stats.map((item,index)=>(
        <div className={style.stat} key={index} data-aos="fade-up" data-aos-delay={index*100}>
          <h2 className='white'>{item.text && item.text} {item.count && item.count} {item.increment?"+":""}</h2>
          <p className='white'>{item.content}</p>
        </div>
      ))}
    </div>

<div className={style.fancyText}>
    <FancyText/>
    </div>



  </div>

</section>

{/* business section  */}
<section className={`common_section   ${style.businessSection}`}>
<div className={`container ${style.container}`}>

  <div className={style.left} data-aos="fade-right" data-aos-delay="100">
<h2 className='common_heading blue'>Precision Has Been Our Business For Generations</h2>
<Image src="/assets/images/business_img.svg" width={641} height={471} alt=''/>
  </div>

   <div className={style.right}>
    <div className={style.imageContainer} data-aos="zoom-out" data-aos-delay="400">
<Image src="/assets/images/business-group.svg" width={641} height={471} alt=''/>
</div>
<div className={style.content} data-aos="fade-left" data-aos-delay="200">
  <p>Since 1974, PMAC has evolved from a modest machining workshop into a precision manufacturing enterprise built around complex engineering requirements. With over five decades of experience, we combine engineering expertise, advanced manufacturing capabilities and quality-focused processes to deliver precision components across diverse industries. </p>
  <p>From understanding the initial requirement to machining, inspection and final delivery, we bring an end-to-end approach that helps customers simplify complexity and build with confidence.
 </p>
  <Button link="/about-us" classname="common_btn blue_btn" text="Discover PMAC"/>
</div>
  </div>


</div>
</section>

{/* manufacture section  */}
<section className={`common_section_inner blue_bg ${style.manufactureSection}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading`}>

    <div className='left'>
<h2 className='common_heading white' data-aos="fade-right" data-aos-delay="300">Making Complex Designs Production-Ready</h2>

    </div>

    <div className='right' data-aos="fade-left" data-aos-delay="400">
  <Button link="/capabilities" classname="common_btn white_btn" text="Explore Our Capabilities"/>
    </div>

  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3.7}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        // autoplay={false}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
           700: {
            slidesPerView: 2,
          },
          992: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1280: {
            slidesPerView: 3.7,
            spaceBetween: 30,
          },
        }}
        className={`${style.manufactureSwiper} center_pagination padding_left_center_pagination white_pagination`}
      >

{ManufactureData.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide} ${ index % 3 === 0 ? style.first : index % 3 === 1 ? style.second : style.third }`} >

  {index % 3 === 2 && 
 <h3 className='common_heading'>{item.title}</h3> 
 }

<div className={style.content}>
  {index % 3 !== 2 && 
 <h3 className='common_heading'>{item.title}</h3> 
 }
 <p>{item.content}</p>
 <Button link={item.link} classname="link link_blue" text="Learn more"/>

</div>

<div className={style.image}>
  <Image src={item.image} width={410} height={362} alt={item.title}/>
</div>

          

          
        </SwiperSlide>
))}

      
      </Swiper>
</div>

  </div>

</section>


{/* industries section  */}
<section className={`common_section ${style.industriesSection}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading center`}>


<h2 className='common_heading blue' data-aos="fade-up" data-aos-delay="400">Built Around Every Industry’s Demands</h2>
<p data-aos="fade-up" data-aos-delay="500">From agriculture to power generation, we adapt our precision manufacturing expertise to diverse industrial requirements.</p>
{/* <div className='center' data-aos="fade-up" data-aos-delay="400">
  <Button link="#" classname="common_btn blue_btn" text="View All Industries"/>
</div> */}
  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={4.9}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        // autoplay={false}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
           700: {
            slidesPerView: 2,
          },
       
          992: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1280: {
            slidesPerView:4,
            spaceBetween: 30,
          },
           1600: {
            slidesPerView:4.95,
          },
        }}
        className={`${style.industriesSwiper} center_pagination padding_left_center_pagination`}
      >

{IndustriesData.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide}`} >

<Link href={item.link}>
  <Image src={item.image} width={410} height={362} alt={item.text}/>
 <h3 className='white'>{item.text}</h3> 

</Link>
          

          
        </SwiperSlide>
))}

      
      </Swiper>
</div>

<div className={`container ${style.cabability}`}>
  <div className={style.cababilityContainer}>
  <div className={style.left}>
    <h3 className='blue'>Looking for the Right Capability for Your Requirement?</h3>
     <div className={style.buttons}>
            <Button link="/contact" classname="common_btn blue_btn" text='Discuss Your Requirement' />
            <Button link="/capabilities" classname="common_btn blue_stroked_btn" text="Explore Our Capabilities"/>
          </div>
  </div>

  <div className={style.right}>
    <h4 className='blue'>Available Manufacturing Capabilities </h4>
    <Image src='/assets/images/graph.svg' width={428} height={87} alt=''/>
  </div>
</div>

</div>



  </div>

</section>


{/* engineer section  */}
<section className={`common_section black_bg ${style.engineerSection}`}>
<div className={`container ${style.container}`}>
  <div className={style.left} data-aos="fade-right" data-aos-delay="300">
 <div className={`top_heading left`}>
<h2 className='common_heading white'>Where Engineering Meets Execution</h2>
<p className='white'>Our manufacturing ecosystem brings together modern infrastructure, precision machinery, specialised processes and quality control to take complex component requirements from production through inspection and delivery.</p>
  <Button link="/infrastructure" classname="common_btn white_btn" text="Explore Manufacturing"/>
  </div>

  <div className={style.image}>
    <Image src="/assets/images/engineer.png" width={490} height={475} alt=''/>
    <Image className={style.light} src="/assets/images/light.svg" width={520} height={450} alt=''/>
  </div>

  </div>

  <div className={style.right} data-aos="fade-left" data-aos-delay="400">
    {EngineerData.map((item,index)=>(
      <div className={style.card} key={index}>
        <Image src={item.icon} width={80} height={80} alt={item.title}></Image>
        <h3 className='white'>{item.title}</h3>
        <p className='white'>{item.content}</p>
      </div>
    ))}
  </div>



</div>
</section>

{/* client section  */}
<section className={`common_section_inner black_bg ${style.clientSection}`}>
  <div className={`section_container`}>

<div className={`container ${style.container}`}>
  <div className={`top_heading`}>
    <div className={`left ${style.left}`}>
<h2 className='common_heading white'>Partnerships That Strengthen What We Build</h2>
<p className='white'>Our long-standing relationships with customers and industry partners are built on trust, consistent quality and engineering expertise. Together, these partnerships help us understand evolving requirements and deliver dependable manufacturing solutions.</p>
    </div>
  </div>
</div>


<div className={style.clientsMarquee_section}>

  <div className={style.marqueeSingle}>
    {[...ClientsData,...ClientsData].map((item,index)=>(
      <div className={style.logo} key={index}> <Image src={item} width={190} height={120} alt=''/> </div>
    ))}
  </div>

  <div className={`${style.marqueeSingle} ${style.reverse}`}>
    {[...ClientsData].reverse().concat([...ClientsData].reverse()).map((item, index) => (
  <div className={style.logo} key={index}>
    <Image src={item} width={190} height={120} alt="" />
  </div>
))}
  </div>

</div>




  </div>
</section>

{/* partner section  */}

<section className={`common_section ${style.partnerSection}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading center`}>

<h2 className='common_heading blue'>More Than Precision. <br></br>A Complete Approach.</h2>
<p>Complex components need more than machining capability. They need engineering understanding, manufacturing depth, quality control and the ability to stay with the requirement from its first stage to the finished component. That is where PMAC brings its experience, capabilities and evolving technology together.</p>
  <Button link="/about-us" classname="common_btn blue_btn" text="Know More"/>
  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={4.9}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        // autoplay={false}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
           700: {
            slidesPerView: 2,
          },
       
          992: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView:4,
            spaceBetween: 30,
          },
           1600: {
            slidesPerView:4.9,
          },
        }}
        className={`${style.partnerSwiper} center_pagination padding_left_center_pagination`}
      >

{PartnerData.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide}`} >

<div className={style.image}> <Image src={item.icon} width={80} height={80} alt=''/> </div>

<div className={style.content}>
<h3 className='blue'>{item.title}</h3>         
<p>{item.content}</p>
</div>

          
</SwiperSlide>
))}

      
      </Swiper>
</div>

  </div>

</section>


<section className={`common_section_inner blue_bg ${style.trustedSection}`}>
  <div className={`container ${style.container}`}>
    <div className={style.left}>
      <h2 className='common_heading white'>Precision That Travels Beyond Borders.</h2>
      <p className='white'>From India to global markets, PMAC supports OEMs and industrial customers with precision-engineered components built around demanding application requirements. Our international reach is shaped by engineering expertise, consistent manufacturing quality and dependable delivery. As precision components manufacturers, we work to build lasting customer relationships through every stage, from understanding requirements to producing and delivering components with the accuracy, consistency and care expected by global industries.</p>
        <Button link="#" classname="common_btn white_btn" text="Explore PRECIMAC"/>

    </div>
    <div className={style.right}>
      <Image src="/assets/images/map-bg.svg" width={1010} height={558} alt=''/>
      <div className={style.mapLines}><MapLines/></div>
    </div>
  </div>
</section>

    </>
  )
}
