import EmailList from "./EmailList";

const Contract = () => {

    return (
        <main className="flex flex-col gap-6 pb-6">
            <div className=" container flex flex-auto justify-center">
                <h2 className=" uppercase text-[25px] md:text-[38px] lg:text-[38px] font-medium text-primary-blue">Contract Us</h2>
            </div>

            <section className=" flex container flex-col  lg:flex-row">
                <EmailList/>
            </section>
        </main>
    );

};

export default Contract;
