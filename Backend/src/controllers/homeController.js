export const displayHome = (req, res) => {
    res.json({
        message: 'Servidor funcionando!',
        practice: 'Laboratorio IX - UCA - REST API',
        version: '1.0.0',
        routes: {
            home: 'GET /',
            auth: 'POST /auth/signin',
            users: {
                list: 'GET /users',
                get: 'GET /users/:id',
                create: 'POST /users',
                update: 'PUT /users/:id',
                delete: 'DELETE /users/:id'
            },
            protected: 'GET /protected'
        }
    });
};