import SubmitBtn from "./SubmitBtn"
export default function EducationSectio({eduInfo,setEduInfo}){
function clickHandler(e){
    const {name,value} = e.target
    setEduInfo(prevInfo=>({...prevInfo,[name]:value}))
}
    return(
        <>
        <section  className="educationalInfoSection">
             <h2>Educational Background</h2>
            <form className="edu">
                <div>
                <label htmlFor="uni">Current University</label>
                <input type="text" placeholder="" name="university"id="uni" value={eduInfo.university} onChange={clickHandler}/>
                </div>                <div>

                <label htmlFor="field">Department</label>
                <input type="text" placeholder="Software Engineering" name="department" id="field" value={eduInfo.department} onChange={clickHandler}/>
                </div>
                <div>               
                 <label htmlFor="grad">Graduation year</label>
                <input type="date" placeholder="20**" name="graduationYear" id="grad" value={eduInfo.graduationYear} onChange={clickHandler}/>
                </div>

                <SubmitBtn></SubmitBtn>
            </form>
        </section>
        </>
    )
}