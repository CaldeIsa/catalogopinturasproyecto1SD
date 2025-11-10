import { connectDB, Pintura } from './models.js';

export async function handler(event) {
  // Headers CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Manejar preflight OPTIONS
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    await connectDB();

    const path = event.path.replace('/.netlify/functions/pinturas', '').replace('/api/pinturas', '');
    const segments = path.split('/').filter(Boolean);
    const id = segments[0];

    // GET /api/pinturas - Obtener todas las pinturas
    if (event.httpMethod === 'GET' && !id) {
      const pinturas = await Pintura.find()
        .populate('artistaId')
        .populate('museoId')
        .sort({ titulo: 1 });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          count: pinturas.length,
          data: pinturas
        })
      };
    }

    // GET /api/pinturas/:id - Obtener una pintura por ID
    if (event.httpMethod === 'GET' && id) {
      const pintura = await Pintura.findById(id)
        .populate('artistaId')
        .populate('museoId');

      if (!pintura) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Pintura no encontrada'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: pintura
        })
      };
    }

    // POST /api/pinturas - Crear nueva pintura
    if (event.httpMethod === 'POST') {
      const data = JSON.parse(event.body);
      const pintura = new Pintura(data);
      await pintura.save();

      const pinturaCompleta = await Pintura.findById(pintura._id)
        .populate('artistaId')
        .populate('museoId');

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          success: true,
          data: pinturaCompleta
        })
      };
    }

    // PUT /api/pinturas/:id - Actualizar pintura
    if (event.httpMethod === 'PUT' && id) {
      const data = JSON.parse(event.body);
      const pintura = await Pintura.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
      })
        .populate('artistaId')
        .populate('museoId');

      if (!pintura) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Pintura no encontrada'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          data: pintura
        })
      };
    }

    // DELETE /api/pinturas/:id - Eliminar pintura
    if (event.httpMethod === 'DELETE' && id) {
      const pintura = await Pintura.findByIdAndDelete(id);

      if (!pintura) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            success: false,
            error: 'Pintura no encontrada'
          })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          message: 'Pintura eliminada correctamente'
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
    console.error('Error en función pinturas:', error);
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
