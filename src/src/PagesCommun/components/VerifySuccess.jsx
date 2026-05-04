import React, { useEffect } from "react";

function VerifySuccess() {
    useEffect(() => {
        const body = document.querySelector("body");
        body.style.background =
            "linear-gradient(90deg, rgba(176, 170, 216, 1) 0%, rgba(224, 225, 225, 1) 45%, rgba(165, 218, 224, 1) 87%)";
    }, []);
    return (
        <div className="confirmEmail">
            <h2>L'email a été vérifié avec succès !</h2>
            <p className="btn bn" ><a href="/login" style={{ color: "white" }}>Se Connecter</a></p>
        </div>
    );
}

export default VerifySuccess;