import { useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

import { Plan } from './Plan';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='container-fluid my-5'>
      <div className='row'>
        <div className="col-sm-6 mx-auto">
          <h1 className='text-center text-white shadow-lg p-3'>Today's Plan</h1>
          <div className="row">
            <div className="col-9">
                  <input type="text" className="form-control"  placeholder="Write Plan Here "/>
            </div>
            <div className="col-2">
              <button className='btn btn-warning px-5 font-weight-bold'> Add</button>

            </div>
            <div className="container-fluid">
              <ul className="list-unstyled row m-5">
        <Plan/>
        <li>Plan</li>
                
            </ul>

            </div>
          </div>

        </div>

      </div>

    </div>
      
    </>
  )
}

export default App
