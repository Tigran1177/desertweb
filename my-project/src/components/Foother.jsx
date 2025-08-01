export const Foother = () => {
    return (
        <div className="flex justify-center ">
            <div className=" mt-20 w-220 flex  justify-around">
                <div className=" flex flex-col justify-around  w-60 h-45  ">
                    <h1 className="text-2xl font-extralight">Foother</h1>
                    <p className="text-sm">
                        Praesent tincidunt sed tellus ut rutrum. Sed vitae justo
                        condimentum, porta lectus vitae, ultricies congue gravida diam non
                        fringilla.
                    </p>
                    <p className="text-sm">
                        Powered by <a href="">w3.css</a>
                    </p>
                </div>
                <div className="w-60 h-45 flex flex-col justify-around ">
                    <h1 className="text-2xl font-extralight">Blog Posts</h1>

                    <div className="flex items-center w-55 h-10 ">
                        <img width={50} src="/images/gondol.jpg" alt="" />
                        

                        <p>lpsm</p><br />
                        <p className="text-xs">Praes tinci sed</p>
                        </div>
                    

                    <div className=" w-55 h-10 flex items-center ">
                        <img width={50} src="/images/workshop.jpg" alt="" />
                   

                            <p>Lorem</p><br />
                            <p className="text-xs">Sed mattis nunc</p>
                        
                    </div>

                </div>
                <div className="w-70 h-29"><h1>Popular Tags</h1>
                <div className="flex justify-evenly flex-wrap">

              <p className="text-xs bg-[#000000] p-0.5 text-white ">Travel</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">New York</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Dinner Salmon</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">France</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Drinks</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Ideals</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Flavors</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Cuisine Chicken</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Dressing Fried</p>
              <p className="text-xs mt-1 p-0.5 text-white bg-[#616161]">Fish Duck</p>
                </div>
                </div>
            </div>
        </div>
    );
};
