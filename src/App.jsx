import { useState } from 'react'
import GeneralSectio from './sections/GeneralInformation'
import EducationSectio from './sections/EducationalExperience'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <GeneralSectio></GeneralSectio>
  <EducationSectio></EducationSectio>
    </>
  )
}

export default App
