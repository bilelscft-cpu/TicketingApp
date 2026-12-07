# Application de Ticketing Support Informatique avec Chatbot

> **Statut :** Stable · **Dernière mise à jour :** [Date du jour]

## 1. Objectif du projet

Ce projet est une solution complète de gestion de tickets de support informatique. Il se compose de deux parties :
1.  **Une application Salesforce** (basée sur Salesforce DX) : Gestion des tickets (objet personnalisé `Ticket__c`), interface de création (LWC) et automatisation (Flow pour l'escalade des tickets urgents).
2.  **Un Chatbot externe (Node.js)** : Une interface web permettant de créer des tickets directement depuis une conversation, en communiquant avec l'API REST Salesforce.

## 2. Architecture du projet

Ce dépôt GitHub contient l'application Salesforce. Le code du chatbot est hébergé dans un dépôt séparé ([[lien vers le dépôt TicketingChatbot]](https://github.com/bilelscft-cpu/TicketingChatbot).

- **Salesforce** : Service Cloud (Developer Edition)
- **Composant d'interface** : Lightning Web Components (LWC)
- **Automatisation** : Record-Triggered Flow
- **Intégration externe** : API REST Salesforce via OAuth 2.0 (Client Credentials Flow)

## 3. Structure du dépôt Salesforce


.
├── force-app/main/default/   # Métadonnées (Objets, LWC, Flows)

│   ├── objects/              # Objet Ticket__c et ses champs
│   ├── lwc/                  # Composant createTicket
│   ├── flexipages/           # Page Lightning Ticketing_Home
│   └── flows/                # Flow Escalade_Ticket_Haute

├── .gitignore                # Fichiers exclus de Git
└── sfdx-project.json         # Configuration du projet DX

## 4. Démarrage rapide (Salesforce)
Pour récupérer et déployer ce projet sur votre propre environnement :

bash
# 1. Cloner le dépôt
git clone https://github.com/bilelscft-cpu/TicketingApp.git
cd TicketingApp

# 2. Autoriser votre org (Sandbox ou Developer Edition)
sf org login web --alias ma-sandbox --set-default

# 3. Déployer le code source vers l'org
sf project deploy start --source-dir force-app

# 4. Ouvrir l'org pour tester
sf org open

##5. Le Chatbot Node.js (Dépôt séparé)
Le chatbot est une application Node.js/Express. Pour le faire fonctionner :

Cloner le dépôt TicketingChatbot.

Créer une Connected App dans Salesforce avec le flux "Client Credentials".

Renseigner les identifiants dans un fichier .env.

Lancer npm install puis node server.js.

Accéder à http://localhost:3000.

## 6. Utilisation
Dans Salesforce, allez sur l'onglet Ticketing Home.

Remplissez le formulaire pour créer un ticket. Si la priorité est "Haute", un email d'alerte est automatiquement envoyé grâce au Flow.

Via le Chatbot, tapez : creer Bug VPN | Impossible de me connecter | Haute pour créer un ticket à la volée.

## 7. Sécurité
Aucun secret n'est versionné : Les clés d'API et identifiants (.env) sont exclus via .gitignore.

Authentification : Utilisation du flux OAuth 2.0 Client Credentials pour le serveur Node.js.

Permissions : L'application utilise les permissions de l'utilisateur "Run As" défini dans la Connected App.

## 8. Contacts
Rôle	Nom	Contact
Développeur / Administrateur	[Votre Nom]	[Votre Email]
## 9. Ressources
Salesforce DX Developer Guide https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/

Salesforce CLI Command Reference https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/

Node.js Documentation https://nodejs.org/docs/latest/api/
