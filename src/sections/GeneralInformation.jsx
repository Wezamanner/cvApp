import SubmitBtn from "./SubmitBtn"
export default function GeneralSectio({generalInfo,setGeneralInfo}){
    function clickHandler(event){
       const {name,value} =event.target
       setGeneralInfo(prevInfo=>({...prevInfo,[name]:value}))
    }


    return(
        <>
        <section  className="generalInfoSection">
             <h2>General Information</h2>
            <form className="name">
                <div>
               <label htmlFor="name">Full Name</label>
                <input type="text" placeholder="Abebe kebede" name="name" id="name" value={generalInfo.name} onChange={clickHandler}/>
                </div>
                <div>
                <label htmlFor="email">Email</label>
                <input type="email" placeholder="someone@example.com" name="email"id="email" value={generalInfo.email} onChange={clickHandler}/>
                </div>
                 <div>

                <label htmlFor="tel">Phone number</label>
                <input type="tel" placeholder="09******" name="tel"id="tel" value={generalInfo.tel} onChange={clickHandler}/>
                </div>
                <SubmitBtn></SubmitBtn>
            </form>
        </section>
        </>
    )
}