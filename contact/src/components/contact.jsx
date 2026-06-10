import React from 'react';
import felix from '../images/felix.png';
import fluffykins from '../images/fluffykins.png';
import mrWhiskerson from '../images/mr-whiskerson.png';
import pumpkin from '../images/pumpkin.png';
import phoneIcon from '../images/phone-icon.png';
import mailIcon from '../images/mail-icon.png';

function Contact(Props) {
    return (
        // <div className="contacts">
        //     <article className="contact-card">
        //         <img
        //             src={mrWhiskerson}
        //             alt="Photo of Mr. Whiskerson"
        //         />
        //         <h3>Mr. Whiskerson</h3>
        //         <div className="info-group">
        //             <img
        //                 src={phoneIcon}
        //                 alt="phone icon"
        //             />
        //             <p>(212) 555-1234</p>
        //         </div>
        //         <div className="info-group">
        //             <img
        //                 src={mailIcon}
        //                 alt="mail icon"
        //             />
        //             <p>mr.whiskaz@catnap.meow</p>
        //         </div>
        //     </article>

        //     <article className="contact-card">
        //         <img
        //             src={fluffykins}
        //             alt="Photo of Fluffykins"
        //         />
        //         <h3>Fluffykins</h3>
        //         <div className="info-group">
        //             <img
        //                 src={phoneIcon}
        //                 alt="phone icon"
        //             />
        //             <p>(212) 555-2345</p>
        //         </div>
        //         <div className="info-group">
        //             <img
        //                 src={mailIcon}
        //                 alt="mail icon"
        //             />
        //             <p>fluff@me.com</p>
        //         </div>
        //     </article>

        //     <article className="contact-card">
        //         <img
        //             src={felix}
        //             alt="Photo of Felix"
        //         />
        //         <h3>Felix</h3>
        //         <div className="info-group">
        //             <img
        //                 src={phoneIcon}
        //                 alt="phone icon"
        //             />
        //             <p>(212) 555-4567</p>
        //         </div>
        //         <div className="info-group">
        //             <img
        //                 src={mailIcon}
        //                 alt="mail icon"
        //             />
        //             <p>thecat@hotmail.com</p>
        //         </div>
        //     </article>

        //     <article className="contact-card">
        //         <img
        //             src={pumpkin}
        //             alt="Photo of Pumpkin"
        //         />
        //         <h3>Pumpkin</h3>
        //         <div className="info-group">
        //             <img
        //                 src={phoneIcon}
        //                 alt="phone icon"
        //             />
        //             <p>(0800) CAT KING</p>
        //         </div>
        //         <div className="info-group">
        //             <img
        //                 src={mailIcon}
        //                 alt="mail icon"
        //             />
        //             <p>pumpkin@scrimba.com</p>
        //         </div>
        //     </article>

        // </div>
        <div className="contacts">
            <article className="contact-card">
                <img
                    src={Props.img}
                    alt="Photo of Mr. Whiskerson">

                </img>
                <h3>{Props.name}</h3>
                <div className="info-group">
                    <img
                        src={phoneIcon}
                        alt="phone icon"
                    />
                    <p>{Props.phone}</p>
                </div>
                <div className="info-group">
                    <img
                        src={mailIcon}
                        alt="mail icon"
                    />
                    <p>{Props.email}</p>
                </div>
            </article>   
        </div>        
    )
}

export default Contact;