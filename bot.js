const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', qr => {
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => console.log('BOT UDAH ON!'));
client.on('message', msg => {
  if (msg.body.toLowerCase() === 'halo') msg.reply('halo juga sayang 💗');
});

client.initialize();

const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot ON!'));
app.listen(3000);
