import React from 'react';
import { SnctmHeader } from '@/components/SnctmHeader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <SnctmHeader />
      <main className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <h1 className="snctm-title text-6xl mb-4 tracking-widest">
            CONTACTO
          </h1>
          <h2 className="snctm-subtitle text-2xl mb-2 tracking-widest">
            ¿Lista para una relación diferente?
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-snctm-gray-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-snctm-gray-dark font-medium">Madrid • Profesional • 36 años</span>
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-center">Toma la Iniciativa</h2>
            <p className="snctm-body text-lg leading-relaxed text-center mb-8">
              Si estás buscando una relación donde no tengas que cargar con todo el peso, donde puedas confiar en tu pareja para manejar las situaciones y tomar la iniciativa cuando sea necesario, estás en el lugar correcto.
              <br/><br/>
              Como un hombre que valora la claridad y la acción directa, aprecio a las personas que saben lo que quieren. Si buscas una relación seria con alguien estable, confiable y que se haga cargo, me encantaría conocerte.
              <br/><br/>
              Completa el formulario y cuéntame un poco sobre ti. ¿Qué es lo que buscas en una relación? ¿Qué te hace feliz? Estoy aquí para escucharte y, si hay conexión, para construir algo significativo juntos.
            </p>
          </div>

          <form 
            action="https://formspree.io/f/mpwjboea"
            method="POST"
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="snctm-nav block mb-3 text-sm">
                  Nombre *
                </label>
                <Input 
                  name="name" 
                  required 
                  className="border-snctm-gray-light focus:border-snctm-black"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="snctm-nav block mb-3 text-sm">
                  Apellido *
                </label>
                <Input 
                  name="surname" 
                  required 
                  className="border-snctm-gray-light focus:border-snctm-black"
                  placeholder="Tu apellido"
                />
              </div>
            </div>

            <div>
              <label className="snctm-nav block mb-3 text-sm">
                Correo electrónico *
              </label>
                <Input 
                type="email"
                name="phone" 
                required 
                className="border-snctm-gray-light focus:border-snctm-black" 
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label className="snctm-nav block mb-3 text-sm">
                Redes Sociales y teléfono
              </label>
              <Input 
                type="text" 
                name="social_media"
                className="border-snctm-gray-light focus:border-snctm-black" 
                placeholder="Instagram, Twitter, etc. (opcional)"
              />
            </div>

            <div>
              <label className="snctm-nav block mb-3 text-sm">
                Asunto *
              </label>
              <Input 
                name="subject" 
                required 
                className="border-snctm-gray-light focus:border-snctm-black"
                placeholder="¿En qué puedo ayudarte?"
              />
            </div>

            <div>
              <label className="snctm-nav block mb-3 text-sm">
                Mensaje *
              </label>
              <Textarea 
                name="message" 
                required 
                rows={5}
                className="border-snctm-gray-light focus:border-snctm-black"
                placeholder="Cuéntame más sobre lo que necesitas..."
              />
            </div>

            <div>
              <label className="snctm-nav block mb-3 text-sm">
Mensaje *
              </label>
              <Textarea 
                name="message"
                required
                className="border-snctm-gray-light focus:border-snctm-black min-h-[150px]"
                placeholder="Por favor comparta su consulta o mensaje..."
              />
            </div>

            <div className="text-center pt-8">
              <button 
                type="submit"
                className="w-full max-w-xs mx-auto bg-black text-white px-12 py-3 rounded-md text-sm font-bold tracking-wider hover:bg-gray-900 transition-colors shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              >
                ENVIAR MENSAJE
              </button>
            </div>
          </form>

          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4 text-snctm-black">Únete a Nuestra Comunidad Otaku en Madrid</h3>
            <p className="snctm-body text-sm text-snctm-gray-medium leading-relaxed">
              Para asuntos urgentes o consultas sobre membresías, también puede contactarnos a través de 
              nuestro portal privado para miembros. Todas las comunicaciones son tratadas con la máxima 
              confidencialidad y discreción.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;