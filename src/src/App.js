// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import React, { useState, useEffect } from 'react';
import { AuthContext } from './helpers/AuthContext';
import AccountService from './services/AccountService';


/* Components and Pages */
import Home from "./PagesClient/home"
import Shop from "./PagesClient/shop"
import Contactus from "./PagesClient/contactus"
import ConsulterCompte from "./PagesClient/Formulaire/consulterCompte";
import ModifierProfile from "./PagesClient/Formulaire/modifierProfil";
import ComptesUtilisateur from './PagesAdmin/comptesUtilisateur';
import CreerCompte from "./PagesCommun/creerCompte";
import Login from "./PagesCommun/login";
import Produit from "./PagesClient/produit";
import Commander from './PagesClient/Commander';
import Magasin from './PagesVendeur/Magasin.js';
import GererCredit from "./PagesClient/Formulaire/gererCredit";


import Panier from './PagesClient/panier.js'
import ForgotPassword from './PagesCommun/ForgotPassword';
import ResetPassword from './PagesCommun/ResetPassword';
import ConfirmEmail from './PagesCommun/ConfimEmail';
import ResendEmail from './PagesCommun/ResendEmail';
import EmailVerification from './PagesCommun/EmailVerification';
import PageNotFound from './PagesCommun/PageNotFound';
import ChangeEmail from './PagesCommun/components/ChangeEmail';
import ChangePassword from './PagesCommun/components/ChangePassword';
import Settings from './PagesCommun/Settings';
import Profile from './PagesCommun/Profile';
import DeleteAccount from './PagesCommun/components/DeleteAccount';
import Chercher from './PagesClient/chercher';
import Categorie from './PagesAdmin/categorie';
import AjouterProduit from './PagesVendeur/ajouterProduit';
// import GererMagasin from './PagesVendeur/gererMagasin';
import ConsulterCompteAdmin from './PagesAdmin/Formulaire/consulterCompteAdmin';
import ModifierProfileAdmin from './PagesAdmin/Formulaire/modifierProfilAdmin';
// import ConsulterCompteVendeur from './PagesVendeur/Formulaire/consulterCompteVendeur';
// import ModifierProfileVendeur from './PagesVendeur/Formulaire/modifierProfilVendeur';
import SettingsAdmin from './PagesAdmin/Formulaire/SettingsAdmin';
import CarteCredit from './PagesAdmin/carteCredit';
// import chatRoom from './PagesVendeur/chatRoom';
import ChatRoom from './PagesVendeur/chatRoom';
import Favoris from "./PagesClient/favoris";

/* Import styling */
import './cssfiles/font-family.css';
import './cssfiles/Responsive.css';
import './cssfiles/styleAdmin.css';
import './cssfiles/styleClient.css';
import './cssfiles/styleMagasin.css';
import GererProduits from './PagesVendeur/gererProduit';
import ProduitMagasin from './PagesVendeur/produitMagasin';
import MagasinClient from './PagesClient/magasinClient';
import MesCommandes from './PagesClient/mesCommandes';
import GererMagasinAdmin from './PagesAdmin/GererMagasinAdmin';
import Challenges from './PagesAdmin/gamification';
import StartChallenge from './PagesAdmin/startachallenge.js';

import ModifierProduit from './PagesVendeur/modifierProduit';
import Commandes from './PagesVendeur/Commandes';
import TraiterUneCommande from './PagesVendeur/traiterUneCommande';
import Reclamation from './PagesClient/reclamation';
import Chat from './PagesClient/chat';
import Messagerie from './PagesClient/Messagerie';

import GererReclamation from './PagesAdmin/GererReclamation';
import ComparerProduit from './PagesClient/ComparerProduit';
import StatistiquesDeAdmin from './PagesAdmin/StatistiquesDeAdmin';



function App() {

  const [authState, setAuthState] = useState({});

  useEffect(() => {
    AccountService.validate().then((response) => {
      console.log("Valdation check: \n");
      console.log(response.data);
      if (response.data.error) {
        localStorage.removeItem("accessToken");
        setAuthState({
          status: false,
          id: null,
          nom_utilisateur: "",
          email: "",
          numtel: "",
          role: "",
          nom: "",
          prenom: "",
          sexe: "",
          ville: "",
          adress: ""
        });
      } else {
        let user = response.data.user;
        setAuthState({
          status: true,
          id: user.id,
          nom_utilisateur: user.nom_utilisateur,
          email: user.email,
          numtel: user.numtel,
          role: user.role,
          nom: user.nom,
          prenom: user.prenom,
          sexe: user.sexe,
          ville: user.ville,
          adress: user.adress
        });
      }
      console.log(authState)
    });
  }, [authState.status, authState.nom_utilisateur]);




  return (
    <AuthContext.Provider value={{ authState, setAuthState }} >
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/contactus' element={<Contactus />} />

          <Route path='/CreerCompte' element={<CreerCompte />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/profile/:username' element={<Profile />} />

          <Route path='/account/settings' element={<Settings />}>
            <Route index element={<ConsulterCompte />} />
            <Route path='edit-profile' element={<ConsulterCompte />} />
            <Route path='edit' element={<ModifierProfile />} />
            <Route path='change-email' element={<ChangeEmail />} />
            <Route path='change-password' element={<ChangePassword />} />
            <Route path='delete-account' element={<DeleteAccount />} />
          </Route>

          {/* Client */}
          <Route path='/profil/:username' element={<ConsulterCompte />} />
          <Route path='/ModifierProfile' element={<ModifierProfile />} />
          <Route path='/Produit' element={<Produit />} />
          <Route path='/Produit/:id_prod' element={<Produit />} />
          <Route path='/Commander' element={<Commander />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='/registration' element={<creerCompte />} />
          <Route path='/registration-success' element={<ConfirmEmail />} />
          <Route path='/resend-email' element={<ResendEmail />} />
          <Route path='/verify' element={<EmailVerification />} />
          <Route path='*' element={<PageNotFound />} />
          <Route path='/Panier' element={<Panier />} />
          <Route path='/Chercher' element={<Chercher />} />
          <Route path='/GererCredit' element={<GererCredit />} />
          <Route path='/Chercher/:searchQuery' element={<Chercher />} />
          <Route path='/Magasin/:idMag' element={<MagasinClient />} />
          <Route path='/MesCommandes' element={<MesCommandes />} />
          <Route path='/Reclamation' element={<Reclamation />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:magasinId" element={<Chat />} />
          <Route path="/Messagerie/:magasinId/:userId" element={<Messagerie />} />
          <Route path='/ComparerProduit/:id_prod' element={<ComparerProduit />} />

          {/* Admin */}
          {/* <Route path='/gamification' element={<gamification />} /> */}
          <Route path='/gamification' element={<Challenges />} />
          <Route path='startachallenge' element={<StartChallenge />} />



          <Route path='/profilAdmin/:username' element={<ConsulterCompteAdmin />} />
          <Route path='/ModifierProfileAdmin' element={<ModifierProfileAdmin />} />
          <Route path='/ComptesUtilisateur' element={<ComptesUtilisateur />} />
          <Route path='/Categorie' element={<Categorie />} />
          <Route path='/account/settingsAdmin' element={<Settings />}>
            <Route index element={<ConsulterCompteAdmin />} />
            <Route path='edit-profile' element={<ConsulterCompteAdmin />} />
            <Route path='editAdmin' element={<ModifierProfileAdmin />} />
            <Route path='change-email' element={<ChangeEmail />} />
            <Route path='change-password' element={<ChangePassword />} />
            <Route path='delete-account' element={<DeleteAccount />} />
          </Route>
          <Route path='/CarteCredit' element={<CarteCredit />} />
          <Route path='/GererReclamation' element={<GererReclamation />} />
          <Route path='/StatistiquesDeAdmin' element={<StatistiquesDeAdmin />} />

          {/* Vendeur */}
          {/* <Route path='/profilVendeur/:username' element={<ConsulterCompteVendeur />} /> */}
          {/* <Route path='/ModifierProfileVendeur' element={<ModifierProfileVendeur />} /> */}
          <Route path='/MonMagasin' element={<Magasin />} />
          {/* <Route path='/GererMagasin' element={<GererMagasin />} /> */}
          <Route path='/AjouterProduit' element={<AjouterProduit />} />
          <Route path='/GererProduits' element={<GererProduits />} />
          <Route path='/ProduitMagasin/:id_prod' element={<ProduitMagasin />} />
          <Route path='/Commandes' element={<Commandes />} />
          <Route path='/GererMagasinAdmin' element={<GererMagasinAdmin />} />

          <Route path='/ModifierProduit/:id_prod' element={<ModifierProduit />} />
          <Route path='/TraiterUneCommande' element={<TraiterUneCommande />} />
          <Route path='/account/settingsVendeur' element={<Settings />}>
            {/* <Route index element={<ConsulterCompteVendeur />} />
            <Route path='edit-profile' element={<ConsulterCompteVendeur />} /> */}
            {/* <Route path='edit' element={<ModifierProfileVendeur />} /> */}
            <Route path='change-email' element={<ChangeEmail />} />
            <Route path='change-password' element={<ChangePassword />} />
            <Route path='delete-account' element={<DeleteAccount />} />
          </Route>
          {/* <Route path='/chatRoom/:userId' element={<chatRoom />} />
          <Route path='/chatRoom' element={<chatRoom />} /> */}
             <Route path="/chatRoom" element={<ChatRoom />} />
             <Route path="/chatRoom/:userId" element={<ChatRoom />} />
             <Route path="/chatRoom/:magasinId/:userId" element={<ChatRoom  />} />
          <Route path='/Favoris' element={<Favoris />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );

}

export default App;
