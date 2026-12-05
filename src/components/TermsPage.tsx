import React from 'react';
import { LegalLayout } from './LegalLayout';

export const TermsPage: React.FC = () => {
  return (
    <LegalLayout title="Términos y Condiciones" updatedAt="5 de diciembre de 2026">
      <h2>1. Aceptación de los términos</h2>
      <p>
        Al navegar y usar este sitio web (caciquesoftwaredev.agency), aceptas estos Términos y
        Condiciones. Si no estás de acuerdo, te pedimos no usar el sitio.
      </p>

      <h2>2. Descripción del sitio y de los servicios</h2>
      <p>
        Este sitio es la página informativa y comercial de Cacique Software Development, agencia que
        crea software a medida, automatización de procesos, asistentes con inteligencia artificial y
        páginas web para dueños de negocio. El sitio en sí no presta esos servicios directamente;
        sirve para presentar la agencia y recibir solicitudes de contacto.
      </p>

      <h2>3. Formulario de contacto</h2>
      <p>
        El formulario de diagnóstico gratis es una vía de contacto, no una contratación automática de
        servicios. El envío de tus datos a través de WhatsApp o correo no genera ninguna obligación
        contractual hasta que ambas partes acuerden los términos específicos de un proyecto por
        separado.
      </p>

      <h2>4. Propiedad del código y entrega de credenciales</h2>
      <p>
        El cliente es el propietario del proyecto y tiene control absoluto sobre él. Al terminar el
        desarrollo, Cacique entrega al cliente:
      </p>
      <ul>
        <li>El código fuente completo del proyecto.</li>
        <li>Todas las credenciales y accesos necesarios para administrarlo (por ejemplo dominio, hosting, repositorio y paneles).</li>
        <li>La documentación necesaria para operarlo.</li>
      </ul>
      <p>
        El cliente no paga licencias ni mensualidades por usar el software que se le entrega, y puede
        modificarlo, alojarlo en otro proveedor o encargar su mantenimiento a quien prefiera.
      </p>

      <h2>5. Plazos de entrega</h2>
      <p>
        Normalmente entregamos una demo funcional en tres (3) días; puede ser en menos tiempo. Según
        la complejidad del proyecto (por ejemplo, integraciones, automatizaciones o sistemas a
        medida) el plazo puede ser mayor, y lo acordamos con el cliente antes de comenzar. La versión
        final se entrega según el alcance y el plazo acordados para cada proyecto.
      </p>

      <h2>6. Qué incluye una página web</h2>
      <p>El servicio estándar de página web incluye:</p>
      <ul>
        <li>Dominio propio del cliente, por un (1) año.</li>
        <li>Hosting por un (1) año, con certificado SSL.</li>
        <li>Redacción de los textos orientada a SEO.</li>
      </ul>
      <p>
        Los proyectos se publican en el dominio propio del cliente, no en subdominios de plataformas
        de terceros. Pasado el primer año, la renovación del dominio y del hosting corre por cuenta del
        cliente. El precio de cada proyecto se informa y se acuerda por escrito antes de comenzar.
      </p>

      <h2>7. Propiedad intelectual del sitio</h2>
      <p>
        El contenido de este sitio (textos, diseño, logo y código de esta página) es propiedad de
        Cacique Software Development. Esto no afecta a los proyectos desarrollados para clientes, que
        se rigen por la sección 4.
      </p>

      <h2>8. Uso aceptable</h2>
      <p>
        Te comprometes a no usar este sitio para fines ilícitos, ni a intentar vulnerar su
        seguridad, ni a extraer masivamente su contenido sin autorización.
      </p>

      <h2>9. Servicios de terceros</h2>
      <p>
        Este sitio enlaza y depende de servicios de terceros, principalmente WhatsApp (wa.me) y
        clientes de correo electrónico, para que puedas contactarnos. El uso de WhatsApp para
        escribirnos está además sujeto a los términos de servicio propios de WhatsApp/Meta. No
        somos responsables de la disponibilidad, contenido o políticas de esos servicios externos.
      </p>

      <h2>10. Limitación de responsabilidad</h2>
      <p>
        Este sitio se ofrece "tal cual". No garantizamos que esté libre de errores en todo momento.
        Cacique no será responsable por daños indirectos derivados del uso del sitio, más allá de
        lo que exija la ley aplicable.
      </p>

      <h2>11. Independencia de las cláusulas</h2>
      <p>
        Si alguna cláusula de estos Términos se considerara inválida o inaplicable, el resto de los
        Términos seguirá vigente. Estos Términos, junto con la Política de Privacidad, constituyen
        el acuerdo completo entre tú y Cacique respecto al uso de este sitio.
      </p>

      <h2>12. Ley aplicable y resolución de controversias</h2>
      <p>
        Estos términos se rigen por las leyes de la República Bolivariana de Venezuela, sin
        perjuicio de las normas de protección al consumidor que puedan aplicar según tu país de
        residencia si contratas nuestros servicios desde el extranjero. Cualquier controversia
        relacionada con el uso de este sitio (no de un contrato de servicios específico, que tendría
        sus propios términos) se someterá a los tribunales competentes de Venezuela, salvo que la
        ley imperativa de tu país de residencia disponga otra cosa.
      </p>

      <h2>13. Modificaciones</h2>
      <p>
        Podemos actualizar estos Términos y Condiciones en cualquier momento. La fecha de "última
        actualización" al inicio de esta página refleja la versión vigente.
      </p>

      <h2>14. Contacto</h2>
      <p>
        Para cualquier duda sobre estos Términos, escríbenos a{' '}
        <a href="mailto:dejesusgonzalezalvarez@gmail.com">dejesusgonzalezalvarez@gmail.com</a>.
      </p>
    </LegalLayout>
  );
};
