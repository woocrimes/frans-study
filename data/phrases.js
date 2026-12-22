// [vous, tu ('' = zelfde), nederlands, kern?]
window.STEPS = [
{ id:'s1', n:1, nl:'Openen', fr:'Ouvrir', q:'Wie ben ik, en wat komen we doen?', why:'Welkom, jezelf in één of twee zinnen, doel en tijd, openingsvraag.', ph:[
["Bonjour. Entrez, je vous en prie. Installez-vous.","Bonjour. Entre, je t’en prie. Installe-toi.","Dag. Kom binnen. Ga zitten.",1],
["Vous êtes bien monsieur Martin ?","Tu es bien Théo ?","U bent toch meneer Martin?",0],
["Je m’appelle… et je fais mon stage dans ce service.","","Ik heet… en ik loop stage in deze dienst.",1],
["Aujourd’hui, l’objectif est surtout de mieux comprendre votre situation.","Aujourd’hui, l’objectif est surtout de mieux comprendre ta situation.","Vandaag willen we vooral uw situatie beter begrijpen.",1],
["Nous avons environ trente minutes.","","We hebben ongeveer dertig minuten.",0],
["Ce que vous dites ici reste confidentiel, dans les limites du cadre professionnel.","Ce que tu dis ici reste confidentiel, dans les limites du cadre professionnel.","Wat u hier zegt blijft vertrouwelijk, binnen het professionele kader.",0],
["Qu’est-ce qui vous amène aujourd’hui ?","Qu’est-ce qui t’amène aujourd’hui ?","Wat brengt u hier vandaag?",1]]},
{ id:'s2', n:2, nl:'Verkennen', fr:'Explorer', q:'Wat is er aan de hand?', why:'Open en gerichte vragen over personen, wonen, dagelijks leven en netwerk.', ph:[
["Qu’est-ce qui se passe exactement ?","","Wat gebeurt er precies?",1],
["Depuis quand est-ce que cela dure ?","Depuis quand est-ce que ça dure ?","Sinds wanneer duurt dit al?",1],
["Comment cela se passe à la maison ?","Comment ça se passe à la maison ?","Hoe gaat het thuis?",1],
["Avec qui vivez-vous ?","Avec qui est-ce que tu vis ?","Met wie woont u samen?",0],
["Comment se déroule une journée habituelle ?","","Hoe ziet een gewone dag eruit?",0],
["Qu’est-ce qui est difficile actuellement ?","","Wat is er momenteel moeilijk?",0],
["Qu’est-ce qui vous préoccupe le plus ?","Qu’est-ce qui te préoccupe le plus ?","Wat houdt u het meest bezig?",1]]},
{ id:'s3', n:3, nl:'Luisteren', fr:'Écouter', q:'Hoor ik het goed?', why:'Korte reacties, uitnodigen om verder te vertellen, minstens één keer checken.', ph:[
["D’accord. Je vois.","","Oké. Ik volg wat u zegt.",1],
["Je vous écoute.","Je t’écoute.","Ik luister naar u.",0],
["Merci de me l’expliquer.","","Bedankt dat u me dat uitlegt.",1],
["Prenez votre temps.","Prends ton temps.","Neem uw tijd.",0],
["Vous pouvez m’en dire un peu plus ?","Tu peux m’en dire un peu plus ?","Kunt u daar wat meer over vertellen?",1],
["Comment cela se passe concrètement ?","Comment ça se passe concrètement ?","Hoe verloopt dat concreet?",0],
["Si je comprends bien, … C’est bien cela ?","Si je comprends bien, … C’est bien ça ?","Als ik het goed begrijp, … Klopt dat?",1]]},
{ id:'s4', n:4, nl:'Hulpbronnen', fr:'Ressources', q:'Wat helpt al?', why:'Niet alleen het probleem: eerdere pogingen, wat goed loopt, wie steunt.', ph:[
["Qu’est-ce que vous avez déjà essayé ?","Qu’est-ce que tu as déjà essayé ?","Wat hebt u al geprobeerd?",1],
["Qu’est-ce qui marche bien pour le moment ?","","Wat loopt er momenteel goed?",1],
["Qui vous soutient actuellement ?","Qui te soutient en ce moment ?","Wie steunt u momenteel?",1],
["Qu’est-ce qui vous aide dans ces moments-là ?","Qu’est-ce qui t’aide dans ces moments-là ?","Wat helpt u op zulke momenten?",0],
["À quel moment cela se passe-t-il mieux ?","À quel moment est-ce que ça se passe mieux ?","Wanneer gaat het beter?",0],
["Vous avez déjà fait une première démarche.","Tu as déjà fait un premier pas.","U hebt al een eerste stap gezet.",0]]},
{ id:'s5', n:5, nl:'Gevoel', fr:'Ressenti', q:'Wat doet dit met de persoon?', why:'Eén keer de feiten herformuleren, één gevoel voorzichtig benoemen, laten corrigeren.', ph:[
["Cela semble vraiment difficile pour vous.","Ça a l’air vraiment difficile pour toi.","Dat lijkt echt moeilijk voor u.",1],
["Cela représente beaucoup de choses à gérer.","Ça fait beaucoup de choses à gérer.","Dat is veel om te dragen.",0],
["Je comprends que ce ne soit pas facile.","","Ik begrijp dat het niet gemakkelijk is.",1],
["Vous semblez inquiet / inquiète.","Tu sembles inquiet / inquiète.","U lijkt bezorgd.",0],
["Vous avez l’impression de perdre le contrôle ?","Tu as l’impression de perdre le contrôle ?","U hebt het gevoel dat u de controle verliest?",1],
["On dirait que cela vous met sous pression.","On dirait que ça te met sous pression.","Het lijkt erop dat dat u onder druk zet.",0],
["Dites-moi si je me trompe.","Dis-moi si je me trompe.","Zeg het als ik me vergis.",1]]},
{ id:'s6', n:6, nl:'Volgende stap', fr:'Suite', q:'Wat doen we nu, en wie doet wat?', why:'Prioriteit → toestemming → voorstel → haalbaar? → wie doet wat → samenvatten en afsluiten.', ph:[
["Quelle serait votre priorité ?","Quelle serait ta priorité ?","Wat zou uw prioriteit zijn?",1],
["Si vous êtes d’accord, je peux vous proposer une piste.","Si tu es d’accord, je peux te proposer une piste.","Als u akkoord gaat, kan ik iets voorstellen.",1],
["On pourrait contacter le service ensemble.","","We zouden samen de dienst kunnen contacteren.",1],
["Est-ce que cela vous semblerait possible ?","Est-ce que ça te semblerait possible ?","Zou dat voor u haalbaar zijn?",1],
["Quels moments seraient possibles pour vous ?","Quels moments seraient possibles pour toi ?","Welke momenten zouden voor u kunnen?",0],
["De votre côté, vous… De notre côté, nous…","De ton côté, tu… De notre côté, nous…","U doet… Wij doen…",1],
["Si je résume, … Est-ce que cela vous convient ?","Si je résume, … Est-ce que ça te convient ?","Als ik samenvat, … Is dat goed voor u?",1],
["Est-ce que vous avez encore une question avant de terminer ?","Est-ce que tu as encore une question avant de terminer ?","Hebt u nog een vraag voor we afronden?",1],
["Merci pour cet échange. À la semaine prochaine.","","Bedankt voor dit gesprek. Tot volgende week.",0]]}
];
window.RESCUE = [
{ t:'Je hebt de ander niet begrepen', ph:[
["Pardon, vous pouvez répéter, s’il vous plaît ?","Pardon, tu peux répéter, s’il te plaît ?","Sorry, kunt u dat herhalen?",1],
["Vous pouvez parler un peu plus lentement ?","Tu peux parler un peu plus lentement ?","Kunt u wat trager praten?",0],
["Qu’est-ce que vous voulez dire exactement ?","Qu’est-ce que tu veux dire exactement ?","Wat bedoelt u precies?",1]]},
{ t:'Je zoekt een woord', ph:[
["Comment dire… c’est une sorte de…","","Hoe zeg ik dat… het is een soort…",1],
["Je cherche mes mots.","","Ik zoek even naar mijn woorden.",0],
["C’est quelqu’un qui… / C’est un service qui…","","Dat is iemand die… / een dienst die…",0]]},
{ t:'Je wil tijd winnen', ph:[
["Alors… laissez-moi réfléchir un instant.","Alors… laisse-moi réfléchir un instant.","Even nadenken.",1],
["C’est une question importante.","","Dat is een belangrijke vraag.",0],
["Je préfère vérifier cette information avant de vous répondre.","Je préfère vérifier cette information avant de te répondre.","Ik controleer dat liever voor ik antwoord.",0]]},
{ t:'Je zei iets fout of onduidelijk', ph:[
["Pardon, je voulais dire…","","Sorry, ik wilde zeggen…",1],
["Je vais essayer de l’expliquer autrement.","","Ik probeer het anders uit te leggen.",1]]},
{ t:'Je bent de draad kwijt', ph:[
["Si je résume ce que vous m’avez dit…","Si je résume ce que tu m’as dit…","Als ik samenvat wat u me vertelde…",1],
["Vous avez parlé de… Vous pouvez m’en dire un peu plus ?","Tu as parlé de… Tu peux m’en dire un peu plus ?","U had het over… Kunt u daar meer over vertellen?",1],
["Et pour vous, qu’est-ce qui est le plus important ?","Et pour toi, qu’est-ce qui est le plus important ?","En wat is voor u het belangrijkste?",0]]}
];
