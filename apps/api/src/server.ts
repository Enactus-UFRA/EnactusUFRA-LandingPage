import { app } from './app';

const parsedPort = Number(process.env.PORT);
const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 3333;

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
