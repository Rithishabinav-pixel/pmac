"use client"
import React, { useEffect, useRef, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './infrastructure.module.css'
import Image from 'next/image';
import Button from '@/app/components/Button';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


const stats = [
    {
        title: "50+ Years",
        text: "Engineering & Manufacturing Expertise"
    },
    {
        title: "1 Lakh Sq. Ft.",
        text: "Integrated Manufacturing Facility"
    },
    {
        title: "100+",
        text: "Advanced CNC & Production Equipment"
    },
    {
        title: "10+",
        text: "Integrated Manufacturing Capabilities"
    },
];

const EngineerData = [
    {
        icon: "/assets/images/clean-icn.svg",
        title: "Clean & Organised Workplace",
        content: "A structured shop floor supports cleanliness, order and smoother movement across day-to-day manufacturing operations."
    },
    {
        icon: "/assets/images/integrated-icn.svg",
        title: "Integrated Manufacturing Spaces",
        content: "Machining, inspection, packing, stores and supporting functions are organised across PMAC’s manufacturing facilities."
    },
    {
        icon: "/assets/images/machine-icn.svg",
        title: "Purpose-Built Machine Shop",
        content: "Dedicated manufacturing areas provide the infrastructure and space required for diverse machining requirements."
    },
    {
        icon: "/assets/images/in-house-icn.svg",
        title: "In-House Technical Support",
        content: "Tooling, maintenance and supporting infrastructure help keep manufacturing operations running with greater continuity."
    },
    {
        icon: "/assets/images/inspection-icn.svg",
        title: "Controlled Inspection Areas",
        content: "Dedicated inspection spaces support quality verification and measurement across different stages of the manufacturing journey."
    },
];


const processData = [
    {
        icon: "/assets/images/material-icn.svg",
        title: "Material Receipt",
        content: "Materials and incoming components are received and checked against defined requirements before entering production."
    },
    {
        icon: "/assets/images/manufacturing-icn.svg",
        title: "Manufacturing Preparation",
        content: "Production requirements, tooling and processes are prepared around the component’s specifications and manufacturing needs."
    },
    {
        icon: "/assets/images/precision-icn.svg",
        title: "Precision Machining",
        content: "Advanced CNC machining transforms materials into complex components with the required accuracy, consistency and dimensional control."
    },
    {
        icon: "/assets/images/specialised-icn.svg",
        title: "Specialised Processes",
        content: "Where required, additional processes such as grinding, welding, heat treatment, washing and finishing support component completion."
    },
     {
        icon: "/assets/images/inspection-icn-nw.svg",
        title: "Inspection & Verification",
        content: "Components are measured and inspected through defined quality processes to verify conformance with required specifications."
    },
    {
        icon: "/assets/images/documentation-icn.svg",
        title: "Documentation & Review",
        content: "Quality records and required documentation are reviewed to support process control, traceability and customer requirements."
    },
    {
        icon: "/assets/images/packing-icn.svg",
        title: "Packing & Dispatch",
        content: "Completed components are prepared for safe handling, packed appropriately and dispatched for delivery."
    },
    
   
];

const ManufactureData = [
  {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man1.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man2.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man3.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man4.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man1.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man2.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man3.png"
  },
    {
 title:"Engineering & Product Development",
 content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
 link:"#",
 image:"/assets/images/man4.png"
  },

]

const products = [
    {
         image:"/assets/images/horizontal-machining-centre-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Horizontal Machining Centre",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/vertical-machining-centre-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Vertical Machining Centre",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/vertical-turning-centre-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Vertical Turning Centre",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/vertical-turret-lathe-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Vertical Turret Lathe",
        weight:"25 Kgs to 500 Kgs",
    },
    {
         image:"/assets/images/horizontal-boring-milling-machine-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Horizontal Boring and Milling Machine",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/radial-drilling-machines-icn.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Radial Drilling Machines",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/grinding-machine-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"Grinding Machine",
        weight:"25 Kgs to 500 Kgs",
    },
     {
         image:"/assets/images/CMM-facility-img.webp",
         content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
        productName:"CMM Facility",
        weight:"25 Kgs to 500 Kgs",
    },
    {
      image:"/assets/images/tool-crib-img.webp",
      content:"Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci Mi",
     productName:"Tool Crib",
     weight:"25 Kgs to 500 Kgs",
 }
]



export default function page() {

     const [mobile,setMobile] = useState(false);
     const [play,setPlay] = useState(false);
      const videoRef = useRef(null);
    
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


          useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (play) {
      video.play()
    } else {
      video.pause()
    }
  }, [play])

  return (
   <>
     {/* hero section  */}
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/infra-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/about-banner-mobile.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content ${style.content} top_heading left ${style.top_heading}`}>
    <h1 className='common_heading white'>Built For Precision. Ready For Complexity.</h1>
    <p className='white'>PMAC brings together advanced machining infrastructure, integrated manufacturing capabilities and quality systems across its manufacturing facilities, supporting complex components from production through final inspection.</p>
    <Button link='#' classname="common_btn white_btn" text="Enquire Now" />
    
</div>
    </div>
  </section>

  {/* video section  */}
   <section className={`common_section ${style.video_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center`}>
            <h2 className='common_heading blue'>Infrastructure Built Around Capability</h2>
            <p>PMAC’s manufacturing infrastructure spans three plants at Vayalur, Ranipet and Irungattukottai, bringing together machining, manufacturing, inspection and supporting capabilities across its operations. Together, these facilities provide the scale, technical infrastructure and process discipline required to manufacture complex components with precision, consistency and control.</p>
        </div>

        <div className={style.videoContainer}>
            <div className={style.video}>
                <video ref={videoRef}
      width="1280"
      height="720"
      poster="/assets/images/infra-video-poster.jpg"
      preload="none"
      autoPlay={play}
      muted={play}
      playsInline 
      loop
    >
      <source src="/assets/videos/infra-video.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
      <button className={style.playBtn} onClick={()=>setPlay(!play)}>
                <span></span>
                <span></span>
                <span></span>
                {play?
                <Image  className={style.pause} src="/assets/images/pause.svg" width={36} height={36} alt=''/>
            :
            <Image  src="/assets/images/play.svg" width={36} height={36} alt=''/>
            }
                
            </button>
            </div>

            <div className={style.stats}>
                {stats.map((item,i)=>(
                    <div className={style.card} key={i}>
                        <h3 className='white'>{item.title}</h3>
                        <p className='white'>{item.text}</p>
                    </div>
                ))}
            </div>

          

        </div>


    </div>
   </section>


   {/* engineer section  */}
<section className={`common_section black_bg ${style.engineerSection}`}>
<div className={`container ${style.container}`}>
  <div className={style.left}>
 <div className={`top_heading left`}>
<h2 className='common_heading white'>An Environment Built For Better Manufacturing</h2>
<p className='white'>A disciplined, organised manufacturing environment brings together people, processes and infrastructure to support precision, safety and operational efficiency.</p>
  <Button link="#" classname="common_btn white_btn" text="Explore Manufacturing"/>
  </div>

  <div className={style.image}>
    <Image src="/assets/images/infra-man.png" width={520} height={648} alt=''/>
    <Image className={style.light} src="/assets/images/light.svg" width={520} height={450} alt=''/>
  </div>

  </div>

  <div className={style.right}>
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

{/* chain  */}

<section className={`${style.chain_section} black_bg`}>
    <div className={`container ${style.container}`}>
        <div className={`${style.content} top_heading left`}>
<h2 className='common_heading white'>Discipline That Shapes Our Workplace</h2>
<p className='white'>At PMAC, 5S helps us maintain an organised, clean and efficient workplace. From removing what is unnecessary to sustaining better practices, each step supports safer operations and a more disciplined manufacturing environment.</p>
        </div>
        <div className={style.image}>
            <Image src="/assets/images/infra-chain.svg" width={509} height={478} alt=''/>
        </div>
    </div>
</section>


{/* process  */}

<section className={`common_section ${style.process_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center`}>
<h2 className='common_heading blue'>From Material To Finished Component</h2>
<p>From material receipt and manufacturing preparation to machining, specialised processes, inspection and final dispatch, we bring key stages together to support a connected manufacturing journey.</p>
        </div>
        
        <div className={style.processCards}>
{processData.map((item,index)=>(
    <div className={style.card} key={index}>
        <Image src={item.icon} width={56} height={56} alt=''/>
        <div className={style.content}>
        <h3 className='blue'>{item.title}</h3>
        <p>{item.content}</p>
        </div>
    </div>
))}
        </div>


    </div>
</section>



{/* manufacture section  */}
<section className={`common_section_inner blue_bg ${style.manufactureSection}`}>

  <div className={`section_container`}>

<div className={`container`}>
  <div className={`top_heading center`}>

  
<h2 className='common_heading white'>Equipped For Precision</h2>
<p className='white'>Our machining infrastructure combines advanced CNC systems and specialised equipment to support complex geometries, large components, dimensional accuracy and consistent production across demanding industrial applications.</p>

  

    <div className='right'>
  <Button link="#" classname="common_btn white_btn" text="Explore Our Capabilities"/>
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
        className={`${style.manufactureSwiper} center_pagination padding_left_center_pagination white_pagination`}
      >

{products.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide} ${ index % 3 === 0 ? style.first : index % 3 === 1 ? style.second : style.third }`} >

  {index % 3 === 2 && 
 <h3 className='common_heading'>{item.productName}</h3> 
 }

<div className={style.content}>
  {index % 3 !== 2 && 
 <h3 className='common_heading'>{item.productName}</h3> 
 }
 <p>{item.content}</p>
<div className={style.weightLabel}> <p className={`${style.label} blue ${style.weight}`}>Weight :</p> <p className='blue'>{item.weight}</p> </div>
</div>

<div className={style.image}>
  <Image src={item.image} width={410} height={362} alt={item.productName}/>
</div>

          

          
        </SwiperSlide>
))}

      
      </Swiper>
</div>

  </div>

</section>


{/* digital quality */}

<section className={`common_section ${style.digital_section}`}>
    <div className={`container ${style.container} section_container`}>
        <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading blue'>
            Digital Quality, Backed By Precise Measurement
            </h2>
            <p>PMAC's Digital Quality Management System (DQMS) brings a structured, digital approach to quality management. It keeps processes consistent, strengthens quality control and gives better visibility across manufacturing operations. Our NABL-accredited Metrology Lab supports it with advanced Coordinate Measuring Machines (CMM), in-house calibration and Millipore testing. Together they make sure every component is checked for precision at every stage, from production to final inspection.</p>
            <Image src="/assets/images/business_badge.png" width={73} height={87} alt=''/>
        </div>
        {mobile && 
        <Image className={style.mobileImg} src="/assets/images/digital-quality-bg.png" width={1055} height={792} alt=''/>
        }
    </div>
</section>




{/* business section  */}
{/* <section className={`common_section_inner blue_bg ${style.business_section}`}>
    <div className={`container ${style.container}`}>
<div className={`top_heading left ${style.content}`}>
<Image src="/assets/images/business_badge.png" width={73} height={87} alt=''/>
<h2 className='common_heading white'>Precision Backed By Measurement</h2>
<p className='white'>Our Metrology Lab supports precision manufacturing through advanced Coordinate Measuring Machines (CMM), in-house calibration capabilities and Millipore testing. NABL accreditation further strengthens the reliability and competence of our testing and calibration processes.</p>
</div>
<div className={style.image}>
    <Image src="/assets/images/businessman.png" width={719} height={636} alt=''/>
        <Image className={style.light} src="/assets/images/light.svg" width={520} height={450} alt=''/>

</div>
    </div>
</section> */}

   </>
  )
}
