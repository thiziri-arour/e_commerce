package com.example.Ecommerce.Controller;

import com.example.Ecommerce.auth.*;
import com.example.Ecommerce.jwt.JwtTokenUtil;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.EmployeMagasin;
import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.repository.MagasinRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.repository.EmployeMagasinRepository;

import com.example.Ecommerce.service.AccountServices;
import com.example.Ecommerce.service.RegistrationService;
import com.example.Ecommerce.verification.ResendRequest;
import com.example.Ecommerce.verification.ResendResponse;
import com.example.Ecommerce.verification.VerifyResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import jakarta.mail.MessagingException;
import jakarta.servlet.http.HttpServletRequest;
import java.io.UnsupportedEncodingException;
import java.util.List;


@RestController
@CrossOrigin("http://localhost:3000") 
@RequestMapping(value = "/api/v1/account")
public class AccountController {

    @Autowired
    private UtilisateurRepository accountRepository;

    @Autowired
    private RegistrationService registrationService;

    @Autowired
    private AccountServices accountServices;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;
    @Autowired
    private MagasinRepository magasinRepository ;
    @Autowired
    private EmployeMagasinRepository employeMagasinRepository ;
    
    @Autowired
    private PanierRepository panierRepository ;

    // get all accounts
    @GetMapping("/all-accounts")
    public List<Utilisateur> getAllAccounts() {
        return accountRepository.findAll();
    }

    // check for existing username
    @PostMapping("/find-username")
    public Utilisateur findExistingUser(@RequestBody Utilisateur account) {
        return accountRepository.findByNom_utilisateur(account.getNom_utilisateur());
    }

    // check for existing email
    @PostMapping("/find-email")
    public Utilisateur findExistingEmail(@RequestBody Utilisateur account) {
        return accountRepository.findByEmail(account.getEmail());
    }

    // register new account
    @PostMapping("/registration")
    public String register(@RequestBody Utilisateur account, HttpServletRequest request)
            throws UnsupportedEncodingException, MessagingException {

        registrationService.register(account);
        if (account.getRole().equals("proprietaireMagasin")) {
            // Create a default magasin for the user
            Magasin magasin = new Magasin();
            magasin.setNomMag("New Magasin");
            magasin.setImageM("http://res.cloudinary.com/dosaz9hwm/image/upload/v1686283330/E-commerce/nhjr5cqgb4cynm6wisux.png");

            // Save the magasin entity
            magasinRepository.save(magasin);

            // Associate the user with the magasin
            EmployeMagasin employeMagasin = new EmployeMagasin();
            employeMagasin.setMagasin(magasin);
            employeMagasin.setUtilisateur(account);

            // Save the employeMagasin entity
            employeMagasinRepository.save(employeMagasin);
            
        }else if (account.getRole().equals("client")) {
            // Create a panier for the client
            Panier panier = new Panier();
            panier.setClient(account);

            // Save the panier entity
            panierRepository.save(panier);
        }
        
        return "registration success";
    }

    @PostMapping("/resend-email")
    public ResendResponse resendVerificationEmail(@RequestBody ResendRequest request) {
        return registrationService.resendEmail(request);
    }

    @GetMapping("/verify")
    public VerifyResponse verifyAccount(@Param("code") String code) {
        return registrationService.verifyEmail(code);
    }

    @GetMapping("/verify-change-email")
    public VerifyResponse verifyNewEmail(@Param("code") String code) {
        return accountServices.verifyNewEmail(code);
    }

    private String getSiteURL(HttpServletRequest request) {
        String siteURL = request.getRequestURL().toString();
        return siteURL.replace(request.getServletPath(), "");
    }

    @PostMapping("/auth/login")
    public AuthResponse login(@RequestBody AuthRequest request) {
        return accountServices.login(request);
    }

    @GetMapping("/auth/validation")
    public AuthResponse validation(@RequestHeader("authorization") String header) {

        AuthResponse response = new AuthResponse();

        // authorization: bearer [jwt token]
        String token = header.split(" ")[1];
        boolean isValid = jwtTokenUtil.validateAccessToken(token);

        if (isValid) {
            // The subject contains the values that will be stored in the authContext hook in the front end
            String[] subject = jwtTokenUtil.getSubject(token).split(" <H~> ");
            response.setUser(subject);

            // Double-checking that the user provided in the subject still exists
            Long currentUserId = response.getUser().getId();
            if (accountRepository.findByUtilisateurId(currentUserId) == null) {
                response.setMessage("Account does not exist.");
                response.setError(true);
                return response;
            }

            // Successful validation of the JWT
            response.setMessage("JWT is valid.");
            response.setError(false);
            return response;
        }

        // Some other error occurred with the JWT
        response.setMessage(jwtTokenUtil.getMessage());
        response.setError(true);
        return response;
    }

    @PostMapping("/forgot-password")
    public ForgotPasswordResponse forgotPassword(@RequestBody ForgotPasswordRequest request) {
        return accountServices.forgotPassword(request);
    }

    @GetMapping("/authorize-password-reset")
    public VerifyResponse authorizePasswordReset(@Param("code") String code) {
        return accountServices.authorizePasswordReset(code);
    }

    @PostMapping("/change-password")
    public ChangePasswordResponse changePassword(@RequestBody ChangePasswordRequest request) {
        return accountServices.changePassword(request);
    }

    @GetMapping("/current-user")
    public AuthResponse getCurrentUser(@RequestHeader("authorization") String header, @Param("id") String id) {
        return accountServices.getCurrentUser(header, id);
    }

    @PostMapping("/edit-profile")
    public AuthResponse editProfile(@RequestHeader("authorization") String header, @RequestBody AccountInfo updatedAccount) {
        return accountServices.editProfile(header, updatedAccount);
    }

    @PostMapping("/change-email")
    public AuthResponse changeEmail(@RequestHeader("authorization") String header,  @RequestBody ChangeEmailRequest request) {
        return accountServices.changeEmail(header, request);
    }

    @GetMapping("/check-email")
    public VerifyResponse checkEmail(@Param("email") String email) {
        return accountServices.checkEmail(email);
    }

    @DeleteMapping("/delete-account")
    public VerifyResponse deleteAccount(@RequestHeader("authorization") String header, @RequestBody AccountDeleteRequest data) {
        System.out.println(header);
        return accountServices.deleteUtilisateur(header, data);
    }
    
    @GetMapping("/getCredit/{id}")
    public int getCredit(@PathVariable Long id) {
        return accountRepository.findByIduser(id).getCredit();

}
    




























}