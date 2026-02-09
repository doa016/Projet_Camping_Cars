import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Search, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar as CalendarComponent } from '../components/ui/calendar';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { getVehicles } from '../services/api';
import { testimonials } from '../data/mock';

const Home = () => {
  const navigate = useNavigate();
  const [dateDepart, setDateDepart] = useState(null);
  const [dateRetour, setDateRetour] = useState(null);
  const [passengers, setPassengers] = useState('');
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getVehicles();
        setVehicles(data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const handleSearch = () => {
    if (dateDepart && dateRetour && passengers) {
      navigate(`/vehicules?dateDepart=${dateDepart.toISOString()}&dateRetour=${dateRetour.toISOString()}&passengers=${passengers}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-start overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(232, 227, 214, 0.95) 0%, rgba(232, 227, 214, 0.7) 50%, rgba(232, 227, 214, 0.3) 100%), url('https://images.unsplash.com/photo-1655827268198-aee7f7ace729?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85')`,
            backgroundPosition: 'right center'
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-6xl font-bold text-[#1A2B4A] mb-6 leading-tight">
              Partez à l'aventure en style
            </h1>
            <Button 
              onClick={() => document.getElementById('search-section').scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#FF6B00] hover:bg-[#E55A00] text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Réserver maintenant
            </Button>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section id="search-section" className="container mx-auto px-6 -mt-16 relative z-20 mb-20">
        <Card className="bg-white shadow-2xl rounded-2xl">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1A2B4A]">Date de départ</label>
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
                <label className="text-sm font-medium text-[#1A2B4A]">Date de retour</label>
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

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1A2B4A]">Nombre de passagers</label>
                <Select value={passengers} onValueChange={setPassengers}>
                  <SelectTrigger className="w-full">
                    <Users className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2">2 personnes</SelectItem>
                    <SelectItem value="3">3 personnes</SelectItem>
                    <SelectItem value="4">4 personnes</SelectItem>
                    <SelectItem value="5">5 personnes</SelectItem>
                    <SelectItem value="6">6 personnes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleSearch}
                className="bg-[#FF6B00] hover:bg-[#E55A00] text-white h-10 transition-all duration-300 transform hover:scale-105"
              >
                <Search className="mr-2 h-4 w-4" />
                Rechercher
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Vehicles Section */}
      <section className="container mx-auto px-6 mb-20">
        <h2 className="text-4xl font-bold text-[#1A2B4A] mb-12 text-center">Camping-cars en location</h2>
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Chargement des véhicules...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {vehicles.slice(0, 3).map((vehicle) => (
            <Card key={vehicle.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-56 overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-[#1A2B4A] mb-2">{vehicle.name}</h3>
                <p className="text-sm text-gray-600 mb-1">{vehicle.couchages}</p>
                <p className="text-gray-700 mb-4">{vehicle.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-[#1A2B4A]">{vehicle.price} €</span>
                    <span className="text-gray-600">/jour</span>
                  </div>
                  <Button 
                    onClick={() => navigate(`/vehicule/${vehicle.id}`)}
                    className="bg-[#FF6B00] hover:bg-[#E55A00] text-white transition-all duration-300"
                  >
                    Détails
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button 
            onClick={() => navigate('/vehicules')}
            variant="outline"
            className="border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white px-8 py-6 text-lg transition-all duration-300"
          >
            Voir tous les véhicules
          </Button>
        </div>
          </>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A2B4A] mb-12 text-center">Ce que disent nos clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF6B00] text-[#FF6B00]" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-[#1A2B4A]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.vehicle}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-[#1A2B4A] mb-12 text-center">Pourquoi choisir Voyager ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2B4A] mb-3">Véhicules modernes</h3>
            <p className="text-gray-700">Flotte récente et parfaitement entretenue pour votre sécurité et confort</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2B4A] mb-3">Prix transparents</h3>
            <p className="text-gray-700">Tarifs clairs sans frais cachés, assurance incluse</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2B4A] mb-3">Support 24/7</h3>
            <p className="text-gray-700">Assistance disponible à tout moment durant votre voyage</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;