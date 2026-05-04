import React, { useEffect } from "react";

function ConfirmEmail() {
    useEffect(() => {
        const body = document.querySelector("body");
        body.style.background =
            "linear-gradient(90deg, rgba(176, 170, 216, 1) 0%, rgba(224, 225, 225, 1) 45%, rgba(165, 218, 224, 1) 87%)";
    }, []);
    
    return (
        <div className='confirmEmail'>
            <h3>Inscription réussi!</h3>
            <p>Veuillez vérifier votre adresse e-mail pour activer votre compte. Le lien expirera dans 15 minutes.</p>
        </div>
    );
}

export default ConfirmEmail;