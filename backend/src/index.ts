import express, { Express } from "express";
import cors from 'cors';
import morgan from 'morgan';
import router from './routes/ejecutar';

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(
  cors(
    {
      origin: '*',
    }
  )
);
app.use(morgan("dev"));
app.use(express.json());

app.use("/api", router)

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
