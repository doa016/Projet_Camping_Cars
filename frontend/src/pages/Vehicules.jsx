import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar as CalendarComponent } from '../components/ui/calendar';
import { Calendar, Users, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { getVehicles } from '../services/api';

const Vehicules = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateDepart, setDateDepart] = useState(null);
  const [dateRetour, setDateRetour] = useState(null);
  const [passengers, setPassengers] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getVehicles();
        setVehicles(data);
        setFilteredVehicles(data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  useEffect(() => {
    const dateD = searchParams.get('dateDepart');
    const dateR = searchParams.get('dateRetour');
    const pass = searchParams.get('passengers');
    
    if (dateD) setDateDepart(new Date(dateD));
    if (dateR) setDateRetour(new Date(dateR));
    if (pass) setPassengers(pass);
  }, [searchParams]);

  useEffect(() => {
    let filtered = [...vehicles];

    if (passengers && passengers !== 'all') {
      filtered = filtered.filter(vehicle => {
        const maxCouchages = parseInt(vehicle.couchages.split('-')[1] || vehicle.couchages.split(' ')[0]);
        return maxCouchages >= parseInt(passengers);
      });
    }

    if (priceFilter !== 'all') {
      filtered = filtered.filter(vehicle => {
        if (priceFilter === 'low') return vehicle.price < 130;
        if (priceFilter === 'medium') return vehicle.price >= 130 && vehicle.price < 180;
        if (priceFilter === 'high') return vehicle.price >= 180;
        return true;
      });
    }

    setFilteredVehicles(filtered);
  }, [passengers, priceFilter, vehicles]);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-[#1A2B4A] mb-4 text-center">Nos Camping-Cars</h1>
        <p className="text-xl text-gray-600 mb-12 text-center">Découvrez notre flotte de véhicules modernes et confortables</p>

        {/* Filters */}
        <Card className="mb-12 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center mb-4">
              <Filter className="w-5 h-5 mr-2 text-[#FF6B00]" />
              <h2 className="text-xl font-bold text-[#1A2B4A]">Filtres</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                <label className="text-sm font-medium text-[#1A2B4A]">Passagers</label>
                <Select value={passengers || undefined} onValueChange={setPassengers}>
                  <SelectTrigger className="w-full">
                    <Users className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Tous" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="2">2 personnes</SelectItem>
                    <SelectItem value="3">3 personnes</SelectItem>
                    <SelectItem value="4">4 personnes</SelectItem>
                    <SelectItem value="5">5 personnes</SelectItem>
                    <SelectItem value="6">6 personnes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1A2B4A]">Gamme de prix</label>
                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les prix</SelectItem>
                    <SelectItem value="low">Moins de 130€</SelectItem>
                    <SelectItem value="medium">130€ - 180€</SelectItem>
                    <SelectItem value="high">Plus de 180€</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-[#1A2B4A]">{filteredVehicles.length}</span> véhicule(s) disponible(s)
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {vehicle.price < 100 && (
                  <Badge className="absolute top-4 right-4 bg-[#FF6B00] text-white">Meilleur prix</Badge>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-[#1A2B4A] mb-2">{vehicle.name}</h3>
                <p className="text-sm text-gray-600 mb-1">{vehicle.couchages}</p>
                <p className="text-gray-700 mb-4">{vehicle.description}</p>
                
                <div className="space-y-2 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-3xl font-bold text-[#1A2B4A]">{vehicle.price} €</span>
                    <span className="text-gray-600">/jour</span>
                  </div>
                  <Button 
                    onClick={() => navigate(`/vehicule/${vehicle.id}`)}
                    className="bg-[#FF6B00] hover:bg-[#E55A00] text-white transition-all duration-300"
                  >
                    Voir détails
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">Aucun véhicule ne correspond à vos critères de recherche.</p>
            <Button 
              onClick={() => {
                setPassengers('all');
                setPriceFilter('all');
              }}
              variant="outline"
              className="mt-6 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white"
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vehicules;