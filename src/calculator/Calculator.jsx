
import styles from "../calculator/calculator.module.scss";
import { useSelector,useDispatch } from "react-redux";
import { setCurrentCalculator } from "../Calculator";
function Calculator({btn,index}) {
  const dispatch=useDispatch();

  const handelButton=(event)=>{
   event.preventDefault();
   dispatch(setCurrentCalculator(btn))
   
  }
  return (
    <div className={styles.calculetor}>
      <button onClick={handelButton} key={index}>{btn}</button>

    </div>
  )
}

export default Calculator