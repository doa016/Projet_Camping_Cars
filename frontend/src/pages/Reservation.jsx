import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Calendar as CalendarComponent } from '../components/ui/calendar';
import { Separator } from '../components/ui/separator';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Calendar, CreditCard, Building2, Check } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useToast } from '../hooks/use-toast';
import { getVehicle, createBooking, createCheckoutSession } from '../services/api';

const Reservation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [dateDepart, setDateDepart] = useState(null);
  const [dateRetour, setDateRetour] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France'
  });

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const data = await getVehicle(id);
        setVehicle(data);
      } catch (error) {
        console.error('Error fetching vehicle:', error);
        setVehicle(null);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1A2B4A] mb-4">Chargement...</h1>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1A2B4A] mb-4">Véhicule non trouvé</h1>
          <Button onClick={() => navigate('/vehicules')} className="bg-[#FF6B00] hover:bg-[#E55A00] text-white">
            Retour aux véhicules
          </Button>
        </div>
      </div>
    );
  }

  const days = dateDepart && dateRetour ? differenceInDays(dateRetour, dateDepart) : 0;
  const totalPrice = days * vehicle.price;
  const caution = 1500;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Create booking
      const bookingData = {
        vehicle_id: vehicle.id,
        customer: formData,
        date_depart: dateDepart.toISOString(),
        date_retour: dateRetour.toISOString(),
        payment_method: paymentMethod
      };

      const booking = await createBooking(bookingData);
      
      toast({
        title: 'Réservation créée !',
        description: 'Redirection vers le paiement...',
      });

      // Create Stripe checkout session
      const originUrl = window.location.origin;
      const { url } = await createCheckoutSession(booking.booking_id, originUrl);
      
      // Redirect to Stripe
      window.location.href = url;
      
    } catch (error) {
      console.error('Error creating booking:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de créer la réservation. Veuillez réessayer.',
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <h1 className="text-5xl font-bold text-[#1A2B4A] mb-4 text-center">Réservation</h1>
        <p className="text-xl text-gray-600 mb-12 text-center">Complétez votre réservation en quelques étapes</p>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#FF6B00] text-white' : 'bg-gray-300 text-gray-600'}`}>
              {step > 1 ? <Check className="w-5 h-5" /> : '1'}
            </div>
            <div className={`w-20 h-1 ${step >= 2 ? 'bg-[#FF6B00]' : 'bg-gray-300'}`}></div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#FF6B00] text-white' : 'bg-gray-300 text-gray-600'}`}>
              {step > 2 ? <Check className="w-5 h-5" /> : '2'}
            </div>
            <div className={`w-20 h-1 ${step >= 3 ? 'bg-[#FF6B00]' : 'bg-gray-300'}`}></div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#FF6B00] text-white' : 'bg-gray-300 text-gray-600'}`}>
              3
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Dates */}
              {step === 1 && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-[#1A2B4A] mb-6">Sélectionnez vos dates</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label>Date de départ *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <Calendar className="mr-2 h-4 w-4" />
                            {dateDepart ? format(dateDepart, 'PPP', { locale: fr }) : 'Sélectionner'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={dateDepart}
                            onSelect={setDateDepart}
                            disabled={(date) => date < new Date()}
                            locale={fr}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>Date de retour *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <Calendar className="mr-2 h-4 w-4" />
                            {dateRetour ? format(dateRetour, 'PPP', { locale: fr }) : 'Sélectionner'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={dateRetour}
                            onSelect={setDateRetour}
                            disabled={(date) => date < (dateDepart || new Date())}
                            locale={fr}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {days > 0 && (
                    <div className="bg-[#F5F5F5] rounded-lg p-4 mb-6">
                      <p className="text-lg text-[#1A2B4A]">
                        Durée de location : <span className="font-bold">{days} jour{days > 1 ? 's' : ''}</span>
                      </p>
                    </div>
                  )}

                  <Button 
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!dateDepart || !dateRetour || days <= 0}
                    className="w-full bg-[#FF6B00] hover:bg-[#E55A00] text-white py-6 text-lg"
                  >
                    Continuer
                  </Button>
                </Card>
              )}

              {/* Step 2: Personal Info */}
              {step === 2 && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-[#1A2B4A] mb-6">Vos informations</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prénom *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address">Adresse *</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">Ville *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Code postal *</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button 
                      type="button"
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="flex-1 py-6 text-lg"
                    >
                      Retour
                    </Button>
                    <Button 
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 bg-[#FF6B00] hover:bg-[#E55A00] text-white py-6 text-lg"
                    >
                      Continuer
                    </Button>
                  </div>
                </Card>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-[#1A2B4A] mb-6">Paiement</h2>
                  
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mb-6">
                    <div className="flex items-center space-x-2 p-4 border rounded-lg hover:border-[#FF6B00] cursor-pointer">
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="w-5 h-5 text-[#FF6B00]" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">Carte bancaire</Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg hover:border-[#FF6B00] cursor-pointer">
                      <RadioGroupItem value="iban" id="iban" />
                      <Building2 className="w-5 h-5 text-[#FF6B00]" />
                      <Label htmlFor="iban" className="flex-1 cursor-pointer">Virement IBAN / SEPA</Label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === 'card' && (
                    <div className="space-y-6 mb-6">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Numéro de carte *</Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cardName">Nom sur la carte *</Label>
                        <Input
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardExpiry">Expiration *</Label>
                          <Input
                            id="cardExpiry"
                            name="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={handleChange}
                            placeholder="MM/AA"
                            maxLength="5"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cardCvv">CVV *</Label>
                          <Input
                            id="cardCvv"
                            name="cardCvv"
                            type="password"
                            value={formData.cardCvv}
                            onChange={handleChange}
                            placeholder="123"
                            maxLength="3"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'iban' && (
                    <div className="space-y-6 mb-6">
                      <div className="space-y-2">
                        <Label htmlFor="accountHolder">Titulaire du compte *</Label>
                        <Input
                          id="accountHolder"
                          name="accountHolder"
                          value={formData.accountHolder}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="iban">IBAN *</Label>
                        <Input
                          id="iban"
                          name="iban"
                          value={formData.iban}
                          onChange={handleChange}
                          placeholder="FR76 1234 5678 9012 3456 7890 123"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bic">BIC / SWIFT *</Label>
                        <Input
                          id="bic"
                          name="bic"
                          value={formData.bic}
                          onChange={handleChange}
                          placeholder="BNPAFRPPXXX"
                          required
                        />
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm text-blue-900">
                          En fournissant vos coordonnées bancaires, vous autorisez Voyager à débiter votre compte pour le montant de la réservation. Le prélèvement sera effectué sous 2-3 jours ouvrables.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="bg-[#F5F5F5] rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-600 mb-2">
                      Une caution de <span className="font-bold text-[#1A2B4A]">{caution}€</span> sera pré-autorisée sur votre carte bancaire.
                    </p>
                    <p className="text-sm text-gray-600">
                      Cette somme sera retournée après restitution du véhicule en bon état.
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <Button 
                      type="button"
                      onClick={() => setStep(2)}
                      variant="outline"
                      className="flex-1 py-6 text-lg"
                    >
                      Retour
                    </Button>
                    <Button 
                      type="submit"
                      className="flex-1 bg-[#FF6B00] hover:bg-[#E55A00] text-white py-6 text-lg"
                    >
                      Confirmer et payer
                    </Button>
                  </div>
                </Card>
              )}
            </form>
          </div>

          {/* Summary */}
          <div>
            <Card className="p-6 sticky top-6">
              <h3 className="text-xl font-bold text-[#1A2B4A] mb-4">Récapitulatif</h3>
              
              <div className="mb-4">
                <img src={vehicle.image} alt={vehicle.name} className="w-full h-40 object-cover rounded-lg mb-3" />
                <h4 className="font-bold text-[#1A2B4A] text-lg">{vehicle.name}</h4>
                <p className="text-sm text-gray-600">{vehicle.couchages}</p>
              </div>

              <Separator className="my-4" />

              {dateDepart && dateRetour && (
                <>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Départ</span>
                      <span className="font-medium text-[#1A2B4A]">{format(dateDepart, 'PPP', { locale: fr })}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Retour</span>
                      <span className="font-medium text-[#1A2B4A]">{format(dateRetour, 'PPP', { locale: fr })}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Durée</span>
                      <span className="font-medium text-[#1A2B4A]">{days} jour{days > 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location ({days} jours)</span>
                      <span className="font-medium text-[#1A2B4A]">{totalPrice}€</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Assurance</span>
                      <span className="font-medium text-green-600">Incluse</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between text-lg">
                      <span className="font-bold text-[#1A2B4A]">Total</span>
                      <span className="font-bold text-[#FF6B00]">{totalPrice}€</span>
                    </div>
                  </div>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;