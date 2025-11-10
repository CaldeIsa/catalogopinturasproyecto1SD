import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Artista, Museo, Pintura, connectDB } from '../netlify/functions/models.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ ERROR: MONGODB_URI no está definida en el archivo .env');
  process.exit(1);
}

const artistas = [
  {
    nombreCompleto: "Leonardo di ser Piero da Vinci",
    fechaNacimiento: new Date("1452-04-15"),
    fechaMuerte: new Date("1519-05-02"),
    nacionalidad: "Italiana",
    movimiento: "Renacimiento",
    biografia: "Leonardo da Vinci fue un polímata del Renacimiento italiano. Fue pintor, escultor, arquitecto, científico, músico, matemático, ingeniero, inventor, anatomista, geólogo, cartógrafo, botánico y escritor.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Leonardo_self.jpg"
  },
  {
    nombreCompleto: "Vincent Willem van Gogh",
    fechaNacimiento: new Date("1853-03-30"),
    fechaMuerte: new Date("1890-07-29"),
    nacionalidad: "Neerlandesa",
    movimiento: "Postimpresionismo",
    biografia: "Vincent van Gogh fue un pintor neerlandés, uno de los principales exponentes del postimpresionismo. Pintó unos 900 cuadros y realizó más de 1600 dibujos.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/3/38/VanGogh_1887_Selbstbildnis.jpg"
  },
  {
    nombreCompleto: "Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso",
    fechaNacimiento: new Date("1881-10-25"),
    fechaMuerte: new Date("1973-04-08"),
    nacionalidad: "Española",
    movimiento: "Cubismo",
    biografia: "Pablo Picasso fue un pintor y escultor español, creador, junto con Georges Braque, del cubismo. Es considerado uno de los mayores artistas del siglo XX.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/9/98/Pablo_picasso_1.jpg"
  },
  {
    nombreCompleto: "Edvard Munch",
    fechaNacimiento: new Date("1863-12-12"),
    fechaMuerte: new Date("1944-01-23"),
    nacionalidad: "Noruega",
    movimiento: "Expresionismo",
    biografia: "Edvard Munch fue un pintor y grabador noruego. Sus evocativas obras sobre la angustia influyeron profundamente en el expresionismo alemán de comienzos del siglo XX.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Edvard_Munch_1933.jpg"
  },
  {
    nombreCompleto: "Gustav Klimt",
    fechaNacimiento: new Date("1862-07-14"),
    fechaMuerte: new Date("1918-02-06"),
    nacionalidad: "Austriaca",
    movimiento: "Art Nouveau",
    biografia: "Gustav Klimt fue un pintor simbolista austriaco, y uno de los más conspicuos representantes del movimiento modernista de la secesión vienesa.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Klimt.jpg"
  },
  {
    nombreCompleto: "Johannes Vermeer",
    fechaNacimiento: new Date("1632-10-31"),
    fechaMuerte: new Date("1675-12-15"),
    nacionalidad: "Neerlandesa",
    movimiento: "Barroco",
    biografia: "Johannes Vermeer fue un pintor neerlandés especializado en escenas domésticas de la vida burguesa. Es uno de los pintores neerlandeses más reconocidos del arte Barroco.",
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Johannes_Vermeer_-_Girl_with_a_Pearl_Earring.jpg"
  }
];

const museos = [
  {
    nombre: "Museo del Louvre",
    ciudad: "París",
    pais: "Francia",
    fundacion: 1793,
    tipo: "Museo de arte e historia",
    descripcion: "El Museo del Louvre es el museo nacional de Francia consagrado al arte anterior al impresionismo. Es considerado el museo más importante del mundo.",
    visitantesAnuales: 10000000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/6/66/Louvre_Museum_Wikimedia_Commons.jpg"
  },
  {
    nombre: "Museo de Arte Moderno (MoMA)",
    ciudad: "Nueva York",
    pais: "Estados Unidos",
    fundacion: 1929,
    tipo: "Museo de arte moderno y contemporáneo",
    descripcion: "El Museo de Arte Moderno de Nueva York es un museo de arte moderno y contemporáneo ubicado en Midtown Manhattan, Nueva York.",
    visitantesAnuales: 3000000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/3/38/Museum_of_Modern_Art_%28New_York_City%29.jpg"
  },
  {
    nombre: "Museo del Prado",
    ciudad: "Madrid",
    pais: "España",
    fundacion: 1819,
    tipo: "Museo de arte",
    descripcion: "El Museo Nacional del Prado es el principal museo nacional de España y uno de los más importantes del mundo.",
    visitantesAnuales: 3500000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Museo_del_Prado_2016_%2825185969599%29.jpg"
  },
  {
    nombre: "Museo Nacional Centro de Arte Reina Sofía",
    ciudad: "Madrid",
    pais: "España",
    fundacion: 1992,
    tipo: "Museo de arte moderno y contemporáneo",
    descripcion: "El Museo Nacional Centro de Arte Reina Sofía es el museo nacional español de arte del siglo XX y contemporáneo.",
    visitantesAnuales: 4500000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/8/83/Museo_Reina_Sofia.jpg"
  },
  {
    nombre: "Galería Uffizi",
    ciudad: "Florencia",
    pais: "Italia",
    fundacion: 1581,
    tipo: "Museo de arte",
    descripcion: "La Galería Uffizi es un palacio y museo en Florencia, Italia. Es uno de los museos más antiguos y famosos del mundo.",
    visitantesAnuales: 2000000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Uffizi_Gallery%2C_Florence.jpg"
  },
  {
    nombre: "Mauritshuis",
    ciudad: "La Haya",
    pais: "Países Bajos",
    fundacion: 1822,
    tipo: "Museo de arte",
    descripcion: "El Mauritshuis es un museo de arte en La Haya, Países Bajos. Alberga la Colección Real de Pinturas.",
    visitantesAnuales: 300000,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Mauritshuis.jpg"
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando carga de datos...');
    
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB Atlas');

    // Limpiar colecciones existentes
    await Artista.deleteMany({});
    await Museo.deleteMany({});
    await Pintura.deleteMany({});
    console.log('🗑️  Datos anteriores eliminados');

    // Insertar artistas
    const artistasCreados = await Artista.insertMany(artistas);
    console.log(`✅ ${artistasCreados.length} artistas creados`);

    // Insertar museos
    const museosCreados = await Museo.insertMany(museos);
    console.log(`✅ ${museosCreados.length} museos creados`);

    // Crear pinturas con referencias a artistas y museos
    const pinturas = [
      {
        titulo: "Mona Lisa",
        artistaId: artistasCreados[0]._id,
        museoId: museosCreados[0]._id,
        anio: "1503-1519",
        tecnica: "Óleo sobre tabla de álamo",
        dimensiones: "77 cm × 53 cm",
        descripcion: "La Mona Lisa, también conocida como La Gioconda, es una obra del Renacimiento italiano. El retrato muestra a una mujer con una expresión enigmática.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg"
      },
      {
        titulo: "La Última Cena",
        artistaId: artistasCreados[0]._id,
        museoId: museosCreados[0]._id,
        anio: "1495-1498",
        tecnica: "Pintura mural al temple y óleo",
        dimensiones: "460 cm × 880 cm",
        descripcion: "La Última Cena es una pintura mural original de Leonardo da Vinci ejecutada entre 1495 y 1498. Representa la última cena de Jesús con sus apóstoles.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4b/%C3%9Altima_Cena_-_Da_Vinci_5.jpg"
      },
      {
        titulo: "La Noche Estrellada",
        artistaId: artistasCreados[1]._id,
        museoId: museosCreados[1]._id,
        anio: "1889",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "73.7 cm × 92.1 cm",
        descripcion: "La Noche Estrellada es una obra maestra del pintor postimpresionista Vincent van Gogh. El cuadro muestra la vista desde la ventana de su habitación.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
      },
      {
        titulo: "Los Girasoles",
        artistaId: artistasCreados[1]._id,
        museoId: museosCreados[1]._id,
        anio: "1888",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "92 cm × 73 cm",
        descripcion: "Los Girasoles es el nombre de dos series de pinturas al óleo realizadas por el pintor holandés Vincent van Gogh.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Vincent_Willem_van_Gogh_128.jpg"
      },
      {
        titulo: "El Grito",
        artistaId: artistasCreados[3]._id,
        museoId: museosCreados[0]._id,
        anio: "1893",
        tecnica: "Óleo, temple y pastel sobre cartón",
        dimensiones: "91 cm × 73.5 cm",
        descripcion: "El Grito es el título de cuatro cuadros del noruego Edvard Munch. La obra representa una figura andrógina en primer plano con una expresión de angustia.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg"
      },
      {
        titulo: "Guernica",
        artistaId: artistasCreados[2]._id,
        museoId: museosCreados[3]._id,
        anio: "1937",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "349 cm × 776 cm",
        descripcion: "El Guernica es un famoso cuadro de Pablo Picasso, pintado en los meses de mayo y junio de 1937, cuyo título alude al bombardeo de Guernica.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/en/7/74/PicassoGuernica.jpg"
      },
      {
        titulo: "El Beso",
        artistaId: artistasCreados[4]._id,
        museoId: museosCreados[0]._id,
        anio: "1907-1908",
        tecnica: "Óleo y pan de oro sobre lienzo",
        dimensiones: "180 cm × 180 cm",
        descripcion: "El Beso es una obra del pintor austríaco Gustav Klimt, pintada entre 1907 y 1908. Es considerada una obra maestra del periodo Art Nouveau.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Gustav_Klimt_016.jpg"
      },
      {
        titulo: "La Joven de la Perla",
        artistaId: artistasCreados[5]._id,
        museoId: museosCreados[5]._id,
        anio: "1665",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "44.5 cm × 39 cm",
        descripcion: "La Joven de la Perla es una de las obras maestras del pintor neerlandés Johannes Vermeer. Es conocida como la 'Mona Lisa del Norte'.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0f/1665_Girl_with_a_Pearl_Earring.jpg"
      },
      {
        titulo: "El Nacimiento de Venus",
        artistaId: artistasCreados[0]._id,
        museoId: museosCreados[4]._id,
        anio: "1485",
        tecnica: "Temple sobre lienzo",
        dimensiones: "172.5 cm × 278.5 cm",
        descripcion: "El Nacimiento de Venus es una pintura de Sandro Botticelli. Representa a la diosa Venus emergiendo del mar como una mujer adulta.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg"
      },
      {
        titulo: "Las Meninas",
        artistaId: artistasCreados[0]._id,
        museoId: museosCreados[2]._id,
        anio: "1656",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "318 cm × 276 cm",
        descripcion: "Las Meninas es la obra maestra del pintor del Siglo de Oro español Diego Velázquez. Muestra una escena de la vida cotidiana de la corte española.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/9/99/Las_Meninas_01.jpg"
      },
      {
        titulo: "La Creación de Adán",
        artistaId: artistasCreados[0]._id,
        museoId: museosCreados[0]._id,
        anio: "1508-1512",
        tecnica: "Fresco",
        dimensiones: "280 cm × 570 cm",
        descripcion: "La Creación de Adán es un fresco en el techo de la Capilla Sixtina pintado por Miguel Ángel. Ilustra el episodio bíblico del Génesis.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg"
      },
      {
        titulo: "La Persistencia de la Memoria",
        artistaId: artistasCreados[2]._id,
        museoId: museosCreados[1]._id,
        anio: "1931",
        tecnica: "Óleo sobre lienzo",
        dimensiones: "24 cm × 33 cm",
        descripcion: "La Persistencia de la Memoria es un famoso cuadro del pintor español Salvador Dalí. Es conocido por sus relojes derretidos.",
        imagenUrl: "https://upload.wikimedia.org/wikipedia/en/d/dd/The_Persistence_of_Memory.jpg"
      }
    ];

    const pinturasCreadas = await Pintura.insertMany(pinturas);
    console.log(`✅ ${pinturasCreadas.length} pinturas creadas`);

    console.log('\n🎉 ¡Carga de datos completada exitosamente!');
    console.log(`📊 Total: ${artistasCreados.length} artistas, ${museosCreados.length} museos, ${pinturasCreadas.length} pinturas`);
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error cargando datos:', error);
    process.exit(1);
  }
}

seedDatabase();
