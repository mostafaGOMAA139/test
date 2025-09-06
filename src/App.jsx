import groupImg from "./assets/Ch.Png"
import svgImg from "./assets/Settings Container.png"
import iconImg from "./assets/Extension Icon.png"
import cssImg from "./assets/Extension Icon (1).png"
import icongImag from "./assets/Extension Icon (2).png"
import peperImag  from "./assets/Extension Icon (3).png"
import upperImag from "./assets/Extension Icon (4).png"
import midImag from "./assets/Extension Icon (5).png"
import svImag from "./assets/Extension Icon (6).png"
export default function App(){
  return(
    <div className=" w-full h-full bg-[#04091B]  ">
      <div className=" flex  justify-center ">
           <div className="container     ">
        <header className="  w-[100%]  h-20  bg-[#202535] rounded-xl   flex  items-center justify-between  mt-5">
        <img src={groupImg} className='w-[179px] h-[41px] pl-2 ' />
        <div>
           <img src={svgImg} className="p-3" />
        </div>
        
      </header>
      </div>
      </div>
      
      <div className="flex justify-center">
        <div className="container">
          <div className=" flex items-center md: justify-between flex-wrap gap-5  mt-5">
            <h1 className=" text-4xl text-blue-50">Extensions List</h1>
            <div className="flex gap-3">
              <button className="bg-[#f25c54] p-2.5 rounded-2xl">All</button>
              <button className="bg-[#2f364b] p-2.5 rounded-2xl text-zinc-50 cursor-pointer hover:bg-amber-50 hover:text-black">Active</button>
              <button className="bg-[#2f364b] p-2.5 rounded-2xl text-zinc-50 cursor-pointer hover:bg-amber-50 hover:text-black">Inactive</button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-5">
        <div className=" container  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3    gap-4">
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">DevLens</h1>
            <p className=" text-zinc-50">Quickly inspect page layouts and <br /> visualize element boundaries.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>


          
            
        </div>
        <div className=" h-[200] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={cssImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">StyleSpy</h1>
            <p className=" text-zinc-50">Instantly analyze and copy CSS from  <br />any webpage element.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>

        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={icongImag} />
          </div>
          <div>
            <h1 className=" text-zinc-50">SpeedBoost</h1>
            <p className=" text-zinc-50">Optimizes browser resource usage to <br /> accelerate page loading.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={peperImag } />
          </div>
          <div>
            <h1 className=" text-zinc-50">JSONWizard</h1>
            <p className=" text-zinc-50">Formats, validates, and prettifies <br /> JSON responses in-browser.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={upperImag} />
          </div>
          <div>
            <h1 className=" text-zinc-50">TabMaster Pro</h1>
            <p className=" text-zinc-50">Organizes browser tabs into groups <br /> and sessions.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={midImag} /> 
          </div>
          <div>
            <h1 className=" text-zinc-50">ViewportBuddy</h1>
            <p className=" text-zinc-50">Simulates various screen resolutions <br /> directly within the browser.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={svImag} />
          </div>
          <div>
            <h1 className=" text-zinc-50">Markup Notes</h1>
            <p className=" text-zinc-50">Enables annotation and notes directly <br /> onto webpages for collaborative debugging.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">GridGuides</h1>
            <p className=" text-zinc-50">Overlay customizable grids and  <br />alignment guides on any webpage.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">Palette Picker</h1>
            <p className=" text-zinc-50">Instantly extracts color palettes from <br /> any webpage..</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">DevLens</h1>
            <p className=" text-zinc-50">Quickly inspect page layouts and <br /> visualize element boundaries.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">DevLens</h1>
            <p className=" text-zinc-50">Quickly inspect page layouts and <br /> visualize element boundaries.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
        <div className=" h-[200px] bg-[#202535] p-4">
          <div className="flex gap-3 ite">
            <div>
            <img src={iconImg} />
          </div>
          <div>
            <h1 className=" text-zinc-50">DevLens</h1>
            <p className=" text-zinc-50">Quickly inspect page layouts and <br /> visualize element boundaries.</p>
          </div>
          </div>
          
          <div className="flex mt-10 items-center justify-between">
            <button className="border text-amber-50 border-[#535868] py-2 px-4 rounded-full text-[16px] font-medium tracking-[-0.5px] leading-[140%] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">Remove</button>
           
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" value="" />
   <div
    className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
   ></div>
  </label>

          </div>
        </div>
      
        
        
        
      </div>
      </div>
      
      
    </div>
  )
}
