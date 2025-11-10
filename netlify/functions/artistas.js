import { connectDB, Artista, Pintura } from './models.js';

export async function handler(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    await connectDB();

    const path = event.path.replace('/.netlify/functions/artistas', '').replace('/api/artistas', '');
    const segments = path.split('/').filter(Boolean);
    const id = segments[0];

    // GET /api/artistas - Obtener todos los artistas
    if (event.httpMethod === 'GET' && !id) {
      const artistas = await Artista.find().sort({ nombreCompleto: 1 });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          count: artistas.length,
          data: artistas
        })
      };
    }

    // GET /api/artistas/:id - Obtener un artista por ID
    if (event.httpMethod === 'GET' && id) {
      const artista = await Artista.findById(id);

      if (!artista) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Artista no encontrado'
          })
        };
      }

      // Obtener también las pinturas del artista
      const pinturas = await Pintura.find({ artistaId: id }).populate('museoId');

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: {
            ...artista.toObject(),
            pinturas
          }
        })
      };
    }

    // POST /api/artistas - Crear nuevo artista
    if (event.httpMethod === 'POST') {
      const data = JSON.parse(event.body);
      const artista = new Artista(data);
      await artista.save();

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          success: true,
          data: artista
        })
      };
    }

    // PUT /api/artistas/:id - Actualizar artista
    if (event.httpMethod === 'PUT' && id) {
      const data = JSON.parse(event.body);
      const artista = await Artista.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
      });

      if (!artista) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Artista no encontrado'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: artista
        })
      };
    }

    // DELETE /api/artistas/:id - Eliminar artista
    if (event.httpMethod === 'DELETE' && id) {
      const artista = await Artista.findByIdAndDelete(id);

      if (!artista) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Artista no encontrado'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          message: 'Artista eliminado correctamente'
        })
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Método no permitido'
      })
    };

  } catch (error) {
    console.error('Error en función artistas:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: error.message || 'Error interno del servidor'
      })
    };
  }
}
