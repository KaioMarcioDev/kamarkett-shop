import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';


const app = express()


//Configuração para resolver o _dirname ES6
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

//Sevir aequivos estaticos da pasta public
app.use(express.static(path.join(__dirname, 'public')))

//Rota principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))           
    }
)

export default app