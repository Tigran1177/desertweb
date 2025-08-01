export const Foodman = () => {
  return (
    <div className="flex items-center  flex-col  ">
      <div className="w-60 h-10  flex items-center justify-center ">
        <p className=" p-2 pt-2.5 pb-2.5 hover:text-white hover:bg-black cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-backspace-fill"
            viewBox="0 0 16 16"
          >
            <path d="M15.683 3a2 2 0 0 0-2-2h-7.08a2 2 0 0 0-1.519.698L.241 7.35a1 1 0 0 0 0 1.302l4.843 5.65A2 2 0 0 0 6.603 15h7.08a2 2 0 0 0 2-2zM5.829 5.854a.5.5 0 1 1 .707-.708l2.147 2.147 2.146-2.147a.5.5 0 1 1 .707.708L9.39 8l2.146 2.146a.5.5 0 0 1-.707.708L8.683 8.707l-2.147 2.147a.5.5 0 0 1-.707-.708L7.976 8z" />
          </svg>
        </p>
        <p className=" font-thin p-1.5 pr-3 pl-3 bg-black text-white  ">
         1
        </p>
        <p className="font-thin p-1.5 pr-3  pl-3  hover:text-white hover:bg-black cursor-pointer    ">
          2
        </p>
        <p className="font-thin p-1.5 pr-3  pl-3  hover:text-white hover:bg-black cursor-pointer   ">
          3
        </p>
        <p className="font-thin p-1.5 pr-3  pl-3  hover:text-white hover:bg-black cursor-pointer   ">
          4
        </p>
        <p className="p-2    hover:text-white hover:bg-black cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-backspace-reverse-fill"
            viewBox="0 0 16 16"
          >
            <path d="M0 3a2 2 0 0 1 2-2h7.08a2 2 0 0 1 1.519.698l4.843 5.651a1 1 0 0 1 0 1.302L10.6 14.3a2 2 0 0 1-1.52.7H2a2 2 0 0 1-2-2zm9.854 2.854a.5.5 0 0 0-.708-.708L7 7.293 4.854 5.146a.5.5 0 1 0-.708.708L6.293 8l-2.147 2.146a.5.5 0 0 0 .708.708L7 8.707l2.146 2.147a.5.5 0 0 0 .708-.708L7.707 8z" />
          </svg>
        </p>
      </div>
      <div className=" mt-20 flex flex-col justify-between  items-center w-220 h-200 ">
<h1 className="text-2xl font-extralight"> About Me, The Food Man</h1>
<img width={700} src="/images/chef.jpg" alt="" />
<h2 className="text-2xl font-extralight">I am Who I Am!</h2>
<h3 className=" text-1xl italic">With Passion For Real, Good Food</h3>
<p className=" text-0.5xl font-extralight">Just me, myself and I, exploring the universe of unknownment. I have a heart of love and an interest of lorem ipsum and mauris neque quam blog. I want to share my world with you. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fring
</p>
      </div>
    </div>
  );
};
