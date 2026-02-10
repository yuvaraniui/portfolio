import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Contact from "./components/Contact";


const App = () => {
  return (
    <div className="text-3xl text-stone-300 antialiased">
      <div className="fixed inset-0 -z-10">
        <div className="relative h-full w-full bg-gray-900">
          <div className="absolute bottom-0 left-0 right-0 top-0 ">

          </div>
          <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] rounded-full "></div></div>

      </div>
      <div className="container mx-auto px-3 ">

        <Navbar />
        <Hero />
        <Technologies />
        <Experience />
        <Contact />
      </div>
    </div>


  )
}
export default App;