import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { CheckCircle2, Download, Mail, Phone, Loader2, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { getCheckoutStatus, getBooking } from '../services/api';

const Confirmation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('checking'); // checking, success, failed, expired
  const [booking, setBooking] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [attempts, setAttempts] = useState(0);

  const sessionId = searchParams.get('session_id');
  const bookingId = searchParams.get('booking_id');

  useEffect(() => {
    if (!sessionId || !bookingId) {
      navigate('/');
      return;
    }

    const pollPaymentStatus = async () => {
      const maxAttempts = 5;
      const pollInterval = 2000; // 2 seconds

      try {
        const statusData = await getCheckoutStatus(sessionId);
        setPaymentStatus(statusData);

        if (statusData.payment_status === 'paid') {
          // Fetch booking details
          const bookingData = await getBooking(bookingId);
          setBooking(bookingData);
          setStatus('success');
          return;
        } else if (statusData.status === 'expired') {
          setStatus('expired');
          return;
        }

        // Continue polling if payment is still pending
        if (attempts < maxAttempts) {
          setTimeout(() => {
            setAttempts(prev => prev + 1);
          }, pollInterval);
        } else {
          setStatus('failed');
        }
      } catch (error) {
        console.error('Error checking payment status:', error);
        if (attempts < maxAttempts) {
          setTimeout(() => {
            setAttempts(prev => prev + 1);
          }, pollInterval);
        } else {
          setStatus('failed');
        }
      }
    };

    pollPaymentStatus();
  }, [sessionId, bookingId, attempts, navigate]);

  if (status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-[#FF6B00] animate-spin mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-[#1A2B4A] mb-4">Vérification du paiement...</h1>
          <p className="text-gray-600">Veuillez patienter pendant que nous confirmons votre réservation.</p>
        </div>
      </div>
    );
  }

  if (status === 'failed' || status === 'expired') {
    return (
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-[#1A2B4A] mb-4">
              {status === 'expired' ? 'Session expirée' : 'Paiement échoué'}
            </h1>
            <p className="text-xl text-gray-600">
              {status === 'expired' 
                ? 'Votre session de paiement a expiré. Veuillez réessayer.'
                : 'Nous n\'avons pas pu confirmer votre paiement. Veuillez vérifier votre email ou réessayer.'}
            </p>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => navigate('/')}
              className="bg-[#FF6B00] hover:bg-[#E55A00] text-white px-8 py-6 text-lg"
            >
              Retour à l'accueil
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!booking) {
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
            <p className="text-3xl font-bold text-[#FF6B00]">{booking.booking_id}</p>
          </div>

          <Separator className="my-6" />

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#1A2B4A] mb-4">Détails de la réservation</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Véhicule</p>
                  <p className="font-semibold text-[#1A2B4A]">{booking.vehicle_name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Client</p>
                  <p className="font-semibold text-[#1A2B4A]">{booking.customer.firstName} {booking.customer.lastName}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Date de départ</p>
                  <p className="font-semibold text-[#1A2B4A]">{format(new Date(booking.date_depart), 'PPP', { locale: fr })}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Date de retour</p>
                  <p className="font-semibold text-[#1A2B4A]">{format(new Date(booking.date_retour), 'PPP', { locale: fr })}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Durée</p>
                  <p className="font-semibold text-[#1A2B4A]">{booking.days} jour{booking.days > 1 ? 's' : ''}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Montant total</p>
                  <p className="font-semibold text-[#FF6B00] text-xl">{booking.total_price}€</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Statut du paiement</p>
                  <p className="font-semibold text-green-600">Payé</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Statut de la réservation</p>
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
