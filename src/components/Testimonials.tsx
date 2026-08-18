import React from 'react';

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
}

const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    quote:
      '"¡Este material es una bendición para nuestro hogar! Antes era difícil que mis niños se concentraran para rezar antes de dormir. Ahora ellos mismos van a buscar su librito a la mesita de noche para ver los dibujos y rezar el Ángel de la Guarda. ¡Aman los dibujos tan tiernos!"',
    name: 'Ana Paula R.',
    role: 'MAMÁ DE 2 NIÑOS (4 Y 6 AÑOS)',
    avatarUrl: 'https://iili.io/CLT59xn.md.jpg',
  },
  {
    id: '2',
    quote:
      '"Lo compré para rezar en familia por las noches y fue la mejor decisión. Mi hija de 5 años aprendió el Padre Nuestro y el Ave María rapidísimo gracias a las ilustraciones. Es súper didáctico, dulce y fácil de entender para los niños."',
    name: 'María Luisa S.',
    role: 'MAMÁ Y FAMILIA CATÓLICA',
    avatarUrl: 'https://iili.io/CLTRpDX.md.jpg',
  },
  {
    id: '3',
    quote:
      '"El brillo en los ojos de mi hijo cuando armamos juntos su propio librito no tuvo precio. Tener las oraciones católicas explicadas con tanto amor y ternura acerca a los niños a Jesús y a la Virgen María. ¡Lo recomiendo de corazón a toda familia!"',
    name: 'Luciana M.',
    role: 'MAMÁ DE TOMÁS (5 AÑOS)',
    avatarUrl: 'https://iili.io/CLTRmNt.md.jpg',
  },
];

export const Testimonials: React.FC = () => {
  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto py-4 font-sans">
      {/* Header Badge & Title */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-pink-50 text-pink-600 text-[11px] font-bold rounded-full border border-pink-100 uppercase tracking-wider font-heading shadow-3xs mb-3.5">
          TESTIMONIOS REALES 💕
        </span>
        <h3 className="text-2xl sm:text-[28px] font-black text-sky-pastel-950 font-heading leading-tight tracking-tight px-2">
          Familias Que Ya Transformaron la Oración en su Hogar
        </h3>
        <p className="text-xs sm:text-[13.5px] text-stone-500 mt-2.5 font-sans max-w-xs sm:max-w-sm mx-auto leading-relaxed">
          Mira lo que dicen mamás y padres de familia que ya comparten este librito con sus hijos:
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {TESTIMONIALS_DATA.map((t) => (
          <div
            key={t.id}
            id={`testimonial-card-${t.id}`}
            className="bg-[#fcf7f8] rounded-[32px] p-6 sm:p-7 border border-[#f5e6e8] shadow-[0_4px_16px_rgba(0,0,0,0.03)] text-left flex flex-col justify-between"
          >
            {/* Top Italic Quote */}
            <p className="text-[#4b5563] italic text-[14px] sm:text-[15px] leading-relaxed font-sans font-medium mb-5">
              {t.quote}
            </p>

            {/* Bottom Avatar + Name + Pink Role */}
            <div className="flex items-center gap-3.5">
              <div className="relative flex-shrink-0">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#f472b6] p-0.5"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-[#111827] text-[15px] sm:text-[16px] leading-tight">
                  {t.name}
                </span>
                <span className="font-heading font-bold text-[#ec4899] text-[11px] sm:text-[11.5px] uppercase tracking-wider mt-0.5">
                  {t.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
