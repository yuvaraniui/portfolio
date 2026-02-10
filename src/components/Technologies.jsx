import {RiReactjsLine} from "react-icons/ri";
import { RiNextjsFill } from "react-icons/ri";
import { IoLogoAngular, IoLogoIonic, IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiTypescript } from "react-icons/si";
import { SiStrapi } from "react-icons/si";
import { SiVite } from "react-icons/si";
import { SiMui } from "react-icons/si";
import { TbBrandRedux } from "react-icons/tb";
import {motion} from "framer-motion"



const iconVariants =  (duration) => ({
    initial:{y:-10},
    animate:{
        y:[10,-10],
        transition:{
            duration:duration,
            ease:"linear",
            repeat:Infinity,
            repeatType:"reverse"

            
        }
    }
})



const Technologies =() => {
    return(

        <div className="pb-24">

                <motion.h2 
                whileInView={{opacity:1,y:0}}
                initial={{opacity:0,y:-100}}                
                transition={{duration:1.5}}
                className="my-20 text-center text-4xl">
                    Technologies
                </motion.h2>
                <motion.div 
                whileInView={{opacity:1,y:0}}
                initial={{opacity:0,y:-100}}                
                transition={{duration:1.5}} 
                className="flex flex-wrap items-center justify-center gap-4 ">


                       <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(2.5)}
                        className="flex flex-col items-center"
                        >
                            
                            <RiReactjsLine className=" p-2 text-5xl md:text-7xl lg:text-8xl text-cyan-400"/>
                            <p className="text-base ">React Js</p>
                        </motion.div>


                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(3)}
                        className="flex flex-col items-center"
                        >
                            <IoLogoJavascript className=" p-2 text-5xl md:text-7xl lg:text-8xl text-yellow-400"/>
                            <p className="text-base">JavaScript</p>
                        </motion.div>

                         <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(2.5)}
                        className="flex flex-col items-center"
                        >
                            <SiTypescript className=" p-2 text-5xl md:text-7xl lg:text-8xl text-blue-500"/>
                            <p className="text-base ">TypeScript</p>
                        </motion.div>

                          <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(5)}
                        className="flex flex-col items-center"
                        >
                            <RiNextjsFill className=" p-2 text-5xl md:text-7xl lg:text-8xl text-white"/>
                            <p className="text-base">Next.js</p>
                        </motion.div>
                   
                        <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(2.5)}
                        className="flex flex-col items-center"
                        >
                            <img className="mb-3" width="80" height="80" src="https://www.mysql.com/common/logos/logo-mysql-170x115.png"/>
                            <p className="text-base ">MySQL</p>
                        </motion.div>
                      
                      <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(3)}
                        className="flex flex-col items-center"
                        >
                            {/* <IoLogoAngular className=" p-2 text-5xl md:text-7xl lg:text-8xl "/> */}
                             <svg _ngcontent-ng-c139922363="" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 223 236" width="50" class="angular-logo pt-5 mb-2"><g _ngcontent-ng-c139922363="" clip-path="url(#a)"><path _ngcontent-ng-c139922363="" fill="url(#b)" d="m222.077 39.192-8.019 125.923L137.387 0l84.69 39.192Zm-53.105 162.825-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556ZM111.039 62.675l30.357 73.803H80.681l30.358-73.803ZM7.937 165.115 0 39.192 84.69 0 7.937 165.115Z"></path><path _ngcontent-ng-c139922363="" fill="url(#c)" d="m222.077 39.192-8.019 125.923L137.387 0l84.69 39.192Zm-53.105 162.825-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556ZM111.039 62.675l30.357 73.803H80.681l30.358-73.803ZM7.937 165.115 0 39.192 84.69 0 7.937 165.115Z"></path></g><defs _ngcontent-ng-c139922363=""><linearGradient _ngcontent-ng-c139922363="" id="b" x1="49.009" x2="225.829" y1="213.75" y2="129.722" gradientUnits="userSpaceOnUse"><stop _ngcontent-ng-c139922363="" stop-color="#E40035"></stop><stop _ngcontent-ng-c139922363="" offset=".24" stop-color="#F60A48"></stop><stop _ngcontent-ng-c139922363="" offset=".352" stop-color="#F20755"></stop><stop _ngcontent-ng-c139922363="" offset=".494" stop-color="#DC087D"></stop><stop _ngcontent-ng-c139922363="" offset=".745" stop-color="#9717E7"></stop><stop _ngcontent-ng-c139922363="" offset="1" stop-color="#6C00F5"></stop></linearGradient><linearGradient _ngcontent-ng-c139922363="" id="c" x1="41.025" x2="156.741" y1="28.344" y2="160.344" gradientUnits="userSpaceOnUse"><stop _ngcontent-ng-c139922363="" stop-color="#FF31D9"></stop><stop _ngcontent-ng-c139922363="" offset="1" stop-color="#FF5BE1" stop-opacity="0"></stop></linearGradient><clipPath _ngcontent-ng-c139922363="" id="a"><path _ngcontent-ng-c139922363="" fill="#fff" d="M0 0h223v236H0z"></path></clipPath></defs></svg>
                             
                            <p className="text-base">Angular</p>
                        </motion.div>

                        <motion.div
                        initial="initial"
                        animate="animate"
                        variants={iconVariants(1)}
                        className="flex flex-col items-center"
                        >
                            <SiVite className="p-2 text-4xl md:text-7xl lg:text-8xl text-white" />
                            <p className="text-base ">Vite</p>
                               
                                
                        </motion.div>
                      
                </motion.div>

        </div>
    )
}

export default Technologies;