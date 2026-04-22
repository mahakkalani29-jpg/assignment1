import { Fragment, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FruitList from './FruitList.jsx'

const root = createRoot(document.getElementById('root'))

root.render(
  
  <FruitList/>
  
)

// function NewComponent(){
//   return (
//     <>
//       <MyChildComponent/>
//       <MyChildComponent/>
//       {/* <FruitList/> */}
//     </>
//   )
// }

function MyChildComponent(){
  return (
    <p>this text is from child</p>
  )


  

 function ListItem(){
  return (
    <>
      <FruitList />
      <Apple />
      <Banana />
      <Orange />
    </>
  )
}

function Apple(){
  return( <li>apple</li>) 
}

function Orange(){
  return (<li> orange</li>)
}

function Banana(){
  return (<li>banana</li>)
}

}
