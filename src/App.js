import Banner from "./componentes/Banner";

import Menu from "./componentes/Menu";
import Projetos from "./componentes/Projetos";
import Habilidades from "./componentes/Habilidades";
import SobreMim from "./componentes/SobreMim";
import Contato from "./componentes/Contato";
import Rodape from "./componentes/Rodape";
import ScrollToTopButton from "./componentes/ScrollToTopButton";


function App() {
  return (
    <div>
      <Menu/>
      <Banner/>

      <section id="sobremim">
         <SobreMim/>
      </section>
      <section id="projetos">
        <Projetos />
      </section>
      <section id ="habilidades">
       <Habilidades/>
      </section>
      <section id="contato">
        <Contato/>
      </section>
      <Rodape/>

      <ScrollToTopButton/>

      
    </div>
  );
}

export default App;
