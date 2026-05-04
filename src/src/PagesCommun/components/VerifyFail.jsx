import React, { useEffect } from "react";

function VerifyFail(props) {
    useEffect(() => {
        const body = document.querySelector("body");
        body.style.background =
            "linear-gradient(90deg, rgba(176, 170, 216, 1) 0%, rgba(224, 225, 225, 1) 45%, rgba(165, 218, 224, 1) 87%)";
    }, []);
    return (
        <div className="confirmEmail">
            <h2> {props.errorMessage} </h2>
            <p>Besoin d'un nouveau lien de vérification par e-mail ?

            </p>
            <br></br>
            <a href="/resend-email" className="btn bn">Envoyer maintenant</a>
        </div>
    );
}

export default VerifyFail;