import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            navbar: {
                home: 'Home',
                about: 'About',
                articles: 'Articles',
                olympiads: 'Olympiads',
                team: 'Team',
                contact: 'Contact',
            },
            home: {
                hero: {
                    subtitle: 'Empowering students to excel in STEM education and olympiad competitions',
                    description: 'Discover resources, articles, and opportunities to advance your journey in Science, Technology, Engineering, and Mathematics.',
                    exploreArticles: 'Explore Articles',
                    viewOlympiads: 'View Olympiads',
                },
                mission: {
                    title: 'Our Mission',
                    description: 'We believe that every student deserves access to quality STEM education and opportunities, regardless of their location. Our platform connects students with resources, competitions, and a community of like-minded individuals passionate about science and technology.',
                    studentsReached: 'Students Reached',
                    olympiadsFeatured: 'Olympiads Featured',
                    articlesPublished: 'Articles Published',
                },
                featured: {
                    title: 'Featured Articles',
                    viewAll: 'View All Articles →',
                    empty: 'No featured articles yet. Check back soon!',
                },
                upcoming: {
                    title: 'Upcoming Olympiads',
                    viewAll: 'View All Olympiads →',
                    empty: 'No upcoming olympiads at the moment. Check back soon!',
                },
                cta: {
                    title: 'Ready to Start Your STEM Journey?',
                    description: 'Join our community and get access to exclusive resources, articles, and olympiad opportunities.',
                    button: 'Learn More About Us',
                },
            },
            about: {
                hero: {
                    title: 'About STEM Beyond Capitals',
                    subtitle: 'Breaking barriers and expanding opportunities in STEM education for students everywhere',
                },
                mission: {
                    title: 'Our Mission',
                    description: 'To democratize access to quality STEM education and olympiad opportunities, ensuring that every student, regardless of their geographic location or background, has the resources and support needed to pursue excellence in science, technology, engineering, and mathematics.',
                },
                vision: {
                    title: 'Our Vision',
                    description: 'A world where talent and passion for STEM are the only prerequisites for success, where students from all regions have equal opportunities to compete, learn, and innovate at the highest levels of academic excellence.',
                },
                values: {
                    title: 'Our Values',
                    description: 'We believe in accessibility, excellence, community, and innovation. We\'re committed to providing free, high-quality resources and fostering a supportive environment where students can learn from each other and grow together.',
                },
                whatWeDo: {
                    title: 'What We Do',
                    education: {
                        title: 'Educational Resources',
                        description: 'Curated articles, tutorials, and study materials covering various STEM topics to help students prepare for olympiads and deepen their understanding.',
                    },
                    olympiads: {
                        title: 'Olympiad Information',
                        description: 'Comprehensive database of STEM olympiads, including registration deadlines, preparation tips, and success stories from past participants.',
                    },
                    community: {
                        title: 'Community Building',
                        description: 'Connect with like-minded students, share experiences, and collaborate on projects to create a supportive STEM learning community.',
                    },
                    mentorship: {
                        title: 'Mentorship',
                        description: 'Access guidance from experienced olympiad participants and STEM professionals who understand the challenges and opportunities in competitive academics.',
                    },
                },
                story: {
                    title: 'Our Story',
                    p1: 'STEM Beyond Capitals was born from a simple observation: talented students in smaller cities and regions often lack access to the same resources and opportunities as those in major metropolitan areas. This disparity creates an uneven playing field in competitive academics, particularly in olympiad competitions.',
                    p2: 'We started this platform to bridge that gap. By centralizing information about olympiads, providing quality educational content, and building a supportive community, we\'re working to ensure that every student with a passion for STEM has the tools they need to succeed.',
                    p3: 'Today, we\'re proud to serve hundreds of students from diverse backgrounds, helping them discover opportunities, prepare for competitions, and connect with peers who share their passion for learning and innovation.',
                },
                impact: {
                    title: 'Our Impact',
                    students: 'Students Reached',
                    countries: 'Across multiple countries and regions',
                    olympiads: 'Olympiads Featured',
                    subjects: 'Covering Math, Science, and Technology',
                    articles: 'Articles Published',
                    resources: 'Free educational resources for all',
                    satisfaction: 'Satisfaction Rate',
                    members: 'From our community members',
                },
            },
            articles: {
                title: 'Articles',
                description: 'Explore our collection of STEM articles, tutorials, and resources to enhance your learning journey.',
                search: 'Search articles...',
                showing: 'Showing',
                article: 'article',
                articles: 'articles',
                noneFound: 'No articles found',
                adjustFilters: 'Try adjusting your filters or search query.',
                checkBack: 'Check back soon for new content!',
            },
            olympiads: {
                title: 'Olympiads',
                description: 'Discover STEM olympiad competitions, registration deadlines, and prepare for success.',
                upcoming: 'Upcoming',
                past: 'Past',
                showing: 'Showing',
                olympiad: 'olympiad',
                olympiads: 'olympiads',
                noneFound: 'No olympiads found',
                adjustFilters: 'Try selecting a different category.',
                noPast: 'No past olympiads in our database yet.',
                noUpcoming: 'No upcoming olympiads at the moment. Check back soon!',
                card: {
                    daysLeft_one: '{{count}} day left',
                    daysLeft_other: '{{count}} days left',
                    hoursLeft_one: '{{count}} hour left',
                    hoursLeft_other: '{{count}} hours left',
                    startingSoon: 'Starting soon',
                    eventPassed: 'Event passed',
                    deadline: 'Deadline',
                    register: 'Register Now →',
                },
            },
            footer: {
                rights: 'All rights reserved.',
                links: 'Quick Links',
                followUs: 'Follow Us',
            },
        },
    },
    pt: {
        translation: {
            navbar: {
                home: 'Início',
                about: 'Sobre',
                articles: 'Artigos',
                olympiads: 'Olimpíadas',
                team: 'Equipe',
                contact: 'Contato',
            },
            home: {
                hero: {
                    subtitle: 'Capacitando estudantes a se destacarem na educação STEM e em competições olímpicas',
                    description: 'Descubra recursos, artigos e oportunidades para avançar em sua jornada em Ciência, Tecnologia, Engenharia e Matemática.',
                    exploreArticles: 'Explorar Artigos',
                    viewOlympiads: 'Ver Olimpíadas',
                },
                mission: {
                    title: 'Nossa Missão',
                    description: 'Acreditamos que todo estudante merece acesso a educação STEM de qualidade e oportunidades, independentemente de sua localização. Nossa plataforma conecta estudantes com recursos, competições e uma comunidade de indivíduos apaixonados por ciência e tecnologia.',
                    studentsReached: 'Alunos Alcançados',
                    olympiadsFeatured: 'Olimpíadas em Destaque',
                    articlesPublished: 'Artigos Publicados',
                },
                featured: {
                    title: 'Artigos em Destaque',
                    viewAll: 'Ver Todos os Artigos →',
                    empty: 'Ainda não há artigos em destaque. Volte em breve!',
                },
                upcoming: {
                    title: 'Próximas Olimpíadas',
                    viewAll: 'Ver Todas as Olimpíadas →',
                    empty: 'Nenhuma olimpíada próxima no momento. Volte em breve!',
                },
                cta: {
                    title: 'Pronto para Começar Sua Jornada STEM?',
                    description: 'Junte-se à nossa comunidade e tenha acesso a recursos exclusivos, artigos e oportunidades olímpicas.',
                    button: 'Saiba Mais Sobre Nós',
                },
            },
            about: {
                hero: {
                    title: 'Sobre o STEM Beyond Capitals',
                    subtitle: 'Quebrando barreiras e expandindo oportunidades na educação STEM para estudantes em todos os lugares',
                },
                mission: {
                    title: 'Nossa Missão',
                    description: 'Democratizar o acesso à educação STEM de qualidade e às oportunidades olímpicas, garantindo que cada estudante, independentemente de sua localização geográfica ou formação, tenha os recursos e o suporte necessários para buscar a excelência em ciência, tecnologia, engenharia e matemática.',
                },
                vision: {
                    title: 'Nossa Visão',
                    description: 'Um mundo onde o talento e a paixão por STEM sejam os únicos pré-requisitos para o sucesso, onde estudantes de todas as regiões tenham oportunidades iguais de competir, aprender e inovar nos mais altos níveis de excelência acadêmica.',
                },
                values: {
                    title: 'Nossos Valores',
                    description: 'Acreditamos em acessibilidade, excelência, comunidade e inovação. Estamos comprometidos em fornecer recursos gratuitos e de alta qualidade e em promover um ambiente de apoio onde os alunos possam aprender uns com os outros e crescer juntos.',
                },
                whatWeDo: {
                    title: 'O Que Fazemos',
                    education: {
                        title: 'Recursos Educacionais',
                        description: 'Artigos, tutoriais e materiais de estudo selecionados cobrindo vários tópicos de STEM para ajudar os alunos a se prepararem para olimpíadas e aprofundarem sua compreensão.',
                    },
                    olympiads: {
                        title: 'Informações sobre Olimpíadas',
                        description: 'Banco de dados abrangente de olimpíadas STEM, incluindo prazos de inscrição, dicas de preparação e histórias de sucesso de participantes anteriores.',
                    },
                    community: {
                        title: 'Construção de Comunidade',
                        description: 'Conecte-se com estudantes que pensam como você, compartilhe experiências e colabore em projetos para criar uma comunidade de aprendizado STEM de apoio.',
                    },
                    mentorship: {
                        title: 'Mentoria',
                        description: 'Acesse orientação de participantes experientes em olimpíadas e profissionais de STEM que entendem os desafios e as oportunidades na academia competitiva.',
                    },
                },
                story: {
                    title: 'Nossa História',
                    p1: 'O STEM Beyond Capitals nasceu de uma observação simples: estudantes talentosos em cidades e regiões menores muitas vezes carecem de acesso aos mesmos recursos e oportunidades que os de grandes áreas metropolitanas. Essa disparidade cria um campo de jogo desigual na academia competitiva, particularmente em competições olímpicas.',
                    p2: 'Iniciamos esta plataforma para preencher essa lacuna. Ao centralizar informações sobre olimpíadas, fornecer conteúdo educacional de qualidade e construir uma comunidade de apoio, estamos trabalhando para garantir que cada estudante apaixonado por STEM tenha as ferramentas necessárias para o sucesso.',
                    p3: 'Hoje, temos orgulho em atender centenas de estudantes de diversas origens, ajudando-os a descobrir oportunidades, se preparar para competições e se conectar com colegas que compartilham sua paixão pelo aprendizado e pela inovação.',
                },
                impact: {
                    title: 'Nosso Impacto',
                    students: 'Alunos Alcançados',
                    countries: 'Em vários países e regiões',
                    olympiads: 'Olimpíadas em Destaque',
                    subjects: 'Cobrindo Matemática, Ciência e Tecnologia',
                    articles: 'Artigos Publicados',
                    resources: 'Recursos educacionais gratuitos para todos',
                    satisfaction: 'Taxa de Satisfação',
                    members: 'Dos membros da nossa comunidade',
                },
            },
            articles: {
                title: 'Artigos',
                description: 'Explore nossa coleção de artigos STEM, tutoriais e recursos para aprimorar sua jornada de aprendizado.',
                search: 'Pesquisar artigos...',
                showing: 'Mostrando',
                article: 'artigo',
                articles: 'artigos',
                noneFound: 'Nenhum artigo encontrado',
                adjustFilters: 'Tente ajustar seus filtros ou busca.',
                checkBack: 'Volte em breve para novos conteúdos!',
            },
            olympiads: {
                title: 'Olimpíadas',
                description: 'Descubra competições olímpicas de STEM, prazos de inscrição e prepare-se para o sucesso.',
                upcoming: 'Em breve',
                past: 'Passadas',
                showing: 'Mostrando',
                olympiad: 'olimpíada',
                olympiads: 'olimpíadas',
                noneFound: 'Nenhuma olimpíada encontrada',
                adjustFilters: 'Tente selecionar uma categoria diferente.',
                noPast: 'Nenhuma olimpíada passada em nosso banco de dados ainda.',
                noUpcoming: 'Nenhuma olimpíada futura no momento. Volte em breve!',
                card: {
                    daysLeft_one: 'Resta {{count}} dia',
                    daysLeft_other: 'Restam {{count}} dias',
                    hoursLeft_one: 'Resta {{count}} hora',
                    hoursLeft_other: 'Restam {{count}} horas',
                    startingSoon: 'Começando em breve',
                    eventPassed: 'Evento encerrado',
                    deadline: 'Prazo',
                    register: 'Inscreva-se Agora →',
                },
            },
            footer: {
                rights: 'Todos os direitos reservados.',
                links: 'Links Rápidos',
                followUs: 'Siga-nos',
            },
        },
    },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    });

export default i18n;
