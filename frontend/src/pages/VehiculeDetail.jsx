import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Users, Gauge, Droplet, Fuel, Ruler, Weight, CheckCircle2 } from 'lucide-react';
import { getVehicle } from '../services/api';

const VehiculeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <Button 
          onClick={() => navigate('/vehicules')} 
          variant="outline" 
          className="mb-6 hover:bg-[#FF6B00] hover:text-white transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux véhicules
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src={vehicle.image} 
              alt={vehicle.name}
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-[#1A2B4A] mb-2">{vehicle.name}</h1>
                <p className="text-xl text-gray-600">{vehicle.description}</p>
              </div>
              {vehicle.price < 100 && (
                <Badge className="bg-[#FF6B00] text-white text-lg px-4 py-2">Meilleur prix</Badge>
              )}
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-2 text-[#FF6B00]" />
                <span>{vehicle.couchages}</span>
              </div>
            </div>

            <div className="bg-[#F5F5F5] rounded-xl p-6 mb-6">
              <div className="flex items-baseline">
                <span className="text-5xl font-bold text-[#1A2B4A]">{vehicle.price} €</span>
                <span className="text-xl text-gray-600 ml-2">/jour</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Assurance tous risques incluse</p>
            </div>

            <Button 
              onClick={() => navigate(`/reservation/${vehicle.id}`)}
              className="w-full bg-[#FF6B00] hover:bg-[#E55A00] text-white py-6 text-lg transition-all duration-300 transform hover:scale-105 mb-6"
            >
              Réserver maintenant
            </Button>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-[#1A2B4A] mb-4">Équipements</h3>
              <div className="grid grid-cols-1 gap-3">
                {vehicle.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-[#FF6B00] mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Specifications */}
        <Card className="p-8 mb-12">
          <h2 className="text-3xl font-bold text-[#1A2B4A] mb-6">Caractéristiques techniques</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Ruler className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Longueur</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.longueur}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Ruler className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Largeur</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.largeur}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Ruler className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Hauteur</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.hauteur}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Weight className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Poids</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.poids}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Gauge className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Motorisation</p>
              <p className="text-lg font-bold text-[#1A2B4A]">{vehicle.specifications.motorisation}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Droplet className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Réservoir eau</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.reservoir_eau}</p>
            </div>
            <div className="text-center p-4 bg-[#F5F5F5] rounded-lg">
              <Fuel className="w-8 h-8 text-[#FF6B00] mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">Réservoir carburant</p>
              <p className="text-xl font-bold text-[#1A2B4A]">{vehicle.specifications.reservoir_carburant}</p>
            </div>
          </div>
        </Card>

        {/* Additional Info */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-[#1A2B4A] mb-6">Informations importantes</h2>
          <div className="space-y-4 text-gray-700">
            <p>• Permis B obligatoire (véhicule de moins de 3,5 tonnes)</p>
            <p>• Âge minimum : 25 ans</p>
            <p>• Permis obtenu depuis au moins 2 ans</p>
            <p>• Caution : 1500€ (pré-autorisation carte bancaire)</p>
            <p>• Kilométrage illimité</p>
            <p>• Assurance tous risques incluse</p>
            <p>• Assistance 24/7 incluse</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default VehiculeDetail;