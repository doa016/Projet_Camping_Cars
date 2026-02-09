import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { CheckCircle2, Download, Mail, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { vehicle, dateDepart, dateRetour, totalPrice, bookingId } = location.state || {};

  if (!vehicle || !bookingId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1A2B4A] mb-4">Aucune réservation trouvée</h1>
          <Button onClick={() => navigate('/')} className="bg-[#FF6B00] hover:bg-[#E55A00] text-white">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-[#1A2B4A] mb-4">Réservation confirmée !</h1>
          <p className="text-xl text-gray-600">
            Merci pour votre confiance. Votre aventure commence bientôt !
          </p>
        </div>

        <Card className="p-8 mb-8">
          <div className="text-center mb-6">
            <p className="text-sm text-gray-600 mb-2">Numéro de réservation</p>
            <p className="text-3xl font-bold text-[#FF6B00]">{bookingId}</p>
          </div>

          <Separator className="my-6" />

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#1A2B4A] mb-4">Détails de la réservation</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Véhicule</p>
                  <p className="font-semibold text-[#1A2B4A]">{vehicle.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Catégorie</p>
                  <p className="font-semibold text-[#1A2B4A]">{vehicle.couchages}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Date de départ</p>
                  <p className="font-semibold text-[#1A2B4A]">{format(new Date(dateDepart), 'PPP', { locale: fr })}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Date de retour</p>
                  <p className="font-semibold text-[#1A2B4A]">{format(new Date(dateRetour), 'PPP', { locale: fr })}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Montant total</p>
                  <p className="font-semibold text-[#FF6B00] text-xl">{totalPrice}€</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Statut</p>
                  <p className="font-semibold text-green-600">Confirmée</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-bold text-[#1A2B4A] mb-3">Prochaines étapes</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[#FF6B00] mr-2">•</span>
                  <span>Vous recevrez un email de confirmation avec tous les détails dans quelques minutes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B00] mr-2">•</span>
                  <span>Un membre de notre équipe vous contactera 48h avant le départ</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B00] mr-2">•</span>
                  <span>Présentez-vous avec votre permis de conduire et une pièce d'identité</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B00] mr-2">•</span>
                  <span>La caution de 1500€ sera pré-autorisée le jour du départ</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-8">
          <h3 className="text-xl font-bold text-[#1A2B4A] mb-4">Besoin d'aide ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Téléphone</p>
                <p className="font-semibold text-[#1A2B4A]">+33 1 23 46 67 89</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-[#1A2B4A]">info@voyagerlocation.com</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col md:flex-row gap-4">
          <Button 
            onClick={() => window.print()}
            variant="outline"
            className="flex-1 py-6 text-lg border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white"
          >
            <Download className="mr-2 h-5 w-5" />
            Télécharger la confirmation
          </Button>
          <Button 
            onClick={() => navigate('/')}
            className="flex-1 bg-[#FF6B00] hover:bg-[#E55A00] text-white py-6 text-lg"
          >
            Retour à l'accueil
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;