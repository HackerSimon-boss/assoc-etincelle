

// ici on gère les Onglets et la création des cards

var actualites = [
    {
        titre: "Semaine du tutorat intensif",
        description: "40h de soutien en maths, stats et info avant les partiels.120 étudiants aidés !",
        date: "Avril 2025",
        image: "images/tutorat.jpg",
        alt: "tutorat intensif",
        lien: "evenements.html"
    },
    {
        titre: "Soirée intégration 1ère année",
        description: "200 étudiants réunis pour la grande soirée d'accueil.Quiz, karaoké et rencontres.",
        date: "Mars 2025",
        image: "images/integration.jpg",
        alt: "Soirée d'intégration",
        lien: "evenements.html"
    },
    {
        titre: "Conférence Après la licence",
        description: "Des professionnels ont partager des conseils sur les débouchés après la licence.",
        date: "Janvier 2025",
        image: "images/conference.jpg",
        alt: "Conférence Après la licence",
        lien: "services.html"
    }
];

var prochains_evenements = [
    {
        titre: "Soirée de fin d'année",
        description: "Nous organisons une grande fête pour la fin d'année. remercions les tuteurs qui nous ont aidé.",
        date: "20 Juin 2025",
        image: "images/soiree.jpg",
        alt: "Soirée de fin d'année",
        lien: "evenements.html"
    },
    {
        titre: "Forum des métiers",
        description: "des anciens étudiants de la fac reviennent parler de leur parcours. il seront libre au question.",
        date: "22 Mai 2025",
        image: "images/forum.jpg",
        alt: "Forum des métiers",
        lien: "evenements.html"
    },
    {
        titre: "Atelier CV",
        description: "vous aurez la possibilité de faire corriger votre CV par des professionnels.",
        date: "Chaque début de mois · 16h",
        image: "images/cv.jpg",
        alt: "Atelier CV",
        lien: "evenements.html"
    }
];


// On crée une card à partir des données d'un événement (comme en TD07)

function creaCard(titre, description, date, image, alt, lien) {

    var col = document.createElement('div');
    col.setAttribute('class', 'column col-30');

    var card = document.createElement('div');
    card.setAttribute('class', 'card');

    // On crée l'image de la card (comme dans accueil.html)
    var img = document.createElement('img');
    img.setAttribute('class', 'card-img');
    img.setAttribute('src', image);
    img.setAttribute('alt', alt);

    var container = document.createElement('div');
    container.setAttribute('class', 'container');

    var h4 = document.createElement('h4');
    var titreEvnt = document.createTextNode(titre);
    h4.appendChild(titreEvnt);

    var dateBadge = document.createElement('p');
    dateBadge.setAttribute('class', 'subtitle');
    var dateEvnt = document.createTextNode(date);
    dateBadge.appendChild(dateEvnt);

    var p = document.createElement('p');
    var descriptionEvnt = document.createTextNode(description);
    p.appendChild(descriptionEvnt);

    var bouton = document.createElement('button');
    bouton.setAttribute('class', 'button primary');
    bouton.setAttribute('onclick', "naviguer('" + lien + "')");
    var savoir = document.createTextNode('En savoir plus');
    bouton.appendChild(savoir);

    container.appendChild(h4);
    container.appendChild(dateBadge);
    container.appendChild(p);
    container.appendChild(bouton);

    card.appendChild(img);
    card.appendChild(container);
    col.appendChild(card);

    console.log('on crée la cartes : ' + titre);

    return col;
}


function remplirOnglet(targetId, elements) {
    console.log('on rempli l\'onglet avec ' + elements.length + ' éléments');

    var target = document.getElementById(targetId);
    if (!target) return;

    var row = document.createElement('div');
    row.setAttribute('class', 'row');

    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        var col = creaCard(el.titre, el.description, el.date, el.image, el.alt, el.lien);
        row.appendChild(col);
    }

    target.innerHTML = '';
    target.appendChild(row);
}

function changeTab(evt, target) {

    var tablinks = document.getElementsByClassName('tablinks');
    for (var i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(' active', '');
    }

    evt.currentTarget.className = evt.currentTarget.className + ' active';

    if (target === 'actualites') {
        remplirOnglet('hometab', actualites);
    } else if (target === 'evenements') {
        remplirOnglet('hometab', prochains_evenements);
    }

    console.log('on est passé à l\'onglet ' + target);
}
