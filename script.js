import express from 'express' 
import { Sequelize, DataTypes } from 'sequelize'
import path from 'path'

const app = express()
const port = 5000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('.'))

const sequelize = new Sequelize('sqlite::memory:');

try {
    await sequelize.authenticate();
    console.log('работает');
} catch (e) {
    console.error('не работаент', e);
    process.exit(1);
}

const User = sequelize.define(
    'User',
    {
        email: {
            type:  DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
)

await sequelize.sync();

// Маршруты
app.get('/', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'index.html'))
})

app.post('/api/users', async (req, res) => {
    try {
        const { email, password } = req.body
        
        if (!email || !password) {
            return res.status(400).send('Email и пароль обязательны')
        }
        
        const user = await User.create({
            email: email,
            password: password
        })
        
        res.send('Пользователь создан успешно!')
    } catch (error) {
        console.error('Ошибка при создании пользователя:', error)
        res.status(500).send('Ошибка сервера')
    }
})

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`)
})

