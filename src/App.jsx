import './App.css';
import { gsap } from "gsap";

function App() {

  gsap.to('.card',{
    opacity:1,
    scale:1,
    duration:5,
    onComplete:()=>{
      gsap.to('.card',{
        y:20,
        repeat:-1,
        yoyo:true,
        duration:0.7
      })
    }
  });
  

  return (
    <>
     <div className="">
      <div className="demo">
        <div className="flex-center">
          <div className="card">
          
        </div>
        </div>
      </div>
     </div>
    </>
  )
}

export default App
