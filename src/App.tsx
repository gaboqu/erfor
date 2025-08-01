import React, { useState } from 'react';
import { 
  TreePine, 
  Truck, 
  CreditCard, 
  Award, 
  Phone, 
  Mail, 
  MapPin,
  ChevronRight,
  Star,
  Users,
  Package,
  CheckCircle,
  Send
} from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
    correo: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se implementaría el envío del formulario
    console.log('Solicitud de presupuesto:', formData);
    alert('¡Gracias por su solicitud! Nos pondremos en contacto con usted pronto.');
    setFormData({ nombre: '', empresa: '', telefono: '', correo: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <TreePine className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">ERFOR</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#beneficios" className="text-gray-700 hover:text-green-600 transition-colors">Beneficios</a>
              <a href="#producto" className="text-gray-700 hover:text-green-600 transition-colors">Producto</a>
              <a href="#proceso" className="text-gray-700 hover:text-green-600 transition-colors">Proceso</a>
              <a href="#contacto" className="text-gray-700 hover:text-green-600 transition-colors">Contacto</a>
            </nav>
            <a 
              href="#contacto" 
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-amber-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Madera de Eucalipto de Calidad Entregada 
                <span className="text-green-600"> Directo a su Planta</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Suministro confiable, grandes volúmenes y pago contra entrega.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contacto"
                  className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 font-semibold text-lg flex items-center justify-center group"
                >
                  Solicitar Presupuesto
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#proceso"
                  className="bg-white text-green-600 px-8 py-4 rounded-lg border-2 border-green-600 hover:bg-green-50 transition-colors font-semibold text-lg"
                >
                  Ver Proceso
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/175709/pexels-photo-175709.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Madera de eucalipto apilada"
                  className="w-full h-80 object-cover rounded-lg"
                />
                <div className="absolute -top-4 -right-4 bg-green-600 text-white p-4 rounded-full">
                  <Award className="h-8 w-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios Section */}
      <section id="beneficios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir ERFOR?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos especialistas en el suministro de madera de eucalipto para la industria, 
              con más de 10 años de experiencia garantizando calidad y confiabilidad.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Calidad Certificada</h3>
              <p className="text-gray-600">
                Madera de alta densidad ideal para la industria, con certificaciones de calidad.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Entrega a Domicilio</h3>
              <p className="text-gray-600">
                Llevamos la madera directamente a su ubicación con nuestra flota propia.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Pago contra Entrega</h3>
              <p className="text-gray-600">
                Pague una vez que verifique la calidad y cantidad del producto entregado.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Atención Personalizada</h3>
              <p className="text-gray-600">
                Equipo especializado que entiende las necesidades específicas de su industria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Producto Section */}
      <section id="producto" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Madera de Eucalipto Premium
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Especificaciones Técnicas</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      Especie: Eucalyptus grandis y Eucalyptus urophylla
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      Densidad: 450-650 kg/m³
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      Humedad: 12-15% (secado natural)
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      Longitud: 2.4m, 3.0m, 4.0m (personalizable)
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Usos Industriales</h3>
                  <p className="text-gray-600 mb-4">
                    Ideal para construcción, fabricación de muebles, pallets, embalajes industriales, 
                    estructuras temporales y aplicaciones que requieren resistencia y durabilidad.
                  </p>
                </div>

                <div className="bg-green-100 p-6 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Volúmenes Disponibles</h4>
                  <p className="text-green-700">
                    Manejamos desde 50m³ hasta 500m³ por pedido. 
                    Consulte por volúmenes especiales y descuentos por cantidad.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.pexels.com/photos/162431/wood-yard-lumber-wood-162431.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Madera cortada"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <img 
                src="https://images.pexels.com/photos/1029641/pexels-photo-1029641.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Detalle de la madera"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <img 
                src="https://images.pexels.com/photos/221047/pexels-photo-221047.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Almacén de madera"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <img 
                src="https://images.pexels.com/photos/461593/pexels-photo-461593.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Proceso de corte"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Proceso Section */}
      <section id="proceso" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo Funciona?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestro proceso es simple, transparente y diseñado para garantizar su satisfacción total.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Send className="h-8 w-8 text-white" />
                <div className="absolute -top-2 -right-2 bg-green-800 text-white text-sm w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Solicitud de Cotización</h3>
              <p className="text-gray-600">
                Complete nuestro formulario con sus necesidades específicas de volumen, medidas y ubicación.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <CheckCircle className="h-8 w-8 text-white" />
                <div className="absolute -top-2 -right-2 bg-blue-800 text-white text-sm w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirmación de Pedido</h3>
              <p className="text-gray-600">
                Reciba su cotización en 24 horas y confirme el pedido con nuestro equipo comercial.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Truck className="h-8 w-8 text-white" />
                <div className="absolute -top-2 -right-2 bg-amber-800 text-white text-sm w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Entrega en su Planta</h3>
              <p className="text-gray-600">
                Coordinamos la entrega en la fecha acordada directamente en su ubicación.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <CreditCard className="h-8 w-8 text-white" />
                <div className="absolute -top-2 -right-2 bg-purple-800 text-white text-sm w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  4
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Verificación y Pago</h3>
              <p className="text-gray-600">
                Verifique la calidad y cantidad, luego proceda con el pago según términos acordados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Excelente calidad de madera y entrega puntual. El sistema de pago contra entrega 
                nos da total confianza. Llevamos 3 años trabajando con ERFOR."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  JM
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Juan Martínez</h4>
                  <p className="text-gray-500">Constructora del Valle</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "La atención personalizada y la flexibilidad en los volúmenes nos permite 
                planificar mejor nuestros proyectos. Muy recomendados."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  AG
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Ana García</h4>
                  <p className="text-gray-500">Muebles Industriales S.A.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Calidad consistente y precios competitivos. Su equipo técnico nos asesora 
                en la selección de la madera según nuestras necesidades específicas."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  CR
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Carlos Rodríguez</h4>
                  <p className="text-gray-500">Pallets Express</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Solicite su Presupuesto Personalizado
              </h2>
              <p className="text-xl text-green-100 mb-8">
                Complete el formulario y reciba una cotización detallada en menos de 24 horas. 
                Nuestro equipo comercial se pondrá en contacto para entender sus necesidades específicas.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-green-200 mr-3" />
                  <span className="text-green-100">+57 (312) 456-7890</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-green-200 mr-3" />
                  <span className="text-green-100">ventas@erfor.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-green-200 mr-3" />
                  <span className="text-green-100">Zona Industrial, Bogotá, Colombia</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                    placeholder="Su nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="empresa" className="block text-sm font-semibold text-gray-700 mb-2">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                    placeholder="Nombre de su empresa"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                    placeholder="+57 (300) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="correo" className="block text-sm font-semibold text-gray-700 mb-2">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    value={formData.correo}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                    placeholder="su.email@empresa.com"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-4 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg flex items-center justify-center group"
                >
                  Solicitar Presupuesto
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TreePine className="h-8 w-8 text-green-400" />
                <h3 className="text-2xl font-bold">ERFOR</h3>
              </div>
              <p className="text-gray-300">
                Especialistas en suministro de madera de eucalipto para la industria. 
                Calidad, confiabilidad y servicio personalizado.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-300">
                <p>+57 (312) 456-7890</p>
                <p>ventas@erfor.com</p>
                <p>Zona Industrial, Bogotá</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Servicios</h4>
              <div className="space-y-2 text-gray-300">
                <p>Madera de Eucalipto</p>
                <p>Entrega a Domicilio</p>
                <p>Cortes Personalizados</p>
                <p>Asesoría Técnica</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Horarios</h4>
              <div className="space-y-2 text-gray-300">
                <p>Lun - Vie: 7:00 AM - 6:00 PM</p>
                <p>Sábados: 8:00 AM - 12:00 PM</p>
                <p>Domingos: Cerrado</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ERFOR. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;