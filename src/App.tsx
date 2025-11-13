import Cadastro from "./componentes/cadastro/cadastro";
import Login from "./componentes/login/login";







function App() {


 return (
   <div>
     <h1>Diário Pessoal</h1>
     <Cadastro></Cadastro>
     <hr style={{ margin: '40px 0' }} />
     <Login></Login>
   </div>
 );
  
}


export default App
