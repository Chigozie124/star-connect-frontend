window.SC_DATA = {
  currencies: ["USD","EUR","GBP","CAD","AUD","ZAR","KES","GHS","JPY","KRW","INR","BRL","MXN","TRY","IDR"],

  services: [
    {
      id: "meet_greet",
      name: {
        en: "Meet & Greet",
        fr: "Rencontre VIP",
        es: "Meet & Greet",
        sk: "Meet & Greet",
        de: "Meet & Greet",
        it: "Meet & Greet",
        pt: "Meet & Greet"
      },
      baseUsd: 800,
      description: {
        en: "Book a premium fan experience request.",
        fr: "Réservez une demande d’expérience fan premium.",
        es: "Reserva una solicitud de experiencia premium para fans.",
        sk: "Rezervujte si prémiovú fanúšikovskú skúsenosť.",
        de: "Buche eine Premium-Fanerlebnis-Anfrage.",
        it: "Prenota una richiesta di esperienza premium per fan.",
        pt: "Reserve um pedido de experiência premium para fãs."
      }
    },
    {
      id: "meet_at_home",
      name: {
        en: "Meet at Home",
        fr: "Rencontre à domicile",
        es: "Encuentro en casa",
        sk: "Stretnutie doma",
        de: "Treffen zu Hause",
        it: "Incontro a casa",
        pt: "Encontro em casa"
      },
      baseUsd: 1000,
      description: {
        en: "Book premium time with this celebrity at home.",
        fr: "Réservez un moment premium avec cette célébrité à domicile.",
        es: "Reserva un tiempo premium con esta celebridad en casa.",
        sk: "Rezervujte si prémiový čas s touto celebritou doma.",
        de: "Buche Premium-Zeit mit diesem Promi zu Hause.",
        it: "Prenota del tempo premium con questa celebrità a casa.",
        pt: "Reserve um tempo premium com esta celebridade em casa."
      }
    },
    {
      id: "chat_verification",
      name: {
        en: "Chat Verification",
        fr: "Vérification de chat",
        es: "Verificación de chat",
        sk: "Overenie chatu",
        de: "Chat-Überprüfung",
        it: "Verifica chat",
        pt: "Verificação de chat"
      },
      baseUsd: 150,
      description: {
        en: "verify your chat with this celebrity.",
        fr: "Vérifiez votre conversation avec cette célébrité.",
        es: "Verifica tu conversación con esta celebridad.",
        sk: "overte si svoj rozhovor s touto celebritou.",
        de: "Verifieer je chat met deze beroemdheid.",
        it: "Verifica la tua chat con questa celebrità.",
        pt: "Verifique seu bate-papo com esta celebridade."
      }
    },
    
        {
      id: "video_shoutout",
      name: {
        en: "Video Shoutout",
        fr: "Message vidéo",
        es: "Saludo en video",
        sk: "Video pozdrav",
        de: "Video-Gruß",
        it: "Video saluto",
        pt: "Vídeo personalizado"
      },
      baseUsd: 250,
      description: {
        en: "Request a personalized video message.",
        fr: "Demandez un message vidéo personnalisé.",
        es: "Solicita un mensaje de video personalizado.",
        sk: "Požiadajte o personalizovaný video odkaz.",
        de: "Fordere eine personalisierte Videobotschaft an.",
        it: "Richiedi un messaggio video personalizzato.",
        pt: "Solicite uma mensagem de vídeo personalizada."
      }
    },
    {
      id: "reservation",
      name: {
        en: "Reservations",
        fr: "Réservations",
        es: "Reservas",
        sk: "Rezervácie",
        de: "Reservierungen",
        it: "Prenotazioni",
        pt: "Reservas"
      },
      baseUsd: 500,
      description: {
        en: "Reserve premium celebrity-related access or event request.",
        fr: "Réservez un accès premium lié à une célébrité ou une demande d’événement.",
        es: "Reserva acceso premium relacionado con celebridades o una solicitud de evento.",
        sk: "Rezervujte prémiový prístup súvisiaci s celebritou alebo požiadavku na podujatie.",
        de: "Reserviere Premium-Zugang mit Celebrity-Bezug oder eine Eventanfrage.",
        it: "Prenota un accesso premium legato a celebrità o una richiesta evento.",
        pt: "Reserve acesso premium relacionado à celebridade ou um pedido de evento."
      }
    },
    {
      id: "donation",
      name: {
        en: "Support / Donation",
        fr: "Soutien / Don",
        es: "Apoyo / Donación",
        sk: "Podpora / Dar",
        de: "Support / Spende",
        it: "Supporto / Donazione",
        pt: "Suporte / Doação"
      },
      baseUsd: 50,
      description: {
        en: "Send support through the platform.",
        fr: "Envoyez votre soutien via la plateforme.",
        es: "Envía apoyo a través de la plataforma.",
        sk: "Pošlite podporu cez platformu.",
        de: "Sende Unterstützung über die Plattform.",
        it: "Invia supporto tramite la piattaforma.",
        pt: "Envie apoio através da plataforma."
      }
    }
  ],

  fanCards: [
    {
      id: "silver",
      tier: {
        en: "Silver",
        fr: "Argent",
        es: "Plata",
        sk: "Striebro",
        de: "Silber",
        it: "Argento",
        pt: "Prata"
      },
      perks: {
        en: ["Digital VIP card", "Priority announcements", "Fan badge"],
        fr: ["Carte VIP numérique", "Annonces prioritaires", "Badge fan"],
        es: ["Tarjeta VIP digital", "Anuncios prioritarios", "Insignia de fan"],
        sk: ["Digitálna VIP karta", "Prioritné oznámenia", "Fanúšikovský odznak"],
        de: ["Digitale VIP-Karte", "Priorisierte Ankündigungen", "Fan-Abzeichen"],
        it: ["Fan card VIP digitale", "Annunci prioritari", "Badge fan"],
        pt: ["Cartão VIP digital", "Anúncios prioritários", "Distintivo de fã"]
      },
      subscription: { monthlyUsd: 200, yearlyUsd: 500 },
      lifetime: { oneTimeUsd: 800 }
    },
    {
      id: "gold",
      tier: {
        en: "Gold",
        fr: "Or",
        es: "Oro",
        sk: "Zlato",
        de: "Gold",
        it: "Oro",
        pt: "Ouro"
      },
      perks: {
        en: ["All Silver perks", "Behind-the-scenes drops", "Early booking access"],
        fr: ["Tous les avantages Argent", "Contenus coulisses", "Accès anticipé aux réservations"],
        es: ["Todos los beneficios Plata", "Contenido detrás de cámaras", "Acceso anticipado a reservas"],
        sk: ["Všetky výhody Striebro", "Obsah zo zákulisia", "Skorý prístup k rezerváciám"],
        de: ["Alle Silber-Vorteile", "Blicke hinter die Kulissen", "Früher Buchungszugang"],
        it: ["Tutti i vantaggi Argento", "Contenuti dietro le quinte", "Accesso anticipato alle prenotazioni"],
        pt: ["Todos os benefícios Prata", "Conteúdo de bastidores", "Acesso antecipado às reservas"]
      },
      subscription: { monthlyUsd: 500, yearlyUsd: 800 },
      lifetime: { oneTimeUsd: 1100 }
    },
    
        {
      id: "platinum",
      tier: {
        en: "Platinum",
        fr: "Platine",
        es: "Platino",
        sk: "Platinum",
        de: "Platin",
        it: "Platino",
        pt: "Platina"
      },
      perks: {
        en: ["All Gold perks", "VIP support line", "Special invites (when available)"],
        fr: ["Tous les avantages Or", "Ligne de support VIP", "Invitations spéciales (si disponibles)"],
        es: ["Todos los beneficios Oro", "Línea de soporte VIP", "Invitaciones especiales (cuando estén disponibles)"],
        sk: ["Všetky výhody Zlato", "VIP linka podpory", "Špeciálne pozvánky (ak sú dostupné)"],
        de: ["Alle Gold-Vorteile", "VIP-Support-Leitung", "Besondere Einladungen (wenn verfügbar)"],
        it: ["Tutti i vantaggi Oro", "Linea di supporto VIP", "Inviti speciali (quando disponibili)"],
        pt: ["Todos os benefícios Ouro", "Linha de suporte VIP", "Convites especiais (quando disponíveis)"]
      },
      subscription: { monthlyUsd: 800, yearlyUsd: 1500 },
      lifetime: { oneTimeUsd: 3000 }
    }
  ],

  celebs: [
    {
      id: "celeb_001",
      name: "Johnny Depp",
      category: {
        en: "Film",
        fr: "Cinéma",
        es: "Cine",
        sk: "Film",
        de: "Film",
        it: "Cinema",
        pt: "Cinema"
      },
      image: "img/jd.jpg",
      initials: "JD",
      bio: {
        en: "Film icon with fan booking requests, VIP inquiries, and profile-based support options.",
        fr: "Icône du cinéma avec demandes de réservation fan, demandes VIP et options de soutien via profil.",
        es: "Ícono del cine con solicitudes de reserva para fans, consultas VIP y opciones de apoyo desde el perfil.",
        sk: "Filmová ikona s fanúšikovskými rezerváciami, VIP dopytmi a možnosťami podpory cez profil.",
        de: "Filmikone mit Fanbuchungen, VIP-Anfragen und profilbasierten Support-Optionen.",
        it: "Icona del cinema con richieste di prenotazione fan, richieste VIP e opzioni di supporto dal profilo.",
        pt: "Ícone do cinema com pedidos de reserva de fãs, consultas VIP e opções de suporte pelo perfil."
      }
    },
    {
      id: "celeb_002",
      name: "Martina Schindlerová",
      category: {
        en: "Music",
        fr: "Musique",
        es: "Música",
        sk: "Hudba",
        de: "Musik",
        it: "Musica",
        pt: "Música"
      },
      image: "img/ms.jpeg",
      initials: "MS",
      bio: {
        en: "Talented Slovak pop artist with a captivating voice and elegant presence. Booking requests, shoutouts, and exclusive fan card access are available for fans who want to meet and connect with her.",
        fr: "Artiste pop slovaque talentueuse avec une voix captivante et une présence élégante. Réservations, messages personnalisés et accès exclusif à la carte fan sont disponibles pour les fans qui souhaitent la rencontrer.",
        es: "Talentosa artista pop eslovaca con una voz cautivadora y una presencia elegante. Hay reservas, saludos personalizados y acceso exclusivo a fan card para los fans que quieran conocerla.",
        sk: "Talentovaná slovenská popová umelkyňa s podmanivým hlasom a elegantným vystupovaním. Pre fanúšikov, ktorí sa s ňou chcú stretnúť a spojiť, sú dostupné rezervácie, pozdravy a exkluzívny prístup k fan karte.",
        de: "Talentierte slowakische Popkünstlerin mit fesselnder Stimme und eleganter Ausstrahlung. Buchungen, persönliche Grüße und exklusiver Fan-Karten-Zugang sind für Fans verfügbar, die sie treffen möchten.",
        it: "Talentuosa artista pop slovacca con una voce coinvolgente e una presenza elegante. Sono disponibili richieste di prenotazione, saluti personalizzati e accesso esclusivo alla fan card per i fan che vogliono incontrarla.",
        pt: "Talentosa artista pop eslovaca com uma voz cativante e presença elegante. Pedidos de reserva, saudações personalizadas e acesso exclusivo ao cartão de fã estão disponíveis para fãs que queiram conhecê-la."
      }
    },
    {
      id: "celeb_003",
      name: "Keanu Reeves",
      category: {
        en: "Actor and Musician",
        fr: "Acteur et musicien",
        es: "Actor y músico",
        sk: "Herec a hudobník",
        de: "Acteur en muzikant",
        it: "Attore e musicista",
        pt: "Ator e músico"
      },
      image: "img/Keaunu.jpg",
      initials: "KR",
      bio: {
        en: "Award-winning screen star with reservation and premium fan request options.",
        fr: "Star du grand écran primée avec options de réservation et demandes premium pour fans.",
        es: "Estrella de cine premiada con opciones de reserva y solicitudes premium para fans.",
        sk: "Ocenená filmová hviezda s možnosťami rezervácie a prémiových fanúšikovských požiadaviek.",
        de: "Preisgekrönter Leinwandstar mit Reservierungs- und Premium-Fananfrageoptionen.",
        it: "Star del cinema pluripremiata con opzioni di prenotazione e richieste premium per fan.",
        pt: "Estrela premiada das telas com opções de reserva e pedidos premium para fãs."
      }
    },
    
        {
      id: "celeb_004",
      name: "Taylor Swift",
      category: {
        en: "Music",
        fr: "Musique",
        es: "Música",
        sk: "Hudba",
        de: "Musik",
        it: "Musica",
        pt: "Música"
      },
      image: "img/Taylor.jpeg",
      initials: "TS",
      bio: {
        en: "Music star with premium requests, supporter access, and custom experiences.",
        fr: "Star de la musique avec demandes premium, accès supporter et expériences personnalisées.",
        es: "Estrella de la música con solicitudes premium, acceso para seguidores y experiencias personalizadas.",
        sk: "Hudobná hviezda s prémiovými požiadavkami, podporovateľským prístupom a vlastnými zážitkami.",
        de: "Musikstar mit Premium-Anfragen, Supporter-Zugang und individuellen Erlebnissen.",
        it: "Star della musica con richieste premium, accesso supporter ed esperienze personalizzate.",
        pt: "Estrela da música com pedidos premium, acesso de apoiador e experiências personalizadas."
      }
    },
    {
      id: "celeb_005",
      name: "Serena Williams ",
      category: {
        en: "Sports",
        fr: "Sport",
        es: "Deportes",
        sk: "Šport",
        de: "Sport",
        it: "Sport",
        pt: "Esportes"
      },
      image: "/img/Serena.jpeg",
      initials: "SW",
      bio: {
        en: "Elite athlete offering event requests, premium access, and supporter options.",
        fr: "Athlète d’élite proposant des demandes d’événements, un accès premium et des options de soutien.",
        es: "Atleta de élite que ofrece solicitudes de eventos, acceso premium y opciones de apoyo.",
        sk: "Elitný športovec ponúkajúci požiadavky na podujatia, prémiový prístup a možnosti podpory.",
        de: "Elite-Athlet mit Eventanfragen, Premium-Zugang und Supporter-Optionen.",
        it: "Atleta d’élite che offre richieste per eventi, accesso premium e opzioni supporter.",
        pt: "Atleta de elite oferecendo pedidos de eventos, acesso premium e opções de apoio."
      }
    },
    {
      id: "celeb_006",
      name: "Jenna Ortega",
      category: {
        en: "TV",
        fr: "TV",
        es: "TV",
        sk: "TV",
        de: "TV",
        it: "TV",
        pt: "TV"
      },
      image: "img/a.jpeg",
      initials: "JO",
      bio: {
        en: "TV personality available for fan requests, premium access, and bookings.",
        fr: "Personnalité TV disponible pour des demandes de fans, un accès premium et des réservations.",
        es: "Personalidad de TV disponible para solicitudes de fans, acceso premium y reservas.",
        sk: "Televízna osobnosť dostupná pre fanúšikovské požiadavky, prémiový prístup a rezervácie.",
        de: "TV-Persönlichkeit verfügbar für Fananfragen, Premium-Zugang und Buchungen.",
        it: "Personaggio televisivo disponibile per richieste fan, accesso premium e prenotazioni.",
        pt: "Personalidade de TV disponível para pedidos de fãs, acesso premium e reservas."
      }
    },
    {
      id: "celeb_007",
      name: "Christian Campbell",
      category: {
        en: "Film",
        fr: "Cinéma",
        es: "Cine",
        sk: "Film",
        de: "Film",
        it: "Cinema",
        pt: "Cinema"
      },
      image: "img/Christian-Campbell.jpg",
      initials: "CC",
      bio: {
        en: "Film personality with fan request packages, reservation options, and VIP access.",
        fr: "Personnalité du cinéma avec offres pour fans, options de réservation et accès VIP.",
        es: "Figura del cine con paquetes para fans, opciones de reserva y acceso VIP.",
        sk: "Filmová osobnosť s fanúšikovskými balíkmi, možnosťami rezervácie a VIP prístupom.",
        de: "Filmpersönlichkeit mit Fanpaketen, Reservierungsoptionen und VIP-Zugang.",
        it: "Personaggio del cinema con pacchetti per fan, opzioni di prenotazione e accesso VIP.",
        pt: "Personalidade do cinema com pacotes para fãs, opções de reserva e acesso VIP."
      }
    },
    {
      id: "celeb_008",
      name: "Gigi Hadid",
      category: {
        en: "Fashion",
        fr: "Mode",
        es: "Moda",
        sk: "Móda",
        de: "Mode",
        it: "Moda",
        pt: "Moda"
      },
      image: "img/Gigi_Hadid.jpg",
      initials: "GH",
      bio: {
        en: "Fashion icon with special fan requests, support options, and premium experiences.",
        fr: "Icône de la mode avec demandes spéciales de fans, options de soutien et expériences premium.",
        es: "Ícono de la moda con solicitudes especiales para fans, opciones de apoyo y experiencias premium.",
        sk: "Módna ikona so špeciálnymi fanúšikovskými požiadavkami, možnosťami podpory a prémiovými zážitkami.",
        de: "Modeikone mit besonderen Fanwünschen, Support-Optionen und Premium-Erlebnissen.",
        it: "Icona della moda con richieste speciali per fan, opzioni di supporto ed esperienze premium.",
        pt: "Ícone da moda com pedidos especiais de fãs, opções de apoio e experiências premium."
      }
    },
    
        {
      id: "celeb_009",
      name: "Hidekazu Ichinose",
      category: {
        en: "Voice actor",
        fr: "Acteur vocal",
        es: "actor de doblaje",
        sk: "Dabingový herec",
        de: "Stemacteur",
        it: "Attore vocale",
        pt: "Dublador"
      },
      image: "img/Ichinosehidekazu.webp",
      initials: "HI",
      bio: {
        en: "Hidekazu Ichinose is a Japanese voice actor. His most notable role was playing Hayato Gokudera in Reborn!. Get a fan free time with him, request premium meet ups and experience him in action.",
        fr: "Hidekazu Ichinose est un comédien de doublage japonais. Il est notamment connu pour avoir prêté sa voix à Hayato Gokudera dans Reborn!. Rencontrez-le en privé, demandez des rencontres exclusives et découvrez-le en action.",
        es: "Hidekazu Ichinose es un actor de doblaje japonés. Su papel más destacado fue el de Hayato Gokudera en Reborn!. Disfruta de un tiempo de calidad con él, solicita encuentros exclusivos y descúbrelo en acción.",
        sk: "Módna ikona so špeciálnymi fanúšikovskými požiadavkami, možnosťami podpory a prémiovými zážitkami.",
        de: "Hidekazu Ichinose is een Japanse stemacteur. Zijn bekendste rol was die van Hayato Gokudera in Reborn!. Beleef een onvergetelijke tijd met hem, vraag een exclusieve ontmoeting aan en zie hem live.",
        it: "Hidekazu Ichinose è un doppiatore giapponese. Il suo ruolo più noto è stato quello di Hayato Gokudera in Reborn!. Ottieni un incontro esclusivo con lui, richiedi un incontro premium e vivi l'esperienza di un suo intervento dal vivo.",
        pt: "Hidekazu Ichinose é um dublador japonês. Seu papel mais notável foi o de Hayato Gokudera em Reborn!. Tenha um momento exclusivo com ele, solicite encontros premium e veja-o em ação."
      }
    }
  ]
};