import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import Navigation from '@/components/Navigation';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MapPin, Search, Navigation2, Phone, Clock } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface ServiceLocation {
  id: string;
  name: string;
  type: 'automotive' | 'medical' | 'education' | 'general';
  address: string;
  phone: string;
  hours: string;
  rating: number;
  distance: string;
  position: LatLngExpression;
  services: string[];
}

const MapPage = () => {
  const [userLocation, setUserLocation] = useState<LatLngExpression>([40.7128, -74.0060]); // Default to NYC
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceType, setServiceType] = useState<string>('all');
  const [nearbyServices, setNearbyServices] = useState<ServiceLocation[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceLocation | null>(null);

  // Mock service locations (in real app, this would come from an API)
  const mockServices: ServiceLocation[] = [
    {
      id: '1',
      name: 'AutoCare Plus Repair Center',
      type: 'automotive',
      address: '123 Main St, New York, NY 10001',
      phone: '+1 (555) 123-4567',
      hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-4PM',
      rating: 4.8,
      distance: '0.3 miles',
      position: [40.7149, -74.0042],
      services: ['Body Repair', 'Paint Service', 'Insurance Claims', 'Towing']
    },
    {
      id: '2',
      name: 'Metropolitan Medical Center',
      type: 'medical',
      address: '456 Health Ave, New York, NY 10002',
      phone: '+1 (555) 987-6543',
      hours: '24/7 Emergency Services',
      rating: 4.9,
      distance: '0.7 miles',
      position: [40.7108, -74.0058],
      services: ['Emergency Care', 'Radiology', 'Specialist Consultations', 'Diagnostic Imaging']
    },
    {
      id: '3',
      name: 'TechSkills Learning Academy',
      type: 'education',
      address: '789 Education Blvd, New York, NY 10003',
      phone: '+1 (555) 456-7890',
      hours: 'Mon-Sun: 9AM-9PM',
      rating: 4.7,
      distance: '1.2 miles',
      position: [40.7168, -74.0035],
      services: ['Technical Training', 'AI & ML Courses', 'Certification Programs', 'Online Learning']
    },
    {
      id: '4',
      name: 'QuickFix Auto Services',
      type: 'automotive',
      address: '321 Service Rd, New York, NY 10004',
      phone: '+1 (555) 234-5678',
      hours: 'Mon-Sat: 7AM-7PM',
      rating: 4.5,
      distance: '1.8 miles',
      position: [40.7088, -74.0078],
      services: ['Quick Repairs', 'Oil Change', 'Tire Service', 'Brake Repair']
    },
    {
      id: '5',
      name: 'City General Hospital',
      type: 'medical',
      address: '555 Medical Plaza, New York, NY 10005',
      phone: '+1 (555) 345-6789',
      hours: 'Mon-Fri: 6AM-10PM, Weekends: 8AM-8PM',
      rating: 4.6,
      distance: '2.1 miles',
      position: [40.7178, -74.0022],
      services: ['General Medicine', 'Surgery', 'Pediatrics', 'Cardiology']
    }
  ];

  useEffect(() => {
    // Try to get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.log('Location access denied, using default location');
        }
      );
    }
    setNearbyServices(mockServices);
  }, []);

  const filteredServices = nearbyServices.filter(service => {
    const matchesType = serviceType === 'all' || service.type === serviceType;
    const matchesSearch = searchQuery === '' || 
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesType && matchesSearch;
  });

  const MapEvents = () => {
    useMapEvents({
      click: (e) => {
        setSelectedService(null);
      },
    });
    return null;
  };

  const getServiceIcon = (type: string) => {
    const iconColors = {
      automotive: '#ff6b35',
      medical: '#4ecdc4',
      education: '#45b7d1',
      general: '#96ceb4'
    };
    
    return new L.Icon({
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <MapPin className="h-12 w-12 text-cyber-glow" />
              <h1 className="text-4xl md:text-5xl font-bold text-gradient">
                Service Locator
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find nearby services and support for your analysis needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Search and Filters */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-card border-border glow-effect">
                <CardHeader>
                  <CardTitle className="text-cyber-glow flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Search Services
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Search for services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Select value={serviceType} onValueChange={setServiceType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Services</SelectItem>
                      <SelectItem value="automotive">Automotive</SelectItem>
                      <SelectItem value="medical">Medical</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Results List */}
              <Card className="bg-card border-border glow-effect">
                <CardHeader>
                  <CardTitle className="text-cyber-glow">
                    Nearby Services ({filteredServices.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                        selectedService?.id === service.id
                          ? 'border-cyber-glow bg-cyber-glow/10'
                          : 'border-border hover:border-cyber-glow/50'
                      }`}
                      onClick={() => setSelectedService(service)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{service.name}</h3>
                        <Badge 
                          variant="outline"
                          className={`text-xs ${
                            service.type === 'automotive' ? 'text-cyber-glow border-cyber-glow' :
                            service.type === 'medical' ? 'text-cyber-blue border-cyber-blue' :
                            service.type === 'education' ? 'text-cyber-green border-cyber-green' :
                            'text-cyber-gold border-cyber-gold'
                          }`}
                        >
                          {service.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{service.address}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Navigation2 className="h-3 w-3" />
                          {service.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          ★ {service.rating}
                        </span>
                      </div>
                      <div className="mt-2 flex gap-1 flex-wrap">
                        {service.services.slice(0, 2).map((s, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {s}
                          </Badge>
                        ))}
                        {service.services.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{service.services.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <Card className="bg-card border-border glow-effect">
                <CardContent className="p-0">
                  <div className="h-96 lg:h-[600px] w-full rounded-lg overflow-hidden">
                    <MapContainer
                      center={userLocation}
                      zoom={13}
                      style={{ height: '100%', width: '100%' }}
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      <MapEvents />
                      
                      {/* User location marker */}
                      <Marker position={userLocation}>
                        <Popup>
                          <div className="text-center">
                            <strong>Your Location</strong>
                          </div>
                        </Popup>
                      </Marker>

                      {/* Service markers */}
                      {filteredServices.map((service) => (
                        <Marker
                          key={service.id}
                          position={service.position}
                          icon={getServiceIcon(service.type)}
                          eventHandlers={{
                            click: () => setSelectedService(service),
                          }}
                        >
                          <Popup>
                            <div className="min-w-64">
                              <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                              <p className="text-sm mb-2">{service.address}</p>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center gap-2">
                                  <Phone className="h-4 w-4" />
                                  <span>{service.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4" />
                                  <span>{service.hours}</span>
                                </div>
                              </div>
                              <div className="mt-2">
                                <div className="flex gap-1 flex-wrap">
                                  {service.services.map((s, idx) => (
                                    <span key={idx} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                                      {s}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="mt-2 text-right">
                                <Button size="sm" variant="cyber">
                                  Get Directions
                                </Button>
                              </div>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Selected Service Details */}
              {selectedService && (
                <Card className="mt-4 bg-card border-border glow-effect">
                  <CardHeader>
                    <CardTitle className="text-cyber-glow flex items-center justify-between">
                      {selectedService.name}
                      <Badge variant="outline" className="text-cyber-glow border-cyber-glow">
                        {selectedService.type}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Contact Information</h4>
                        <div className="space-y-1 text-sm">
                          <p>{selectedService.address}</p>
                          <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {selectedService.phone}
                          </p>
                          <p className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {selectedService.hours}
                          </p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Services Offered</h4>
                        <div className="flex gap-1 flex-wrap">
                          {selectedService.services.map((service, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="cyber" className="flex-1">
                        <Navigation2 className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                      <Button variant="outline">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
      <ChatbotWidget />
    </div>
  );
};

export default MapPage;