import bcrypt from 'bcryptjs';

// BASE DE DATOS MOCK 
const mockUsers = [
    { id: 1, name: "Jerry", email: "jerry@example.com", password: "$2a$10$8A9B8C7D6E5F4G3H2I1J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6" },
    { id: 2, name: "Juana Menjivar", email: "juana.menjivar@uca.edu.sv", password: "$2a$10$Hola90i88hashedpasswordexample1234567890" },
    { id: 3, name: "Carlos Rodríguez", email: "carlos.rodriguez@uca.edu.sv", password: "$2a$10$jsdibsijM0hashedpasswordexample123456789" },
    { id: 4, name: "Ana Martínez", email: "ana.martinez@uca.edu.sv", password: "$2a$10$Ljnlm89pnhhashedpasswordexample123456789" },
    { id: 5, name: "Luis Hernández", email: "luis.hernandez@uca.edu.sv", password: "$2a$10$dmodjijmklhashedpasswordexample123456789" }
];

// GET Todos los usuarios 
export const getUsers = async (req, res) => {
    try {
        console.log('Listando todos los usuarios');

        const usersWithoutPasswords = mockUsers.map(user => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        });
        res.json(usersWithoutPasswords);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ error: error.message });
    }
};

// GET 
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`Buscando usuario con ID: ${id}`);

        const user = mockUsers.find(u => u.id === parseInt(id));

        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        console.log('Usuario encontrado:', user.email);

        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({ error: error.message });
    }
};

// POST
export const createUser = async (req, res) => {
    try {
        const { id, name, email, password } = req.body;

        console.log('Creando usuario:', { id, name, email });


        if (id) {
            const existingId = mockUsers.find(u => u.id === parseInt(id));
            if (existingId) {
                return res.status(400).json({ error: 'El ID ya está en uso' });
            }
        }


        const existingEmail = mockUsers.find(u => u.email === email);
        if (existingEmail) {
            return res.status(400).json({ error: 'El email ya está registrado' });
        }


        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('Password hasheada creada');


        const newId = id ? parseInt(id) : (mockUsers.length > 0 ? Math.max(...mockUsers.map(u => u.id)) + 1 : 1);

        const newUser = {
            id: newId,
            name: name,
            email: email,
            password: hashedPassword
        };


        mockUsers.push(newUser);

        console.log('Usuario creado exitosamente con ID:', newId);


        const { password: _, ...userResponse } = newUser;
        res.status(201).json(userResponse);

    } catch (error) {
        console.error('Error al crear usuario:', error);
        res.status(500).json({ error: error.message });
    }
};

// PUT 
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        console.log(`Actualizando usuario ID: ${id}`, { name, email });

        const userIndex = mockUsers.findIndex(u => u.id === parseInt(id));

        if (userIndex === -1) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }


        const emailExists = mockUsers.some(u => u.email === email && u.id !== parseInt(id));
        if (emailExists) {
            return res.status(400).json({ error: 'El email ya está en uso' });
        }


        mockUsers[userIndex] = {
            ...mockUsers[userIndex],
            name: name,
            email: email
        };

        console.log('Usuario actualizado exitosamente');


        const { password, ...userWithoutPassword } = mockUsers[userIndex];
        res.json(userWithoutPassword);

    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({ error: error.message });
    }
};

// DELETE 
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`Eliminando usuario ID: ${id}`);

        const userIndex = mockUsers.findIndex(u => u.id === parseInt(id));

        if (userIndex === -1) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }


        const deletedUser = mockUsers.splice(userIndex, 1)[0];

        console.log('Usuario eliminado:', deletedUser.email);
        res.json({
            message: `Usuario ${deletedUser.name} eliminado exitosamente`,
            deletedUser: {
                id: deletedUser.id,
                name: deletedUser.name,
                email: deletedUser.email
            }
        });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({ error: error.message });
    }
};