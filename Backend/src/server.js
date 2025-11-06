import express from 'express';
import cors from 'cors';
import { displayHome } from './controllers/homeController.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import verifyToken from './middleware/verifyToken.js';

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes 
app.get('/', displayHome);
app.use('/auth', authRoutes);
app.use('/users', userRoutes);


app.get('/protected', verifyToken, (req, res) => {
    res.json({
        message: '¡Has accedido a la ruta protegida!',
        user: req.user
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log('\n  RUTAS IMPLEMENTADAS:');
    console.log('GET  /');
    console.log('POST /auth/signin');
    console.log('GET  /users');
    console.log('GET  /users/:id');
    console.log('POST /users');
    console.log('PUT  /users/:id');
    console.log('DELETE /users/:id');
    console.log('GET  /protected');
});