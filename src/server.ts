import app from './app';
import 'dotenv/config';


const PORT = Number(process.env.PORT) || 3004
app.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}`);
});
