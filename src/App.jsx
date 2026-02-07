import { useState } from 'react'
import { useMemo } from 'react'


const nums = new Array(30_000_000).fill(0).map((_,i)=>{
  return{
    index:i,
    isMagical:i===29_000_000
  }
})

function App() {
  const [count, setCount] = useState(0)

  const[numbers,setNumbers] = useState(nums)   // important...


  
  //const Magical = numbers.find(item=>item.isMagical===true)  //expensive computation

  const Magical = useMemo(()=>numbers.find(item=>item.isMagical===true),[numbers])


  return (
    <>
      <div>

        <span>Magical number is {Magical.index}</span> 

      </div>
 
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
        
          count is {count}
        </button>

   
      </div>
    
    </>
  )
}

export default App


/**🔹 useMemo     vs       useCallback (Quick)
useMemo	                    useCallback
Memorizes a value	          Memorizes a function
Returns value            	  Returns function
Performance optimization	   Performance optimization


⭐ Interview one-line answer

useMemo is used to optimize performance by memoizing expensive calculations and preventing unnecessary 
recalculations on re-renders. */

/**🧠 Core Difference (One-liner)
Hook	Purpose
useRef	Store a mutable value or DOM reference that does NOT cause re-render
useMemo	Memoize (cache) an expensive computation to avoid recomputation on re-render */