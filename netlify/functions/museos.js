import { connectDB, Museo, Pintura } from './models.js';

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

    const path = event.path.replace('/.netlify/functions/museos', '').replace('/api/museos', '');
    const segments = path.split('/').filter(Boolean);
    const id = segments[0];

    // GET /api/museos - Obtener todos los museos
    if (event.httpMethod === 'GET' && !id) {
      const museos = await Museo.find().sort({ nombre: 1 });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          count: museos.length,
          data: museos
        })
      };
    }

    // GET /api/museos/:id - Obtener un museo por ID
    if (event.httpMethod === 'GET' && id) {
      const museo = await Museo.findById(id);

      if (!museo) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Museo no encontrado'
          })
        };
      }

      // Obtener también las pinturas del museo
      const pinturas = await Pintura.find({ museoId: id }).populate('artistaId');

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: {
            ...museo.toObject(),
            pinturas
          }
        })
      };
    }

    // POST /api/museos - Crear nuevo museo
    if (event.httpMethod === 'POST') {
      const data = JSON.parse(event.body);
      const museo = new Museo(data);
      await museo.save();

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          success: true,
          data: museo
        })
      };
    }

    // PUT /api/museos/:id - Actualizar museo
    if (event.httpMethod === 'PUT' && id) {
      const data = JSON.parse(event.body);
      const museo = await Museo.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
      });

      if (!museo) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Museo no encontrado'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: museo
        })
      };
    }

    // DELETE /api/museos/:id - Eliminar museo
    if (event.httpMethod === 'DELETE' && id) {
      const museo = await Museo.findByIdAndDelete(id);

      if (!museo) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Museo no encontrado'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          message: 'Museo eliminado correctamente'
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
    console.error('Error en función museos:', error);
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
