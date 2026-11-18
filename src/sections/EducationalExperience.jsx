export default function EducationSectio(){

    return(
        <>
        <section  className="educationalInfoSection">
            <form className="edu">
                <label htmlFor="uni">Current University</label>
                <input type="text" placeholder="" name="uni" />
                <label htmlFor="field">Department</label>
                <input type="text" placeholder="Software Engineering" name="field"/>
                <label htmlFor="grad">Graduation year</label>
                <input type="date" placeholder="20**" name="grad" />
            </form>
        </section>
        </>
    )
}