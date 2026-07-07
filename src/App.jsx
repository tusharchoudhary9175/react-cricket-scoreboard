import "./App.css"
import { useState } from 'react'
function App(){

  
  let [score , setscore]=useState(0);
  var add0value=()=>{
    setscore(score+0);
  }
  var wide=()=>{
    setscore(score+1);
  }
  var noball=()=>{
    setscore(score+1);
  }
  var add1value=()=>{
    setscore(score+1); 
  }
  var add2value=()=>{
    setscore(score+2);
  }
  var add3value=()=>{
    setscore(score+3);
  }
  var add4value=()=>{
    setscore(score+4);
  }
  var add6value=()=>{
    setscore(score+6);
  }
  var sub1value=()=>{
    setscore(score-1);
  }
  var sub2value=()=>{
    setscore(score-2);
  }
  var sub4value=()=>{
    setscore(score-4);
  }
  var sub6value=()=>{
    setscore(score-6);
  }

  let [wicket ,setwicket]=useState(0);
  var addwicket=()=>{
    setwicket(wicket+1);
  }
  var subwicket=()=>{
    setwicket(wicket-1);
  }
  
  let [ball , setball]=useState(0);
  let [over ,setover]=useState(0);
  var addball=()=>{
    if(ball<5){
      setball(ball+1);
    }else{
      setball(0);
      setover(over+1);
    }
  }
  var cancelball=()=>{
    if(ball<=1&&over==1){
       setover(0);
       setball(5);
    }if (ball<=1 && over > 1){
      setball(5);
      setball(over-1);
    } if (ball < 6){
      setball(ball-1);
    } if (ball<=1 && over == 0){
      setball(1);
    } if(ball<=0){
      setball(5);
      setover(over-1);
    } if(ball==0 && over==0){
      setball(0);
      setover(0);
    }if (ball==1 && over==1){
      setball(5);
      setball(over-1);
    }
  }

  const runRate = () => {

  let totalBalls = (over * 6) + ball;

  
  if (totalBalls === 0) {
    return 0;
  }

  let totalOvers = totalBalls / 6;

  let currentRunRate = score / totalOvers;

   return currentRunRate.toFixed(2);
};



  
  
  return <div>
        <div className="container-fulid">
          <div className="row">
            <div className="col-12"><h2 className="bg-success text-white fw-bold fs-2 text-center pt-1 pb-1">🏏 Live Cricket Scoreboard</h2></div>
          </div>
          <div className="row">
          <div className="col-12"><p className="bg-success text-white fw-bold fs-2 text-center pt-1 pb-1">Track live scores, wickets, overs, and match statistics in real time.</p></div>
          </div>
          <div className="row bg-secondary">
            <div className="col-1">
              <h5 className="mt-2 mb-2 text-white">  over:{over} ball:{ball} </h5>
              
            </div>
            <div className="col-11" >
               <div className="row bg-secondary">
                <div className="col-6">
                  <h5 className="mt-2 mb-2 text-white text-white">run:{score} </h5>
                  <button onClick={()=>{add0value(); addball();}} className='btn btn-info' id='btn-id'>0</button>
                  <button onClick={wide} className='btn btn-info' id='btn-id'>wide</button>
                  <button onClick={()=>{noball(); cancelball();}} className='btn btn-info' id='btn-id'>no ball</button>
                  <button onClick={()=>{add1value(); addball();}} className='btn btn-info' id='btn-id'>+1</button>
                  <button onClick={()=>{add2value(); addball();}} className='btn btn-info' id='btn-id'>+2</button>
                  <button onClick={()=>{add3value(); addball();}} className='btn btn-info' id='btn-id'>+3</button>
                  <button onClick={()=>{add4value(); addball();}} className='btn btn-info' id='btn-id'>+4</button>
                  <button onClick={()=>{add6value(); addball();}} className='btn btn-info' id='btn-id'>+6</button>
                  <button onClick={sub1value} className='btn btn-danger' id='btn-id'>-1</button>
                  <button onClick={sub2value} className='btn btn-danger' id='btn-id'>-2</button>
                  <button onClick={sub4value} className='btn btn-danger' id='btn-id'>-4</button>
                  <button onClick={sub6value} className='btn btn-danger' id='btn-id'>-6</button> 
                </div>
                <div className="col-4">
                  <h5 className="mt-2 mb-2 text-white">wicket:{wicket} </h5>
                 
                  <button onClick={()=>{addwicket();addball();}} className="btn btn-warning btn-lg" id="btn-id">wicket</button>
                  <button onClick={subwicket} className="btn btn-warning btn-lg" id="btn-id">cancle wicket</button>
                </div>
                <div className="col-2">
                  <span>
                    <h5 className="mt-2 mb-2 text-white"> run rate:{runRate()} </h5>
                  </span>
                  <span id="display">
                  
                  </span>
                </div>
               </div>
            </div>
            
          </div>
          <div className="row">
            <div className="col-1"></div>
            <div className="col-10">
              <p className="fw-bold fs-2 bg-success text-white text-center mt-2">Instructions</p>
              <ol className="bg-success text-white fs-4 pt-1 pb-1">
                <li>Click +1, +2, +3, +4, +6 to add runs.</li>
                <li>Click 0 for a dot ball (no run scored).</li>
                <li>Click Wide to add 1 extra run without increasing the ball count.</li>
                <li>If a No Ball is identified before the batsman scores any run, first click 0, then click No Ball. This awards 1 extra run and the ball count remains unchanged.</li>
                <li>If the batsman scores runs on a No Ball, first click the corresponding run button (+1, +2, +3, +4, +6), then click No Ball. The app will add 1 extra run, and the ball count will remain unchanged.</li>
                <li>Click Wicket to record a wicket.</li>
                <li>Click Cancel Wicket to remove the last recorded wicket.</li>
                <li>Run Rate updates automatically after every valid ball.</li>
              </ol>
            </div>
            <div className="col-1"></div>
          </div>
        </div>
  </div>
}
export default App;
