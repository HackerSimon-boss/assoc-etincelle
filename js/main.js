
// ici on gère la Personnalisations et navigation entre pages 

function getParams() {
    var params = {};
    var url = window.location.href;

    url.indexOf('?');

    var queryString = url.split('?')[1];
    // var testUrl = url;
    // var testQuery = queryString;

    if (!queryString) {
        return params;
    }

    var pairs = queryString.split('&');

    for (var i = 0; i < pairs.length; i++) {
        var pair = pairs[i].split('=');
        if (pair.length === 2) {
            params[pair[0]] = pair[1];
        }
    }

    return params;
}

function buildQueryString(params) {
    //on fair directement la chaine pour connaitre l'ordre 
    return '?theme=' + params['theme'] + '&font=' + params['font'] + '&nav=' + params['nav'];
}


// fonction pour naviguer comme en TD7 mais on ajoute les paramètres pour garder les personnalisations
function naviguer(destination) {
    var params = getParams();
    var queryString = buildQueryString(params);
    window.location.href = destination + queryString;
}


function initialiserPersonnalisations() {
    var params = getParams();

    // var testParams = params;
    var theme = params['theme'] || 'clair';
    var font = params['font'] || 'moderne';
    var nav = params['nav'] || 'horizontal';

    // on applique le thème
    document.body.classList.remove('theme-clair', 'theme-sombre');
    document.body.classList.add('theme-' + theme);

    // ici on aplique la police
    document.body.classList.remove('font-moderne', 'font-classique', 'font-retro');
    document.body.classList.add('font-' + font);

    // on change la position du navbar
    document.body.classList.remove('navbar-vertical-mode');
    if (nav === 'vertical') {
        document.body.classList.add('navbar-vertical-mode');
    }

    mettreAJourPanneau(theme, font, nav);

    console.log('on initialise la personnalisations : theme:' + theme + ', font:' + font + ', nav:' + nav);
}

function mettreAJourPanneau(theme, font, nav) {

    // ça c'est pour activer le bouton de la personnalisation actuelle sur notre paneau

    var groupes = ['panel-btn-theme', 'panel-btn-font', 'panel-btn-nav'];
    for (var g = 0; g < groupes.length; g++) {
        var boutons = document.getElementsByClassName(groupes[g]);
        for (var b = 0; b < boutons.length; b++) {
            boutons[b].classList.remove('panel-btn-active');
        }
    }

    var btnTheme = document.getElementById('btn-theme-' + theme);
    var btnFont = document.getElementById('btn-font-' + font);
    var btnNav = document.getElementById('btn-nav-' + nav);

    if (btnTheme) {
        btnTheme.classList.add('panel-btn-active');
    }
    if (btnFont) {
        btnFont.classList.add('panel-btn-active');
    }
    if (btnNav) {
        btnNav.classList.add('panel-btn-active');
    }
}


function togglePanneau() {
    var panneau = document.getElementById('panneau-perso');



    if (panneau.style.display === 'none' || panneau.style.display === '') {
        panneau.style.display = 'block';
    } else {
        panneau.style.display = 'none';
    }
}


function changerPersonnalisation(type, valeur) {
    var params = getParams();
    params[type] = valeur;

    var queryString = buildQueryString(params);
    var urlActuelle = window.location.href.split('?')[0];

    // var testNouvelleUrl = urlActuelle + queryString;
    console.log('on change la personnalisations : ' + type + ' = ' + valeur);
    window.location.href = urlActuelle + queryString;
}


// On met à jour les liens pour garder les paramètres au cas ou l'utilisateur change de page
function mettreAJourLiens() {
    var params = getParams();
    var queryString = buildQueryString(params);


    var tousLesLiens = document.getElementsByTagName('a');

    for (var i = 0; i < tousLesLiens.length; i++) {
        var href = tousLesLiens[i].getAttribute('href');
        if (href && href.indexOf('.html') !== -1) {
            tousLesLiens[i].setAttribute('href', href + queryString);
        }
    }
}

var test = getParams();
var test2 = test['theme'];
var test3 = test['font'];
// console.log(test);
// console.log(test2);
// console.log(test3);


window.onload = function () {
    initialiserPersonnalisations();
    mettreAJourLiens();
    console.log('on charge la page !');
};
