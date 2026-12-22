html
    <!-- LOGIN E CADASTRO -->
    <main id="homePage" class="page login-page active">
        <section class="login-visual">
            <div class="brand brand-light">
                <span class="brand-mark">S</span>
                <span>Skin<span>Connect</span></span>
            </div>

            <div class="visual-copy">
                <span class="eyebrow light-eyebrow">CUIDADO • INFORMAÇÃO • PREVENÇÃO</span>
                <h1>Conhecimento que protege. <em>Cuidado que transforma.</em></h1>
                <p>Um espaço para aprender sobre a saúde da pele, reconhecer sinais de alerta e descobrir caminhos para buscar orientação.</p>

                <div class="visual-points">
                    <div><span class="point-icon">✓</span> Informação acessível e educativa</div>
                    <div><span class="point-icon">✓</span> Dicas práticas de prevenção</div>
                    <div><span class="point-icon">✓</span> Orientação sobre onde procurar ajuda</div>
                </div>
            </div>

            <div class="sun-orbit" aria-hidden="true"><span></span></div>
            <p class="visual-note">Sua pele merece atenção todos os dias.</p>
        </section>

        <section class="login-panel">
            <div class="login-card">
                <div class="brand brand-dark">
                    <span class="brand-mark">S</span>
                    <span>Skin<span>Connect</span></span>
                </div>

                <div class="login-heading">
                    <span class="eyebrow">SEJA BEM-VINDO(A)</span>
                    <h2 id="formTitle">Acesse sua conta</h2>
                    <p id="formSubtitle">Entre para explorar conteúdos e informações de cuidado.</p>
                </div>

                <div class="tabs" role="tablist" aria-label="Acesso">
                    <button class="tab active" id="loginTab" type="button" onclick="showLogin()">Entrar</button>
                    <button class="tab" id="registerTab" type="button" onclick="showRegister()">Criar conta</button>
                </div>

                <div id="message" class="form-message" role="status" aria-live="polite"></div>

                <form id="loginForm">
                    <label class="field-label" for="loginEmail">E-mail</label>
                    <div class="input-wrap">
                        <span class="input-symbol">✉</span>
                        <input id="loginEmail" type="email" placeholder="seuemail@exemplo.com" autocomplete="email" required>
                    </div>

                    <label class="field-label" for="loginPassword">Senha</label>
                    <div class="input-wrap">
                        <span class="input-symbol">▣</span>
                        <input id="loginPassword" type="password" placeholder="Digite sua senha" autocomplete="current-password" required>
                        <button class="password-toggle" type="button" onclick="togglePassword('loginPassword', this)" aria-label="Mostrar senha">◉</button>
                    </div>

                    <div class="form-options">
                        <label class="check-label">
            <input type="checkbox" id="rememberMe">
            <span>Manter conectado</span>
          </label>
                        <button class="text-button" type="button" onclick="forgotPassword()">Esqueceu a senha?</button>
                    </div>

                    <button class="primary-button full-button" type="submit">
          Entrar na plataforma <span>→</span>
        </button>
                </form>

                <form id="registerForm" class="hidden">
                    <label class="field-label" for="fullName">Nome completo</label>
                    <div class="input-wrap">
                        <span class="input-symbol">♙</span>
                        <input id="fullName" type="text" placeholder="Como podemos te chamar?" autocomplete="name" required>
                    </div>

                    <label class="field-label" for="registerEmail">E-mail</label>
                    <div class="input-wrap">
                        <span class="input-symbol">✉</span>
                        <input id="registerEmail" type="email" placeholder="seuemail@exemplo.com" autocomplete="email" required>
                    </div>

                    <label class="field-label" for="registerPassword">Senha</label>
                    <div class="input-wrap">
                        <span class="input-symbol">▣</span>
                        <input id="registerPassword" type="password" placeholder="Mínimo de 8 caracteres" autocomplete="new-password" required>
                        <button class="password-toggle" type="button" onclick="togglePassword('registerPassword', this)" aria-label="Mostrar senha">◉</button>
                    </div>

                    <label class="field-label" for="confirmPassword">Confirme sua senha</label>
                    <div class="input-wrap">
                        <span class="input-symbol">▣</span>
                        <input id="confirmPassword" type="password" placeholder="Digite a senha novamente" autocomplete="new-password" required>
                    </div>

                    <button class="primary-button full-button register-submit" type="submit">
          Criar minha conta <span>→</span>
        </button>
                </form>

                <p class="privacy-note">
                    Ao continuar, você concorda com nossos
                    <button class="text-button" type="button" onclick="showInfo('Termos de uso','O SkinConnect é um projeto educativo. As informações não substituem avaliação, diagnóstico ou orientação de profissionais de saúde.')">termos de uso</button>                        e
                    <button class="text-button" type="button" onclick="showInfo('Privacidade','Este protótipo não envia nem armazena seus dados em um servidor. Não utilize informações pessoais reais nesta demonstração.')">avisos de privacidade</button>.
                </p>
            </div>
        </section>
    </main>

    <!-- ÁREA INTERNA -->
    <div id="appPage" class="page app-page">

        <header class="topbar">
            <a class="brand brand-dark brand-link" href="#" onclick="goTo('campaignsPage'); return false;">
                <span class="brand-mark">S</span>
                <span>Skin<span>Connect</span></span>
            </a>

            <nav class="main-nav" aria-label="Navegação principal">
                <button class="nav-link active" data-page="campaignsPage" onclick="goTo('campaignsPage')">Início</button>
                <button class="nav-link" data-page="educationPage" onclick="goTo('educationPage')">Aprenda</button>
                <button class="nav-link" data-page="helpPage" onclick="goTo('helpPage')">Ajuda e prevenção</button>
            </nav>

            <div class="topbar-actions">
                <span class="user-greeting" id="userGreeting">Olá!</span>
                <button class="logout-button" onclick="logout()">Sair <span>↗️</span></button>
                <button class="menu-toggle" onclick="toggleMenu()" aria-label="Abrir menu">☰</button>
            </div>
        </header>

        <!-- PÁGINA DE CAMPANHAS -->
        <section id="campaignsPage" class="content-page active">

            <div class="hero hero-campaign">
                <div class="hero-copy">
                    <span class="eyebrow light-eyebrow">
          <span class="live-dot"></span> DEZEMBRO LARANJA
                    </span>
                    <h1>O cuidado com a pele começa com a <em>informação.</em></h1>
                    <p>Conheça os cuidados diários, aprenda a observar sua pele e compartilhe informação de qualidade.</p>

                    <div class="hero-actions">
                        <button class="primary-button" onclick="goTo('educationPage')">Quero aprender <span>→</span></button>
                        <button class="outline-button" onclick="goTo('helpPage')">Onde buscar ajuda</button>
                    </div>
                </div>

                <div class="hero-art" aria-hidden="true">
                    <div class="sun-disc"></div>
                    <div class="sun-person">☀</div>
                    <div class="art-caption">PREVENIR É UM ATO DE CUIDADO</div>
                </div>
                <div class="hero-decoration"></div>
            </div>

            <section class="section-block intro-section">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">NOSSA MISSÃO</span>
                        <h2>Informação que faz a diferença</h2>
                    </div>
                    <p>Pequenas atitudes diárias ajudam a proteger a pele. Comece por aqui!</p>
                </div>

                <div class="mission-grid">
                    <article class="mission-card">
                        <span class="mission-icon yellow">☀</span>
                        <h3>Prevenção</h3>
                        <p>Descubra hábitos que ajudam a reduzir a exposição excessiva ao sol.</p>
                    </article>

                    <article class="mission-card">
                        <span class="mission-icon blue">◉</span>
                        <h3>Conhecimento</h3>
                        <p>Entenda o que observar na pele e quais mudanças merecem atenção.</p>
                    </article>

                    <article class="mission-card">
                        <span class="mission-icon orange">♡</span>
                        <h3>Orientação</h3>
                        <p>Saiba quando e onde procurar um serviço de saúde.</p>
                    </article>
                </div>
            </section>

            <section class="section-block campaign-section">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">CAMPANHA EDUCATIVA</span>
                        <h2>Seis atitudes para cuidar da sua pele</h2>
                    </div>
                    <p>Proteção solar é importante em todas as estações.</p>
                </div>

                <div class="campaign-grid">
                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">🧴</span><span class="card-number">01</span></div>
                        <h3>Use protetor solar</h3>
                        <p>Escolha um produto adequado e reaplique conforme as orientações do rótulo, especialmente após suor intenso, água ou secar-se com toalha.</p>
                        <span class="card-tag">Proteção diária</span>
                    </article>

                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">🧢</span><span class="card-number">02</span></div>
                        <h3>Use barreiras físicas</h3>
                        <p>Prefira chapéus, bonés, óculos com proteção UV e roupas que cubram a pele.</p>
                        <span class="card-tag">Proteção extra</span>
                    </article>

                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">🌳</span><span class="card-number">03</span></div>
                        <h3>Procure sombra</h3>
                        <p>Reduza a exposição direta ao sol, principalmente nos horários de maior intensidade da radiação UV.</p>
                        <span class="card-tag">Escolhas conscientes</span>
                    </article>

                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">🔎</span><span class="card-number">04</span></div>
                        <h3>Observe sua pele</h3>
                        <p>Preste atenção em manchas, pintas ou feridas que mudam de aparência ou não cicatrizam.</p>
                        <span class="card-tag">Atenção aos sinais</span>
                    </article>

                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">☁️</span><span class="card-number">05</span></div>
                        <h3>Proteja-se mesmo nublado</h3>
                        <p>A radiação ultravioleta também pode atingir a pele em dias nublados. Mantenha os cuidados.</p>
                        <span class="card-tag">Todo dia importa</span>
                    </article>

                    <article class="campaign-card">
                        <div class="card-top"><span class="card-icon">🩺</span><span class="card-number">06</span></div>
                        <h3>Busque orientação</h3>
                        <p>Se notar uma alteração suspeita, procure uma unidade de saúde para avaliação profissional.</p>
                        <span class="card-tag">Cuidado responsável</span>
                    </article>
                </div>
            </section>

            <section class="wide-cta">
                <div>
                    <span class="eyebrow light-eyebrow">VAMOS APRENDER JUNTOS?</span>
                    <h2>Conhecer os sinais é um passo importante.</h2>
                    <p>Acesse nosso conteúdo educativo e saiba o que observar.</p>
                </div>
                <button class="light-button" onclick="goTo('educationPage')">Explorar conteúdos <span>→</span></button>
            </section>
        </section>

        <!-- PÁGINA EDUCATIVA -->
        <section id="educationPage" class="content-page">
            <div class="page-hero education-hero">
                <div>
                    <span class="eyebrow light-eyebrow">INFORMAÇÃO É PREVENÇÃO</span>
                    <h1>Conheça melhor o <em>câncer de pele.</em></h1>
                    <p>Aprenda de forma simples sobre os tipos, os sinais de alerta e os cuidados com a saúde da pele.</p>
                </div>
                <div class="education-symbol" aria-hidden="true">✳</div>
            </div>

            <section class="section-block">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">ENTENDA O ASSUNTO</span>
                        <h2>O que é câncer de pele?</h2>
                    </div>
                </div>

                <div class="info-feature">
                    <div class="feature-symbol">＋</div>
                    <div>
                        <p>É o crescimento anormal de células da pele. Existem diferentes tipos, e a doença pode se manifestar de maneiras variadas. A exposição excessiva à radiação ultravioleta é um importante fator de risco.</p>
                        <p><strong>Importante:</strong> somente um profissional de saúde pode avaliar uma lesão e indicar os exames necessários. Uma alteração na pele não significa, por si só, que seja câncer.</p>
                    </div>
                </div>
            </section>

            <section class="section-block soft-section">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">FIQUE ATENTO(A)</span>
                        <h2>Sinais que merecem avaliação</h2>
                    </div>
                    <p>Observe mudanças e procure orientação quando perceber algo diferente.</p>
                </div>

                <div class="warning-grid">
                    <article class="warning-card">
                        <span>01</span>
                        <h3>Mancha que muda</h3>
                        <p>Uma pinta ou mancha que cresce, muda de cor, formato ou aparência.</p>
                    </article>
                    <article class="warning-card">
                        <span>02</span>
                        <h3>Ferida que não cicatriza</h3>
                        <p>Lesão que não melhora, sangra com facilidade ou forma crostas repetidamente.</p>
                    </article>
                    <article class="warning-card">
                        <span>03</span>
                        <h3>Nova lesão</h3>
                        <p>Uma marca nova ou diferente das outras, especialmente se continuar mudando.</p>
                    </article>
                </div>
            </section>

            <section class="section-block">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">REGRA ABCDE</span>
                        <h2>Uma maneira de observar pintas</h2>
                    </div>
                    <p>É um guia de atenção, não um método de diagnóstico.</p>
                </div>

                <div class="abcde-grid">
                    <article><b>A</b>
                        <div>
                            <h3>Assimetria</h3>
                            <p>Uma metade é diferente da outra.</p>
                        </div>
                    </article>
                    <article><b>B</b>
                        <div>
                            <h3>Bordas</h3>
                            <p>Contorno irregular ou mal definido.</p>
                        </div>
                    </article>
                    <article><b>C</b>
                        <div>
                            <h3>Cor</h3>
                            <p>Variação de tons na mesma lesão.</p>
                        </div>
                    </article>
                    <article><b>D</b>
                        <div>
                            <h3>Diâmetro</h3>
                            <p>Lesão maior que cerca de 6 mm pode merecer atenção, mas lesões menores também precisam ser avaliadas se mudarem.</p>
                        </div>
                    </article>
                    <article><b>E</b>
                        <div>
                            <h3>Evolução</h3>
                            <p>Mudança de tamanho, forma, cor ou sintomas ao longo do tempo.</p>
                        </div>
                    </article>
                </div>
            </section>

            <section class="mascot-panel">
                <div class="mascot-face" aria-hidden="true">☀️</div>
                <div>
                    <span class="eyebrow">UMA DICA DO LARANJITO</span>
                    <h2>Não espere sentir dor para cuidar da sua pele!</h2>
                    <p>Observe seu corpo, adote hábitos de proteção e procure uma unidade de saúde se notar alguma alteração. Informação ajuda, mas avaliação profissional é fundamental.</p>
                </div>
            </section>

            <section class="sources-strip">
                <div>
                    <span class="eyebrow">FONTES DE INFORMAÇÃO</span>
                    <h2>Aprenda também com fontes oficiais</h2>
                    <p>Consulte materiais atualizados de instituições de saúde.</p>
                </div>
                <div class="source-links">
                    <a href="https://www.gov.br/inca/pt-br" target="_blank" rel="noopener noreferrer">INCA ↗️</a>
                    <a href="https://www.gov.br/saude/pt-br" target="_blank" rel="noopener noreferrer">Ministério da Saúde ↗️</a>
                    <a href="https://www.sbd.org.br/" target="_blank" rel="noopener noreferrer">Sociedade Brasileira de Dermatologia ↗️</a>
                </div>
            </section>
        </section>

        <!-- PÁGINA DE AJUDA E PREVENÇÃO -->
        <section id="helpPage" class="content-page">
            <div class="page-hero help-hero">
                <div>
                    <span class="eyebrow light-eyebrow">VOCÊ NÃO PRECISA TER DÚVIDAS SOZINHO(A)</span>
                    <h1>O próximo passo é saber <em>onde buscar ajuda.</em></h1>
                    <p>Se perceber uma alteração na pele, procure orientação. Cuidar da saúde também é saber pedir ajuda.</p>
                </div>
                <div class="help-symbol" aria-hidden="true">♡</div>
            </div>

            <section class="section-block">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">CAMINHO DO CUIDADO</span>
                        <h2>Onde procurar atendimento?</h2>
                    </div>
                    <p>No Brasil, você pode começar pela rede pública de saúde.</p>
                </div>

                <div class="help-steps">
                    <article class="help-step">
                        <span class="step-count">01</span>
                        <div>
                            <h3>Unidade Básica de Saúde (UBS)</h3>
                            <p>Procure a UBS mais próxima da sua residência e relate a alteração percebida. A equipe poderá realizar a avaliação inicial e orientar os próximos passos.</p>
                            <a href="https://www.gov.br/saude/pt-br/composicao/saps/estrategia-saude-da-familia" target="_blank" rel="noopener noreferrer">Conheça a Atenção Primária ↗️</a>
                        </div>
                    </article>

                    <article class="help-step">
                        <span class="step-count">02</span>
                        <div>
                            <h3>Avaliação e encaminhamento</h3>
                            <p>Se necessário, a equipe de saúde poderá encaminhar você para avaliação especializada, como dermatologia, conforme os fluxos da rede de saúde local.</p>
                        </div>
                    </article>

                    <article class="help-step">
                        <span class="step-count">03</span>
                        <div>
                            <h3>Exames e acompanhamento</h3>
                            <p>O profissional de saúde decidirá se são necessários exames, procedimentos ou acompanhamento. Siga as orientações recebidas.</p>
                        </div>
                    </article>
                </div>

                <div class="help-callout">
                    <span class="callout-icon">ⓘ</span>
                    <p><strong>Não sabe onde fica a UBS mais próxima?</strong> Consulte os canais oficiais da Secretaria de Saúde do seu município ou procure a unidade de saúde de referência da sua região. Em caso de dúvida, o Disque Saúde 136 pode orientar
                        sobre serviços do SUS.</p>
                </div>
            </section>

            <section class="section-block soft-section">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">PREVENÇÃO NO DIA A DIA</span>
                        <h2>Cuide da sua pele em qualquer estação</h2>
                    </div>
                </div>

                <div class="prevention-layout">
                    <div class="prevention-main">
                        <div class="prevention-big-icon">☀</div>
                        <h3>Proteja-se da radiação UV</h3>
                        <p>Adote uma combinação de medidas: sombra, roupas adequadas, chapéu, óculos com proteção UV e protetor solar. Nenhuma medida isolada oferece proteção total.</p>
                    </div>

                    <div class="prevention-list">
                        <div><span>✓</span>
                            <p>Use protetor solar de amplo espectro, FPS 30 ou maior, conforme orientação do produto.</p>
                        </div>
                        <div><span>✓</span>
                            <p>Reaplique o protetor conforme o rótulo, especialmente após entrar na água ou suar.</p>
                        </div>
                        <div><span>✓</span>
                            <p>Evite exposição solar intensa e procure sombra sempre que possível.</p>
                        </div>
                        <div><span>✓</span>
                            <p>Não utilize câmaras de bronzeamento artificial.</p>
                        </div>
                        <div><span>✓</span>
                            <p>Observe sua pele regularmente e procure avaliação diante de mudanças.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="closing-panel">
                <div class="closing-spark">✦</div>
                <span class="eyebrow light-eyebrow">OBRIGADO POR FAZER PARTE</span>
                <h2>Obrigado por usar o SkinConnect!</h2>
                <p>Esperamos que este espaço tenha ajudado você a aprender, refletir e cuidar melhor da sua saúde. Compartilhe conhecimento, incentive a prevenção e lembre-se: sua saúde merece atenção.</p>
                <div class="closing-signature">Com carinho, equipe SkinConnect <span>🧡</span></div>
                <button class="light-button" onclick="goTo('campaignsPage')">Voltar ao início <span>→</span></button>
            </section>
        </section>

        <footer class="site-footer">
            <div class="brand brand-light">
                <span class="brand-mark">S</span>
                <span>Skin<span>Connect</span></span>
            </div>
            <p>Informação que conecta você ao cuidado.</p>
            <span class="footer-disclaimer">Projeto educativo. O conteúdo não substitui consulta, diagnóstico ou orientação de profissionais de saúde.</span>
            <span class="copyright">©️ 2026 SkinConnect • Todos os direitos reservados</span>
        </footer>
    </div>
</div>

<div id="toast" class="toast" role="status" aria-live="polite"></div>
<script src="script.js"></script>
<!-- VLIBRAS - ACESSIBILIDADE EM LIBRAS -->

<div vw class="enabled">

    <div vw-access-button class="active"></div>

    <div vw-plugin-wrapper>

        <div class="vw-plugin-top-wrapper"></div>

    </div>

</div>

<script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>

<script>
    new window.VLibras.Widget({

        rootPath: 'https://vlibras.gov.br/app',

        personalization: 'https://vlibras.gov.br/config/default_logo.json',

        avatar: 'random',

        position: 'R'

    });
</script>