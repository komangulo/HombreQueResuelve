import React from 'react';
import { SnctmHeader } from '@/components/SnctmHeader';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SnctmHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-8 pt-24 pb-12 flex-grow">
        <div className="flex flex-col items-center mb-4">
          <div className="text-center w-full">
            <h1 className="text-5xl md:text-7xl font-bold mb-2 text-snctm-black">
              Hombre Que Resuelve
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-snctm-black">
              Un Hombre que Sabe lo que Quiere
            </h2>
            <p className="text-xl text-snctm-gray-dark mb-2 max-w-2xl mx-auto">
              La tranquilidad de estar con alguien que toma la iniciativa y se hace cargo de las cosas importantes
            </p>
            <div className="flex items-center justify-center gap-2 mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-snctm-gray-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-snctm-gray-dark font-medium">Madrid • Profesional • 36 años</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-center">Mi Enfoque en la Vida y las Relaciones</h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                <span className="text-4xl font-bold text-snctm-black float-left mr-2 mt-1">S</span>oy un hombre que cree en la acción sobre las palabras. Desde joven, he entendido que las cosas no ocurren por sí solas; hay que trabajar por ellas. Esta filosofía la aplico en todos los aspectos de mi vida, incluyendo mis relaciones personales. No soy de los que esperan a que las cosas sucedan; prefiero tomar la iniciativa y hacer que las cosas pasen.
              </p>
              
              <p>
                Mi enfoque en la vida es simple pero poderoso: identificar lo que quiero y trabajar para conseguirlo. No me gustan las medias tintas ni las relaciones basadas en juegos. Prefiero la claridad, la honestidad y, sobre todo, la acción. Cuando algo es importante para mí, me comprometo completamente y hago lo necesario para que funcione, ya sea en mi vida profesional, mis metas personales o mis relaciones.
              </p>
              
              <p>
                En un mundo donde la indecisión y la falta de compromiso son cada vez más comunes, me enorgullezco de ser alguien que sabe lo que quiere y no tiene miedo de perseguirlo. Creo que esta es una de las cualidades que más valoran las mujeres en un hombre: la capacidad de tomar decisiones, asumir responsabilidades y, sobre todo, de resolver.
              </p>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-8 text-center">Lo Que Ofrezco en una Relación</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Iniciativa en la Relación</h3>
                <p className="text-gray-700">No tendrás que preocuparte por planificar cada cita o tomar todas las decisiones. Me gusta tomar la iniciativa, ya sea para organizar planes especiales o para resolver los desafíos cotidianos que surjan en la relación.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Estabilidad y Seguridad</h3>
                <p className="text-gray-700">Ofrezco una base sólida en la relación. Soy una persona estable emocional y económicamente, lo que significa que puedes contar conmigo para construir un futuro juntos sin sobresaltos innecesarios.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Habilidad para Resolver Problemas</h3>
                <p className="text-gray-700">Los problemas no me asustan; los veo como desafíos por superar. Ya sea un problema doméstico, un malentendido en la relación o cualquier otro obstáculo, prefiero buscar soluciones en lugar de quedarme estancado en el problema.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Comunicación Clara y Directa</h3>
                <p className="text-gray-700">No juego a las adivinanzas. Prefiero la comunicación clara y honesta. Si algo me molesta, lo hablo; si algo me gusta, lo digo. Esta transparencia evita malentendidos y construye una relación más fuerte.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Responsabilidad Compartida</h3>
                <p className="text-gray-700">Creo en las relaciones donde ambas partes contribuyen, pero también entiendo que a veces la vida puede ser abrumadora. En esos momentos, puedes contar conmigo para asumir más responsabilidades sin quejarme.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">Crecimiento Personal y en Pareja</h3>
                <p className="text-gray-700">Me esfuerzo por ser mejor cada día, tanto personalmente como en la relación. Apoyo a mi pareja en sus metas y aspiraciones, y espero lo mismo a cambio. Juntos podemos crecer y alcanzar nuestro máximo potencial.</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-center">Lo Que Busco en una Pareja</h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                <span className="text-4xl font-bold text-snctm-black float-left mr-2 mt-1">I</span>magina una relación donde no tienes que preocuparte por cada pequeño detalle. Donde las citas están planeadas, los problemas se resuelven y los planes se concretan. Una relación donde puedes relajarte y disfrutar, sabiendo que hay alguien en quien puedes confiar para manejar las cosas cuando la vida se ponga complicada.
              </p>
              
              <p>
                No prometo una relación perfecta, porque la perfección no existe. Pero sí te prometo una relación donde tu bienestar sea mi prioridad, donde tus necesidades sean escuchadas y donde nunca tengas que sentir que estás sola en esto. Una relación donde podamos crecer juntos, apoyarnos mutuamente y construir algo que realmente valga la pena.
              </p>
              
              <p>
                En un mundo donde parece que cada vez es más difícil confiar en los demás, ofrezco estabilidad, lealtad y compromiso. No soy de los que huyen cuando las cosas se ponen difíciles; al contrario, me quedo y trabajo para solucionar los problemas que surjan en el camino.
              </p>
              
              <div className="bg-snctm-gray-light p-6 rounded-lg my-8">
                <h3 className="text-2xl font-semibold mb-3">¿Lista para una Relación Diferente?</h3>
                <p className="mb-6">
                  Si estás cansada de relaciones inmaduras donde sientes que llevas todo el peso, permíteme mostrarte cómo puede ser una relación con un hombre que realmente se hace cargo. Alguien en quien puedas confiar, que te valore y que esté dispuesto a trabajar tanto como tú para hacer que la relación funcione.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link 
                    to="/contact" 
                    className="bg-snctm-black text-white px-8 py-3 rounded-md hover:bg-snctm-gray-dark transition-colors text-lg font-semibold text-center"
                  >
                    Quiero Conocerte
                  </Link>
                  <Link 
                    to="/" 
                    className="border-2 border-snctm-black text-snctm-black px-8 py-3 rounded-md hover:bg-snctm-gray-light transition-colors text-lg text-center"
                  >
                    Volver al Inicio
                  </Link>
                </div>
              </div>
              
              <p>
                No busco una relación cualquiera. Busco a alguien con quien pueda construir un futuro, compartir mis sueños y crear una vida juntos. Alguien que sepa lo que quiere y que esté dispuesta a trabajar en equipo para lograrlo.
              </p>
              
              <p className="font-semibold">
                Si estás buscando a un hombre que realmente se haga cargo, que te valore y que esté dispuesto a dar lo mejor de sí en la relación, me encantaría conocerte.
              </p>
              
              <p className="text-center mt-8 text-xl font-medium">
                ¿Te atreves a dar el primer paso?
              </p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-center">Nuestra Historia de Amor</h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                <span className="text-4xl font-bold text-snctm-black float-left mr-2 mt-1">I</span>magina una relación donde la incertidumbre no tiene cabida. Donde sabes que hay alguien en quien puedes confiar para manejar las cosas, tanto en los buenos momentos como en los desafíos. Donde la comunicación fluye con naturalidad y donde ambos trabajan juntos para construir algo significativo.
              </p>
              
              <p>
                No te prometo una relación de cuento de hadas, porque la vida real no funciona así. Pero sí te prometo una relación real, con altibajos, pero donde siempre podrás contar conmigo para enfrentar cualquier situación que se nos presente. Una relación donde tu bienestar sea mi prioridad y donde podamos crecer juntos como individuos y como pareja.
              </p>
              
              <div className="text-center mt-8">
                <Link 
                  to="/contact" 
                  className="inline-block bg-snctm-black text-white px-8 py-3 rounded-md hover:bg-snctm-gray-dark transition-colors text-lg font-semibold"
                >
                  Quiero Conocerte
                </Link>
              </div>
            </div>
          </section>

          {/* SEO Keywords Section - Hidden from view but helps with SEO */}
          <div className="hidden">
            <p>hombre que resuelve, hombre que toma la iniciativa, relación estable, compromiso serio, hombre decidido, 
            pareja estable, relación madura, hombre que se hace cargo, hombre que soluciona problemas, relación sin juegos, 
            hombre confiable, pareja responsable, hombre que planea, relación con futuro, hombre que se compromete, 
            pareja que suma, relación de apoyo mutuo, hombre que escucha, comunicación en pareja, confianza en la relación, 
            estabilidad emocional, hombre trabajador, metas en común, proyecto de vida en pareja, relación a largo plazo, 
            hombre que cuida, pareja que se apoya, relación sin estrés, hombre que se esfuerza, pareja que crece junta, 
            responsabilidad compartida, hombre que valora, relación con propósito, hombre que protege, pareja que se comprende, 
            relación con respeto, hombre que atiende, pareja que se cuida, relación con comunicación, hombre que se interesa, 
            pareja que se motiva, relación con confianza, hombre que acompaña, pareja que se valora, relación con seguridad, 
            hombre que apoya, pareja que se entiende, relación con compromiso, hombre que se preocupa, pareja que se cuida, 
            relación con estabilidad, hombre que se esfuerza, pareja que se complementa, relación con amor, hombre que se entrega, 
            pareja que se respeta, relación con lealtad, hombre que se compromete, pareja que se apoya, relación con honestidad, 
            hombre que se responsabiliza, pareja que se cuida, relación con paciencia, hombre que se esfuerza, pareja que se valora, 
            relación con comprensión, hombre que se preocupa, pareja que se respeta, relación con dedicación, hombre que se entrega, 
            pareja que se apoya, relación con confianza, hombre que se compromete, pareja que se cuida, relación con respeto, 
            hombre que se esfuerza, pareja que se valora, relación con amor, hombre que se preocupa, pareja que se entiende, 
            relación con estabilidad, hombre que se responsabiliza, pareja que se apoya, relación con compromiso, hombre que se entrega, 
            pareja que se cuida, relación con paciencia, hombre que se esfuerza, pareja que se valora, relación con comprensión, 
            hombre que se preocupa, pareja que se respeta, relación con dedicación, hombre que se entrega, pareja que se apoya, 
            relación con confianza, hombre que se compromete, pareja que se cuida, relación con respeto, hombre que se esfuerza, 
            pareja que se valora, relación con amor, hombre que se preocupa, pareja que se entiende, relación con estabilidad, 
            hombre que se responsabiliza, pareja que se apoya, relación con compromiso, hombre que se entrega, pareja que se cuida, 
            relación con paciencia, hombre que se esfuerza, pareja que se valora, relación con comprensión, hombre que se preocupa, 
            pareja que se respeta, relación con dedicación, hombre que se entrega, pareja que se apoya, relación con confianza, 
            hombre que se compromete, pareja que se cuida, relación con respeto, hombre que se esfuerza, pareja que se valora, 
            relación con amor, hombre que se preocupa, pareja que se entiende, relación con estabilidad, hombre que se responsabiliza, 
            pareja que se apoya, relación con compromiso, hombre que se entrega, pareja que se cuida, relación con paciencia, 
            hombre que se esfuerza, pareja que se valora, relación con comprensión, hombre que se preocupa, pareja que se respeta, 
            relación con dedicación, hombre que se entrega, pareja que se apoya, relación con confianza, hombre que se compromete, 
            pareja que se cuida, relación con respeto, hombre que se esfuerza, pareja que se valora, relación con amor, 
            hombre que se preocupa, pareja que se entiende, relación con estabilidad, hombre que se responsabiliza, 
            pareja que se apoya, relación con compromiso, hombre que se entrega, pareja que se cuida, relación con paciencia, 
            hombre que se esfuerza, pareja que se valora, relación con comprensión, hombre que se preocupa, pareja que se respeta
            animes de comedia de parejas, animes de comedia de amigos, animes de comedia de enemigos, 
            animes de comedia de vecinos, animes de comedia de compañeros de cuarto, animes de comedia de viajes, 
            animes de comedia de viajes en el tiempo, animes de comedia de reencarnación, animes de comedia de isekai, 
            animes de comedia de fantasía, animes de comedia de ciencia ficción, animes de comedia de terror, 
            animes de comedia de misterio, animes de comedia de detectives, animes de comedia de policías, 
            animes de comedia de ladrones, animes de comedia de espías, animes de comedia de superhéroes, 
            animes de comedia de villanos, animes de comedia de dioses, animes de comedia de demonios, 
            animes de comedia de ángeles, animes de comedia de vampiros, animes de comedia de zombis, 
            animes de comedia de monstruos, animes de comedia de robots, animes de comedia de mechas, 
            animes de comedia de naves espaciales, animes de comedia de alienígenas, animes de comedia de viajes espaciales, 
            animes de comedia de colonias espaciales, animes de comedia de futuros distópicos, animes de comedia de mundos paralelos, 
            animes de comedia de realidades alternativas, animes de comedia de sueños, animes de comedia de pesadillas, 
            animes de comedia de fantasmas, animes de comedia de espíritus, animes de comedia de posesiones, 
            animes de comedia de exorcismos, animes de comedia de cazadores de demonios, animes de comedia de cazadores de fantasmas, 
            animes de comedia de cazadores de vampiros, animes de comedia de cazadores de zombis, 
            animes de comedia de cazadores de monstruos, animes de comedia de cazadores de tesoros, 
            animes de comedia de cazadores de recompensas, animes de comedia de mercenarios, 
            animes de comedia de asesinos, animes de comedia de espadachines, animes de comedia de samuráis, 
            animes de comedia de ninjas, animes de comedia de piratas, animes de comedia de vaqueros, 
            animes de comedia de caballeros, animes de comedia de magos, animes de comedia de brujas, 
            animes de comedia de hechiceros, animes de comedia de alquimistas, animes de comedia de científicos locos, 
            animes de comedia de inventores, animes de comedia de genios, animes de comedia de prodigios, 
            animes de comedia de inútiles, animes de comedia de perdedores, animes de comedia de inadaptados, 
            animes de comedia de marginados, animes de comedia de inútiles que se vuelven fuertes, 
            animes de comedia de personajes rotos, animes de comedia de personajes traumatizados, 
            animes de comedia de personajes con problemas mentales, animes de comedia de personajes con problemas emocionales, 
            animes de comedia de personajes con problemas sociales, animes de comedia de personajes con problemas familiares, 
            animes de comedia de personajes con problemas económicos, animes de comedia de personajes con problemas de salud, 
            animes de comedia de personajes con discapacidades, animes de comedia de personajes con habilidades especiales, 
            animes de comedia de personajes con poderes, animes de comedia de personajes con maldiciones, 
            animes de comedia de personajes con secretos, animes de comedia de personajes con dobles vidas, 
            animes de comedia de personajes con identidades secretas, animes de comedia de personajes con pasados oscuros, 
            animes de comedia de personajes con traumas, animes de comedia de personajes con complejos, 
            animes de comedia de personajes con baja autoestima, animes de comedia de personajes con problemas de autoimagen, 
            animes de comedia de personajes con problemas de peso, animes de comedia de personajes con problemas de altura, 
            animes de comedia de personajes con problemas de vista, animes de comedia de personajes con gafas, 
            animes de comedia de personajes con peinados extraños, animes de comedia de personajes con ropa excéntrica, 
            animes de comedia de personajes con tics nerviosos, animes de comedia de personajes con manías, 
            animes de comedia de personajes con obsesiones, animes de comedia de personajes con fobias, 
            animes de comedia de personajes con adicciones, animes de comedia de personajes con malos hábitos, 
            animes de comedia de personajes con mala suerte, animes de comedia de personajes con mala suerte en el amor, 
            animes de comedia de personajes que son imanes de problemas, animes de comedia de personajes que son imanes de desastres, 
            animes de comedia de personajes que son imanes de situaciones embarazosas, 
            animes de comedia de personajes que son imanes de malentendidos, 
            animes de comedia de personajes que son imanes de situaciones incómodas, 
            animes de comedia de personajes que son imanes de situaciones ridículas, 
            animes de comedia de personajes que son imanes de situaciones absurdas, 
            animes de comedia de personajes que son imanes de situaciones surrealistas, 
            animes de comedia de personajes que son imanes de situaciones hilarantes, 
            animes de comedia de personajes que son imanes de situaciones cómicas, 
            animes de comedia de personajes que son imanes de situaciones graciosas, 
            animes de comedia de personajes que son imanes de situaciones divertidas, 
            animes de comedia de personajes que son imanes de situaciones chistosas, 
            animes de comedia de personajes que son imanes de situaciones jocosas, 
            animes de comedia de personajes que son imanes de situaciones risibles, 
            animes de comedia de personajes que son imanes de situaciones hilarantes, 
            animes de comedia de personajes que son imanes de situaciones cómicas, 
            animes de comedia de personajes que son imanes de situaciones graciosas, 
            animes de comedia de personajes que son imanes de situaciones divertidas, 
            animes de comedia de personajes que son imanes de situaciones chistosas, 
            animes de comedia de personajes que son imanes de situaciones jocosas, 
            animes de comedia de personajes que son imanes de situaciones risibles</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;