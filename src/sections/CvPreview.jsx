export default function CvPreview({generalInfo,practicalInfo,eduInfo}){
   return(
    <>
    <section>
    <h1>{generalInfo.name}</h1>
    <caption>{generalInfo.email}</caption>
    <br />
      <h2>Education</h2>
      <p>{eduInfo.university}</p>
      <p>{eduInfo.department}</p>
      <br />
      <h2>Practical expirience</h2>
      <p>{practicalInfo.companyName}</p>
      <p>{practicalInfo.positionTitle}</p>
      <p>{practicalInfo.responsibilities}</p>
      </section>
    </>
   ) 
}