import bandejaImg from '../assets/images/bandeja_paisa.png';
import chickenImg from '../assets/images/grilled_chicken.png';
import fishImg from '../assets/images/fried_fish.png';

export const categories = [
  { id: 'traditional', name: 'Platos Típicos', icon: '🇨🇴', description: 'Lo mejor de la cocina colombiana' },
  { id: 'breakfast', name: 'Desayunos', icon: '🍳', description: 'Empieza tu día con energía' },
  { id: 'lunch', name: 'Almuerzos', icon: '🍽️', description: 'Almuerzos ejecutivos y caseros' },
  { id: 'meats', name: 'Carnes', icon: '🥩', description: 'Cortes premium a la parrilla' },
  { id: 'chicken', name: 'Pollo', icon: '🍗', description: 'Pollo preparado de mil formas' },
  { id: 'fish', name: 'Pescados', icon: '🐟', description: 'Frescura del mar a tu mesa' },
  { id: 'fastfood', name: 'Comidas Rápidas', icon: '🍔', description: 'Hamburguesas, pizzas y más' },
  { id: 'drinks', name: 'Bebidas', icon: '🥤', description: 'Jugos naturales y bebidas' },
];

export const menuItems = [
  // === PLATOS TÍPICOS ===
  {
    id: 1,
    name: 'Bandeja Paisa',
    description: 'El plato más emblemático de Colombia: fríjoles, arroz, carne molida, chicharrón, huevo frito, tajada de plátano maduro, arepa, aguacate y chorizo.',
    price: 32000,
    category: 'traditional',
    image: bandejaImg,
    isPopular: true,
    spicy: false,
    prepTime: '25 min',
    recipe: {
      ingredients: ['Fríjoles rojos', 'Arroz blanco', 'Carne molida', 'Chicharrón', 'Huevo', 'Plátano maduro', 'Arepa', 'Aguacate', 'Chorizo antioqueño'],
      steps: [
        'Cocinar los fríjoles rojos con aliños durante 2 horas.',
        'Preparar el arroz blanco con ajo y sal.',
        'Freír el chicharrón hasta que quede crocante.',
        'Cocinar la carne molida con hogao.',
        'Freír el huevo, las tajadas de plátano y el chorizo.',
        'Servir todo en un plato grande con arepa y aguacate.'
      ]
    }
  },
  {
    id: 2,
    name: 'Ajiaco Bogotano',
    description: 'Sopa tradicional bogotana con tres tipos de papa, pollo desmechado, mazorca, guascas, alcaparras y crema de leche.',
    price: 28000,
    category: 'traditional',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '40 min',
    recipe: {
      ingredients: ['Papa criolla', 'Papa pastusa', 'Papa sabanera', 'Pollo', 'Mazorca', 'Guascas', 'Alcaparras', 'Crema de leche'],
      steps: [
        'Hervir el pollo con cebolla y ajo.',
        'Agregar las papas pastusas y sabaneras cortadas.',
        'Cuando estén blandas, agregar papa criolla rallada para espesar.',
        'Agregar la mazorca en rodajas y las guascas.',
        'Servir con crema de leche, alcaparras y aguacate.'
      ]
    }
  },
  {
    id: 3,
    name: 'Sancocho Valluno',
    description: 'Caldo robusto con pollo, yuca, plátano verde, papa, mazorca y cilantro. Servido con arroz blanco y aguacate.',
    price: 26000,
    category: 'traditional',
    image: 'https://images.unsplash.com/photo-1583451572476-12a89f537c75?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '45 min',
    recipe: {
      ingredients: ['Pollo', 'Yuca', 'Plátano verde', 'Papa', 'Mazorca', 'Cilantro', 'Cebolla larga', 'Arroz'],
      steps: [
        'Cocinar el pollo en agua con cebolla larga y cilantro.',
        'Agregar la yuca, plátano verde y papa en trozos.',
        'Cocinar a fuego lento hasta que todo esté tierno.',
        'Sazonar con sal y pimienta.',
        'Servir con arroz blanco y aguacate.'
      ]
    }
  },
  {
    id: 4,
    name: 'Lechona Tolimense',
    description: 'Cerdo relleno de arroz y arvejas al estilo del Tolima, cocido lentamente al horno de leña. Servido con arepa.',
    price: 30000,
    category: 'traditional',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '35 min',
    recipe: {
      ingredients: ['Cerdo', 'Arroz', 'Arvejas', 'Cebolla', 'Comino', 'Sal', 'Pimienta', 'Arepa'],
      steps: [
        'Sazonar el cerdo con comino, cebolla y especias.',
        'Rellenar con arroz cocido y arvejas.',
        'Cocinar al horno de leña durante varias horas.',
        'Servir con arepa y ají.'
      ]
    }
  },
  // === DESAYUNOS ===
  {
    id: 5,
    name: 'Calentado Paisa',
    description: 'Arroz y fríjoles recalentados con huevo frito, arepa, chorizo, chicharrón y chocolate caliente.',
    price: 18000,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '15 min',
    recipe: {
      ingredients: ['Arroz del día anterior', 'Fríjoles', 'Huevo', 'Arepa', 'Chorizo', 'Chicharrón'],
      steps: [
        'Recalentar arroz y fríjoles en una sartén con aceite.',
        'Freír el huevo, el chorizo y el chicharrón.',
        'Asar la arepa en la plancha.',
        'Servir todo junto con chocolate caliente.'
      ]
    }
  },
  {
    id: 6,
    name: 'Changua',
    description: 'Caldo de leche con huevo pochado, cebolla larga y cilantro. Acompañado de pan y almojábana.',
    price: 14000,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '10 min',
    recipe: {
      ingredients: ['Leche', 'Agua', 'Huevo', 'Cebolla larga', 'Cilantro', 'Pan', 'Almojábana'],
      steps: [
        'Hervir agua con leche, cebolla y cilantro.',
        'Agregar el huevo pochado.',
        'Servir con pan tostado y almojábana.'
      ]
    }
  },
  {
    id: 7,
    name: 'Huevos Rancheros Colombianos',
    description: 'Huevos fritos con hogao, arroz, arepa con queso y jugo natural de lulo.',
    price: 16000,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1551404973-761c83cd8339?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '12 min',
    recipe: {
      ingredients: ['Huevos', 'Tomate', 'Cebolla', 'Arroz', 'Arepa', 'Queso', 'Lulo'],
      steps: [
        'Preparar el hogao con tomate y cebolla.',
        'Freír los huevos al gusto.',
        'Servir con arroz, arepa con queso y jugo de lulo.'
      ]
    }
  },
  // === ALMUERZOS ===
  {
    id: 8,
    name: 'Almuerzo Ejecutivo',
    description: 'Sopa del día, arroz con pollo, ensalada fresca, patacón y jugo natural. ¡Completo y delicioso!',
    price: 20000,
    category: 'lunch',
    image: chickenImg,
    isPopular: true,
    spicy: false,
    prepTime: '20 min',
    recipe: {
      ingredients: ['Sopa del día', 'Arroz', 'Pollo', 'Ensalada', 'Patacón', 'Jugo natural'],
      steps: [
        'Preparar la sopa del día.',
        'Cocinar el arroz y el pollo al gusto.',
        'Preparar la ensalada fresca y freír los patacones.',
        'Servir con jugo natural.'
      ]
    }
  },
  {
    id: 9,
    name: 'Almuerzo Casero',
    description: 'Sopa de lentejas, arroz, carne guisada, ensalada y limonada natural. Como en casa.',
    price: 16000,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '20 min',
    recipe: {
      ingredients: ['Lentejas', 'Arroz', 'Carne', 'Tomate', 'Cebolla', 'Lechuga', 'Limón'],
      steps: [
        'Cocinar las lentejas con especias.',
        'Guisar la carne con hogao.',
        'Preparar arroz y ensalada fresca.',
        'Servir con limonada natural.'
      ]
    }
  },
  // === CARNES ===
  {
    id: 10,
    name: 'Carne Asada Premium',
    description: 'Corte de res premium a la brasa, con papa criolla dorada, arepa boyacense y ensalada de la casa.',
    price: 38000,
    category: 'meats',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '30 min',
    recipe: {
      ingredients: ['Corte de res premium', 'Papa criolla', 'Arepa boyacense', 'Lechuga', 'Tomate', 'Chimichurri'],
      steps: [
        'Sazonar la carne con sal, pimienta y ajo.',
        'Asar a la brasa hasta el punto deseado.',
        'Dorar las papas criollas y asar la arepa.',
        'Servir con ensalada y chimichurri.'
      ]
    }
  },
  {
    id: 11,
    name: 'Costillas BBQ',
    description: 'Costillas de cerdo bañadas en salsa BBQ ahumada, cocidas lentamente. Con yuca frita y coleslaw.',
    price: 36000,
    category: 'meats',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '35 min',
    recipe: {
      ingredients: ['Costillas de cerdo', 'Salsa BBQ', 'Yuca', 'Repollo', 'Zanahoria', 'Mayonesa'],
      steps: [
        'Marinar las costillas en salsa BBQ.',
        'Cocinar lentamente al horno por 3 horas.',
        'Freír la yuca hasta que esté dorada.',
        'Preparar el coleslaw y servir.'
      ]
    }
  },
  {
    id: 12,
    name: 'Churrasco Argentino-Colombiano',
    description: 'Churrasco jugoso a la parrilla con chimichurri casero, papa al horno y mazorca asada.',
    price: 42000,
    category: 'meats',
    image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '30 min',
    recipe: {
      ingredients: ['Churrasco', 'Chimichurri', 'Papa', 'Mazorca', 'Sal', 'Pimienta'],
      steps: [
        'Sazonar el churrasco y llevar a la parrilla.',
        'Preparar chimichurri con perejil, ajo y aceite.',
        'Asar la mazorca y cocinar la papa al horno.',
        'Servir con chimichurri casero.'
      ]
    }
  },
  // === POLLO ===
  {
    id: 13,
    name: 'Pollo Broaster',
    description: 'Pollo crocante estilo broaster con papas fritas, ensalada y salsa de ajo. ¡El favorito de la casa!',
    price: 24000,
    category: 'chicken',
    image: chickenImg,
    isPopular: true,
    spicy: false,
    prepTime: '20 min',
    recipe: {
      ingredients: ['Pollo', 'Harina', 'Especias', 'Aceite', 'Papa', 'Ajo', 'Mayonesa'],
      steps: [
        'Marinar el pollo en especias y suero.',
        'Rebozar en harina sazonada.',
        'Freír hasta que esté dorado y crocante.',
        'Servir con papas fritas y salsa de ajo.'
      ]
    }
  },
  {
    id: 14,
    name: 'Pollo a la Plancha',
    description: 'Pechuga de pollo jugosa a la plancha con hierbas finas, arroz con verduras y ensalada fresca.',
    price: 22000,
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '18 min',
    recipe: {
      ingredients: ['Pechuga de pollo', 'Hierbas finas', 'Arroz', 'Verduras', 'Ensalada'],
      steps: [
        'Marinar la pechuga con hierbas finas.',
        'Cocinar a la plancha hasta dorar.',
        'Preparar arroz con verduras salteadas.',
        'Servir con ensalada fresca.'
      ]
    }
  },
  // === PESCADO ===
  {
    id: 15,
    name: 'Pescado Frito con Patacón',
    description: 'Mojarra frita crocante con arroz con coco, patacones, ensalada y limón. Sabor del Pacífico.',
    price: 30000,
    category: 'fish',
    image: fishImg,
    isPopular: true,
    spicy: false,
    prepTime: '25 min',
    recipe: {
      ingredients: ['Mojarra', 'Arroz', 'Coco', 'Plátano verde', 'Limón', 'Ensalada'],
      steps: [
        'Sazonar la mojarra con sal, ajo y limón.',
        'Freír hasta que esté crocante.',
        'Preparar arroz con coco y patacones.',
        'Servir con ensalada y limón.'
      ]
    }
  },
  {
    id: 16,
    name: 'Cazuela de Mariscos',
    description: 'Cazuela cremosa con camarones, langostinos, pulpo y pescado en salsa de coco y hierbas.',
    price: 40000,
    category: 'fish',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: true,
    prepTime: '30 min',
    recipe: {
      ingredients: ['Camarones', 'Langostinos', 'Pulpo', 'Pescado', 'Leche de coco', 'Hierbas'],
      steps: [
        'Sofreír los mariscos con ajo y cebolla.',
        'Agregar leche de coco y hierbas.',
        'Cocinar a fuego lento hasta reducir la salsa.',
        'Servir en cazuela de barro con arroz con coco.'
      ]
    }
  },
  // === COMIDAS RÁPIDAS ===
  {
    id: 17,
    name: 'Hamburguesa Colombiana',
    description: 'Doble carne, queso fundido, tocineta, lechuga, tomate, salsas de la casa y papas fritas. ¡Bien cargada!',
    price: 22000,
    category: 'fastfood',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '15 min',
    recipe: {
      ingredients: ['Pan brioche', 'Carne de res', 'Queso', 'Tocineta', 'Lechuga', 'Tomate', 'Salsas', 'Papa'],
      steps: [
        'Cocinar las carnes a la plancha.',
        'Tostar el pan brioche.',
        'Armar con queso, tocineta y vegetales.',
        'Servir con papas fritas y salsas.'
      ]
    }
  },
  {
    id: 18,
    name: 'Pizza Artesanal',
    description: 'Pizza de masa artesanal con mozzarella, pepperoni, champiñones, pimentón y aceitunas. Horno de leña.',
    price: 28000,
    category: 'fastfood',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '20 min',
    recipe: {
      ingredients: ['Masa artesanal', 'Mozzarella', 'Pepperoni', 'Champiñones', 'Pimentón', 'Aceitunas', 'Salsa de tomate'],
      steps: [
        'Estirar la masa artesanal.',
        'Cubrir con salsa de tomate y mozzarella.',
        'Agregar pepperoni, champiñones, pimentón y aceitunas.',
        'Hornear en horno de leña hasta dorar.'
      ]
    }
  },
  {
    id: 19,
    name: 'Perro Caliente Especial',
    description: 'Salchicha premium con queso gratinado, salsas, papas trituradas, maíz dulce y tocineta crujiente.',
    price: 16000,
    category: 'fastfood',
    image: 'https://images.unsplash.com/photo-1612392062126-9b3a5f375343?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '10 min',
    recipe: {
      ingredients: ['Salchicha premium', 'Pan de perro', 'Queso', 'Salsas', 'Papa', 'Maíz dulce', 'Tocineta'],
      steps: [
        'Asar la salchicha y la tocineta.',
        'Tostar el pan y agregar queso gratinado.',
        'Cubrir con papa triturada, maíz dulce y salsas.',
        'Servir caliente.'
      ]
    }
  },
  {
    id: 20,
    name: 'Empanadas Colombianas (x6)',
    description: 'Empanadas de masa de maíz rellenas de carne guisada y papa. Crujientes y doraditas, con ají casero.',
    price: 12000,
    category: 'fastfood',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: true,
    prepTime: '12 min',
    recipe: {
      ingredients: ['Masa de maíz', 'Carne guisada', 'Papa', 'Comino', 'Ají'],
      steps: [
        'Preparar el relleno con carne guisada y papa.',
        'Formar las empanadas con masa de maíz.',
        'Freír hasta que estén doradas.',
        'Servir con ají casero.'
      ]
    }
  },
  // === BEBIDAS ===
  {
    id: 21,
    name: 'Jugo Natural de Lulo',
    description: 'Jugo de lulo fresco y natural, preparado al momento. Refrescante y lleno de vitamina C.',
    price: 6000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '5 min',
    recipe: {
      ingredients: ['Lulo', 'Agua', 'Azúcar', 'Hielo'],
      steps: ['Licuar el lulo con agua y azúcar.', 'Colar y servir con hielo.']
    }
  },
  {
    id: 22,
    name: 'Limonada de Coco',
    description: 'Limonada cremosa con leche de coco, limón fresco y hielo. Refrescante sabor tropical.',
    price: 8000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed514?w=600&h=400&fit=crop',
    isPopular: true,
    spicy: false,
    prepTime: '5 min',
    recipe: {
      ingredients: ['Limón', 'Leche de coco', 'Azúcar', 'Hielo'],
      steps: ['Licuar limón con leche de coco y azúcar.', 'Servir con hielo picado.']
    }
  },
  {
    id: 23,
    name: 'Aguapanela con Limón',
    description: 'Bebida tradicional colombiana con panela disuelta en agua, limón natural. Fría o caliente.',
    price: 5000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '5 min',
    recipe: {
      ingredients: ['Panela', 'Agua', 'Limón', 'Hielo'],
      steps: ['Disolver panela en agua caliente.', 'Agregar limón y servir fría o caliente.']
    }
  },
  {
    id: 24,
    name: 'Avena Colombiana',
    description: 'Bebida espesa y cremosa de avena con canela, vainilla y leche. Perfecta para acompañar tu comida.',
    price: 6000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600&h=400&fit=crop',
    isPopular: false,
    spicy: false,
    prepTime: '8 min',
    recipe: {
      ingredients: ['Avena', 'Leche', 'Canela', 'Vainilla', 'Azúcar'],
      steps: ['Cocinar la avena con leche y canela.', 'Agregar vainilla y azúcar.', 'Licuar y servir fría.']
    }
  },
];
