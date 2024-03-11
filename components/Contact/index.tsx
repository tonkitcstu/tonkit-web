import ContactForm from "./ContactForm";
import ContactList from "./ContactList";

export default function ContactSection() {

    return (
        <section className="flex flex-col gap-6 pb-6">
            <div className=" container flex flex-auto justify-center">
                <h2 className=" uppercase text-[25px] md:text-[32px] lg:text-[32px] font-medium text-blue">Contract Us</h2>
            </div>

            <section className=" flex container flex-col items-center md:gap-20 md:flex-row xl:gap-80 ">
                <ContactList/>
                <ContactForm/>
            </section>
        </section>
    );

}

