package com.example.Ecommerce.service;

import com.example.Ecommerce.auth.*;
import com.example.Ecommerce.jwt.JwtTokenUtil;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.EmailVerificationToken;
import com.example.Ecommerce.model.ForgotPasswordToken;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.repository.EmailTokenRepository;
import com.example.Ecommerce.repository.ForgotPasswordTokenRepository;
import com.example.Ecommerce.verification.VerifyResponse;
import net.bytebuddy.utility.RandomString;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AccountServices {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private ForgotPasswordTokenRepository passwordTokenRepository;

    @Autowired
    private EmailTokenRepository emailTokenRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @Autowired
    private EmailServices emailServices;

//    @Autowired
//    private CloudinaryServices cloudinaryServices;

    private final int TIME_TO_EXPIRE = 15;

    public AuthResponse login(AuthRequest request) {
    	Utilisateur utilisateur;
        AuthResponse response = new AuthResponse();

        String enteredUsernameOrEmail = request.getUser();
        String enteredPassword = request.getPassword();
        Utilisateur usernameCheck = utilisateurRepository.findByNom_utilisateur(enteredUsernameOrEmail);
        Utilisateur emailCheck = utilisateurRepository.findByEmail(enteredUsernameOrEmail);

        // Neither username nor email was found
        if (usernameCheck == null && emailCheck == null) {
            response.setError(true);
            response.setAccessToken(null);
            response.setMessage("The email address or username is incorrect.");
            return response;
        }

        boolean matches;

        // Username was entered
        if (usernameCheck != null) {
        	utilisateur = utilisateurRepository.findByNom_utilisateur(enteredUsernameOrEmail);
            matches = bCryptPasswordEncoder.matches(enteredPassword, utilisateur.getMdp());
            return authenticate(response, utilisateur, matches);
        }

        // If username was null then it's assumed that the email was attempted
        utilisateur = utilisateurRepository.findByEmail(enteredUsernameOrEmail);
        matches = bCryptPasswordEncoder.matches(enteredPassword, utilisateur.getMdp());
        return authenticate(response, utilisateur, matches);
    }

    private AuthResponse authenticate(AuthResponse response, Utilisateur utilisateur, boolean matches) {

        if (matches) {
            // Password is correct but account is not enabled yet.
            if (!utilisateur.isEnabled()) {
                response.setAccessToken(null);
                response.setError(true);
                response.setMessage("Your account still needs to be activated. Please check your email to activate your account.");
                return response;
            }

            // Password is correct and account is enabled.
            // Generating JWT with the subject as the needed account details
            String accessToken = jwtTokenUtil.generateAccessToken(utilisateur);
            String[] subject = jwtTokenUtil.getSubject(accessToken).split(" <H~> ");

            response.setAccessToken(accessToken);
            response.setUser(subject);

            response.setError(false);
            response.setMessage("Login successful.");

            return response;
        }

        // User entered the incorrect password
        response.setAccessToken(null);
        response.setError(true);
        response.setMessage("The password is incorrect.");
        return response;
    }

    public ForgotPasswordResponse forgotPassword(ForgotPasswordRequest request) {
        ForgotPasswordResponse response = new ForgotPasswordResponse();
        Utilisateur utilisateur = utilisateurRepository.findByEmail(request.getEmail());

        // Account was not found with the given email
        if (utilisateur == null) {
            response.setError(true);
            response.setMessage("The email could not be found in our records.");
            response.setEmail(request.getEmail());
            return response;
        }

        // Account has not been activated yet
        if (!utilisateur.isEnabled()) {
            response.setError(true);
            response.setMessage("Please activate your account before resetting your password.");
            response.setEmail(request.getEmail());
            return response;
        }

        // Check if a token with this email already exists (request sent but not confirmed)
        ForgotPasswordToken passwordToken = passwordTokenRepository.findByUtilisateurId(utilisateur.getId());
        String randomCode = RandomString.make(64);
        LocalDateTime createdAt = LocalDateTime.now();
        LocalDateTime expiresAt = createdAt.plusMinutes(TIME_TO_EXPIRE);

        if (passwordToken != null) {
            // Update the token if the email already exists in the table
            Long tokenId = passwordToken.getId();
            passwordToken.setId(tokenId);
            passwordToken.setUtilisateur(utilisateur);
            passwordToken.setCode(randomCode);
            passwordToken.setCreatedAt(createdAt);
            passwordToken.setExpiresAt(expiresAt);
            passwordToken.setConfirmedAt(null);
        } else {
            // Create a new token if there hasn't been a "forgot password" request with this email
            passwordToken = new ForgotPasswordToken(utilisateur, randomCode, createdAt, expiresAt);
        }

        passwordTokenRepository.save(passwordToken);

        // Send email
        try {
            emailServices.sendForgotPasswordEmail(utilisateur, passwordToken);
            response.setError(false);
            response.setMessage("A password reset email has been sent!");
            response.setEmail(request.getEmail());
            return response;
        } catch (MessagingException | UnsupportedEncodingException e) {
            e.printStackTrace();
        }

        // If there's an error sending the email
        response.setError(true);
        response.setMessage("Email sending is currently not possible!");
        response.setEmail(request.getEmail());
        return response;
    }

    public VerifyResponse authorizePasswordReset(String verificationCode) {
        VerifyResponse response = new VerifyResponse();

        ForgotPasswordToken passwordToken = passwordTokenRepository.findByCode(verificationCode);

        if (passwordToken == null) {
            response.setError(true);
            response.setMessage("Unable to reset the password. Invalid URL.");
            return response;
        }

        Utilisateur utilisateur = utilisateurRepository.findByEmail(passwordToken.getUtilisateur().getEmail());

        // Check to see if account exists
        if (utilisateur == null) {
        	response.setError(true);
            response.setMessage("This account does not exist.");
            return response;
        }

        // Check to see if the account is enabled
        if (!utilisateur.isEnabled()) {
            response.setError(true);
            response.setMessage("The account must be activated before the password can be reset.");
            return response;
        }

        // Check to see if token is expired
        LocalDateTime confirmedTime = LocalDateTime.now();
        LocalDateTime expirationTime = passwordToken.getExpiresAt();
        passwordToken.setId(passwordToken.getId());
        passwordToken.setConfirmedAt(confirmedTime);

        if (confirmedTime.isAfter(expirationTime)) {
            response.setError(true);
            response.setMessage("The link has expired. Please obtain a new password reset link.");
            passwordTokenRepository.delete(passwordToken);
            return response;
        }

        // Code is valid
        passwordTokenRepository.save(passwordToken);
        response.setError(false);
        response.setMessage("Authorized to change the password.");
        return response;
    }

    public ChangePasswordResponse changePassword(ChangePasswordRequest request) {
        ChangePasswordResponse response = new ChangePasswordResponse();

        String code = request.getVerificationCode();
        Long userId = request.getUserId();
        String newPassword = request.getNewPassword();
        String newEncodedPassword = bCryptPasswordEncoder.encode(newPassword);

        if (code != null) {
            ForgotPasswordToken passwordToken = passwordTokenRepository.findByCode(code);

            // In case verification code is invalid
            if (passwordToken == null) {
                response.setError(true);
                response.setMessage("No account found with the given verification code.");
                return response;
            }

            Utilisateur utilisateur = utilisateurRepository.findByEmail(passwordToken.getUtilisateur().getEmail());

            // Resetting password through forgot password link
            utilisateur.setId(utilisateur.getId());
            utilisateur.setMdp(newEncodedPassword);
            utilisateurRepository.save(utilisateur);

            passwordToken.setId(passwordToken.getId());
            passwordToken.setCode(null);
            passwordTokenRepository.save(passwordToken);

            // Generate response
            response.setError(false);
            response.setMessage("Password reset successful!");
            return response;
        }

        // Resetting password through account settings
        if (userId != 0) {
        	Utilisateur utilisateur = utilisateurRepository.findByUtilisateurId(userId);

            // In case id is invalid
            if (utilisateur == null) {
                response.setError(true);
                response.setMessage("Account cannot be found with user id.");
                return response;
            }

            if (bCryptPasswordEncoder.matches(request.getOldPassword(), utilisateur.getMdp())) {
            	utilisateur.setId(utilisateur.getId());
            	utilisateur.setMdp(newEncodedPassword);
            	utilisateurRepository.save(utilisateur);

                // Generate response
                response.setError(false);
                response.setMessage("Password successfully reset");
                return response;
            }
        }

        // Generate response
        response.setError(true);
        response.setMessage("Password reset failed");
        return response;
    }

    public VerifyResponse checkEmail(String email) {
        VerifyResponse response = new VerifyResponse();
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email);

        // Check to see if account exists
        if (utilisateur == null) {
            response.setError(true);
            response.setMessage("Account cannot be found with given email.");
            return response;
        }

        EmailVerificationToken emailToken = emailTokenRepository.findByUtilisateurId(utilisateur.getId());

        if (emailToken == null) {
            response.setError(true);
            response.setMessage("There is no email token.");
            return response;
        }

        LocalDateTime currentTime = LocalDateTime.now();
        LocalDateTime expiresAt = emailToken.getExpiresAt();
        LocalDateTime confirmedAt = emailToken.getConfirmedAt();

        // Check to see if it's been confirmed
        if (confirmedAt == null) {

            // Check if verification is expired.
            if (currentTime.isAfter(expiresAt)) {
                response.setError(true);
                response.setMessage("Email verification link is expired. Please request a new link.");
                return response;
            }

            // Email token not expired and email has not been confirmed yet.
            response.setError(true);
            response.setMessage("Email has not been verified yet. Please check your email for verification link.");
            return response;
        }

        // Email has been correctly verified
        if (confirmedAt.isBefore(expiresAt)) {
            response.setError(false);
            response.setMessage("Email is verified.");
            return response;
        }

        // Email is not correctly verified somehow
        response.setError(true);
        response.setMessage("Email is not correctly verified.");
        return response;
    }

    public AuthResponse changeEmail(String header, ChangeEmailRequest request) {
        AuthResponse response = new AuthResponse();

        String token = header.split(" ")[1];
        boolean isValid = jwtTokenUtil.validateAccessToken(token);

        if (!isValid) {
            response.setError(true);
            response.setMessage("JWT is invalid.");
            return response;
        }

        String previousEmail = request.getEmail();
        String newEmail = request.getNewEmail();

        Utilisateur utilisateur = utilisateurRepository.findByEmail(previousEmail);

        if (utilisateur == null) {
            response.setError(true);
            response.setMessage("Account cannot be found with given email.");
            return response;
        }

        // Sending an email notice to previous email
        try {
            emailServices.sendEmailChangeNotice(utilisateur, newEmail);
        } catch (MessagingException | UnsupportedEncodingException e) {
            e.printStackTrace();
            response.setError(true);
            response.setMessage("Could not send email.");
            return response;
        }

        EmailVerificationToken previousEmailToken = emailTokenRepository.findByUtilisateurId(utilisateur.getId());
        emailTokenRepository.delete(previousEmailToken);

        // Updating email in database
        utilisateur.setEmail(newEmail);
        utilisateur.setId(utilisateur.getId());
        utilisateurRepository.save(utilisateur);

        // Generate new token and token values
        EmailVerificationToken newEmailToken = new EmailVerificationToken();
        String randomCode = generateVerificationCode();
        LocalDateTime createdAt = LocalDateTime.now();
        LocalDateTime expiresAt = createdAt.plusMinutes(TIME_TO_EXPIRE);

        // Set new token values
        newEmailToken.setUtilisateur(utilisateur);
        newEmailToken.setCode(randomCode);
        newEmailToken.setCreatedAt(createdAt);
        newEmailToken.setExpiresAt(expiresAt);
        emailTokenRepository.save(newEmailToken);

        String newAccessToken = jwtTokenUtil.generateAccessToken(utilisateur);

        // Sending verification link to new email address
        try {
            emailServices.sendNewVerificationEmail(utilisateur, newEmailToken);
            response.setError(false);
            response.setMessage("New verification email has been sent!");
            response.setAccessToken(newAccessToken);
            response.setUser(utilisateur);
            return response;
        } catch (MessagingException | UnsupportedEncodingException e) {
            e.printStackTrace();
        }

        response.setError(true);
        response.setMessage("Email could not be sent.");
        return response;
    }

    private String generateVerificationCode() {
        return RandomString.make(64);
    }

    public VerifyResponse verifyNewEmail(String code) {
        VerifyResponse response = new VerifyResponse();

        EmailVerificationToken emailToken = emailTokenRepository.findByCode(code);

        // Checking if token exists
        if (emailToken == null) {
            response.setError(true);
            response.setMessage("Could not verify email. Invalid URL or account is already activated.");
            return response;
        }

        Utilisateur utilisateur = utilisateurRepository.findByEmail(emailToken.getUtilisateur().getEmail());

        // Account couldn't be found in the database
        if (utilisateur == null) {
            response.setError(true);
            response.setMessage("This account does not exist.");
            return response;
        }

        LocalDateTime confirmedTime = LocalDateTime.now();
        LocalDateTime expirationTime = emailToken.getExpiresAt();
        emailToken.setConfirmedAt(confirmedTime);

        // Checking if token is expired
        if (confirmedTime.isAfter(expirationTime)) {
            response.setError(true);
            response.setMessage("Link has expired. Please get a new verification link.");
            emailTokenRepository.save(emailToken);
            return response;
        }

        // Verification code is valid
        emailToken.setCode(null);
        utilisateur.setEnabled(true);
        utilisateur.setId(utilisateur.getId());
        utilisateurRepository.save(utilisateur);
        emailTokenRepository.save(emailToken);
        response.setError(false);
        response.setMessage("Account successfully activated!");
        return response;
    }

    public AuthResponse getCurrentUser(String header, String userId) {
        AuthResponse response = new AuthResponse();

        if (userId.equals("undefined")) {
            response.setError(true);
            response.setMessage("React hook has not been set yet.");
            return response;
        }

        if (userId.equals("null")) {
            response.setError(true);
            response.setMessage("User not logged in.");
            return response;
        }

        String token = header.split(" ")[1];
        boolean isValid = jwtTokenUtil.validateAccessToken(token);

        if (!isValid) {
            response.setError(true);
            response.setMessage(jwtTokenUtil.getMessage());
            return response;
        }

        Long id = Long.parseLong(userId);

        // Check to see if account exists first
        if (utilisateurRepository.findByUtilisateurId(id) == null) {
            response.setError(true);
            response.setMessage("Account does not exist.");
            return response;
        }

        Utilisateur utilisateur = utilisateurRepository.findByUtilisateurId(id);
        response.setError(false);
        response.setMessage("JWT is valid.");
        response.setUser(utilisateur);

        return response;
    }

    public AuthResponse editProfile(String header, AccountInfo updatedutilisateur) {
        AuthResponse response = new AuthResponse();

        String token = header.split(" ")[1];
        boolean isValid = jwtTokenUtil.validateAccessToken(token);

        if (!isValid) {
            response.setError(true);
            response.setMessage("JWT is invalid");
            return response;
        }

        if (utilisateurRepository.findByUtilisateurId(updatedutilisateur.getId()) == null) {
            response.setError(true);
            response.setMessage("Account could not be found.");
            return response;
        }

        Utilisateur utilisateur = utilisateurRepository.findByUtilisateurId(updatedutilisateur.getId());

        Long utilisateurId = utilisateur.getId();
        String originalUsername = utilisateur.getNom_utilisateur();
        String originalEmail = utilisateur.getEmail();
        String originalName = utilisateur.getNom();
        String originalPrenom = utilisateur.getPrenom();
        String originalNumtel = utilisateur.getNumtel();
        String originalAdress = utilisateur.getAdress();
        String originalVille = utilisateur.getVille();
        String updatedUsername = updatedutilisateur.getNom_utilisateur();
        String updatedEmail = updatedutilisateur.getEmail();
        String updatedName = updatedutilisateur.getNom();
        String updatedPrenom = updatedutilisateur.getPrenom();
        String updatedNumtel = updatedutilisateur.getNumtel();
        String updatedAdress = updatedutilisateur.getAdress();
        String updatedVille = updatedutilisateur.getVille();
        

        // Updating profile picture URL if needed
//        if (updatedProfilePicture != null && !updatedProfilePicture.equals(originalProfilePicture)) {
//
//            System.out.println("Original profile picture: " + originalProfilePicture + " ******");
//            try {
//                cloudinaryServices.deleteProfileImageFromCloudinary(originalProfilePicture);
//            } catch (IOException e) {
//                e.printStackTrace();
//                response.setError(true);
//                response.setMessage("Error deleting original image from cloudinary.");
//                return response;
//            }
//
//            utilisateur.setProfilePicture(updatedProfilePicture);
//        }

        // Updating the username if needed
        if (!updatedUsername.equals(originalUsername)) {
        	utilisateur.setNom_utilisateur(updatedUsername);
        }
        
        // Updating the email if needed
        if (!updatedEmail.equals(originalEmail)) {
        	utilisateur.setEmail(updatedEmail);
        }
        
        // Updating the name if needed
        if (!updatedName.equals(originalName)) {
        	utilisateur.setNom(updatedName);
        }

        // Updating the setPrenom if needed
        if (!updatedPrenom.equals(originalPrenom)) {
        	utilisateur.setPrenom(updatedPrenom);
        }
        
        // Updating the username if needed
        if (!updatedNumtel.equals(originalNumtel)) {
        	utilisateur.setNumtel(updatedNumtel);
        }
        
        // Updating the username if needed
        if (!updatedAdress.equals(originalAdress)) {
        	utilisateur.setAdress(updatedAdress);
        }
        
        // Updating the username if needed
        if (!updatedVille.equals(originalVille)) {
        	utilisateur.setVille(updatedVille);
        }
        
        
        
        utilisateur.setId(utilisateurId);
        utilisateurRepository.save(utilisateur);

        // Generating a new JWT
        String newAccessToken = jwtTokenUtil.generateAccessToken(utilisateur);

        response.setError(false);
        response.setMessage("Profile successfully updated!");
        response.setAccessToken(newAccessToken);
        response.setUser(utilisateur);
        return response;
    }

    public VerifyResponse deleteUtilisateur(String header, AccountDeleteRequest request) {
        VerifyResponse response = new VerifyResponse();

        String token = header.split(" ")[1];
        boolean isValid = jwtTokenUtil.validateAccessToken(token);

        if (!isValid) {
            response.setError(true);
            response.setMessage("JWT is invalid");
            return response;
        }

        Long utilisateurId = request.getId();
        Utilisateur utilisateur = utilisateurRepository.findByUtilisateurId(utilisateurId);

        if (utilisateur == null) {
            response.setError(true);
            response.setMessage("Impossible de trouver le compte.");
            return response;
        }

        if (!bCryptPasswordEncoder.matches(request.getPassword(), utilisateur.getMdp())) {
            response.setError(true);
            response.setMessage("Impossible de supprimer le compte. Le mot de passe est incorrect.");
            return response;
        }

//         Delete image from Cloudinary
//        try {
//            cloudinaryServices.deleteProfileImageFromCloudinary(utilisateur.getProfilePicture());
//        } catch (IOException e) {
//            e.printStackTrace();
//        }

        utilisateurRepository.delete(utilisateur);

        response.setError(false);
        response.setMessage("Compte supprimé avec succès !");
        return response;
    }

    public List<Utilisateur> findUtilisateursByQuery(String query) {
        return utilisateurRepository.findUtilisateursByQuery(query);
    }

    public List<Utilisateur> findAllUtilisateurs() {
        return utilisateurRepository.findAll();
    }
}
