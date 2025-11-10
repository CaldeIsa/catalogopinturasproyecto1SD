import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    return;
  }

  const MONGODB_URI = process.env.MONGODB_URI;
  
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno');
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('✅ Conectado a MongoDB Atlas');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    throw error;
  }
}

// Modelo de Artista
const artistaSchema = new mongoose.Schema({
  nombreCompleto: { type: String, required: true },
  fechaNacimiento: { type: Date, required: true },
  fechaMuerte: { type: Date },
  nacionalidad: { type: String, required: true },
  movimiento: { type: String, required: true },
  biografia: { type: String, required: true },
  imagenUrl: { type: String, required: true },
}, {
  timestamps: true,
});

export const Artista = mongoose.models.Artista || mongoose.model('Artista', artistaSchema);

// Modelo de Museo
const museoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  ciudad: { type: String, required: true },
  pais: { type: String, required: true },
  fundacion: { type: Number, required: true },
  tipo: { type: String, required: true },
  descripcion: { type: String, required: true },
  visitantesAnuales: { type: Number },
  imagenUrl: { type: String, required: true },
}, {
  timestamps: true,
});

export const Museo = mongoose.models.Museo || mongoose.model('Museo', museoSchema);

// Modelo de Pintura
const pinturaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  artistaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Artista', required: true },
  museoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Museo', required: true },
  anio: { type: String, required: true },
  tecnica: { type: String, required: true },
  dimensiones: { type: String, required: true },
  descripcion: { type: String, required: true },
  imagenUrl: { type: String, required: true },
}, {
  timestamps: true,
});

export const Pintura = mongoose.models.Pintura || mongoose.model('Pintura', pinturaSchema);
