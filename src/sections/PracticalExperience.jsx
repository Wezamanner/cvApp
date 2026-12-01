import SubmitBtn from "./SubmitBtn"
export default function PracticalExperience({practicalInfo,setpracticalInfo}){
    function clickHandler(e) {
    const { name, value } = e.target;

    setpracticalInfo(prevInfo => ({
        ...prevInfo,
        [name]: value
    }));
}
    return (
    <>
<section className="practical-experience">
    <h2>Practical Experience</h2>
    <div className="experience-entry">
        <form action="" className="prac">
        <div>
            <label htmlFor="company-name">Company Name</label>
            <input
                type="text"
                id="company-name"
                name="companyName"
                placeholder="Enter company name"
                value={practicalInfo.companyName}
                onChange={clickHandler}
                required
            />
        </div>

        <div>
            <label htmlFor="position-title">Position Title</label>
            <input
                type="text"
                id="position-title"
                name="positionTitle"
                placeholder="e.g. Software Developer"
                value={practicalInfo.positionTitle}
                onChange={clickHandler}
                required
            />
        </div>

        <div>
            <label htmlFor="responsibilities">Main Responsibilities</label>
            <textarea
                id="responsibilities"
                name="responsibilities"
                rows="5"
                placeholder="Describe your main duties and responsibilities..."
               value={practicalInfo.responsibilities}
               onChange={clickHandler}
                required
            ></textarea>
        </div>

        <div>
            <label htmlFor="date-from">Date From</label>
            <input
                type="date"
                id="date-from"
                name="dateFrom"
                value={practicalInfo.dateFrom}
                onChange={clickHandler}
                required
            />
        </div>

        <div>
            <label htmlFor="date-until">Date Until</label>
            <input
                type="date"
                id="date-until"
                name="dateUntil"
                value={practicalInfo.dateUntil}
                onChange={clickHandler}
            />
            <small>Leave empty if you are currently working here.</small>
        </div>
        <SubmitBtn></SubmitBtn>
</form>
    </div>
</section>

        </>)
    
}