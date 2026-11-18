export default function GeneralSectio(){

    return(
        <>
        <section  className="generalInfoSection">
            <form className="name">
                <label htmlFor="name">Full Name</label>
                <input type="text" placeholder="Abebe kebede" name="name" />
                <label htmlFor="email">Email</label>
                <input type="email" placeholder="someone@example.com" name="email"/>
                <label htmlFor="tel">Phone number</label>
                <input type="tel" placeholder="09******" name="tel"/>
            </form>
        </section>
        </>
    )
}