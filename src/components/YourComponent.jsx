import { mobileBaseClasses } from "@/utils/styles";

const YourComponent = () => {
  return (
    <div className={mobileBaseClasses.container}>
      <section className={mobileBaseClasses.section}>
        <h1 className={mobileBaseClasses.heading}>Your Title</h1>
        <p className={mobileBaseClasses.subheading}>Your subtitle</p>
        <div className={mobileBaseClasses.grid}>
          <div className={mobileBaseClasses.card}>{/* Card content */}</div>
        </div>
        <button className={mobileBaseClasses.button}>Click me</button>
      </section>
    </div>
  );
};
