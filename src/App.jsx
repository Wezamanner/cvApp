import { useState } from 'react'
import GeneralSectio from './sections/GeneralInformation'
import EducationSectio from './sections/EducationalExperience'
import PracticalExperience from './sections/PracticalExperience.jsx'
import CvPreview from './sections/CvPreview.jsx'
import './App.css'

function App() {
 const [generalInfo,setGeneralInfo]=useState({name:"",email:"",tel:""})
 const [eduInfo,setEduInfo]=useState({university:"",department:"",graduationYear:""})
 const [practicalInfo,setpracticalInfo]=useState({companyName:"",positionTitle:"",responsibilities:"",dateFrom:"",dateUntil:""}) 
 
 return (
    <>
    <main>
    <section className='input'> 
  <GeneralSectio generalInfo={generalInfo} setGeneralInfo={setGeneralInfo}></GeneralSectio>
  <EducationSectio eduInfo={eduInfo} setEduInfo={setEduInfo}></EducationSectio>
  <PracticalExperience practicalInfo={practicalInfo} setpracticalInfo={setpracticalInfo}></PracticalExperience> 
  </section> 
  <CvPreview generalInfo={generalInfo} practicalInfo={practicalInfo} eduInfo={eduInfo} ></CvPreview>
   
    </main>
    </>
  )
}

export default App
