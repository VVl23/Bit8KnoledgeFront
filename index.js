require('dotenv').config();
const express = require('express');
const app = express();

// Указываем шаблонизатор
app.set('view engine', 'ejs');

// Указываем папку с js, css и картинками
app.use(express.static('public'));

const dataE =
{
    API_LINK: process.env.API_LINK
}

// Связываем адреса и их страницы
app.get('/', (req, res) => res.render('index'));
app.get('/info', (req, res) => res.render('info'));
app.get('/contacts', (req, res) => res.render('contacts'));
app.get('/login', (req, res) => res.render('login', { dataE }));
app.get('/personalkab', (req, res) => res.render('personalkab'));
app.get('/kurs', (req, res) => res.render('kurs', { dataE }));
app.get('/finishtest', (req, res) => res.render('finishtest'));
app.get('/settings', (req, res) => res.render('settings'));
app.get('/chatwithbot', (req, res) => res.render('chatwithbot', { dataE }));
app.get('/test', (req, res) => {
    const id = req.query.id
    const idString = JSON.parse(id);
    obj =
    {
        idString,
        dataE
    }
    res.render('test', { obj })
});

// Запускаем сервер
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

