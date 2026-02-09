# Contrats API - Site Voyager de Location de Camping-Cars

## Vue d'ensemble
Ce document décrit les contrats d'API entre le frontend React et le backend FastAPI pour le site de location de camping-cars Voyager.

## Base URL
- **Backend**: `${process.env.REACT_APP_BACKEND_URL}/api`

## 1. Véhicules

### GET /api/vehicles
Récupère la liste de tous les véhicules disponibles.

**Réponse:**
```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "couchages": "string",
    "price": float,
    "image": "string (URL)",
    "features": ["string"],
    "specifications": {
      "longueur": "string",
      "largeur": "string",
      "hauteur": "string",
      "poids": "string",
      "motorisation": "string",
      "reservoir_eau": "string",
      "reservoir_carburant": "string"
    },
    "available": boolean
  }
]
```

### GET /api/vehicles/{vehicle_id}
Récupère les détails d'un véhicule spécifique.

**Réponse:** Même structure qu'un élément du tableau ci-dessus.

## 2. Disponibilité

### POST /api/availability/check
Vérifie si un véhicule est disponible pour des dates données.

**Corps de la requête:**
```json
{
  "vehicle_id": "string",
  "date_depart": "datetime ISO 8601",
  "date_retour": "datetime ISO 8601"
}
```

**Réponse:**
```json
{
  "available": boolean,
  "message": "string"
}
```

## 3. Réservations

### POST /api/bookings
Crée une nouvelle réservation.

**Corps de la requête:**
```json
{
  "vehicle_id": "string",
  "customer": {
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "phone": "string",
    "address": "string",
    "city": "string",
    "postalCode": "string",
    "country": "string"
  },
  "date_depart": "datetime ISO 8601",
  "date_retour": "datetime ISO 8601",
  "payment_method": "card" | "iban"
}
```

**Réponse:**
```json
{
  "id": "string",
  "booking_id": "string (ex: VOY123456789)",
  "vehicle_id": "string",
  "vehicle_name": "string",
  "customer": { ... },
  "date_depart": "datetime",
  "date_retour": "datetime",
  "days": integer,
  "total_price": float,
  "payment": {
    "method": "string",
    "status": "pending" | "completed" | "failed",
    "amount": float
  },
  "status": "pending" | "confirmed" | "cancelled" | "completed",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### GET /api/bookings/{booking_id}
Récupère les détails d'une réservation.

**Réponse:** Même structure que la réponse POST ci-dessus.

## 4. Contact

### POST /api/contact
Envoie un message de contact.

**Corps de la requête:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string (optionnel)",
  "message": "string"
}
```

**Réponse:**
```json
{
  "message": "Message envoyé avec succès",
  "id": "string"
}
```

## 5. Paiement Stripe

### POST /api/payments/checkout/session
Crée une session de paiement Stripe.

**Corps de la requête:**
```json
{
  "booking_id": "string",
  "origin_url": "string (ex: https://site.com)"
}
```

**Réponse:**
```json
{
  "url": "string (URL Stripe Checkout)",
  "session_id": "string"
}
```

### GET /api/payments/checkout/status/{session_id}
Récupère le statut d'une session de paiement.

**Réponse:**
```json
{
  "status": "open" | "complete" | "expired",
  "payment_status": "unpaid" | "paid" | "no_payment_required",
  "amount_total": integer (en centimes),
  "currency": "string",
  "metadata": {
    "booking_id": "string",
    "customer_email": "string",
    "vehicle_name": "string"
  }
}
```

### POST /api/webhook/stripe
Webhook pour les événements Stripe (géré automatiquement par Stripe).

## 6. Flux de Réservation

### Étape 1: Sélection du véhicule
1. Frontend appelle `GET /api/vehicles` pour afficher la liste
2. Utilisateur sélectionne un véhicule et des dates
3. Frontend appelle `POST /api/availability/check` pour vérifier la disponibilité

### Étape 2: Création de la réservation
1. Utilisateur remplit ses informations personnelles
2. Frontend appelle `POST /api/bookings` avec toutes les données
3. Backend crée la réservation avec statut "pending"
4. Backend retourne l'objet booking avec `booking_id`

### Étape 3: Paiement
1. Frontend appelle `POST /api/payments/checkout/session` avec:
   - `booking_id` reçu à l'étape 2
   - `origin_url` (window.location.origin)
2. Backend crée une session Stripe et retourne l'URL
3. Frontend redirige vers l'URL Stripe
4. Utilisateur complète le paiement sur Stripe
5. Stripe redirige vers `success_url` avec `session_id` en paramètre

### Étape 4: Confirmation
1. Frontend extrait `session_id` de l'URL
2. Frontend **POLL** `GET /api/payments/checkout/status/{session_id}` 
   - Polling toutes les 2 secondes
   - Maximum 5 tentatives
3. Backend met à jour la réservation si payment_status = "paid"
4. Frontend affiche la page de confirmation

## 7. Données Mockées vs Données Réelles

### ✅ Données réelles (Backend)
- Tous les véhicules (6 camping-cars insérés au démarrage)
- Réservations créées par les utilisateurs
- Messages de contact
- Transactions de paiement

### 📝 Données mockées (Frontend uniquement pour affichage)
- Témoignages clients (dans `/app/frontend/src/data/mock.js`)
- Contenu de la page "À propos"
- Informations de contact (email, téléphone, adresse)

## 8. Sécurité

### Prix
- ❌ JAMAIS envoyer le prix depuis le frontend
- ✅ Le backend calcule TOUJOURS le prix total basé sur:
  - Prix du véhicule dans la base de données
  - Nombre de jours (dateRetour - dateDepart)

### URLs de redirection
- ❌ JAMAIS hardcoder les URLs de success/cancel
- ✅ Le frontend envoie `origin_url` (window.location.origin)
- ✅ Le backend construit les URLs dynamiquement

### Paiement
- Montant vient de la réservation en DB
- Session Stripe créée côté backend uniquement
- Vérification du statut via polling côté frontend
- Mise à jour de la réservation uniquement après confirmation du paiement

## 9. États des Réservations

| État | Description |
|------|-------------|
| pending | Réservation créée, paiement en attente |
| confirmed | Paiement validé, réservation confirmée |
| cancelled | Réservation annulée |
| completed | Voyage terminé |

## 10. Gestion des Erreurs

Tous les endpoints retournent des erreurs HTTP standard:
- 400: Bad Request (données invalides)
- 404: Not Found (ressource introuvable)
- 500: Internal Server Error

Format d'erreur:
```json
{
  "detail": "Message d'erreur descriptif"
}
```
