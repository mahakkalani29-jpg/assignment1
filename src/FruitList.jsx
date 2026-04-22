import FruitListItem from "./FruitListItem";

let myFruits =["apple ","banana","kiwi"]

export default function FruitList(){
    return(

      <>
         <h1>MY FRUIT LIST</h1>
     <ul>
      {myFruits.map(FruitListItem => <li>{FruitListItem}</li>)}
     
      
     </ul>

     </>
 )
}