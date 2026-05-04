package com.example.Ecommerce.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "messages")
public class Messages {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_msg;

    @ManyToOne
    @JoinColumn(name = "id_emetteur", referencedColumnName = "id", nullable = false, foreignKey = @ForeignKey(name = "id_emetteur", foreignKeyDefinition = "FOREIGN KEY (id_emetteur) REFERENCES utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Utilisateur id_emetteur;

    @ManyToOne
    @JoinColumn(name = "id_recepteur", referencedColumnName = "id_mag", nullable = false, foreignKey = @ForeignKey(name = "fk_messages_magasin", foreignKeyDefinition = "FOREIGN KEY (id_recepteur) REFERENCES magasin (id_mag) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Magasin id_recepteur;


    @Column(name = "type")
    private String type;

    @Column(name = "cause", length = 1000)
    private String cause;

    @Column(name = "date_envoi")
    private LocalDate date_envoi;

    public Messages() {
        super();
    }

    public Messages(Long id_msg, Utilisateur id_emetteur, Magasin id_recepteur, String type, String cause, LocalDate date_envoi) {
        super();
        this.id_msg = id_msg;
        this.id_emetteur = id_emetteur;
        this.id_recepteur = id_recepteur;
        this.type = type;
        this.cause = cause;
        this.date_envoi = date_envoi;
    }

    // Getters and setters

    public Long getId_msg() {
        return id_msg;
    }

    public void setId_msg(Long id_msg) {
        this.id_msg = id_msg;
    }

    public Utilisateur getId_emetteur() {
        return id_emetteur;
    }

    public void setId_emetteur(Utilisateur id_emetteur) {
        this.id_emetteur = id_emetteur;
    }

    public Magasin getId_recepteur() {
        return id_recepteur;
    }

    public void setId_recepteur(Magasin id_recepteur) {
        this.id_recepteur = id_recepteur;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getCause() {
        return cause;
    }
    @Column(name = "image_url")
    private String imageUrl;

    // Constructors, getters, and setters

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
    public void setCause(String cause) {
        this.cause = cause;
    }

    public LocalDate getDate_envoi() {
        return date_envoi;
    }

    public void setDate_envoi(LocalDate date_envoi) {
        this.date_envoi = date_envoi;
    }
}