const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Ruta absoluta a la carpeta uploads
const uploadsPath = path.join(__dirname, 'uploads');

// Crea la carpeta uploads si no existe
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log('Carpeta "uploads" creada.');
} else {
  console.log('Carpeta "uploads" ya existe.');
}

app.use(cors());
app.use(express.json());

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(__dirname));
app.use('/uploads', express.static('uploads'));

// Ruta principal - redirigir a login
app.get('/', (req, res) => {
  res.redirect('/login.html');
});

// Endpoint para login (simula autenticación por código y pin)
app.post('/api/login', (req, res) => {
    // Leer datos actualizados en cada petición
    const datos = JSON.parse(fs.readFileSync('./datos.json', 'utf8'));

    const { codigo, pin } = req.body;

    // Buscar cliente en el array
    const cliente = datos.find(c => c.codigo === codigo && c.pin === pin);
    
    if (cliente) {
        return res.json({
            success: true,
            cliente: cliente,
            documentos: cliente.documentos.map(url => ({
                nombre: url.split('/').pop(),
                url: url
            }))
        });
    } else {
        return res.json({ success: false });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
    if (process.env.NODE_ENV === 'production') {
        console.log('🌐 Portal del Bufete desplegado en Render.com');
        console.log('📱 Accesible desde cualquier dispositivo con internet');
    } else {
        console.log(`Acceso local: http://localhost:${PORT}`);
        console.log(`Acceso desde red local: http://192.168.0.5:${PORT}/login.html`);
    }
});
 
