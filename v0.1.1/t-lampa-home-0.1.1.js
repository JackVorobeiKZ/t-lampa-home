/*! T-LAMPA HOME 0.1.1 | native UI skin | ES5 */
(function (w, d) {
    'use strict';
    var host = w.Lampa, root = d.documentElement, node, waiting = false;
    var id = 'tlh-native-011', light = id + '-static';
    if (!host || !root || !root.classList || !d.querySelector || w.TLampaSkin ||
        d.getElementById(id) || root.classList.contains(id) || root.classList.contains(light)) return;

    var css = "html.tlh-native-011 .head > .head__body{background:linear-gradient(180deg,rgba(10,19,32,.56),rgba(10,19,32,.19));box-shadow:inset 0 -1px rgba(199,234,255,.10)}html.tlh-native-011 .head .head__actions > .head__action.selector,html.tlh-native-011 .items-line .items-line__head > .items-line__more.selector{background:linear-gradient(145deg,rgba(207,235,255,.20),rgba(173,206,235,.06)),rgba(8,21,36,.52);box-shadow:inset 0 0 0 1px rgba(205,234,255,.23),inset 0 1px rgba(255,255,255,.13);transition:transform 150ms ease-out}html.tlh-native-011 .menu > .menu__case{background:linear-gradient(125deg,rgba(11,28,43,.72),rgba(21,40,55,.44));box-shadow:inset 0 0 0 1px rgba(186,224,247,.15);border-radius:1em}html.tlh-native-011 .menu .menu__list > .menu__item.selector{transform-origin:right center;transition:transform 150ms ease-out}html.tlh-native-011 .menu .menu__item.selector > .menu__ico{color:#c3e8f7}html.tlh-native-011 .menu .menu__list > .menu__item.selector.focus,html.tlh-native-011 .head .head__actions > .head__action.selector.focus,html.tlh-native-011 .items-line .items-line__head > .items-line__more.selector.focus{background:linear-gradient(120deg,rgba(44,120,144,.92),rgba(14,57,78,.93));box-shadow:inset 0 0 0 .14em #69f2ff,inset 0 .15em rgba(255,255,255,.19),0 0 .7em rgba(66,221,247,.34);color:#fff;transform:scale(1.05)}html.tlh-native-011 .menu .menu__list > .menu__item.selector.focus{transform:scale(1.04)}html.tlh-native-011 .menu .menu__item.selector.focus > .menu__ico{color:#92faff}html.tlh-native-011 .settings > .settings__content{background:rgba(13,26,40,.96);box-shadow:inset 1px 0 rgba(202,232,255,.21)}html.tlh-native-011 .settings .settings__body .settings-folder.selector.focus{background:rgba(38,129,152,.46);color:#fff;box-shadow:inset .24em 0 #69f2ff,inset 0 0 0 1px rgba(135,235,252,.4)}html.tlh-native-011 .activity .card.selector > .card__view{transition:transform 150ms ease-out}html.tlh-native-011 .activity .card.selector > .card__view > .card__img{box-shadow:0 .25em .58em rgba(1,8,18,.32)}html.tlh-native-011 .activity .card.selector > .card__view > .card__vote{background:rgba(6,20,33,.82);box-shadow:inset 0 0 0 1px rgba(220,242,255,.30);color:#fff}html.tlh-native-011 .activity .card.selector.focus > .card__view{transform:scale(1.045)}html.tlh-native-011 .activity .card.selector.focus > .card__view:after{border-color:#69f2ff;box-shadow:0 0 0 1px rgba(3,18,27,.84),0 0 .85em rgba(50,218,247,.55);transition:none}html.tlh-native-011 .activity .card.selector > .card__title,html.tlh-native-011 .activity .card.selector > .card__age,html.tlh-native-011 .items-line .items-line__head > .items-line__title{text-shadow:0 1px .2em rgba(2,9,16,.85)}html.tlh-native-011 .activity .card.selector.focus > .card__title{text-shadow:0 1px .18em #03131f;color:#9ff6ff}html.tlh-native-011.tlh-native-011-static .head > .head__body,html.tlh-native-011.tlh-native-011-static .menu > .menu__case{background:rgba(8,22,34,.53);box-shadow:none}html.tlh-native-011.tlh-native-011-static .head .head__actions > .head__action.selector,html.tlh-native-011.tlh-native-011-static .items-line .items-line__head > .items-line__more.selector{background:rgba(30,55,74,.78);box-shadow:none}html.tlh-native-011.tlh-native-011-static .menu .menu__list > .menu__item.selector.focus,html.tlh-native-011.tlh-native-011-static .head .head__actions > .head__action.selector.focus,html.tlh-native-011.tlh-native-011-static .items-line .items-line__head > .items-line__more.selector.focus{background:rgba(18,78,99,.94);box-shadow:inset 0 0 0 .14em #69f2ff}html.tlh-native-011.tlh-native-011-static .activity .card.selector.focus > .card__view:after,html.tlh-native-011.tlh-native-011-static .activity .card.selector > .card__view > .card__img,html.tlh-native-011.tlh-native-011-static .activity .card.selector > .card__view > .card__vote{box-shadow:none}html.tlh-native-011.tlh-native-011-static .activity .card.selector > .card__view,html.tlh-native-011.tlh-native-011-static .menu .menu__list > .menu__item.selector,html.tlh-native-011.tlh-native-011-static .head .head__actions > .head__action.selector,html.tlh-native-011.tlh-native-011-static .items-line .items-line__head > .items-line__more.selector{transition:none!important;transform:none!important}@media (prefers-reduced-motion:reduce){html.tlh-native-011 .activity .card.selector > .card__view,html.tlh-native-011 .menu .menu__list > .menu__item.selector,html.tlh-native-011 .head .head__actions > .head__action.selector,html.tlh-native-011 .items-line .items-line__head > .items-line__more.selector{transition:none!important;transform:none!important}}";
    var nav = w.navigator || {};
    var weak = /Tizen[ /][1-5]\b/i.test(nav.userAgent || '') ||
        (nav.deviceMemory > 0 && nav.deviceMemory <= 2) ||
        (nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 2);
    function fallback(on) {
        weak = !!on;
        if (!node) return;
        if (weak) root.classList.add(light);
        else root.classList.remove(light);
    }
    function cancel() {
        if (waiting && host.Listener && typeof host.Listener.remove === 'function') {
            host.Listener.remove('app', ready);
        }
        waiting = false;
    }
    function disable() {
        cancel();
        if (!node) return;
        root.classList.remove(id);
        root.classList.remove(light);
        if (node.parentNode) node.parentNode.removeChild(node);
        node = null;
    }
    function mount() {
        if (node) return true;
        if (!d.head || d.getElementById(id) ||
            !d.querySelector('.head .head__actions > .head__action.selector') ||
            !d.querySelector('.menu .menu__case .menu__list > .menu__item.selector')) return false;
        node = d.createElement('style');
        node.type = 'text/css';
        node.id = id;
        node.textContent = css;
        d.head.appendChild(node);
        fallback(weak);
        root.classList.add(id);
        return true;
    }
    function ready(e) {
        if (waiting && e && e.type === 'ready') {
            cancel();
            mount();
        }
    }
    function enable() {
        if (mount()) { cancel(); return true; }
        if (!w.appready && !waiting && host.Listener &&
            typeof host.Listener.follow === 'function' && typeof host.Listener.remove === 'function') {
            waiting = true;
            host.Listener.follow('app', ready);
        }
        return false;
    }
    w.TLampaSkin = {version:'0.1.1',enable:enable,disable:disable,light:fallback};
    enable();
}(window,document));
