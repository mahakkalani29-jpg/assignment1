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
