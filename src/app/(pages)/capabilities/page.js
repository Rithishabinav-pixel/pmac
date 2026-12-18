"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './capabilities.module.css'
import Button from '@/app/components/Button';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


const solutionList = [
    {
        title:"Drawing Interpretation",
        content:"Understanding component requirements, specifications and manufacturing challenges to define the right production approach."
    },
     {
        title:"Design For Manufacturability (DFM)",
        content:"Identifying opportunities to improve manufacturability, process efficiency and production feasibility."
    },
     {
        title:"Process Engineering & Planning",
        content:"Developing manufacturing strategies that balance precision, quality and production requirements."
    },
     {
        title:"New Product Development",
        content:"Supporting the transition of new components from development stages towards production readiness."
    },
     {
        title:"Prototype Development",
        content:"Validating manufacturing approaches and processes for new components, where applicable."
    },

]


const products = [
    {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Horizontal Machining Centre",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Centre Housing",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
    },
    {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Horizontal Machining Centre",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Centre Housing",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/man1.png",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
    }
]

const valueCards = [
    {
        title:"Cast Component Machining",
        content:"Decades of experience solving demanding machining requirements."
    },
    {
        title:"Cast Component Machining",
        content:"Decades of experience solving demanding machining requirements."
    },
    {
        title:"Cast Component Machining",
        content:"Decades of experience solving demanding machining requirements."
    },
    {
        title:"Cast Component Machining",
        content:"Decades of experience solving demanding machining requirements."
    },
    {
        title:"Cast Component Machining",
        content:"Decades of experience solving demanding machining requirements."
    }
]


const partnerData = [
  {
    icon:"/assets/images/partner.svg",
    title:"Grinding",
    content:"Supporting requirements where finishing accuracy and surface quality are critical."
  },
    {
    icon:"/assets/images/partner.svg",
    title:"Honing",
    content:"Enhancing precision and surface characteristics for specific applications."
  },
    {
    icon:"/assets/images/partner.svg",
    title:"Special-purpose Machines",
    content:"Additional machining solutions developed around specific component requirements."
  },
    {
    icon:"/assets/images/partner.svg",
    title:"Washing",
    content:"Supporting component cleanliness and readiness before delivery or further processing."
  },
    {
    icon:"/assets/images/partner.svg",
    title:"Surface Finishing & Treatment",
    content:"Supporting additional component requirements where applicable."
  },
    
   {
    icon:"/assets/images/partner.svg",
    title:"Assembly & Value Addition",
    content:"Providing additional manufacturing support based on customer requirements."
  }, 
    
]

const qualityData = [
    {
        title:"CMM Inspection",
        content:"High-accuracy dimensional measurement and verification of critical components."
    },
    {
        title:"Dimensional Inspection",
        content:"Ensuring manufactured components meet defined specifications and requirements."
    },
    {
        title:"Precision Measurement",
        content:"Applying advanced measurement systems to maintain manufacturing accuracy."
    },
    {
        title:"In-Process Inspection",
        content:"Monitoring quality during production to maintain process control."
    },
    {
        title:"Final Inspection",
        content:"Validating finished components before delivery."
    },
    {
        title:"Quality Documentation",
        content:"Maintaining records and traceability to support customer confidence."
    },
]


const ManufactureData = [
  {
 title:"Cast Iron",
 content:"Machining expertise for robust industrial components requiring strength and durability.",
 link:"#",
 image:"/assets/images/cast-iron.png"
  },
  {
 title:"Ductile Iron",
 content:"Supporting components where enhanced strength and reliability are required.",
 link:"#",
 image:"/assets/images/ductile-iron.png"
  },
  {
 title:"Steel",
 content:"Precision manufacturing solutions for demanding industrial applications.",
 link:"#",
 image:"/assets/images/steel.png"
  },
  {
 title:"Aluminiumn",
 content:"Lightweight component machining solutions, where applicable.",
 link:"#",
 image:"/assets/images/aluminium.png"
  },   

]

export default function page() {

     const [mobile,setMobile] = useState(false);
      
           useEffect(()=>{
          
              const checkDevice = () =>{
                setMobile(window.innerWidth<1200);
              }
          
              checkDevice();
              window.addEventListener("resize",checkDevice);
          
              return(()=>{
              window.removeEventListener("resize",checkDevice);
            
              })
          
             
          
            },[])

  return (
    <>
    
       {/* hero section  */}
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/capablilities-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/capablilities-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Engineering Capabilities Built For Precision Manufacturing</h1>
    <p className='white'>PMAC brings together engineering expertise, precision machining capabilities and quality-driven processes to deliver precision engineering components for demanding industrial applications. Our capabilities are designed around understanding customer requirements, optimising manufacturing processes and delivering consistent precision at scale.</p>
    <Button link='#' classname="common_btn white_btn" text="Enquire Now" />
</div>
    </div>
  </section>


  {/* split section - content + image  */}
  <section className={`common_section ${style.split_section}`}>
    <div className={`container ${style.container}`}>
        <div className={`top_heading left ${style.content}`}>
            <h2 className='common_heading blue'>Understanding the requirement is where precision begins</h2>
            <p>Every component begins with understanding the challenge behind it. PMAC brings together engineering support, advanced machining expertise, specialised processes and quality validation to support customers throughout the manufacturing journey.</p>
<p>From initial requirement understanding to precision machining and final inspection, these capabilities help deliver industrial components that meet demanding requirements for accuracy, consistency and performance.</p>
        </div>
        <div className={style.image}>
            <Image src="/assets/images/designed-img.png" width={520} height={536} alt=""/>
        </div>
    </div>
  </section>

  {/* solution section  */}
    
    <section className={`common_section black_bg ${style.solution_section}`}>
        <div className={`container ${style.container}`}>
            <div className={`top_heading left ${style.content}`}>
                <h2 className='common_heading white'>Transforming requirements into manufacturable solutions.</h2>
                <p className='white'>A successful component begins with a clear understanding of design intent, manufacturing requirements and production possibilities. PMAC supports customers in turning these requirements into efficient and reliable manufacturing approaches.</p>
<p className='white'>From drawing interpretation and Design for Manufacturability (DFM) to process planning and new product development, PMAC helps optimise component production from the beginning, supporting a smoother path from development to production.
</p>
                <Button link='#' classname="common_btn white_btn" text="Send your requirements" />
            </div>

            <div className={style.list}>
                <ul className='common_list'>
                    {solutionList.map((item,index)=>(
<li key={index}> <h3 className='white'>{item.title}</h3>
                    <p className='white'>{item.content}</p>
                    </li>
                    ))}
                    
                </ul>
            </div>
        </div>
    </section>



{/* industry section  */}
{/* <section className={`common_section ${style.industrial_section}`}>

  <div className={`section_container`}>

<div className={`container ${style.container}`}>
  <div className={`top_heading ${style.top_heading} center`}>

  
<h2 className='common_heading blue'>Advanced machining capabilities for complex industrial components.</h2>
<p className=''>Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci a. Mi metus urna scelerisque aenean. Neque urna morbi ultrices erat. Sit elementum nunc sed tempor ac</p>

  

  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3.7}
        pagination={{ clickable: true }}
        // autoplay={{ delay: 3000, disableOnInteraction: false }}
        autoplay={false}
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
        className={`${style.industrialSwiper} center_pagination padding_left_center_pagination`}
      >

{products.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide} `} >

<div className={style.image}>
  <Image src={item.image} width={410} height={362} alt={item.productName}/>
</div>

<div className={style.content}>

 <h3 className='common_heading white'>{item.productName}</h3> 
 
 <p className='white'>{item.content}</p>
<div className={style.weightLabel}> <p className={`${style.label} white ${style.weight}`}>Weight :</p> <p className='white'>{item.weight}</p> </div>
</div>



          

          
        </SwiperSlide>
))}

      
      </Swiper>
</div>

<div className={`container ${style.container}`}>

<div className={style.cards}>
<div className={`top_heading left ${style.card}`}>
    <h3 className='blue'>Capability Proof Section</h3>
        <Button link='#' classname="common_btn blue_btn" text="Explore Our Capabilities" />

</div>

<div className={style.card}>
    <h4 className='blue'>78+</h4>
    <h5 className='blue'>Machining Systems</h5>
    <p>Advanced machining infrastructure supporting diverse manufacturing requirements.</p>
</div>

<div className={style.card}>
    <h4 className='blue'>20</h4>
    <h5 className='blue'>Tonne Capacity</h5>
    <p>Advanced machining infrastructure supporting diverse manufacturing requirements.</p>
</div>

<div className={style.card}>
    <h4 className='blue'>12</h4>
    <h5 className='blue'>Tonne Capacity</h5>
    <p>Advanced machining infrastructure supporting diverse manufacturing requirements.</p>
</div>

</div>

</div>

  </div>

</section> */}


{/* value section  */}
<section className={`common_section_inner blue_bg no_padding_bottom ${style.value_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`}>
            <h2 className='common_heading white'>Adding manufacturing value</h2>
            <p className='white'>Cast components require precision, process understanding and manufacturing control to achieve final performance requirements. PMAC provides machining solutions for critical cast components used across </p>
        </div>

        <div className={style.cards}>
      
            {valueCards.map((item,i)=>(
 <div className={style.card} key={i}>
<h3 className='white'>{item.title}</h3>
<p className='white'>{item.content}</p>
            </div>
            ))}
         
           
            <Image src="/assets/images/value-cards-image.svg" width={950} height={670} alt=''/>
        </div>

    </div>
</section>


{/* partner section  */}

<section className={`common_section ${style.partnerSection}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading center`}>


<h2 className='common_heading blue'>Supporting every stage of component readiness.</h2>
<p>Precision manufacturing often requires more than machining alone. Our specialised processes and value-added capabilities support finishing, preparation and other requirements that help bring components closer to their final application.</p>
<p>These supporting processes help enhance manufacturing efficiency and deliver solutions aligned with customer requirements.
</p>
  <Button link="#" classname="common_btn blue_btn" text="Enquire Now"/>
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
          },
           1600: {
            slidesPerView:4.9,
          },
        }}
        className={`${style.partnerSwiper} center_pagination padding_left_center_pagination`}
      >

{partnerData.map((item,index)=>(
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

<section className={`common_section_inner black_bg ${style.quality_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`}>
            <h2 className='common_heading white'>Quality built into every stage of manufacturing.</h2>
            <p className='white'>At PMAC, precision is not only achieved during machining; it is verified through structured inspection, measurement and process control.</p>
            <p className='white'>Our quality and metrology capabilities support dimensional accuracy, consistency and confidence throughout the manufacturing process.</p>
        </div>

<div className={style.qualityContainer}>
    <div className={`${style.content} ${style.left}`}>
        <div className={style.cards} >
            {mobile ? (
  qualityData.map((item, i) => (
    <div className={style.card} key={i}>
      <h3 className="white">{item.title}</h3>
      <p className="white">{item.content}</p>
    </div>
  ))
) : (
  qualityData.slice(0, 3).map((item, i) => (
    <div className={style.card} key={i}>
      <h3 className="white">{item.title}</h3>
      <p className="white">{item.content}</p>
    </div>
  ))
)}
          
        </div>
    </div>

{!mobile && 
    <div className={style.image}>
        <Image src="/assets/images/pmac-white-logo.svg" width={154} height={155} alt=''/>
    </div>
    }
  {!mobile &&
     <div className={`${style.content} ${style.right}`}>
        <div className={style.cards} >
          
            
            {qualityData.slice(3,6).map((item,i)=>(
  <div className={style.card} key={i}>
                <h3 className='white'>{item.title}</h3>
                <p className='white'>{item.content}</p>
            </div>
            ))}
          
        </div>
    </div>
}
</div>

    </div>
</section>


{/* manufacture section  */}
<section className={`common_section ${style.manufactureSection} ${style.industrial_section}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading`}>

    <div className='left'>
<h2 className='common_heading blue'>Understanding Materials. Engineering Better Solutions.</h2>
<p>Different materials demand different manufacturing approaches. We combine machining expertise with material understanding to develop reliable solutions for industrial applications.</p>
<p>Our experience with diverse engineering materials supports the production of components designed for performance, durability and accuracy.
</p>

    </div>

  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3.7}
        pagination={{ clickable: true }}
        // autoplay={{ delay: 3000, disableOnInteraction: false }}
        autoplay={false}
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
        className={`${style.manufactureSwiper} ${style.industrialSwiper} center_pagination padding_left_center_pagination`}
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


    </>
  )
}
