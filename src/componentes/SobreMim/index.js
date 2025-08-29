import styles from './SobreMim.module.css';

function SobreMim (){
    return(
        
            <div className={styles.primeiraDivisao}>
                
                <div className={styles.segundaDivisao}>

                    <h2 className={styles.subtitulo}>Sobre mim</h2>

                    <p className={styles.paragrafo}>Olá! Meu nome é Maria Clara Pereira da Silva e sou desenvolvedora de software apaixonada por tecnologia, inovação e aprendizado constante. Minha jornada na programação começou ainda na adolescência, quando descobri que podia transformar ideias em soluções reais com apenas algumas linhas de código — e desde então, nunca mais parei.</p>
                    <p className={styles.paragrafo}>Sou formada em Ciência da Computação e atuo há mais de 5 anos como desenvolvedora full stack, trabalhando principalmente com JavaScript, Python, React, Node.js e Django. Tenho uma queda especial por tudo que envolve web, automação e inteligência artificial, e estou sempre em busca de novos desafios que me tirem da zona de conforto.</p>
                    <p className={styles.paragrafo}>Além do meu trabalho como dev, gosto muito de compartilhar conhecimento. Escrevo aqui no blog sobre programação, carreira na área de tecnologia e tendências que estão moldando o nosso futuro digital. Acredito de verdade que tecnologia é para todos, e por isso também participo de iniciativas voltadas para inclusão e formação de novos talentos na área.</p>
                    <p className={styles.paragrafo}>Se você gosta de trocar ideias sobre código, tecnologia e inovação, seja bem-vindo(a)!</p>

                </div>

                <div>
                    <img className={styles.fotoSobreMim} src='https://i.pinimg.com/736x/b0/f3/ce/b0f3ce5ad5f82cafa7a2e05041ae3189.jpg'/>
                </div>

            </div>

            
       
    )
}

export default SobreMim