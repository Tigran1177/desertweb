import { useState } from "react";
export const Header = () => {

    const [element, setElement] = useState(null);

  const handleClick = () => {
  const newElement = React.createElement(
    'div',
    {
      style: {
        border: '1px solid black',
        width: '200px',
        height: '100vh',
        padding: '10px',
        marginTop: '10px'
      }
    },
    React.createElement('h1', null, 'Заголовок 1'),
    React.createElement('h1', null, 'Заголовок 2'),
    React.createElement('h1', null, 'Заголовок 3')
  ); 

  setElement(newElement);
};


    return <div className="flex justify-center">
        <div className=" fixed flex justify-between items-center w-240 h-15 bg-[#FFFFFF] ">
            <button className="p-4 pt-5 text-black font-medium hover:bg-gray-300  cursor-pointer" onClick={handleClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-list" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
                </svg>

            </button>
            {element}


            <h1 className="font-extralight text-2xl">My Food</h1>
            <h1 className="font-extralight text-2xl">Mail</h1>
        </div>
    </div>
}