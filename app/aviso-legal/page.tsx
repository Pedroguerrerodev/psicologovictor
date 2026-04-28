import type { Metadata } from "next"
import Link from "next/link"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Aviso Legal · Víctor Domingo Mayo",
  description:
    "Aviso legal, política de privacidad y uso de cookies del portal de Víctor Domingo Mayo, psicólogo general sanitario.",
}

type Section = {
  id: string
  title: string
  content: { sub?: string; text: string | string[] }[]
}

const SECTIONS: Section[] = [
  {
    id: "informacion-y-aceptacion",
    title: "1. Información legal y aceptación",
    content: [
      {
        text: [
          "Las presentes disposiciones regulan el uso del servicio del portal de Internet (en adelante, el ‘Portal’) que Víctor Domingo Mayo (en adelante, VICTOR DOMINGO PSICÓLOGO) pone a disposición de los usuarios de Internet.",
          "VICTOR DOMINGO PSICÓLOGO, con NIF 78973647L, colegiado nº AO13492 en el Colegio Oficial de Psicólogos de Andalucía Oriental, presta sus servicios de forma exclusivamente online, no existiendo atención presencial en una ubicación física. Su dirección de contacto es el correo electrónico: info@victordomingomayo.com. El acceso a la página web es gratuito salvo en lo relativo al coste de la conexión a través de la red de telecomunicaciones suministrada por el proveedor de acceso contratado por los usuarios. Determinados servicios son exclusivos para nuestros clientes y su acceso se encuentra restringido.",
          "La utilización del Portal atribuye la condición de usuario del Portal (en adelante, el ‘Usuario’) e implica la aceptación de todas las condiciones incluidas en este Aviso Legal. La prestación del servicio del Portal tiene una duración limitada al momento en el que el Usuario se encuentre conectado al Portal o a alguno de los servicios que a través del mismo se facilitan. Por tanto, el Usuario debe leer atentamente el presente Aviso Legal en cada una de las ocasiones en que se proponga utilizar el Portal, ya que éste y sus condiciones de uso recogidas en el presente Aviso Legal pueden sufrir modificaciones.",
          "Algunos servicios del Portal accesibles para los usuarios de Internet o exclusivos para los clientes de VICTOR DOMINGO PSICÓLOGO, pueden estar sometidos a condiciones particulares, reglamentos e instrucciones que, en su caso, sustituyen, completan y/o modifican el presente Aviso Legal y que deberán ser aceptadas por el Usuario antes de iniciarse la prestación del servicio correspondiente.",
        ],
      },
    ],
  },
  {
    id: "propiedad-intelectual",
    title: "2. Propiedad intelectual e industrial",
    content: [
      {
        text: [
          "Todos los contenidos del Portal, entendiendo por estos a título meramente enunciativo los textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente (en adelante, los ‘Contenidos’), son propiedad intelectual de VICTOR DOMINGO PSICÓLOGO o de terceros, sin que puedan entenderse cedidos al Usuario ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de propiedad intelectual sobre los mismos, salvo aquellos que resulten estrictamente necesarios para el uso del Portal.",
          "Las marcas, nombres comerciales o signos distintivos son titularidad de VICTOR DOMINGO PSICÓLOGO o terceros, sin que pueda entenderse que el acceso al Portal atribuya ningún derecho sobre las citadas marcas, nombres comerciales y/o signos distintivos.",
        ],
      },
    ],
  },
  {
    id: "condiciones-uso",
    title: "3. Condiciones de uso del portal",
    content: [
      {
        sub: "3.1 General",
        text: [
          "El Usuario se obliga a hacer un uso correcto del Portal de conformidad con la Ley y el presente Aviso Legal. El Usuario responderá frente a VICTOR DOMINGO PSICÓLOGO o frente a terceros, de cualesquiera daños y perjuicios que pudieran causarse como consecuencia del incumplimiento de dicha obligación.",
          "Queda expresamente prohibido el uso del Portal con fines lesivos de bienes o intereses de VICTOR DOMINGO PSICÓLOGO o de terceros o que de cualquier otra forma sobrecarguen, dañen o inutilicen las redes, servidores y demás equipos informáticos (hardware) o productos y aplicaciones informáticas (software) de VICTOR DOMINGO PSICÓLOGO o de terceros.",
        ],
      },
      {
        sub: "3.2 Contenidos",
        text: [
          "El Usuario se compromete a utilizar los Contenidos de conformidad con la Ley y el presente Aviso Legal, así como con las demás condiciones, reglamentos e instrucciones que en su caso pudieran ser de aplicación.",
          "Con carácter meramente enunciativo, el Usuario deberá abstenerse de: reproducir, copiar, distribuir, poner a disposición, comunicar públicamente, transformar o modificar los Contenidos salvo en los casos autorizados por ley o expresamente consentidos; reproducir o copiar para uso privado los Contenidos considerados Software o Base de Datos; y extraer y/o reutilizar la totalidad o una parte sustancial de los Contenidos integrantes del Portal.",
        ],
      },
      {
        sub: "3.3 Formularios de recogida de datos",
        text: [
          "Sin perjuicio de lo dispuesto en la cláusula 5 del presente Aviso Legal, así como en las políticas de privacidad accesibles desde el Portal, la utilización de ciertos servicios o solicitudes están condicionadas a la previa cumplimentación del correspondiente registro de Usuario.",
          "Toda la información que facilite el Usuario a través de los formularios del Portal deberá ser veraz. El Usuario garantiza la autenticidad de todos los datos que comunique y mantendrá la información facilitada perfectamente actualizada, siendo el único responsable de las manifestaciones falsas o inexactas que realice y de los perjuicios que cause.",
        ],
      },
      {
        sub: "3.4 Introducción de enlaces al Portal",
        text: [
          "El usuario que quiera introducir enlaces desde sus propias páginas web al Portal deberá cumplir con las siguientes condiciones: el enlace únicamente vinculará con la home page o página principal del Portal pero no podrá reproducirla; queda prohibido establecer frames o marcos que envuelvan al Portal; no se realizarán manifestaciones falsas, inexactas o incorrectas sobre VICTOR DOMINGO PSICÓLOGO; en ningún caso se expresará que VICTOR DOMINGO PSICÓLOGO ha prestado su consentimiento, patrocina, colabora, verifica o supervisa los servicios del remitente; y la página que establezca el enlace deberá cumplir fielmente con la ley y no podrá disponer o enlazar con contenidos ilícitos, nocivos o contrarios a la moral.",
        ],
      },
    ],
  },
  {
    id: "exclusion-responsabilidad",
    title: "4. Exclusión de responsabilidad",
    content: [
      {
        sub: "4.1 De la información",
        text: [
          "El acceso al Portal no implica la obligación de comprobar la veracidad, exactitud, adecuación, idoneidad, exhaustividad y actualidad de la información suministrada. Los contenidos son de carácter general y no constituyen, en modo alguno, la prestación de un servicio de asesoramiento legal o de ningún tipo.",
          "VICTOR DOMINGO PSICÓLOGO no se responsabiliza de las decisiones tomadas a partir de la información suministrada en el Portal ni de los daños y perjuicios producidos en el Usuario o terceros con motivo de actuaciones que tengan como único fundamento la información obtenida en el Portal.",
        ],
      },
      {
        sub: "4.2 De la calidad del servicio",
        text: "El acceso al Portal no implica la obligación de controlar la ausencia de virus, gusanos o cualquier otro elemento informático dañino. Corresponde al Usuario la disponibilidad de herramientas adecuadas para la detección y desinfección de programas informáticos dañinos.",
      },
      {
        sub: "4.3 De la disponibilidad del servicio",
        text: "El acceso al Portal requiere de servicios y suministros de terceros, incluidos el transporte a través de redes de telecomunicaciones cuya fiabilidad, calidad, continuidad y funcionamiento no corresponde a VICTOR DOMINGO PSICÓLOGO. Por consiguiente, los servicios pueden ser suspendidos, cancelados o resultar inaccesibles.",
      },
      {
        sub: "4.4 De los contenidos y servicios enlazados",
        text: "El servicio incluye dispositivos técnicos de enlace, directorios e instrumentos de búsqueda que permiten al Usuario acceder a otras páginas y portales de Internet. VICTOR DOMINGO PSICÓLOGO actúa como prestador de servicios de intermediación de conformidad con el artículo 17 de la LSSI y solo será responsable de los contenidos y servicios suministrados en los Sitios Enlazados en la medida en que tenga conocimiento efectivo de la ilicitud y no haya desactivado el enlace con la diligencia debida.",
      },
    ],
  },
  {
    id: "privacidad",
    title: "5. Protección de datos personales",
    content: [
      {
        text: [
          "Los datos recabados a través de los formularios del Portal serán incorporados a un fichero automatizado de datos de carácter personal del que es responsable VICTOR DOMINGO PSICÓLOGO. Esta entidad tratará los datos de forma confidencial y con la finalidad recogida en los ficheros dados de alta. Asimismo, se cancelarán, borrarán y/o bloquearán los datos cuando resulten inexactos, incompletos o hayan dejado de ser necesarios.",
          "Pulsando el botón de ‘enviar’ del correspondiente formulario, el Usuario consiente a VICTOR DOMINGO PSICÓLOGO el envío de información por correo electrónico o por cualquier otro medio. El Usuario podrá oponerse al envío enviando una solicitud expresa, junto con copia de su DNI, al correo info@victordomingomayo.com.",
          "Los datos serán tratados de conformidad con el Reglamento (UE) 2016/679 (RGPD), la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales, y demás normativa aplicable. El Usuario podrá ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad enviando solicitud expresa junto con copia de su documento de identidad al correo info@victordomingomayo.com.",
          "Los datos personales se conservarán únicamente durante el tiempo necesario para cumplir con la finalidad para la que fueron recabados y, en su caso, durante los plazos legalmente exigidos. La seguridad técnica en un medio como Internet no es inexpugnable y pueden existir filtraciones por actuaciones dolosas de terceros.",
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: "5.1 Política de cookies",
    content: [
      {
        text: [
          "VICTOR DOMINGO PSICÓLOGO podrá utilizar cookies durante la prestación del servicio del Portal. Las cookies son procedimientos automáticos de recogida de información relativa a las preferencias determinadas por un usuario durante su visita.",
          "El Usuario tiene la posibilidad de configurar su navegador de manera que se impida la creación de archivos cookie o se advierta del momento en que esto ocurre. El Portal es accesible sin necesidad de que estén activadas las opciones referentes a cookies, si bien pueden impedir el correcto funcionamiento de mecanismos de seguridad para servicios exclusivos.",
          "El servidor que transmite y activa los procedimientos automáticos de recogida tiene un plazo de validez de 12 meses, transcurridos los cuales son automáticamente borrados los archivos cookie.",
        ],
      },
    ],
  },
  {
    id: "comunicacion-actividades",
    title: "6. Comunicación de actividades de carácter ilícito",
    content: [
      {
        text: [
          "En el caso de que el Usuario tuviera conocimiento de que los Sitios Enlazados remiten a páginas cuyos contenidos o servicios son ilícitos, nocivos, denigrantes, violentos o contrarios a la moral, podrá ponerse en contacto con VICTOR DOMINGO PSICÓLOGO indicando: datos personales del comunicante (nombre, dirección, número de teléfono y dirección de correo electrónico); descripción de los hechos que revelan el carácter ilícito o inadecuado del Sitio Enlazado; en el supuesto de violación de derechos como propiedad intelectual e industrial, los datos personales del titular del derecho infringido; y declaración expresa de que la información contenida en la reclamación es exacta.",
          "La recepción por parte de VICTOR DOMINGO PSICÓLOGO de la comunicación prevista en esta cláusula no supondrá, según lo dispuesto en la LSSI, el conocimiento efectivo de las actividades y/o contenidos indicados por el comunicante.",
        ],
      },
    ],
  },
  {
    id: "legislacion",
    title: "7. Legislación",
    content: [
      {
        text: "El presente Aviso Legal se rige en todos y cada uno de sus extremos por la ley española.",
      },
    ],
  },
]

export default function AvisoLegalPage() {
  return (
    <>
      <SiteNavbar />
      <main className="bg-background pb-24 pt-32 md:pb-32 md:pt-40">
        <article className="mx-auto max-w-[1400px] px-5 md:px-10">
          {/* Header */}
          <header className="grid grid-cols-12 gap-x-6 gap-y-6 border-b border-foreground/15 pb-10 md:gap-x-10 md:pb-16">
            <div className="col-span-12 md:col-span-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                (Documento legal)
              </p>
              <h1 className="mt-4 text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl">
                Aviso <em className="italic text-primary">Legal</em>.
              </h1>
              <p className="mt-6 max-w-xl text-pretty leading-relaxed text-foreground/70">
                Información legal, condiciones de uso, política de privacidad y cookies del
                portal de Víctor Domingo Mayo, psicólogo general sanitario.
              </p>
            </div>
            <div className="col-span-12 md:col-span-4 md:pt-12">
              <dl className="grid grid-cols-2 gap-y-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <dt>Última actualización</dt>
                <dd className="text-foreground">28 / 04 / 2026</dd>
                <dt>Responsable</dt>
                <dd className="text-foreground">Víctor Domingo Mayo</dd>
                <dt>NIF</dt>
                <dd className="text-foreground">78973647L</dd>
                <dt>Colegiado</dt>
                <dd className="text-foreground">AO13492 (COP-AO)</dd>
                <dt>Modalidad</dt>
                <dd className="text-foreground">Online</dd>
              </dl>
            </div>
          </header>

          {/* Body grid: TOC + content */}
          <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20 md:gap-x-10">
            {/* TOC */}
            <aside className="col-span-12 md:sticky md:top-32 md:col-span-3 md:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Índice
              </p>
              <nav aria-label="Índice del aviso legal" className="mt-5">
                <ol className="space-y-2 border-l border-foreground/15 pl-4">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block py-1 text-sm leading-snug text-foreground/70 transition-colors hover:text-primary"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60 transition-colors hover:text-foreground"
              >
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Volver al inicio
              </Link>
            </aside>

            {/* Content */}
            <div className="col-span-12 md:col-span-9">
              {SECTIONS.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-32 border-b border-foreground/10 py-10 first:pt-0 last:border-b-0 md:py-12"
                >
                  <h2 className="font-serif text-2xl font-light leading-tight text-foreground md:text-3xl">
                    {s.title}
                  </h2>
                  <div className="mt-6 space-y-6 text-[15px] leading-relaxed text-foreground/80 md:text-base">
                    {s.content.map((c, i) => (
                      <div key={i}>
                        {c.sub && (
                          <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                            {c.sub}
                          </h3>
                        )}
                        {Array.isArray(c.text) ? (
                          c.text.map((p, j) => (
                            <p key={j} className="text-pretty [&:not(:first-child)]:mt-4">
                              {p}
                            </p>
                          ))
                        ) : (
                          <p className="text-pretty">{c.text}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
