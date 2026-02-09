import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Users, Award, Shield, Heart } from 'lucide-react';
import { aboutContent } from '../data/mock';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#E8E3D6] to-[#D8D3C6] py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-[#1A2B4A] mb-6">{aboutContent.title}</h1>
            <p className="text-2xl text-gray-700 mb-8">{aboutContent.subtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed">{aboutContent.description}</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {aboutContent.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-[#FF6B00] mb-2">{stat.number}</div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-[#FF6B00] rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-[#1A2B4A] mb-6 text-center">Notre Mission</h2>
            <p className="text-xl text-gray-700 leading-relaxed text-center">
              {aboutContent.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A2B4A] mb-12 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {aboutContent.values.map((value, index) => {
              const icons = [Award, Users, Shield];
              const Icon = icons[index];
              return (
                <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-0 text-center">
                    <div className="w-16 h-16 bg-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1A2B4A] mb-4">{value.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A2B4A] mb-6 text-center">Notre Équipe</h2>
          <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Une équipe passionnée dédiée à vous offrir la meilleure expérience de voyage en camping-car.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Pierre Durand', role: 'Directeur Général', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
              { name: 'Marie Lambert', role: 'Responsable Flotte', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
              { name: 'Thomas Rousseau', role: 'Service Client', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' }
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-[#1A2B4A] mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A2B4A] mb-12 text-center">Pourquoi Nous Choisir ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Expertise Reconnue',
                description: 'Plus de 10 ans d\'expérience dans la location de camping-cars de qualité supérieure.'
              },
              {
                title: 'Flotte Moderne',
                description: 'Véhicules récents, parfaitement entretenus et équipés des dernières technologies.'
              },
              {
                title: 'Flexibilité',
                description: 'Options de location adaptées à vos besoins, de quelques jours à plusieurs semaines.'
              },
              {
                title: 'Assistance 24/7',
                description: 'Support disponible à tout moment pour répondre à vos questions et vous aider.'
              },
              {
                title: 'Prix Compétitifs',
                description: 'Tarifs transparents et compétitifs, assurance tous risques incluse.'
              },
              {
                title: 'Satisfaction Client',
                description: 'Plus de 95% de clients satisfaits recommandent nos services.'
              }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4 p-6">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-8 h-8 text-[#FF6B00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1A2B4A] mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;