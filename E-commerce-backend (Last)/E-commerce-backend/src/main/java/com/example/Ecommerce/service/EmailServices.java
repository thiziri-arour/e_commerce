package com.example.Ecommerce.service;

import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.EmailVerificationToken;
import com.example.Ecommerce.model.ForgotPasswordToken;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.io.UnsupportedEncodingException;

@Service
@PropertySource(value = "classpath:application.properties", ignoreResourceNotFound = true)
public class EmailServices {

    @Autowired
    private JavaMailSender mailSender;

    @Value(value = "http://localhost:3000")
    private String WEBSITE_BASE_URL;

    private final String SENDER_EMAIL = "o.art.artisans@gmail.com";
    private final String SENDER_NAME = "o'art";

    public void sendVerificationEmail(Utilisateur account, EmailVerificationToken emailToken) throws MessagingException, UnsupportedEncodingException {
        String subject = "Activate your account";
        String verifyURL = WEBSITE_BASE_URL + "/verify?code=" + emailToken.getCode();

        // Mail content
        String mailContent = "<p>dear " + account.getPrenom() + ",</p>";
        mailContent += "<p>please click this url to activate your account</p>";
        mailContent += "<a href=" + verifyURL + ">VERIFY</a>";
        mailContent += "<p>This link will expire in 5 minutes.</p>";
        mailContent += "<p>thank you, <br> " + SENDER_NAME + " Team";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);

        // TODO make custom email for this website
        helper.setFrom(SENDER_EMAIL, SENDER_NAME);
        helper.setTo(account.getEmail());
        helper.setSubject(subject);
        helper.setText(mailContent, true);

        mailSender.send(message);
    }

    public void sendForgotPasswordEmail(Utilisateur account, ForgotPasswordToken passwordToken) throws MessagingException, UnsupportedEncodingException {
        String subject = "Reset your password";
        String resetURL = WEBSITE_BASE_URL + "/reset-password?code=" + passwordToken.getCode();

        // Mail content
        String mailContent = "<p>Chèr(e) " + account.getPrenom() + ",</p>";
        mailContent += "<p>Please click the link below to reset your password.</p>";
        mailContent += "<a href=" + resetURL + ">RESET PASSWORD</a>";
        mailContent += "<p>This link will expire in 5 minutes.</p>";
        mailContent += "<p>Thank you, <br> " + SENDER_NAME + " Team";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);

        // TODO make custom email for this website
        helper.setFrom(SENDER_EMAIL, SENDER_NAME);
        helper.setTo(account.getEmail());
        helper.setSubject(subject);
        helper.setText(mailContent, true);

        mailSender.send(message);
    }

    public void sendEmailChangeNotice(Utilisateur account, String newEmail) throws MessagingException, UnsupportedEncodingException {
        String subject = "Your email is being changed";

        // Mail content
        String mailContent = "<p>Dear " + account.getNom_utilisateur() + ",</p>";
        mailContent += "<p>You recently requested to update your email address to  " + newEmail + ".</p>";
        mailContent += "<p>If this was you, please ignore this email.</p>";
        mailContent += "<p>If this was not you, please log in to correct the email change or contact us for assistance.</p>";
        mailContent += "<p>Thank you, <br> " + SENDER_NAME + " Team";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);

        // TODO make custom email for this website
        helper.setFrom(SENDER_EMAIL, SENDER_NAME);
        helper.setTo(account.getEmail());
        helper.setSubject(subject);
        helper.setText(mailContent, true);

        mailSender.send(message);
    }

    public void sendNewVerificationEmail(Utilisateur account, EmailVerificationToken emailToken) throws MessagingException, UnsupportedEncodingException {
        String subject = "Verify your new email address";
        String resetURL = WEBSITE_BASE_URL + "/verify?changeEmailCode=" + emailToken.getCode();

        // Mail content
        String mailContent = "<p>Dear " + account.getPrenom() + ",</p>";
        mailContent += "<p>Please click the link below to verify your new email address</p>";
        mailContent += "<a href=" + resetURL + ">VERIFY EMAIL</a>";
        mailContent += "<p>This link will expire in 15 minutes.</p>";
        mailContent += "<p>Thank you, <br> " + SENDER_NAME + " Team";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);

        // TODO make custom email for this website
        helper.setFrom(SENDER_EMAIL, SENDER_NAME);
        helper.setTo(account.getEmail());
        helper.setSubject(subject);
        helper.setText(mailContent, true);

        mailSender.send(message);
    }







    public void sendChallengeEmail(Utilisateur artisan, String challengeName, String description) throws MessagingException, UnsupportedEncodingException {
        String subject = "New Challenge: " + challengeName;

        String mailContent = "<p>Dear " + artisan.getPrenom() + ",</p>";
        mailContent += "<p>A new challenge has been started:</p>";
        mailContent += "<h3>" + challengeName + "</h3>";
        mailContent += "<p>" + description + "</p>";
        mailContent += "<p>Please participate in this challenge.</p>";
        mailContent += "<p>Thank you, <br> " + SENDER_NAME + " Team";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);
        helper.setFrom(SENDER_EMAIL, SENDER_NAME);
        helper.setTo(artisan.getEmail());
        helper.setSubject(subject);
        helper.setText(mailContent, true);
        mailSender.send(message);
    }













}
