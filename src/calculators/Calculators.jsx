import { useDispatch, useSelector } from "react-redux";
import Calculator from "../calculator/calculator"
import styles from "../calculators/calculators.module.scss"
import { AiOutlineMinus,AiOutlinePlus } from "react-icons/ai";
import { LiaTimesSolid,LiaDivideSolid,LiaEqualsSolid} from "react-icons/lia";
import { calculateResult,setCurrentCalculator,reset} from "../Calculator";






const Calculators = () => {
          const buttons=[
    "1","2","3","4",
    "5","6","7","8",
    "9","0",
    
  ]

  const dispatch=useDispatch()

  const {currentCalculator,result}=useSelector((store )=>store.calculator)
// console.log(reset);

 
  
  return (
    <div className={styles.container}>
      <div className={styles.container_calculator}>
        <h3>react Calculator</h3>
         <h5 >result: {result} </h5>
        <input type="text" value={currentCalculator} readOnly />
        <div className={styles.btn_row}>
       {
        buttons.map((btn,index)=>(
          <Calculator key={index} btn={btn} index={index}/>

          
        ))
       }
       <button onClick={()=>dispatch(reset())} className={styles.reset}>clear</button>
      
          <button className={styles.equal} onClick={()=>dispatch(calculateResult())} >
            <LiaEqualsSolid  />
          </button>
       
       
       
        </div>
      
          <div className={styles.Calculator_icons}>
        <button onClick={()=>dispatch(setCurrentCalculator("+"))} >
          <AiOutlinePlus  className={styles.icon} />
        </button>
        <button onClick={()=>dispatch(setCurrentCalculator("-"))}>
          <AiOutlineMinus  className={styles.icon} />
        </button>
        <button onClick={()=>dispatch(setCurrentCalculator("*"))}>
          <LiaTimesSolid className={styles.icon} />
        </button>
        <button onClick={()=>dispatch(setCurrentCalculator("/"))}>
          <LiaDivideSolid className={styles.icon} />
        </button>
       

      </div>
      
      </div>
      
    </div>
  
  )
}

export default Calculators