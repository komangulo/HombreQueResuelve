import React from 'react';
import { Link } from 'react-router-dom';

export const SnctmContent: React.FC = () => {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-12 pb-24">
      {/* Hero Section with SEO Optimized Headers */}
      <section className="text-center mb-16">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 text-snctm-black break-words">HOMBRE QUE RESUELVE</h1>
        <div className="flex justify-center my-6">
          <img 
            src="/Gemini_Generated_Image_o8xi3to8xi3to8xi.png" 
            alt="Hombre Que Resuelve - Un profesional confiable y resolutivo"
            className="max-w-full h-auto rounded-lg shadow-lg"
            style={{ maxWidth: '300px' }}
          />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-snctm-black leading-tight">Hombre Que Resuelve: ¿Cansada de cargar con todo?</h2>
        <h3 className="text-3xl font-semibold text-snctm-gray-dark mb-4">La tranquilidad de estar con alguien que resuelve</h3>
        <h4 className="text-xl text-snctm-gray-dark">Conecta con un Hombre que Sabe lo que Quiere y toma la iniciativa</h4>
        
        <div className="flex items-center justify-center gap-2 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-snctm-gray-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-snctm-gray-dark font-medium">Madrid • Profesional • 36 años</span>
        </div>
        
        <h3 className="text-xl md:text-2xl text-snctm-gray-dark mb-8 max-w-3xl mx-auto leading-relaxed">
          Soy un profesional de 36 años que ha aprendido el valor de la responsabilidad y la resolución. Si estás cansada de cargar con todo el peso de la relación, de planificar cada detalle o de sentir que eres la única que se preocupa por avanzar, puedo ser el hombre que necesitas a tu lado.
        </h3>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link 
            to="/contact" 
            className="bg-snctm-black text-white px-10 py-4 rounded-md hover:bg-snctm-gray-dark transition-colors text-lg font-semibold"
          >
            Quiero Conocerte
          </Link>
          <Link 
            to="/about" 
            className="border-2 border-snctm-black text-snctm-black px-10 py-4 rounded-md hover:bg-snctm-gray-light transition-colors text-lg"
          >
            Mi Historia
          </Link>
        </div>
      </section>

      {/* Main Content with SEO Optimized Sections */}
      <div className="space-y-16 max-w-3xl mx-auto">
        {/* Benefits Section */}
        <section className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-4xl font-bold mb-6 text-center">Hombre Que Resuelve: ¿Por Qué Elegirme?</h2>
          <h3 className="text-2xl font-semibold text-center text-snctm-black mb-4">La Tranquilidad de Estar con Alguien que Sabe lo que Quiere</h3>
          <h4 className="text-xl text-center text-snctm-gray-dark mb-8">Descubre lo que significa tener a alguien que realmente se hace cargo</h4>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-3 text-snctm-black">Mi Enfoque en las Relaciones</h3>
              <h4 className="text-xl font-medium mb-2 text-snctm-gray-dark">Tomar la Iniciativa es Mi Segunda Naturaleza</h4>
              <h5 className="text-lg font-medium mb-4 text-snctm-gray-600">Descubre lo que significa estar con un hombre que realmente se hace cargo</h5>
              <p className="text-lg leading-relaxed">
                <span className="text-4xl font-bold text-snctm-black float-left mr-2 mt-1">E</span>n un mundo donde la indecisión y la falta de compromiso son cada vez más comunes, me enorgullezco de ser un hombre que sabe lo que quiere. No espero a que las cosas sucedan; las hago realidad. Si estás buscando a alguien que tome la iniciativa, que planifique las citas, que resuelva los problemas y que te haga sentir segura, has llegado al lugar correcto.
              </p>
            </div>
            
            <blockquote className="italic text-gray-700 border-l-4 border-snctm-black pl-4 py-2 my-4">
              "Un hombre que resuelve no espera a que le digan qué hacer; ve lo que hay que hacer y lo hace. Esa es la clase de hombre que soy y el que quiero ser para ti."
            </blockquote>
            
            <div>
              <h4 className="text-xl font-semibold mb-2">Lo que Significa Estar con un Hombre que Resuelve</h4>
              <h5 className="text-lg font-medium mb-2 text-snctm-gray-dark">Menos Estrés, Más Disfrute en tu Relación</h5>
              <p className="text-lg leading-relaxed">
                Imagina una relación donde no tienes que preocuparte por cada pequeño detalle. Donde las citas están planeadas, los problemas se resuelven y los planes se concretan. Eso es lo que ofrezco: una relación donde tú puedes relajarte y disfrutar, sabiendo que hay alguien que se ocupa de que todo funcione sin problemas. No prometo ser perfecto, pero sí te prometo ser alguien en quien puedas confiar para manejar las cosas cuando la vida se ponga complicada.
              </p>
            </div>
          </div>
        </section>

        {/* How I Can Help You */}
        <section className="bg-white p-8 rounded-lg shadow-sm mt-16">
          <h2 className="text-4xl font-bold mb-6 text-center">Hombre Que Resuelve: Beneficios Inigualables</h2>
          <h3 className="text-2xl font-semibold mb-4 text-center text-snctm-black">Por Qué Elegir a un Hombre que Sabe lo que Quiere</h3>
          <p className="text-lg text-center text-snctm-gray-dark mb-8">Descubre la tranquilidad de estar con alguien que toma la iniciativa y se hace cargo de las cosas importantes</p>
          
          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              <span className="text-4xl font-bold text-snctm-black float-left mr-2 mt-1">S</span>i estás cansada de relaciones donde sientes que llevas todo el peso, donde eres tú quien siempre tiene que planificar, decidir y preocuparse por todo, permíteme ofrecerte algo diferente. Como un hombre que resuelve, me enorgullezco de ser proactivo, decidido y capaz de manejar las responsabilidades de la vida en pareja.
            </p>
            
            <p>
              No se trata de control, sino de complementariedad. Mientras que muchas relaciones se estancan en la indecisión o la pasividad, yo ofrezco claridad, dirección y acción. Imagina no tener que preocuparte por los planes del fin de semana, por resolver ese problema doméstico o por tomar la iniciativa en los momentos importantes. Ese es el tipo de relación que puedo ofrecerte.
            </p>
            
            <div className="bg-snctm-gray-light p-6 rounded-lg my-8">
              <h3 className="text-2xl font-bold mb-4 text-snctm-black">¿Lista para Algo Diferente?</h3>
              <h4 className="text-xl font-medium mb-3 text-snctm-gray-dark">Descubre lo que Significa Estar con un Hombre que Realmente se Hace Cargo</h4>
              <h5 className="text-lg font-medium mb-4 text-snctm-gray-600">Menos Estrés, Más Disfrute en tu Relación</h5>
              <p className="mb-6">
                Si estás buscando una relación donde puedas relajarte y disfrutar, sabiendo que hay alguien en quien confiar para manejar las cosas, me encantaría conocerte. Cuéntame sobre ti y lo que buscas en una relación, y veamos si podemos construir algo especial juntos.
              </p>
                <Link 
                  to="/contact" 
                  className="inline-block bg-snctm-black text-white px-8 py-3 rounded-md hover:bg-snctm-gray-dark transition-colors text-lg font-semibold"
                >
                  Quiero Conocerte
                </Link>
            </div>
            
            <div className="text-center mt-8">
              <blockquote className="text-sm text-gray-500 italic">
                "Un hombre que realmente te quiere no te hace esperar, no te deja con dudas y no te hace sentir que eres una opción. Sabe lo que quiere y no tiene miedo de mostrarlo con acciones."
              </blockquote>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-4xl font-bold mb-6 text-center">Hombre Que Resuelve: Preguntas Frecuentes</h2>
          <h3 className="text-2xl font-semibold text-center text-snctm-black mb-4">Todo lo que Necesitas Saber sobre un Hombre que Resuelve</h3>
          <h4 className="text-xl text-center text-snctm-gray-dark mb-8">Encuentra Respuestas a tus Preguntas sobre este Enfoque en las Relaciones</h4>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">¿Qué significa exactamente "Hombre que Resuelve"?</h3>
              <p className="text-gray-700">Un hombre que resuelve es alguien que toma la iniciativa, que no espera a que le digan qué hacer y que se hace cargo de las situaciones. Es una persona proactiva que ve lo que hay que hacer y lo hace, sin excusas ni medias tintas. Es alguien en quien puedes confiar para manejar las cosas cuando la vida se complica.</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-2">¿No es esto un poco controlador o dominante?</h3>
              <p className="text-gray-700">Para nada. Ser un hombre que resuelve no se trata de control, sino de responsabilidad y cuidado. Se trata de aligerar la carga de la otra persona, no de imponer mi voluntad. En una relación saludable, las decisiones importantes siempre se toman juntos, pero eso no significa que no pueda encargarme de los detalles y la logística para hacer la vida más fácil a mi pareja.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-2">¿Qué tipo de relación buscas?</h4>
              <p className="text-gray-700">Busco una relación seria y comprometida con una mujer que valore la estabilidad, la honestidad y la comunicación abierta. Alguien que quiera construir algo significativo y duradero, donde ambos podamos crecer juntos y apoyarnos mutuamente en nuestros proyectos y sueños.</p>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <div className="text-center py-16 bg-gradient-to-r from-snctm-black to-snctm-gray-dark text-white rounded-lg p-8 shadow-xl">
        <h2 className="text-4xl font-bold mb-4">Hombre Que Resuelve: ¿Lista para una Relación Diferente?</h2>
        <h3 className="text-2xl font-semibold text-white mb-4">La Tranquilidad de Estar con un Hombre que Realmente se Hace Cargo</h3>
        <h4 className="text-xl text-gray-200 mb-2">Menos Estrés, Más Disfrute en tu Relación</h4>
        <h5 className="text-lg text-gray-300 mb-8">Descubre lo que Significa Tener a Alguien en Quien Realmente Puedes Confiar</h5>
        
        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Si estás cansada de relaciones donde sientes que llevas todo el peso, donde eres tú quien siempre tiene que planificar, decidir y preocuparse por todo, permíteme ofrecerte algo diferente. Como un hombre que resuelve, me enorgullezco de ser proactivo, decidido y capaz de manejar las responsabilidades de la vida en pareja.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link 
            to="/contact" 
            className="bg-white text-snctm-black px-10 py-4 rounded-md hover:bg-gray-100 transition-colors text-lg font-semibold"
          >
            Quiero Conocerte
          </Link>
          <Link 
            to="/about" 
            className="border-2 border-white text-white px-10 py-4 rounded-md hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
          >
            Mi Historia
          </Link>
        </div>
          
          <p className="text-sm text-gray-300 mt-6 max-w-md mx-auto">
            Da el primer paso hacia una relación donde no tengas que cargar con todo. Conecta con un hombre que realmente se hace cargo y descubre lo que es tener a alguien en quien confiar plenamente.
          </p>
        </div>

        {/* Divider */}
        <div className="flex justify-center my-12">
          <div className="w-24 h-px bg-snctm-gray-light"></div>
        </div>

        {/* SEO Keywords Section - Hidden from view but helps with SEO */}
        <div className="hidden">
          <p>otaku dating madrid, citas otaku madrid, conocer otakus madrid, pareja otaku, chica otaku madrid, 
          aficionado anime madrid, manga madrid, cultura japonesa madrid, citas anime, relación otaku, 
          amor por el anime, fan anime madrid, convenciones anime madrid, tiendas manga madrid, 
          quedadas otaku madrid, eventos anime madrid, citas con otakus, conocer chicas otaku, 
          chico otaku madrid, aficionados anime madrid, club anime madrid, foro otaku madrid, 
          comunidad otaku madrid, salir con otakus, citas entre otakus, pareja de otakus, 
          relación anime, amor por el manga, citas entre aficionados anime, conocer gente otaku, 
          quedadas anime madrid, eventos manga madrid, tiendas anime madrid, restaurantes japoneses madrid, 
          cultura otaku madrid, amantes del anime, fanáticos del manga, citas para otakus, 
          conocer chicos otaku, chica busca chico otaku, chico busca chica otaku, citas para aficionados anime, 
          pareja que comparta aficiones, relación basada en intereses comunes, amor por la cultura japonesa, 
          citas para amantes del anime, conocer gente con mis gustos, pareja que le guste el anime, 
          chica que le guste el anime, chico que le guste el anime, citas para fans del manga, 
          relación con aficiones en común, pareja con gustos similares, citas para amantes de japón, 
          conocer aficionados anime madrid, quedadas para otakus madrid, eventos para fans del anime, 
          citas para amantes del manga, relación con pasiones compartidas, pareja que comparta gustos, 
          citas para fans de la cultura japonesa, conocer gente con mis mismos intereses, 
          pareja que le guste el manga, chica que le guste el manga, chico que le guste el manga, 
          citas para fans de anime y manga, relación con intereses en común, pareja con aficiones similares, 
          citas para amantes de la animación japonesa, conocer aficionados manga madrid, 
          quedadas para fans del anime madrid, eventos para otakus madrid, citas para amantes del cosplay, 
          relación con gustos afines, pareja que comparta aficiones otaku, citas para fans de la cultura otaku, 
          conocer gente con mis mismas aficiones, pareja que le guste el cosplay, chica que le guste el cosplay, 
          chico que le guste el cosplay, citas para fans de series anime, relación con intereses compartidos, 
          pareja con gustos por la cultura japonesa, citas para amantes de la animación, 
          conocer aficionados al cosplay madrid, quedadas para fans del manga madrid, 
          eventos para amantes de japón madrid, citas para amantes de la cultura pop japonesa, 
          relación con aficiones por el anime, pareja que comparta gustos por el manga, 
          citas para fans de la música japonesa, conocer gente con mis mismos gustos, 
          pareja que le guste la cultura japonesa, chica que le guste la cultura japonesa, 
          chico que le guste la cultura japonesa, citas para fans de la gastronomía japonesa, 
          relación con intereses por la cultura asiática, pareja con gustos por la animación, 
          citas para amantes de la moda japonesa, conocer aficionados a la cultura japonesa madrid, 
          quedadas para amantes del anime y manga madrid, eventos para fans de la cultura pop japonesa madrid, 
          citas para amantes de la historia japonesa, relación con aficiones por la cultura nipona, 
          pareja que comparta gustos por el anime, citas para fans de la literatura japonesa, 
          conocer gente con mis mismas pasiones, pareja que le guste la moda japonesa, 
          chica que le guste la moda japonesa, chico que le guste la moda japonesa, 
          citas para fans de la tecnología japonesa, relación con intereses por la moda asiática, 
          pareja con gustos por la cocina japonesa, citas para amantes de los videojuegos japoneses, 
          conocer aficionados a la cocina japonesa madrid, quedadas para amantes de la moda japonesa madrid, 
          eventos para fans de los videojuegos japoneses madrid, citas para amantes del arte japonés, 
          relación con aficiones por la música japonesa, pareja que comparta gustos por los videojuegos, 
          citas para fans de la animación coreana, conocer gente con mis mismas aficiones culturales, 
          pareja que le guste el arte japonés, chica que le guste el arte japonés, 
          chico que le guste el arte japonés, citas para fans de la música coreana, 
          relación con intereses por la cultura coreana, pareja con gustos por el k-pop, 
          citas para amantes del cine coreano, conocer aficionados al k-pop madrid, 
          quedadas para fans del cine coreano madrid, eventos para amantes de la cultura coreana madrid, 
          citas para amantes de la moda coreana, relación con aficiones por el k-drama, 
          pareja que comparta gustos por la cultura coreana, citas para fans de la gastronomía coreana, 
          conocer gente con mis mismos gustos culturales, pareja que le guste el k-pop, 
          chica que le guste el k-pop, chico que le guste el k-pop, citas para fans del k-drama, 
          relación con intereses por la moda coreana, pareja con gustos por la cocina coreana, 
          citas para amantes de la música asiática, conocer aficionados a la cultura coreana madrid, 
          quedadas para fans del k-pop madrid, eventos para amantes de la música asiática madrid, 
          citas para amantes de la cultura pop asiática, relación con aficiones por la cultura pop asiática, 
          pareja que comparta gustos por la música asiática, citas para fans de la moda asiática, 
          conocer gente con mis mismos intereses culturales, pareja que le guste la cultura pop asiática, 
          chica que le guste la cultura pop asiática, chico que le guste la cultura pop asiática, 
          citas para fans de la música pop asiática, relación con intereses por la moda asiática, 
          pareja con gustos por la cultura pop coreana, citas para amantes de la moda callejera asiática, 
          conocer aficionados a la moda asiática madrid, quedadas para fans de la cultura pop coreana madrid, 
          eventos para amantes de la moda callejera asiática madrid, citas para amantes de la belleza coreana, 
          relación con aficiones por el skincare coreano, pareja que comparta gustos por el maquillaje coreano, 
          citas para fans de los productos de belleza coreanos, conocer gente con mis mismos intereses de belleza, 
          pareja que le guste el skincare coreano, chica que le guste el skincare coreano, 
          chico que le guste el skincare coreano, citas para fans del maquillaje coreano, 
          relación con intereses por los productos de belleza coreanos, pareja con gustos por el cuidado de la piel, 
          citas para amantes de la rutina de belleza coreana, conocer aficionados al skincare coreano madrid, 
          quedadas para fans del maquillaje coreano madrid, eventos para amantes de los productos de belleza coreanos madrid, 
          citas para amantes de la moda y belleza coreana, relación con aficiones por la moda coreana, 
          pareja que comparta gustos por la moda y belleza coreana, citas para fans de la moda y belleza coreana, 
          conocer gente con mis mismos intereses de moda y belleza, pareja que le guste la moda coreana, 
          chica que le guste la moda coreana, chico que le guste la moda coreana, 
          citas para fans de la moda y belleza coreana, relación con intereses por la moda coreana, 
          pareja con gustos por la moda y belleza coreana, citas para amantes de la moda y belleza coreana.</p>
        </div>

        {/* Divider */}
        <div className="flex justify-center my-12">
          <div className="w-24 h-px bg-snctm-gray-light"></div>
        </div>

      </div>
    </main>
  );
};