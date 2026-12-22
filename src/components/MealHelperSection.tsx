import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { formatARS, PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { Reveal } from './Reveal';

interface SuggestedItem {
  product: Product;
  qty: number;
  prep: string;
  note: string;
}

interface MealHelperSectionProps {
  onAddSuggestion: (items: SuggestedItem[]) => void;
}

type OccasionId = 'almuerzo' | 'cena' | 'freezer' | 'domingo';
type GroupSizeId = 'pareja' | 'familia' | 'grande';

interface Recommendation {
  badge: string;
  ballNumber: string;
  title: string;
  subtitle: string;
  cookTime: string;
  image: string;
  items: { id: string; qty: number; prep: string; note?: string }[];
}

const OCCASIONS: { id: OccasionId; label: string }[] = [
  { id: 'almuerzo', label: 'Almuerzo hoy' },
  { id: 'cena', label: 'Cena rápida' },
  { id: 'freezer', label: 'Stock de freezer' },
  { id: 'domingo', label: 'Domingo en familia' },
];

const GROUP_SIZES: { id: GroupSizeId; label: string }[] = [
  { id: 'pareja', label: '1–2 personas' },
  { id: 'familia', label: '3–4 personas' },
  { id: 'grande', label: '5 o más' },
];

const RECOMMENDATIONS: Record<OccasionId, Record<GroupSizeId, Recommendation[]>> = {
  almuerzo: {
    pareja: [
      {
        badge: 'Listo en minutos',
        ballNumber: '07',
        title: 'Tarta Fit y Proteica',
        subtitle: 'Liviana, casera y rendidora: no prendés hornallas y te queda almuerzo para dos.',
        cookTime: 'Horneada lista',
        image: '/images/tartas-caseras.jpg',
        items: [{ id: 'tarta-fit-proteica', qty: 1, prep: 'Horneada lista para comer' }],
      },
      {
        badge: 'Sello salteño',
        ballNumber: '14',
        title: 'Humitas en Chala (x 4 un.)',
        subtitle: 'Choclo fresco, albahaca y queso derretido. Bien norteñas para cortar la semana.',
        cookTime: 'Listas para calentar',
        image: '/images/humitas-chala.jpg',
        items: [{ id: 'humitas-chala', qty: 1, prep: 'Mixtas (2 saladas + 2 dulces con queso)' }],
      },
      {
        badge: 'Liviana y rica',
        ballNumber: '22',
        title: 'Tarta Vegetariana + Fileto',
        subtitle: 'Verduras frescas gratinadas con queso y masa casera bien crocante.',
        cookTime: 'Horneada lista',
        image: '/images/tartas-caseras.jpg',
        items: [{ id: 'tarta-vegetariana', qty: 1, prep: 'Horneada lista para comer' }],
      },
      {
        badge: 'Clásico rápido',
        ballNumber: '31',
        title: 'Ñoquis de Papa + Bolognesa',
        subtitle: 'Suaves, tiernos y listos en 3 minutos de hervor para comer bien casero.',
        cookTime: '3 min hervor',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'noquis-papa', qty: 1, prep: 'De papa tradicionales' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
    ],
    familia: [
      {
        badge: 'Almuerzo resuelto',
        ballNumber: '12',
        title: 'Lasagna casera + Tarta clásica',
        subtitle: 'Dos favoritos de la casa para sentarse a comer rico sin pasar la mañana cocinando.',
        cookTime: 'Lista para mesa',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
          { id: 'tarta-jyq', qty: 1, prep: 'Horneada lista para comer' },
        ],
      },
      {
        badge: 'Bien casero',
        ballNumber: '25',
        title: 'Tallarines al Huevo + Bolognesa + Empanadas',
        subtitle: 'Pasta fresca para todos con unas empanadas salteñas de entrada.',
        cookTime: '4–12 min',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'tallarines-huevo', qty: 1, prep: 'Clásicos al huevo (cinta media)' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Fresca lista para calentar' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
        ],
      },
      {
        badge: 'Opción fresca',
        ballNumber: '38',
        title: 'Tarta Fit + Sorrentinos de Verdura y Quesos',
        subtitle: 'Una combinación equilibrada y rendidora que le gusta a grandes y chicos.',
        cookTime: '6 min hervor',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'tarta-fit-proteica', qty: 1, prep: 'Horneada lista para comer' },
          { id: 'sorrentinos-verdura-quesos', qty: 1, prep: 'Formato Sorrentinos (frescos)' },
          { id: 'salsa-fileto', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
    ],
    grande: [
      {
        badge: 'Mesa abundante',
        ballNumber: '09',
        title: 'Combo Domingo + Lasagna extra',
        subtitle: 'Rinde súper bien para compartir entre 5 o más con pastas, salsa, queso y lasagna.',
        cookTime: '6–20 min',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'combo-domingo-pastas', qty: 1, prep: 'Sorrentinos Jamón y Queso + Bolognesa' },
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
        ],
      },
      {
        badge: 'Picoteo + Plato',
        ballNumber: '41',
        title: '2 Tartas enteras + Empanadas y Fatay',
        subtitle: 'Ideal para almorzar todos juntos sin cocinar ni ensuciar mil ollas.',
        cookTime: '12 min horno',
        image: '/images/tartas-caseras.jpg',
        items: [
          { id: 'tarta-jyq', qty: 1, prep: 'Horneada lista para comer' },
          { id: 'tarta-vegetariana', qty: 1, prep: 'Horneada lista para comer' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
          { id: 'fatay-vacio', qty: 1, prep: 'Clásicas de carne macerada al limón' },
        ],
      },
      {
        badge: 'Bien del norte',
        ballNumber: '53',
        title: 'Humitas x8 + Lasagna casera',
        subtitle: 'Un almuerzo salteño con el plato 4.9★ de nuestras reseñas.',
        cookTime: '15–20 min',
        image: '/images/humitas-chala.jpg',
        items: [
          { id: 'humitas-chala', qty: 2, prep: 'Mixtas (2 saladas + 2 dulces con queso)' },
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
        ],
      },
    ],
  },
  cena: {
    pareja: [
      {
        badge: 'Cena en 6 min',
        ballNumber: '03',
        title: 'Combo Pareja Pastas & Salsa',
        subtitle: 'Una caja de sorrentinos recién hechos, salsa casera y queso estacionado incluido.',
        cookTime: '6 min hervor',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'combo-pareja-pastas', qty: 1, prep: '12 Sorrentinos de Humita + Salsa Crema de Pollo' },
        ],
      },
      {
        badge: 'Noche de sillón',
        ballNumber: '19',
        title: 'Pizza Casera Pre-Horneada',
        subtitle: 'Esponjosa, con muzzarella abundante y aceitunas verdes. Sale en 10 min de horno.',
        cookTime: '10 min horno',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [{ id: 'pizza-casera-freezer', qty: 1, prep: 'Muzzarella con aceitunas verdes' }],
      },
      {
        badge: 'Con un toque árabe',
        ballNumber: '27',
        title: 'Fatay al Vacío + Empanadas x6',
        subtitle: 'Horneás justo lo que comés y te resolvés una cena distinta y riquísima.',
        cookTime: '12 min horno',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'fatay-vacio', qty: 1, prep: 'Clásicas de carne macerada al limón' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
        ],
      },
    ],
    familia: [
      {
        badge: 'Noche sin estrés',
        ballNumber: '16',
        title: 'Pizza casera + Empanadas al vacío',
        subtitle: 'Todo listo en 10 a 12 minutos de horno para resolver la cena de toda la casa.',
        cookTime: '10–12 min horno',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'pizza-casera-freezer', qty: 1, prep: 'Muzzarella con aceitunas verdes' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
        ],
      },
      {
        badge: 'Estrella 4.9★',
        ballNumber: '29',
        title: 'Lasagna Gratinada + Fatay x6',
        subtitle: 'Directo del envase al vacío al horno, con entrada bien especiada.',
        cookTime: '15–20 min horno',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
          { id: 'fatay-vacio', qty: 1, prep: 'Clásicas de carne macerada al limón' },
        ],
      },
      {
        badge: 'Fácil y calentito',
        ballNumber: '44',
        title: 'Tarta de Jamón y Queso + Pizza Especial',
        subtitle: 'Doble clásico que nunca falla en las cenas de semana.',
        cookTime: '10 min horno',
        image: '/images/tartas-caseras.jpg',
        items: [
          { id: 'tarta-jyq', qty: 1, prep: 'Horneada lista para comer' },
          { id: 'pizza-casera-freezer', qty: 1, prep: 'Especial con morrón y orégano' },
        ],
      },
    ],
    grande: [
      {
        badge: 'Juntada nocturna',
        ballNumber: '11',
        title: '2 Pizzas caseras + Empanadas y Fatay',
        subtitle: 'La mesa ideal para recibir amigos o familia sin complicarte en la cocina.',
        cookTime: '10–12 min horno',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'pizza-casera-freezer', qty: 2, prep: 'Muzzarella con aceitunas verdes' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
          { id: 'fatay-vacio', qty: 1, prep: 'Clásicas de carne macerada al limón' },
        ],
      },
      {
        badge: 'Para picar todos',
        ballNumber: '36',
        title: '2 Empanadas + 2 Fatay + Tarta J&Q',
        subtitle: '24 unidades al vacío listas para el horno más una tarta entera para cortar.',
        cookTime: '12 min horno',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'empanadas-vacio', qty: 2, prep: 'Surtidas (consultar disponibilidad)' },
          { id: 'fatay-vacio', qty: 2, prep: 'Clásicas de carne macerada al limón' },
          { id: 'tarta-jyq', qty: 1, prep: 'Cortada en 4 porciones' },
        ],
      },
      {
        badge: 'Noche de pastas',
        ballNumber: '58',
        title: 'Combo Domingo + Pizza para picar',
        subtitle: 'Una pizza de entrada mientras hierven las pastas caseras para toda la mesa.',
        cookTime: '6–10 min',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'combo-domingo-pastas', qty: 1, prep: 'Mix de 2 sabores (12 y 12) + Fileto o Bolognesa' },
          { id: 'pizza-casera-freezer', qty: 1, prep: 'Jamón, queso y aceitunas verdes' },
        ],
      },
    ],
  },
  freezer: {
    pareja: [
      {
        badge: 'Salva 2 comidas',
        ballNumber: '08',
        title: 'Lasagna al vacío + Empanadas x6',
        subtitle: 'Sellado al vacío para tener siempre algo rico y casero esperando en el freezer.',
        cookTime: 'Al vacío',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica envasada al vacío · Para freezer' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
        ],
      },
      {
        badge: 'Lista en 6 min',
        ballNumber: '21',
        title: 'Sorrentinos J&Q + Pizza Freezer',
        subtitle: 'Una noche de pastas y una noche de pizza, listas en tu freezer.',
        cookTime: 'Freezer',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'sorrentinos-jyq', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'pizza-casera-freezer', qty: 1, prep: 'Muzzarella con aceitunas verdes' },
        ],
      },
      {
        badge: 'Opción práctica',
        ballNumber: '33',
        title: 'Tarta Fit + Fatay al vacío',
        subtitle: 'Perfecto para tener resueltos un almuerzo liviano y una cena rápida.',
        cookTime: 'Al vacío',
        image: '/images/tartas-caseras.jpg',
        items: [
          { id: 'tarta-fit-proteica', qty: 1, prep: 'Lista para congelar / freezer' },
          { id: 'fatay-vacio', qty: 1, prep: 'Envasadas al vacío para freezer' },
        ],
      },
    ],
    familia: [
      {
        badge: 'Más elegido',
        ballNumber: '05',
        title: 'Pack "Delicias que Salvan"',
        subtitle: 'Resolvés 4 comidas de la semana: lasagna, tarta entera, pizza y pack x6 al vacío.',
        cookTime: '4 comidas',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'combo-salva-semana', qty: 1, prep: 'Tarta Fit (Pollo y Verduras) + Pizza Muzzarella + Empanadas' },
        ],
      },
      {
        badge: 'Pastas stockeadas',
        ballNumber: '24',
        title: '2 Cajas de Sorrentinos + 2 Salsas',
        subtitle: 'Del freezer al agua hirviendo en 6 minutos cuando no tenés ganas de cocinar.',
        cookTime: '6 min hervor',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'sorrentinos-humita', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'sorrentinos-jyq', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'salsa-crema-pollo', qty: 1, prep: 'Congelada para guardar en freezer' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Congelada para guardar en freezer' },
        ],
      },
      {
        badge: 'Horno fácil',
        ballNumber: '47',
        title: '2 Pizzas + Tarta Vegetariana + Empanadas',
        subtitle: 'Stock salvador para cenas improvisadas y viandas de la semana.',
        cookTime: '10–12 min horno',
        image: '/images/tartas-caseras.jpg',
        items: [
          { id: 'pizza-casera-freezer', qty: 2, prep: 'Muzzarella con aceitunas verdes' },
          { id: 'tarta-vegetariana', qty: 1, prep: 'Lista para congelar / freezer' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
        ],
      },
    ],
    grande: [
      {
        badge: 'Freezer lleno',
        ballNumber: '15',
        title: 'Pack Salva Semana + Sorrentinos + Fatay',
        subtitle: 'Stock completo para olvidarte de pensar qué cocinar durante varios días.',
        cookTime: '6+ comidas',
        image: '/images/freezer-pizzas-empanadas.jpg',
        items: [
          { id: 'combo-salva-semana', qty: 1, prep: 'Tarta Vegetariana + Pizza Jamón y Queso + Fatay' },
          { id: 'sorrentinos-jyq', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'fatay-vacio', qty: 1, prep: 'Envasadas al vacío para freezer' },
        ],
      },
      {
        badge: 'Stock de pastas',
        ballNumber: '39',
        title: '2 Lasagnas + 2 Cajas Sorrentinos + Ñoquis',
        subtitle: 'Comida casera de verdad guardada y lista para toda la familia.',
        cookTime: 'Al vacío',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 2, prep: 'Clásica envasada al vacío · Para freezer' },
          { id: 'sorrentinos-jyq', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'sorrentinos-verdura-quesos', qty: 1, prep: 'Congelados listos para freezer' },
          { id: 'noquis-papa', qty: 1, prep: 'Listos para freezer' },
        ],
      },
    ],
  },
  domingo: {
    pareja: [
      {
        badge: 'Sello salteño',
        ballNumber: '04',
        title: 'Sorrentinos de Humita + Crema de Pollo',
        subtitle: 'Nuestro maridaje recomendado para un domingo tranquilo de a dos.',
        cookTime: '6 min hervor',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'sorrentinos-humita', qty: 1, prep: 'Frescos para cocinar hoy' },
          { id: 'salsa-crema-pollo', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
      {
        badge: 'Clásico de domingo',
        ballNumber: '18',
        title: 'Sorrentinos J&Q + Bolognesa',
        subtitle: 'El dúo que nunca falla: jamón y queso con bolognesa espesa sin acidez.',
        cookTime: '6 min hervor',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'sorrentinos-jyq', qty: 1, prep: 'Frescos para cocinar hoy' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
      {
        badge: 'Sin hervir nada',
        ballNumber: '26',
        title: 'Lasagna Casera Gratinada',
        subtitle: 'Capas de masa casera, bolognesa lenta y cubierta dorada directo al horno.',
        cookTime: '20 min horno',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
        ],
      },
    ],
    familia: [
      {
        badge: 'Clásico del Domingo',
        ballNumber: '01',
        title: 'Combo "Domingo de Pastas" (Para 4)',
        subtitle: '24 sorrentinos, 500 g de tallarines al huevo, salsa casera y queso rallado.',
        cookTime: '4–6 min hervor',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'combo-domingo-pastas', qty: 1, prep: 'Mix de 2 sabores (12 y 12) + Fileto o Bolognesa' },
        ],
      },
      {
        badge: 'Mix de sabores',
        ballNumber: '23',
        title: 'Humita + Verdura y Quesos + Tallarines',
        subtitle: 'Para probar nuestras dos especialidades rellenas más cintas al huevo.',
        cookTime: '4–6 min hervor',
        image: '/images/hero-pastas.jpg',
        items: [
          { id: 'sorrentinos-humita', qty: 1, prep: 'Frescos para cocinar hoy' },
          { id: 'sorrentinos-verdura-quesos', qty: 1, prep: 'Formato Sorrentinos (frescos)' },
          { id: 'salsa-crema-pollo', qty: 1, prep: 'Fresca lista para calentar' },
          { id: 'tallarines-huevo', qty: 1, prep: 'Clásicos al huevo (cinta media)' },
        ],
      },
      {
        badge: 'Domingo + Entrada',
        ballNumber: '42',
        title: 'Lasagna + Ñoquis de Papa + Bolognesa',
        subtitle: 'Dos texturas increíbles en la mesa para que todos repitan plato.',
        cookTime: '3–20 min',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 1, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
          { id: 'noquis-papa', qty: 1, prep: 'De papa tradicionales' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
    ],
    grande: [
      {
        badge: 'Mesa larga',
        ballNumber: '10',
        title: 'Combo Domingo + Sorrentinos Humita + Bolognesa',
        subtitle: 'Abundancia real para 5 a 7 personas con sabores mixtos para todos los gustos.',
        cookTime: '4–6 min hervor',
        image: '/images/sorrentinos-rellenos.jpg',
        items: [
          { id: 'combo-domingo-pastas', qty: 1, prep: 'Sorrentinos Jamón y Queso + Bolognesa' },
          { id: 'sorrentinos-humita', qty: 1, prep: 'Frescos para cocinar hoy' },
          { id: 'salsa-bolognesa', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
      {
        badge: 'Fiesta de domingo',
        ballNumber: '30',
        title: '2 Lasagnas + 24 Sorrentinos + Crema de Pollo',
        subtitle: 'Mesa generosa con el clásico horneado y pasta rellena fresca.',
        cookTime: '6–20 min',
        image: '/images/lasagna-casera.jpg',
        items: [
          { id: 'lasagna-casera', qty: 2, prep: 'Clásica (Bolognesa, jamón, queso y bechamel) · Para horno' },
          { id: 'sorrentinos-jyq', qty: 2, prep: 'Frescos para cocinar hoy' },
          { id: 'salsa-crema-pollo', qty: 1, prep: 'Fresca lista para calentar' },
        ],
      },
      {
        badge: 'Mesa salteña',
        ballNumber: '55',
        title: 'Humitas x4 + Combo Domingo + Empanadas x6',
        subtitle: 'Un domingo bien norteño con entrada, pasta fresca y salsa casera.',
        cookTime: '6–12 min',
        image: '/images/humitas-chala.jpg',
        items: [
          { id: 'humitas-chala', qty: 1, prep: 'Mixtas (2 saladas + 2 dulces con queso)' },
          { id: 'empanadas-vacio', qty: 1, prep: 'Carne Salteña tradicional' },
          { id: 'combo-domingo-pastas', qty: 1, prep: 'Mix de 2 sabores (12 y 12) + Fileto o Bolognesa' },
        ],
      },
    ],
  },
};

export const MealHelperSection: React.FC<MealHelperSectionProps> = ({ onAddSuggestion }) => {
  const [occasion, setOccasion] = useState<OccasionId>('almuerzo');
  const [groupSize, setGroupSize] = useState<GroupSizeId>('familia');
  const [optionIdx, setOptionIdx] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinNumber, setSpinNumber] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const spinTimerRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  const options = RECOMMENDATIONS[occasion][groupSize];
  const safeIdx = optionIdx % options.length;
  const rec = options[safeIdx];

  const handleSelectOccasion = (next: OccasionId) => {
    setOccasion(next);
    setOptionIdx(0);
  };

  const handleSelectGroupSize = (next: GroupSizeId) => {
    setGroupSize(next);
    setOptionIdx(0);
  };

  const handleSpinBingo = () => {
    if (isSpinning || options.length <= 1) return;

    // Pick a guaranteed different random option index
    let nextIdx = safeIdx;
    while (nextIdx === safeIdx) {
      nextIdx = Math.floor(Math.random() * options.length);
    }

    setIsSpinning(true);

    // Quick playful rolling ball numbers while the drum spins
    intervalRef.current = window.setInterval(() => {
      const randBall = String(Math.floor(Math.random() * 89) + 10);
      setSpinNumber(randBall);
    }, 75);

    spinTimerRef.current = window.setTimeout(() => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      setSpinNumber(null);
      setOptionIdx(nextIdx);
      setIsSpinning(false);
    }, 620);
  };

  const resolvedItems = useMemo<SuggestedItem[]>(() => {
    return rec.items
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          product,
          qty: entry.qty,
          prep: entry.prep,
          note: entry.note ?? '',
        };
      })
      .filter((x): x is SuggestedItem => x !== null);
  }, [rec]);

  const totalPrice = useMemo(
    () => resolvedItems.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [resolvedItems]
  );

  const handleAdd = () => {
    onAddSuggestion(resolvedItems);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <section
      id="que-comemos"
      className="py-14 sm:py-20 bg-[#FAF5EB] border-t border-[#E6DDCB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#C2492B] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Te ayudamos a elegir
            </span>
            <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-bold text-[#1A1F1B]">
              ¿Qué comemos hoy?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#565C55]">
              Elegí la ocasión, cuántos son y tocá el{' '}
              <strong className="text-[#1A1F1B]">bolillero</strong> para sacar otra idea al azar
              hasta dar con tu antojo.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 2 simple questions + Bingo Draw Button */}
          <Reveal variant="left" className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-white border border-[#E4DAC8] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#5A6E59] font-bold mb-3">
                    1 · ¿Para cuándo es?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {OCCASIONS.map((opt) => {
                      const active = occasion === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOccasion(opt.id)}
                          className={`px-3.5 py-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#18231C] text-white border-[#18231C] shadow-sm'
                              : 'bg-[#FAF5EB] text-[#3F4740] border-[#E2D8C5] hover:border-[#5A6E59]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#5A6E59] font-bold mb-3">
                    2 · ¿Cuántos son?
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {GROUP_SIZES.map((opt) => {
                      const active = groupSize === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectGroupSize(opt.id)}
                          className={`px-2.5 py-2.5 rounded-xl border text-center text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C2492B] text-white border-[#C2492B] shadow-sm'
                              : 'bg-[#FAF5EB] text-[#3F4740] border-[#E2D8C5] hover:border-[#18231C]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive Bingo Ball Draw Button */}
              <div className="pt-5 border-t border-[#EFE7D8]">
                <button
                  type="button"
                  onClick={handleSpinBingo}
                  disabled={isSpinning || options.length <= 1}
                  className="group w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#FBEAC3] hover:bg-[#F4CA55] border-2 border-[#18231C]/15 hover:border-[#18231C]/35 text-[#18231C] transition-all cursor-pointer active:scale-[0.98] disabled:cursor-wait"
                >
                  <div className="flex items-center gap-3 text-left">
                    {/* Mini Bingo Drum SVG */}
                    <span
                      className={`w-11 h-11 rounded-full bg-[#18231C] text-[#F4CA55] flex items-center justify-center shrink-0 shadow-md ${
                        isSpinning ? 'animate-bingo-spin' : 'transition-transform duration-300 group-hover:rotate-12'
                      }`}
                    >
                      <svg
                        viewBox="0 0 36 36"
                        className="w-7 h-7"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle cx="18" cy="18" r="14" stroke="#F4CA55" strokeWidth="1.8" strokeDasharray="3 2" />
                        <circle cx="14" cy="15" r="3.6" fill="#F4CA55" />
                        <circle cx="22.5" cy="14" r="3.2" fill="#C2492B" />
                        <circle cx="18" cy="22.5" r="3.4" fill="#FAF5EB" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-extrabold leading-tight">
                        {isSpinning ? 'Mezclando bolillero...' : '¡Girar bolillero!'}
                      </p>
                      <p className="text-[11px] text-[#4E554D] font-medium mt-0.5">
                        {options.length > 1
                          ? 'Sacá otra opción aleatoria para esta ocasión'
                          : 'Única opción disponible'}
                      </p>
                    </div>
                  </div>

                  {/* Active Bingo Ball Badge with golden ripple on draw */}
                  <span className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                    {!isSpinning && (
                      <span
                        key={`ripple-${rec.ballNumber}`}
                        aria-hidden="true"
                        className="motion-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-[#C2492B]"
                      />
                    )}
                    <span
                      className={`relative w-10 h-10 rounded-full bg-white border-2 border-[#18231C] text-[#18231C] font-mono text-xs font-extrabold flex items-center justify-center shadow-xs ${
                        isSpinning ? 'animate-pulse' : 'animate-bingo-pop'
                      }`}
                      key={isSpinning ? 'spinning' : rec.ballNumber}
                    >
                      {spinNumber ?? rec.ballNumber}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Single clean recommendation card */}
          <Reveal variant="right" delay={80} className="lg:col-span-7 flex">
            <div
              key={`${occasion}-${groupSize}-${safeIdx}`}
              className="animate-soft-fade w-full rounded-3xl bg-[#18231C] text-white overflow-hidden shadow-xl border border-white/10 grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="relative sm:col-span-5 min-h-[200px] sm:min-h-full bg-[#223127]">
                <img
                  src={rec.image}
                  alt={rec.title}
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    isSpinning ? 'blur-[2px] scale-105 opacity-70' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18231C]/75 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#18231C]/50" />

                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F4CA55] text-[#18231C]">
                  {rec.badge}
                </span>

                {/* Drawn bingo ball badge */}
                <span
                  key={spinNumber ?? rec.ballNumber}
                  className="animate-bingo-pop absolute bottom-3.5 left-3.5 w-10 h-10 rounded-full bg-[#FAF5EB] border-2 border-[#F4CA55] text-[#18231C] font-mono text-xs font-extrabold flex items-center justify-center shadow-lg"
                  title="Bolilla sorteada"
                >
                  {spinNumber ?? rec.ballNumber}
                </span>
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-mono uppercase tracking-widest text-[#F4CA55]">
                      Bolilla #{spinNumber ?? rec.ballNumber} · {rec.cookTime}
                    </p>
                    <span className="text-[11px] font-mono text-[#A9B5A7]">
                      {safeIdx + 1} / {options.length}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold leading-snug mt-1">
                    {rec.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#C6D1C4] leading-relaxed">
                    {rec.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/12 pt-4">
                    {resolvedItems.map((item) => (
                      <li
                        key={item.product.id}
                        className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <span className="text-[#E5ECE4]">
                          <strong className="font-mono text-[#F4CA55] mr-1.5">
                            {item.qty}×
                          </strong>
                          {item.product.name}
                        </span>
                        <span className="font-mono text-[#F4CA55] shrink-0">
                          {formatARS(item.product.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/12">
                  <div>
                    <p className="text-[11px] text-[#A9B5A7]">Total estimado</p>
                    <p className="font-mono text-2xl font-bold text-white leading-tight">
                      {formatARS(totalPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                      justAdded
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[#C2492B] hover:bg-[#D65434] text-white shadow-lg shadow-black/25'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>¡Sumado!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Sumar al pedido</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
