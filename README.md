# **Plateforme de Cybersécurité**

Cette plateforme permet aux utilisateurs de détecter les vulnérabilités et les virus dans des fichiers, des domaines ou des URLs. Elle est développée avec **React.js** pour le frontend et **Node.js** pour le backend, et intègre des outils de cybersécurité avancés pour l'analyse et la génération de rapports.

---

## **Fonctionnalités**

* **Connexion Utilisateur** : Les utilisateurs doivent se connecter pour accéder à la plateforme.
* **Test de Fichiers, Domaines et URLs** : Les utilisateurs peuvent soumettre des fichiers, des domaines ou des URLs pour analyse.
* **Détection de Vulnérabilités et Virus** : La plateforme utilise des outils de cybersécurité pour détecter les vulnérabilités et les virus.
* **Génération de Rapports** : Un rapport détaillé est généré après chaque test, contenant les résultats de l'analyse.

---

## **Technologies Utilisées**

* **Frontend** :
  * **React.js** : Pour la construction de l'interface utilisateur.
  * **Material UI (MUI)** : Pour un design moderne et réactif.
  * **Axios** : Pour les requêtes HTTP vers le backend.

* **Backend** :
  * **Node.js** : Pour la logique métier et la communication avec les outils de cybersécurité.
  * **Express.js** : Framework pour la création d'API.
  * **MongoDB** : Base de données pour stocker les informations des utilisateurs et les rapports.

* **Outils de Cybersécurité** :
  * **ClamAV** : Pour la détection de virus dans les fichiers.
  * **Nmap** : Pour l'analyse des vulnérabilités réseau.
  * **OWASP ZAP** : Pour l'analyse de sécurité des applications web.

---

## **Prérequis**

Avant de commencer, assurez-vous d'avoir les éléments suivants installés sur votre machine :

* **Node.js** (version 20 ou supérieure)
* **npm** (version 10 ou supérieure)
* **Git** (pour cloner le dépôt)
* **Python** (pour exécuter certains outils de cybersécurité)

---

## **Installation**

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/votre-utilisateur/Platform-ACTI.git
   cd Platform-ACTI