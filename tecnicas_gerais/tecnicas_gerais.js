
// ==========================================
// GRAPPLING SPACE - TÉCNICAS GERAIS
// ==========================================

// 1. IDENTIFICAR A MODALIDADE
const parametros = new URLSearchParams(window.location.search);

let modalidadeSelecionada =
    parametros.get("modalidade") === "judo" ? "judo" : "jiu-jitsu";


// ==========================================
// 2. BANCO DE DADOS - JIU-JITSU
// ==========================================

const bancoJiuJitsu = {
    nome: "Jiu-Jitsu",
    descricao: "Explore fundamentos, guardas, posições, raspagens, finalizações e transições do Jiu-Jitsu.",

    posicoes: [
        {
            id: "guarda",
            nome: "Guarda",
            descricao: "Posição de controle utilizada para administrar a distância e criar oportunidades de ataque."
        },
        {
            id: "meia-guarda",
            nome: "Meia-guarda",
            descricao: "Posição em que um dos membros inferiores do adversário permanece controlado entre as pernas."
        },
        {
            id: "passagem",
            nome: "Passagem de guarda",
            descricao: "Conjunto de estratégias para superar a guarda do adversário."
        },
        {
            id: "montada",
            nome: "Montada",
            descricao: "Posição superior de controle, com possibilidades de estabilização e progressão."
        },
        {
            id: "costas",
            nome: "Controle das costas",
            descricao: "Posição de domínio pelas costas, com foco na manutenção do controle."
        },
        {
            id: "em-pe",
            nome: "Em pé",
            descricao: "Fase inicial do combate, envolvendo postura, pegadas e movimentação."
        }
    ],

    tecnicas: [
        {
            id: "triangulo",
            nome: "Triângulo",
            categoria: "Finalização",
            posicao: "guarda",
            resumo: "Finalização da guarda que utiliza o posicionamento das pernas e o controle corporal para criar pressão no pescoço.",
            objetivo: "Compreender os princípios de controle, posicionamento e alavanca envolvidos nessa técnica.",
            quando: [
                "Durante o estudo das finalizações da guarda.",
                "Quando o adversário apresenta diferenças de posicionamento entre os braços.",
                "Em situações de transição entre ataques da guarda."
            ],
            tutorial: [
                {
                    titulo: "Conheça a estrutura",
                    texto: "Estude a relação entre o posicionamento das pernas, dos braços e do tronco."
                },
                {
                    titulo: "Entenda o controle",
                    texto: "Observe como o controle da postura influencia a estabilidade da posição."
                },
                {
                    titulo: "Estude o ângulo",
                    texto: "Compreenda a importância do alinhamento corporal e dos ângulos na técnica."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a entrada e os ajustes somente com a orientação do professor, sem aplicar pressão no pescoço durante o estudo inicial."
                }
            ],
            erros: [
                "Ignorar o alinhamento corporal.",
                "Não compreender a relação entre postura e controle.",
                "Aplicar pressão sem domínio da posição."
            ],
            conceitos: ["alavanca", "controle", "postura", "pressao"],
            seguranca: "É uma finalização que envolve o pescoço. Aprenda presencialmente com o professor, nunca aplique pressão em colegas sem supervisão e interrompa imediatamente ao sinal de desistência."
        },

        {
            id: "raspagem-tesoura",
            nome: "Raspagem tesoura",
            categoria: "Raspagem",
            posicao: "guarda",
            resumo: "Raspagem da guarda que utiliza controle de pegadas, desequilíbrio e movimentação coordenada das pernas.",
            objetivo: "Compreender como o desequilíbrio e a coordenação corporal influenciam a inversão de posições.",
            quando: [
                "Durante o estudo das raspagens da guarda.",
                "Quando o adversário apresenta alterações de equilíbrio.",
                "Ao estudar a relação entre controle de pegadas e movimentação corporal."
            ],
            tutorial: [
                {
                    titulo: "Conheça a posição",
                    texto: "Estude a estrutura da guarda e a distribuição do peso corporal."
                },
                {
                    titulo: "Entenda as pegadas",
                    texto: "Observe como o controle de gola e manga influencia a estabilidade."
                },
                {
                    titulo: "Estude o desequilíbrio",
                    texto: "Compreenda a relação entre direção do movimento, base e equilíbrio."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Treine a movimentação com um parceiro cooperativo e sob orientação do professor."
                }
            ],
            erros: [
                "Ignorar o equilíbrio do adversário.",
                "Não coordenar a movimentação corporal.",
                "Utilizar força excessiva nas articulações."
            ],
            conceitos: ["alavanca", "base", "controle", "frames"],
            seguranca: "Pratique com controle, sem movimentos bruscos nas articulações e com espaço adequado no tatame."
        },

        {
            id: "raspagem-borboleta",
            nome: "Raspagem da borboleta",
            categoria: "Raspagem",
            posicao: "guarda",
            resumo: "Raspagem que utiliza os ganchos da guarda borboleta, controle corporal e desequilíbrio.",
            objetivo: "Compreender a importância dos ganchos, da proximidade corporal e da distribuição de peso.",
            quando: [
                "Durante o estudo da guarda borboleta.",
                "Quando o adversário apresenta deslocamento de peso.",
                "Ao estudar transições entre guardas sentadas e posições superiores."
            ],
            tutorial: [
                {
                    titulo: "Conheça a guarda",
                    texto: "Identifique a posição sentada e a função dos ganchos da guarda borboleta."
                },
                {
                    titulo: "Estude a esgrima",
                    texto: "Compreenda como o controle dos braços influencia a estabilidade e a movimentação."
                },
                {
                    titulo: "Entenda a alavanca",
                    texto: "Observe como o posicionamento do quadril e a distribuição do peso influenciam o desequilíbrio."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Estude as variações de raspagem com orientação do professor e controle da movimentação."
                }
            ],
            erros: [
                "Perder a estabilidade da posição sentada.",
                "Ignorar o posicionamento do quadril.",
                "Depender exclusivamente da força das pernas."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Pratique as inversões de forma progressiva, com espaço adequado e sem movimentos explosivos."
        },

        {
            id: "kimura",
            nome: "Kimura",
            categoria: "Finalização",
            posicao: "meia-guarda",
            resumo: "Chave de ombro baseada em controle do braço e princípios de alavanca e rotação articular.",
            objetivo: "Compreender a mecânica da posição, os princípios de controle e os riscos envolvidos na articulação do ombro.",
            quando: [
                "Durante o estudo das finalizações da meia-guarda.",
                "Ao estudar situações de controle de braço.",
                "Em transições entre posições defensivas e ofensivas."
            ],
            tutorial: [
                {
                    titulo: "Conheça a mecânica",
                    texto: "Estude os princípios de alavanca e rotação envolvidos na técnica."
                },
                {
                    titulo: "Entenda o controle",
                    texto: "Observe como o posicionamento corporal influencia o controle do braço."
                },
                {
                    titulo: "Estude as transições",
                    texto: "Conheça as possibilidades de transição entre controle, raspagem e finalização."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda o posicionamento presencialmente com o professor, sem aplicar torções durante o estudo inicial."
                }
            ],
            erros: [
                "Confundir controle posicional com aplicação de força.",
                "Ignorar os limites de mobilidade do ombro.",
                "Aplicar movimentos bruscos."
            ],
            conceitos: ["alavanca", "controle", "frames", "pressao"],
            seguranca: "A Kimura envolve uma articulação vulnerável. Não pratique a aplicação da chave sem supervisão e interrompa imediatamente ao sinal do parceiro."
        },

        {
            id: "knee-cut",
            nome: "Knee cut",
            categoria: "Passagem",
            posicao: "passagem",
            resumo: "Passagem de guarda baseada no controle superior, no posicionamento corporal e na progressão sobre a linha das pernas.",
            objetivo: "Compreender a relação entre controle de tronco, estabilidade e progressão durante uma passagem.",
            quando: [
                "Durante o estudo das passagens de guarda.",
                "Ao estudar a relação entre controle superior e recuperação de guarda.",
                "Quando o adversário apresenta uma estrutura defensiva com as pernas."
            ],
            tutorial: [
                {
                    titulo: "Conheça a posição",
                    texto: "Estude a posição inicial da passagem e a organização da base."
                },
                {
                    titulo: "Entenda o controle superior",
                    texto: "Observe a importância do controle do tronco e dos braços."
                },
                {
                    titulo: "Estude a progressão",
                    texto: "Compreenda como a passagem depende da superação da estrutura defensiva das pernas."
                },
                {
                    titulo: "Estabilização",
                    texto: "Estude a diferença entre ultrapassar a guarda e consolidar uma posição superior."
                }
            ],
            erros: [
                "Ignorar o controle do tronco.",
                "Perder a estabilidade da base.",
                "Confundir a passagem com a estabilização da posição."
            ],
            conceitos: ["pressao", "controle", "base", "postura"],
            seguranca: "Mantenha o controle da movimentação e evite concentrar pressão excessiva sobre as articulações do parceiro."
        },

        {
            id: "mata-leao",
            nome: "Mata-leão",
            categoria: "Finalização",
            posicao: "costas",
            resumo: "Finalização realizada a partir do controle das costas, envolvendo princípios de controle corporal e compressão do pescoço.",
            objetivo: "Compreender a importância da estabilização das costas e os riscos envolvidos em técnicas de estrangulamento.",
            quando: [
                "Durante o estudo do controle das costas.",
                "Ao estudar a relação entre controle posicional e finalizações.",
                "Em situações de transição para o domínio das costas."
            ],
            tutorial: [
                {
                    titulo: "Conheça o controle das costas",
                    texto: "Estude a posição de domínio pelas costas e a função do controle corporal."
                },
                {
                    titulo: "Entenda a estabilidade",
                    texto: "Observe como o posicionamento influencia a manutenção da posição."
                },
                {
                    titulo: "Conheça a técnica",
                    texto: "Estude os princípios gerais do mata-leão e os riscos associados à compressão do pescoço."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "A aplicação deve ser ensinada exclusivamente pelo professor, em ambiente apropriado e com regras claras de segurança."
                }
            ],
            erros: [
                "Confundir controle das costas com aplicação de finalização.",
                "Ignorar a segurança do pescoço.",
                "Não respeitar imediatamente o sinal de desistência."
            ],
            conceitos: ["controle", "postura", "base", "pressao"],
            seguranca: "Estrangulamentos apresentam riscos importantes. Não pratique a aplicação fora de treinamento supervisionado e solte imediatamente ao sinal do parceiro."
        }
    ],

    conceitos: [
        {
            id: "base",
            nome: "Base",
            descricao: "Capacidade de manter estabilidade e equilíbrio durante as movimentações.",
            aplicacao: "A base influencia a defesa, o controle e a capacidade de realizar transições."
        },
        {
            id: "alavanca",
            nome: "Alavanca",
            descricao: "Princípio mecânico que relaciona força, apoio e distância.",
            aplicacao: "Ajuda a compreender por que o posicionamento pode ser mais importante do que a força isolada."
        },
        {
            id: "pressao",
            nome: "Pressão",
            descricao: "Uso do posicionamento e do peso corporal para limitar o espaço e as opções do adversário.",
            aplicacao: "É relevante para o controle posicional e para o desenvolvimento de passagens."
        },
        {
            id: "controle",
            nome: "Controle",
            descricao: "Capacidade de limitar as opções de movimento do adversário.",
            aplicacao: "É um princípio presente em guardas, passagens, posições superiores e finalizações."
        },
        {
            id: "postura",
            nome: "Postura",
            descricao: "Organização corporal que contribui para equilíbrio, estabilidade e defesa.",
            aplicacao: "Uma boa postura influencia a capacidade de resistir a desequilíbrios."
        },
        {
            id: "frames",
            nome: "Frames",
            descricao: "Estruturas de apoio utilizadas para administrar distância e criar espaço.",
            aplicacao: "São importantes para a defesa e para a recuperação de posições."
        }
    ]
};


// ==========================================
// 3. BANCO DE DADOS - JUDÔ
// ==========================================

const bancoJudo = {
    nome: "Judô",
    descricao: "Explore fundamentos, projeções, imobilizações e transições do Judô.",

    posicoes: [
        {
            id: "pegadas",
            nome: "Pegadas (Kumi-kata)",
            descricao: "Disputa de pegadas e controle da interação com o adversário."
        },
        {
            id: "desequilibrio",
            nome: "Desequilíbrio (Kuzushi)",
            descricao: "Princípio de quebra da estabilidade do adversário."
        },
        {
            id: "em-pe",
            nome: "Luta em pé",
            descricao: "Fase do Judô que envolve postura, pegadas, movimentação e preparação para projeções."
        },
        {
            id: "projecoes",
            nome: "Projeções (Nage-waza)",
            descricao: "Técnicas destinadas a projetar o adversário."
        },
        {
            id: "imobilizacoes",
            nome: "Imobilizações (Osaekomi-waza)",
            descricao: "Técnicas de controle no solo."
        },
        {
            id: "ne-waza",
            nome: "Ne-waza",
            descricao: "Conjunto de técnicas realizadas no solo."
        },
        {
            id: "transicoes",
            nome: "Transições",
            descricao: "Passagem entre a luta em pé e o combate no solo."
        }
    ],

    tecnicas: [
        {
            id: "kumi-kata",
            nome: "Kumi-kata",
            categoria: "Fundamento",
            posicao: "pegadas",
            resumo: "Estudo das pegadas utilizadas para controlar a interação com o adversário.",
            objetivo: "Compreender como as pegadas influenciam distância, postura e possibilidades de ataque.",
            quando: [
                "No início da disputa em pé.",
                "Durante a preparação para uma técnica.",
                "Ao estudar a relação de controle entre os praticantes."
            ],
            tutorial: [
                {
                    titulo: "Conheça o conceito",
                    texto: "Kumi-kata é o nome dado ao trabalho de pegadas no Judô."
                },
                {
                    titulo: "Identifique os controles",
                    texto: "Estude as diferentes funções das pegadas na manga e na gola do judogi."
                },
                {
                    titulo: "Observe a distância",
                    texto: "Analise como as pegadas influenciam a distância e a postura dos praticantes."
                },
                {
                    titulo: "Relacione com as técnicas",
                    texto: "Compreenda que as pegadas podem preparar, dificultar ou impedir determinadas ações técnicas."
                }
            ],
            erros: [
                "Tratar as pegadas como simples força de preensão.",
                "Ignorar a distância.",
                "Não relacionar o controle com o objetivo técnico."
            ],
            conceitos: ["controle", "postura", "base"],
            seguranca: "Respeite as regras de pegada e evite torções bruscas dos dedos."
        },

        {
            id: "kuzushi",
            nome: "Kuzushi",
            categoria: "Fundamento",
            posicao: "desequilibrio",
            resumo: "Princípio de desequilíbrio utilizado na preparação das técnicas de projeção.",
            objetivo: "Compreender como o equilíbrio do adversário influencia a aplicação das técnicas.",
            quando: [
                "Durante o estudo das projeções.",
                "Ao analisar a estabilidade do adversário.",
                "Ao estudar a relação entre direção e equilíbrio."
            ],
            tutorial: [
                {
                    titulo: "Entenda o conceito",
                    texto: "Kuzushi significa desequilíbrio e é um dos princípios fundamentais do Judô."
                },
                {
                    titulo: "Observe a base",
                    texto: "Analise como a distribuição do peso influencia a estabilidade."
                },
                {
                    titulo: "Identifique as direções",
                    texto: "Estude as diferentes direções de desequilíbrio utilizadas no Judô."
                },
                {
                    titulo: "Relacione com a projeção",
                    texto: "Compreenda como o kuzushi se relaciona com tsukuri e kake."
                }
            ],
            erros: [
                "Confundir desequilíbrio com empurrar ou puxar sem objetivo.",
                "Ignorar a postura do adversário.",
                "Estudar a projeção sem considerar sua preparação."
            ],
            conceitos: ["base", "postura", "alavanca"],
            seguranca: "Estude o desequilíbrio com exercícios controlados e sob orientação."
        },

        {
            id: "osoto-gari",
            nome: "Osoto Gari",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção do grupo ashi-waza, associada ao desequilíbrio para trás e à ação de ceifada.",
            objetivo: "Conhecer a classificação da técnica e compreender sua relação com kuzushi, tsukuri e kake.",
            quando: [
                "Durante o estudo das projeções fundamentais.",
                "Ao estudar técnicas do grupo ashi-waza.",
                "Ao comparar projeções com direções diferentes de desequilíbrio."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Osoto Gari pertence ao grupo das técnicas de perna, conhecido como ashi-waza."
                },
                {
                    titulo: "Princípios envolvidos",
                    texto: "Estude a relação entre desequilíbrio, preparação e conclusão da técnica."
                },
                {
                    titulo: "Comparação",
                    texto: "Compare sua classificação e seus princípios com outras técnicas de perna."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "A entrada e a projeção devem ser aprendidas presencialmente com o professor."
                }
            ],
            erros: [
                "Ignorar o desequilíbrio.",
                "Confundir a classificação da técnica.",
                "Não considerar o amortecimento da queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Treine com professor, tatame adequado e domínio das técnicas de amortecimento de queda."
        },

        {
            id: "ouchi-gari",
            nome: "Ouchi Gari",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de perna do Judô que utiliza uma ação de ceifada interna.",
            objetivo: "Compreender a classificação da técnica e sua relação com o desequilíbrio.",
            quando: [
                "Durante o estudo das técnicas de perna.",
                "Ao comparar ações internas e externas de ceifada.",
                "Ao estudar combinações de projeções."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Ouchi Gari é uma técnica pertencente ao grupo ashi-waza."
                },
                {
                    titulo: "Princípio técnico",
                    texto: "Estude a diferença entre a ação interna desta técnica e a ação externa de outras ceifadas."
                },
                {
                    titulo: "Relação com kuzushi",
                    texto: "Observe a importância do desequilíbrio para a compreensão da técnica."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a movimentação presencialmente com o professor."
                }
            ],
            erros: [
                "Confundir a ação interna com a externa.",
                "Ignorar o desequilíbrio.",
                "Não respeitar a segurança durante a queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Pratique com controle, amortecimento adequado e supervisão do professor."
        },

        {
            id: "harai-goshi",
            nome: "Harai Goshi",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção do grupo koshi-waza, caracterizada pela utilização do quadril e de uma ação de varredura.",
            objetivo: "Compreender a classificação da técnica e os princípios de equilíbrio e posicionamento corporal.",
            quando: [
                "Durante o estudo das técnicas de quadril.",
                "Ao comparar técnicas de projeção para frente.",
                "Ao estudar a relação entre postura e desequilíbrio."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Harai Goshi pertence ao grupo koshi-waza, das técnicas de quadril."
                },
                {
                    titulo: "Princípio do quadril",
                    texto: "Estude a importância do posicionamento do quadril na mecânica da técnica."
                },
                {
                    titulo: "Princípio de varredura",
                    texto: "Conheça a relação entre a ação da perna e o desequilíbrio."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "A execução deve ser ensinada presencialmente pelo professor."
                }
            ],
            erros: [
                "Confundir a técnica com outras projeções de quadril.",
                "Ignorar o posicionamento corporal.",
                "Não controlar a queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Treine a técnica com supervisão e pratique o amortecimento adequado antes das projeções."
        },

        {
            id: "uchi-mata",
            nome: "Uchi Mata",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção pertencente ao grupo ashi-waza, conhecida pela ação de gancho na região interna da coxa.",
            objetivo: "Compreender sua classificação e os princípios de desequilíbrio e movimentação envolvidos.",
            quando: [
                "Durante o estudo das técnicas de perna.",
                "Ao comparar projeções com ações internas e externas.",
                "Ao estudar combinações de projeções."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Uchi Mata é tradicionalmente classificada no grupo ashi-waza."
                },
                {
                    titulo: "Princípio técnico",
                    texto: "Estude a relação entre a ação da perna, o posicionamento corporal e o desequilíbrio."
                },
                {
                    titulo: "Comparação",
                    texto: "Compare os princípios do Uchi Mata com os do Harai Goshi."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a entrada e a projeção presencialmente com o professor."
                }
            ],
            erros: [
                "Confundir a técnica com Harai Goshi.",
                "Ignorar o equilíbrio durante a movimentação.",
                "Não controlar a queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Pratique com controle, amortecimento adequado e supervisão."
        },

        {
            id: "morote-seoi-nage",
            nome: "Morote Seoi Nage",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção do grupo te-waza, que utiliza os braços e o posicionamento corporal.",
            objetivo: "Compreender a classificação da técnica e os princípios de alavanca e desequilíbrio.",
            quando: [
                "Durante o estudo das técnicas de braço.",
                "Ao comparar variações de Seoi Nage.",
                "Ao estudar projeções que utilizam o controle do tronco."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Morote Seoi Nage pertence ao grupo te-waza, das técnicas de braço."
                },
                {
                    titulo: "Princípios envolvidos",
                    texto: "Estude a relação entre pegadas, posicionamento e alavanca."
                },
                {
                    titulo: "Comparação",
                    texto: "Compare a técnica com outras variações de Seoi Nage."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a entrada e a projeção com orientação presencial do professor."
                }
            ],
            erros: [
                "Confundir as variações de Seoi Nage.",
                "Ignorar o posicionamento corporal.",
                "Não controlar o movimento de queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Treine com professor, tatame adequado e domínio das técnicas de amortecimento."
        },

        {
            id: "ippon-seoi-nage",
            nome: "Ippon Seoi Nage",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Variação de Seoi Nage pertencente ao grupo te-waza, com uma configuração específica de controle do braço.",
            objetivo: "Compreender a diferença entre as variações de Seoi Nage e seus princípios mecânicos.",
            quando: [
                "Durante o estudo das técnicas de braço.",
                "Ao comparar as variações de Seoi Nage.",
                "Ao estudar a relação entre controle e alavanca."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Ippon Seoi Nage pertence ao grupo te-waza."
                },
                {
                    titulo: "Diferença entre variações",
                    texto: "Estude a diferença conceitual entre Ippon Seoi Nage e Morote Seoi Nage."
                },
                {
                    titulo: "Princípios mecânicos",
                    texto: "Observe como o controle e o posicionamento influenciam a técnica."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a execução com orientação presencial do professor."
                }
            ],
            erros: [
                "Confundir as duas variações de Seoi Nage.",
                "Ignorar a estabilidade durante a movimentação.",
                "Não controlar a queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Pratique com supervisão e amortecimento adequado."
        },

        {
            id: "tai-otoshi",
            nome: "Tai Otoshi",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção pertencente ao grupo te-waza, baseada na ação dos braços e no posicionamento corporal.",
            objetivo: "Compreender a classificação e os princípios de desequilíbrio e alavanca.",
            quando: [
                "Durante o estudo das técnicas de braço.",
                "Ao comparar técnicas de projeção com diferentes princípios mecânicos.",
                "Ao estudar a relação entre controle e equilíbrio."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Tai Otoshi pertence ao grupo te-waza."
                },
                {
                    titulo: "Princípio dos braços",
                    texto: "Estude a importância da condução e do controle na técnica."
                },
                {
                    titulo: "Princípio de desequilíbrio",
                    texto: "Compreenda como o desequilíbrio influencia a projeção."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a entrada e a movimentação com o professor."
                }
            ],
            erros: [
                "Confundir Tai Otoshi com técnicas de varredura.",
                "Ignorar a ação dos braços.",
                "Não controlar a queda."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "Treine com controle e supervisão, evitando movimentos bruscos nas pernas do parceiro."
        },

        {
            id: "koshi-guruma",
            nome: "Koshi-guruma",
            categoria: "Projeção",
            posicao: "em-pe",
            resumo: "Técnica de projeção pertencente ao grupo koshi-waza, envolvendo o quadril e o controle corporal.",
            objetivo: "Compreender a classificação da técnica e os princípios de equilíbrio e posicionamento.",
            quando: [
                "Durante o estudo das técnicas de quadril.",
                "Ao comparar diferentes projeções dessa categoria.",
                "Ao estudar os princípios de alavanca."
            ],
            tutorial: [
                {
                    titulo: "Classificação",
                    texto: "Koshi-guruma pertence ao grupo koshi-waza."
                },
                {
                    titulo: "Princípio do quadril",
                    texto: "Estude a função do quadril na mecânica da projeção."
                },
                {
                    titulo: "Controle corporal",
                    texto: "Observe a relação entre controle do tronco e equilíbrio."
                },
                {
                    titulo: "Prática supervisionada",
                    texto: "Aprenda a técnica presencialmente com o professor, respeitando os limites de segurança do pescoço."
                }
            ],
            erros: [
                "Confundir a técnica com outras projeções de quadril.",
                "Ignorar o posicionamento corporal.",
                "Não respeitar a segurança do pescoço."
            ],
            conceitos: ["base", "alavanca", "controle", "postura"],
            seguranca: "A prática deve ser supervisionada, especialmente por envolver contato próximo à região do pescoço."
        },

        {
            id: "kesa-gatame",
            nome: "Kesa-gatame",
            categoria: "Imobilização",
            posicao: "imobilizacoes",
            resumo: "Imobilização do grupo osaekomi-waza, utilizada para controlar o adversário no solo.",
            objetivo: "Compreender os princípios de controle, estabilidade e distribuição de peso no ne-waza.",
            quando: [
                "Durante o combate no solo.",
                "Ao estudar posições de controle lateral.",
                "Durante o estudo das imobilizações do Judô."
            ],
            tutorial: [
                {
                    titulo: "Identifique a posição",
                    texto: "Kesa-gatame é uma imobilização lateral pertencente ao grupo osaekomi-waza."
                },
                {
                    titulo: "Observe os pontos de controle",
                    texto: "Estude como o posicionamento do tronco e os contatos corporais influenciam a estabilidade."
                },
                {
                    titulo: "Compreenda a base",
                    texto: "A imobilização depende de equilíbrio e controle, e não apenas de aplicar peso."
                },
                {
                    titulo: "Reconheça a manutenção",
                    texto: "Observe como a posição é mantida diante das tentativas de movimentação."
                }
            ],
            erros: [
                "Depender apenas do peso corporal.",
                "Ignorar a própria estabilidade.",
                "Não observar as possibilidades de movimentação."
            ],
            conceitos: ["controle", "base", "pressao"],
            seguranca: "Evite pressionar o pescoço ou o tórax. O professor deve corrigir o posicionamento e garantir espaço para respirar."
        },

        {
            id: "transicao-solo",
            nome: "Transição para o solo",
            categoria: "Transição",
            posicao: "transicoes",
            resumo: "Passagem entre a luta em pé e o combate no solo, conhecida como transição para ne-waza.",
            objetivo: "Compreender a continuidade entre nage-waza e ne-waza.",
            quando: [
                "Após uma situação de projeção.",
                "Quando o combate continua no solo.",
                "Durante exercícios de continuidade técnica."
            ],
            tutorial: [
                {
                    titulo: "Entenda a transição",
                    texto: "A transição para o solo conecta o trabalho em pé com o ne-waza."
                },
                {
                    titulo: "Observe a continuidade",
                    texto: "Estude como a posição final de uma ação em pé influencia as possibilidades no solo."
                },
                {
                    titulo: "Reconheça as oportunidades",
                    texto: "Identifique situações em que o combate pode continuar por meio de controles e imobilizações."
                },
                {
                    titulo: "Estude a regra",
                    texto: "As condições para continuidade no solo dependem das regras da modalidade e da situação do combate."
                }
            ],
            erros: [
                "Tratar a luta em pé e no solo como partes isoladas.",
                "Ignorar a posição após a queda.",
                "Desconsiderar as regras de continuidade."
            ],
            conceitos: ["controle", "base", "renraku"],
            seguranca: "Treine transições com controle da queda e supervisão, respeitando o espaço e a segurança do parceiro."
        }
    ],

    conceitos: [
        {
            id: "kuzushi",
            nome: "Kuzushi",
            descricao: "Desequilíbrio do adversário, princípio fundamental das projeções."
        },
        {
            id: "tsukuri",
            nome: "Tsukuri",
            descricao: "Preparação e posicionamento para a execução da técnica."
        },
        {
            id: "kake",
            nome: "Kake",
            descricao: "Fase de conclusão da técnica."
        },
        {
            id: "shisei",
            nome: "Shisei",
            descricao: "Postura corporal adotada durante a prática do Judô."
        },
        {
            id: "ma-ai",
            nome: "Ma-ai",
            descricao: "Distância e relação espacial entre os praticantes."
        },
        {
            id: "renraku",
            nome: "Renraku",
            descricao: "Combinação ou encadeamento entre técnicas."
        },
        {
            id: "controle",
            nome: "Controle",
            descricao: "Capacidade de manter domínio posicional."
        },
        {
            id: "base",
            nome: "Base",
            descricao: "Estabilidade corporal durante as ações."
        }
    ]
};


// ==========================================
// 4. SELEÇÃO DO BANCO
// ==========================================

let bancoAtual =
    modalidadeSelecionada === "judo"
        ? bancoJudo
        : bancoJiuJitsu;


// ==========================================
// 5. ELEMENTOS DA PÁGINA
// ==========================================

const pesquisa = document.getElementById("pesquisa");
const filtroPosicao = document.getElementById("filtro-posicao");
const filtroTipo = document.getElementById("filtro-tipo");
const limparFiltros = document.getElementById("limpar-filtros");

const gridPosicoes = document.getElementById("grid-posicoes");
const gridConceitos = document.getElementById("grid-conceitos");

const secaoPosicoes = document.getElementById("secao-posicoes");
const secaoConceitos = document.getElementById("secao-conceitos");
const secaoResultados = document.getElementById("secao-resultados");
const secaoDetalhes = document.getElementById("secao-detalhes");

const resultados = document.getElementById("resultados");
const quantidadeResultados = document.getElementById("quantidade-resultados");

const conteudoDetalhes = document.getElementById("conteudo-detalhes");

const tituloModalidade = document.getElementById("titulo-modalidade");
const descricaoModalidade = document.getElementById("descricao-modalidade");

const tituloPosicoes = document.getElementById("titulo-posicoes");
const descricaoPosicoes = document.getElementById("descricao-posicoes");

const descricaoConceitos = document.getElementById("descricao-conceitos");

const botaoJiu = document.getElementById("botao-jiu");
const botaoJudo = document.getElementById("botao-judo");

const botaoVoltar = document.querySelector(".botao-voltar");


// ==========================================
// 6. FUNÇÕES AUXILIARES
// ==========================================

function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function buscarPosicao(id) {
    return bancoAtual.posicoes.find(
        posicao => posicao.id === id
    );
}

function buscarTecnica(id) {
    return bancoAtual.tecnicas.find(
        tecnica => tecnica.id === id
    );
}

function buscarConceito(id) {
    return bancoAtual.conceitos.find(
        conceito => conceito.id === id
    );
}

function formatarCategoria(categoria) {
    return categoria || "Técnica";
}


// ==========================================
// 7. APRESENTAÇÃO
// ==========================================

function atualizarApresentacao() {
    tituloModalidade.textContent = bancoAtual.nome;
    descricaoModalidade.textContent = bancoAtual.descricao;
}


// ==========================================
// 8. FILTROS
// ==========================================

function montarFiltros() {
    filtroPosicao.innerHTML =
        '<option value="">Todas as posições</option>';

    filtroTipo.innerHTML =
        '<option value="">Todos os tipos</option>';

    bancoAtual.posicoes.forEach(posicao => {
        const option = document.createElement("option");

        option.value = posicao.id;
        option.textContent = posicao.nome;

        filtroPosicao.appendChild(option);
    });

    const categorias = [
        ...new Set(
            bancoAtual.tecnicas.map(tecnica => tecnica.categoria)
        )
    ];

    categorias.forEach(categoria => {
        const option = document.createElement("option");

        option.value = categoria;
        option.textContent = categoria;

        filtroTipo.appendChild(option);
    });
}


// ==========================================
// 9. CRIAÇÃO DE CARDS
// ==========================================

function criarCardPosicao(posicao) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "card-posicao";

    card.innerHTML = `
        <span class="card-categoria">POSIÇÃO</span>
        <h4>${posicao.nome}</h4>
        <p>${posicao.descricao}</p>
        <span class="card-link">Explorar posição →</span>
    `;

    card.addEventListener("click", () => {
        abrirPosicao(posicao.id);
    });

    return card;
}


function criarCardConceito(conceito) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "card-conceito";

    card.innerHTML = `
        <span class="card-categoria">CONCEITO</span>
        <h4>${conceito.nome}</h4>
        <p>${conceito.descricao}</p>
        <span class="card-link">Ver conceito →</span>
    `;

    card.addEventListener("click", () => {
        abrirConceito(conceito.id);
    });

    return card;
}


function criarCardTecnica(tecnica) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "card-tecnica";

    const posicao = buscarPosicao(tecnica.posicao);

    card.innerHTML = `
        <span class="card-categoria">
            ${formatarCategoria(tecnica.categoria)}
        </span>

        <h4>${tecnica.nome}</h4>

        <p>${tecnica.resumo}</p>

        <span class="card-posicao-nome">
            ${posicao ? posicao.nome : ""}
        </span>

        <span class="card-link">Aprender mais →</span>
    `;

    card.addEventListener("click", () => {
        abrirTecnica(tecnica.id);
    });

    return card;
}


// ==========================================
// 10. NAVEGAÇÃO
// ==========================================

function mostrarInicio() {
    secaoPosicoes.hidden = false;
    secaoConceitos.hidden = false;
    secaoResultados.hidden = true;
    secaoDetalhes.hidden = true;
}


function renderizarInicio() {
    gridPosicoes.innerHTML = "";
    gridConceitos.innerHTML = "";

    bancoAtual.posicoes.forEach(posicao => {
        gridPosicoes.appendChild(
            criarCardPosicao(posicao)
        );
    });

    bancoAtual.conceitos.forEach(conceito => {
        gridConceitos.appendChild(
            criarCardConceito(conceito)
        );
    });

    mostrarInicio();
}


function mostrarResultados() {
    secaoPosicoes.hidden = true;
    secaoConceitos.hidden = true;
    secaoResultados.hidden = false;
    secaoDetalhes.hidden = true;
}


// ==========================================
// 11. DETALHES
// ==========================================

function criarGrupo(titulo, conteudo) {
    if (!conteudo || conteudo.length === 0) {
        return "";
    }

    return `
        <div class="detalhes-grupo">
            <h3>${titulo}</h3>
            ${conteudo}
        </div>
    `;
}


function criarLista(itens) {
    if (!itens || itens.length === 0) {
        return "";
    }

    return `
        <ul class="lista-conteudo">
            ${itens.map(item => `
                <li>${item}</li>
            `).join("")}
        </ul>
    `;
}


function criarPassos(passos) {
    if (!passos || passos.length === 0) {
        return "";
    }

    return `
        <div class="lista-passos">
            ${passos.map((passo, indice) => `
                <article class="passo-tutorial">

                    <span class="numero-passo">
                        ${indice + 1}
                    </span>

                    <div class="conteudo-passo">
                        <h4>${passo.titulo}</h4>
                        <p>${passo.texto}</p>
                    </div>

                </article>
            `).join("")}
        </div>
    `;
}


// ==========================================
// 12. ABRIR POSIÇÃO
// ==========================================

function abrirPosicao(id) {
    const posicao = buscarPosicao(id);

    if (!posicao) return;

    const tecnicas = bancoAtual.tecnicas.filter(
        tecnica => tecnica.posicao === id
    );

    conteudoDetalhes.innerHTML = `
        <div class="detalhes-cabecalho">

            <span class="card-categoria">POSIÇÃO</span>

            <h2>${posicao.nome}</h2>

            <p>${posicao.descricao}</p>

        </div>

        ${criarGrupo(
            "Técnicas relacionadas",
            `
                <div class="resultados">

                    ${tecnicas.map(tecnica => `
                        <button
                            class="card-tecnica"
                            data-tecnica="${tecnica.id}"
                        >

                            <span class="card-categoria">
                                ${tecnica.categoria}
                            </span>

                            <h4>${tecnica.nome}</h4>

                            <p>${tecnica.resumo}</p>

                            <span class="card-link">
                                Ver técnica →
                            </span>

                        </button>
                    `).join("")}

                </div>
            `
        )}
    `;

    conteudoDetalhes
        .querySelectorAll("[data-tecnica]")
        .forEach(botao => {
            botao.addEventListener("click", () => {
                abrirTecnica(botao.dataset.tecnica);
            });
        });

    secaoPosicoes.hidden = true;
    secaoConceitos.hidden = true;
    secaoResultados.hidden = true;
    secaoDetalhes.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 13. ABRIR TÉCNICA
// ==========================================

function abrirTecnica(id) {
    const tecnica = buscarTecnica(id);

    if (!tecnica) return;

    const posicao = buscarPosicao(tecnica.posicao);

    const conceitos = tecnica.conceitos
        .map(conceitoId => buscarConceito(conceitoId))
        .filter(Boolean);

    conteudoDetalhes.innerHTML = `
        <div class="detalhes-cabecalho">

            <span class="card-categoria">
                ${tecnica.categoria}
            </span>

            <h2>${tecnica.nome}</h2>

            <p>${tecnica.resumo}</p>

        </div>

        ${criarGrupo(
            "Objetivo da técnica",
            `<p>${tecnica.objetivo}</p>`
        )}

        ${criarGrupo(
            "Quando estudar",
            criarLista(tecnica.quando)
        )}

        ${criarGrupo(
            "Etapas de aprendizagem",
            criarPassos(tecnica.tutorial)
        )}

        ${criarGrupo(
            "Erros comuns",
            criarLista(tecnica.erros)
        )}

        ${criarGrupo(
            "Conceitos relacionados",
            `
                <div class="grid-conceitos">

                    ${conceitos.map(conceito => `
                        <button
                            class="card-conceito"
                            data-conceito="${conceito.id}"
                        >

                            <h4>${conceito.nome}</h4>

                            <p>${conceito.descricao}</p>

                        </button>
                    `).join("")}

                </div>
            `
        )}

        ${criarGrupo(
            "Posição de referência",
            `<p>${posicao ? posicao.nome : "Não especificada"}</p>`
        )}

        ${criarGrupo(
            "Cuidados durante o treinamento",
            `<p>${tecnica.seguranca}</p>`
        )}
    `;

    conteudoDetalhes
        .querySelectorAll("[data-conceito]")
        .forEach(botao => {
            botao.addEventListener("click", () => {
                abrirConceito(botao.dataset.conceito);
            });
        });

    secaoPosicoes.hidden = true;
    secaoConceitos.hidden = true;
    secaoResultados.hidden = true;
    secaoDetalhes.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 14. ABRIR CONCEITO
// ==========================================

function abrirConceito(id) {
    const conceito = buscarConceito(id);

    if (!conceito) return;

    const tecnicasRelacionadas = bancoAtual.tecnicas.filter(
        tecnica => tecnica.conceitos.includes(id)
    );

    conteudoDetalhes.innerHTML = `
        <div class="detalhes-cabecalho">

            <span class="card-categoria">
                CONCEITO FUNDAMENTAL
            </span>

            <h2>${conceito.nome}</h2>

            <p>${conceito.descricao}</p>

        </div>

        ${criarGrupo(
            "Técnicas relacionadas",
            `
                <div class="resultados">

                    ${tecnicasRelacionadas.map(tecnica => `
                        <button
                            class="card-tecnica"
                            data-tecnica="${tecnica.id}"
                        >

                            <span class="card-categoria">
                                ${tecnica.categoria}
                            </span>

                            <h4>${tecnica.nome}</h4>

                            <p>${tecnica.resumo}</p>

                            <span class="card-link">
                                Ver técnica →
                            </span>

                        </button>
                    `).join("")}

                </div>
            `
        )}
    `;

    conteudoDetalhes
        .querySelectorAll("[data-tecnica]")
        .forEach(botao => {
            botao.addEventListener("click", () => {
                abrirTecnica(botao.dataset.tecnica);
            });
        });

    secaoPosicoes.hidden = true;
    secaoConceitos.hidden = true;
    secaoResultados.hidden = true;
    secaoDetalhes.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 15. PESQUISA
// ==========================================

function pesquisar() {
    const termo = normalizar(pesquisa.value);

    const posicaoSelecionada = filtroPosicao.value;
    const tipoSelecionado = filtroTipo.value;

    const tecnicasEncontradas = bancoAtual.tecnicas.filter(tecnica => {

        const texto = normalizar(
            tecnica.nome + " " +
            tecnica.resumo + " " +
            tecnica.categoria + " " +
            tecnica.objetivo
        );

        const correspondeTexto =
            !termo || texto.includes(termo);

        const correspondePosicao =
            !posicaoSelecionada ||
            tecnica.posicao === posicaoSelecionada;

        const correspondeTipo =
            !tipoSelecionado ||
            tecnica.categoria === tipoSelecionado;

        return (
            correspondeTexto &&
            correspondePosicao &&
            correspondeTipo
        );
    });


    const posicoesEncontradas = bancoAtual.posicoes.filter(posicao => {

        const texto = normalizar(
            posicao.nome + " " + posicao.descricao
        );

        return (
            termo &&
            texto.includes(termo) &&
            (!posicaoSelecionada || posicao.id === posicaoSelecionada)
        );
    });


    const conceitosEncontrados = bancoAtual.conceitos.filter(conceito => {

        const texto = normalizar(
            conceito.nome + " " + conceito.descricao
        );

        return termo && texto.includes(termo);
    });


    const existeFiltro =
        termo || posicaoSelecionada || tipoSelecionado;

    if (!existeFiltro) {
        renderizarInicio();
        return;
    }

    exibirResultados(
        tecnicasEncontradas,
        posicoesEncontradas,
        conceitosEncontrados
    );
}


function exibirResultados(tecnicas, posicoes, conceitos) {
    resultados.innerHTML = "";

    let total = 0;

    posicoes.forEach(posicao => {
        resultados.appendChild(
            criarCardPosicao(posicao)
        );

        total++;
    });

    tecnicas.forEach(tecnica => {
        resultados.appendChild(
            criarCardTecnica(tecnica)
        );

        total++;
    });

    conceitos.forEach(conceito => {
        resultados.appendChild(
            criarCardConceito(conceito)
        );

        total++;
    });

    quantidadeResultados.textContent =
        `${total} resultado${total === 1 ? "" : "s"} encontrado${total === 1 ? "" : "s"}`;

    mostrarResultados();

    if (total === 0) {
        resultados.innerHTML = `
            <div class="sem-resultados">

                <h3>Nenhum resultado encontrado</h3>

                <p>
                    Tente pesquisar por outro termo
                    ou alterar os filtros.
                </p>

            </div>
        `;
    }
}


// ==========================================
// 16. EVENTOS
// ==========================================

pesquisa.addEventListener("input", pesquisar);

filtroPosicao.addEventListener("change", pesquisar);

filtroTipo.addEventListener("change", pesquisar);


limparFiltros.addEventListener("click", () => {
    pesquisa.value = "";
    filtroPosicao.value = "";
    filtroTipo.value = "";

    renderizarInicio();
});


botaoVoltar.addEventListener("click", () => {
    renderizarInicio();
});


// ==========================================
// 17. TROCAR MODALIDADE
// ==========================================

function trocarModalidade(modalidade) {

    if (
        modalidade !== "judo" &&
        modalidade !== "jiu-jitsu"
    ) {
        return;
    }

    if (modalidadeSelecionada === modalidade) {
        return;
    }

    modalidadeSelecionada = modalidade;

    bancoAtual = modalidade === "judo"
        ? bancoJudo
        : bancoJiuJitsu;

    botaoJiu.classList.toggle(
        "ativo",
        modalidade === "jiu-jitsu"
    );

    botaoJudo.classList.toggle(
        "ativo",
        modalidade === "judo"
    );

    pesquisa.value = "";
    filtroPosicao.value = "";
    filtroTipo.value = "";

    atualizarApresentacao();

    montarFiltros();

    renderizarInicio();

    const novaURL = new URL(window.location.href);

    novaURL.searchParams.set("modalidade", modalidade);

    window.history.replaceState({}, "", novaURL);
}


// Eventos dos botões de modalidade

botaoJiu.addEventListener("click", () => {
    trocarModalidade("jiu-jitsu");
});

botaoJudo.addEventListener("click", () => {
    trocarModalidade("judo");
});


// ==========================================
// 18. INICIALIZAÇÃO
// ==========================================

atualizarApresentacao();

montarFiltros();

renderizarInicio();

botaoJiu.classList.toggle(
    "ativo",
    modalidadeSelecionada === "jiu-jitsu"
);

botaoJudo.classList.toggle(
    "ativo",
    modalidadeSelecionada === "judo"
);
