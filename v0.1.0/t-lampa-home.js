/*! T-LAMPA HOME 0.1.0 | STAGE-01 */
(function (w, L) {
    'use strict';
    var name = 't_lampa_home_010', title = 'T-LAMPA HOME', button, disabled = false;
    var css = ".tlh-root{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;background:#05090f;color:#f8fafc;z-index:1}.tlh-root .tlh-canvas{position:absolute;top:50%;left:50%;margin:-28.125em 0 0 -50em;width:100em;height:56.25em;font-family:\"Segoe UI\",Arial,sans-serif;line-height:1.2;text-align:left;overflow:hidden;background:#05090f;direction:ltr}.tlh-root *{box-sizing:border-box}.tlh-root h1,.tlh-root h2,.tlh-root p{margin:0;padding:0;line-height:1.2}.tlh-root button{display:inline-block;vertical-align:top;position:relative;overflow:hidden;margin:0;padding:0;font:inherit;text-align:left;color:inherit;cursor:pointer;background:rgba(215,237,255,.13);border:.105em solid rgba(215,237,255,.36);border-radius:.72em;transition:transform 150ms ease-out;outline:none}.tlh-root button:hover{border-color:#bdedf3}.tlh-root button.tlh-on{z-index:4;transform:scale(1.06);border-color:#60f5ff;box-shadow:0 0 0 .13em #50eafa,0 0 1em rgba(52,224,254,.45);background-color:rgba(71,197,225,.22)}.tlh-root button svg{width:1.65em;height:1.65em;vertical-align:middle;margin-right:1.05em}.tlh-root .tlh-label{position:relative;display:inline-block;vertical-align:middle;z-index:2;font-size:1.28em;font-weight:600;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;max-width:100%}.tlh-root .tlh-side{position:absolute;left:0;top:0;width:18.7em;height:100%;padding:2.25em 1.55em;background:linear-gradient(160deg,#09121d,#04070c 65%);border-right:1px solid #18212b;z-index:3}.tlh-root .tlh-brand{font-size:1.55em;letter-spacing:-.04em;font-weight:850;margin:0 0 2.05em .2em;white-space:nowrap}.tlh-root .tlh-light{font-weight:300;letter-spacing:.01em}.tlh-root .tlh-nav{display:block;width:100%;height:3.95em;margin-bottom:.7em;padding:0 1.15em;background:transparent;border-color:transparent;border-radius:.9em;color:#dbe4ef}.tlh-root .tlh-nav:last-child{position:absolute;bottom:1.7em;width:15.55em}.tlh-root .tlh-current{color:#fff;border-color:rgba(108,221,245,.29);background:rgba(92,192,217,.13)}.tlh-root .tlh-current svg{color:#62edf9}.tlh-root .tlh-content{position:absolute;top:0;left:18.7em;width:81.3em;height:100%;padding:0 2.65em}.tlh-root .tlh-hero,.tlh-root .tlh-detail{position:relative;margin:0 -2.65em;height:26.6em;overflow:hidden;background:#0d1620}.tlh-root .tlh-art,.tlh-root .tlh-art:after,.tlh-root .tlh-image{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.tlh-root .tlh-art{background:linear-gradient(135deg,#243e56,#151c2c)}.tlh-root .tlh-image{object-fit:cover;display:block}.tlh-root .tlh-art:after{content:\"\";background:linear-gradient(0deg,rgba(0,5,12,.95),rgba(3,9,16,.44) 35%,transparent 80%)}.tlh-root .tlh-hero .tlh-art:after,.tlh-root .tlh-detail .tlh-art:after{background:linear-gradient(90deg,#05090f 0%,rgba(5,9,15,.91) 19%,rgba(5,9,15,.57) 41%,rgba(5,9,15,0) 66%),linear-gradient(0deg,#05090f 0%,rgba(5,9,15,.48) 15%,transparent 55%)}.tlh-root .tlh-copy{position:relative;z-index:1;width:38em;margin-left:2.75em;padding-top:2.45em}.tlh-root .tlh-title{font-size:3.48em;line-height:1.14;font-weight:850;letter-spacing:-.045em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tlh-root .tlh-meta{font-size:1.19em;font-weight:600;margin:.66em 0 .92em;white-space:pre;color:#e2ecf6}.tlh-root .tlh-summary{width:27.2em;font-size:1.24em;line-height:1.36;color:#edf2f9;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;max-height:4.08em}.tlh-root .tlh-actions{position:absolute;left:2.85em;bottom:4.5em;z-index:1}.tlh-root .tlh-action{height:3.46em;padding:0 1.48em;margin-right:1.55em;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);background:rgba(174,209,229,.16)}.tlh-root .tlh-action svg{width:1.45em;height:1.45em;margin-right:.8em}.tlh-root .tlh-action .tlh-label{font-size:1.18em}.tlh-root .tlh-rail,.tlh-root .tlh-recent{position:relative;height:14.32em}.tlh-root .tlh-heading{font-size:1.53em;letter-spacing:-.018em;font-weight:650;margin-bottom:.57em}.tlh-root .tlh-number{float:right;font-size:.7em;font-weight:400;color:#b6c5d4;padding:.3em .15em}.tlh-root .tlh-strip{white-space:nowrap;margin:0 0 1.45em}.tlh-root .tlh-film,.tlh-root .tlh-set,.tlh-root .tlh-genre{width:17.95em;height:10.06em;margin-right:1.4em;border-radius:.8em;background:#172231;border-color:rgba(170,201,238,.18)}.tlh-root .tlh-film .tlh-label,.tlh-root .tlh-set .tlh-label{position:absolute;left:.85em;bottom:.8em;max-width:85%;font-size:1.29em;text-shadow:0 1px 3px #000}.tlh-root .tlh-track{position:absolute;left:6%;right:6%;bottom:.49em;height:.29em;background:#627182;border-radius:1em;overflow:hidden;z-index:2}.tlh-root .tlh-bar{height:100%;background:#54e8fc;border-radius:1em}.tlh-root .tlh-meter{position:absolute;top:29em;right:.74em}.tlh-root .tlh-meter i{display:block;height:.92em;width:.2em;margin-bottom:.24em;background:#344052;border-radius:.25em}.tlh-root .tlh-meter .tlh-lit{background:#96edfc}.tlh-root .tlh-section{font-size:2.4em;margin:1em 0 .95em;font-weight:700;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tlh-root .tlh-set{width:24.4em;height:12.4em}.tlh-root .tlh-set .tlh-label{font-size:1.67em;white-space:normal;bottom:1.8em;max-height:2.4em}.tlh-root .tlh-count{position:absolute;left:1.32em;bottom:.94em;color:#dce7f3;z-index:2;font-size:1.08em}.tlh-root .tlh-set .tlh-art:after{background:linear-gradient(20deg,#030914 0%,rgba(3,9,20,.64) 42%,rgba(3,9,20,.03) 92%)}.tlh-root .tlh-genre{height:6.3em;text-align:center;padding:.5em}.tlh-root .tlh-genre:nth-child(even){background-color:#162e39}.tlh-root .tlh-recent{margin-top:2.3em}.tlh-root .tlh-pager{font-size:1.15em;position:absolute;bottom:1.9em;right:2.8em;color:#c9d8e7}.tlh-root .tlh-setting{display:block;width:48em;height:4.6em;margin:0 0 1.15em 1.4em;padding:0 1.65em}.tlh-root .tlh-value{float:right;color:#6be8f8;font-size:1.2em}.tlh-root .tlh-hint{font-size:1.1em;margin:3em 1.3em;color:#b5c4d6}.tlh-root .tlh-empty{padding:3em 0 1.6em;font-size:1.45em;color:#c5d6e4}.tlh-root .tlh-detail{height:100%}.tlh-root .tlh-detail .tlh-copy{padding-top:6em;width:50em}.tlh-root .tlh-detail .tlh-title{white-space:normal;max-height:2.28em}.tlh-root .tlh-detail .tlh-summary{-webkit-line-clamp:10;max-height:13.6em;margin-bottom:1.5em}.tlh-root .tlh-detail .tlh-facts{font-size:1.22em;color:#b8def0;white-space:pre;overflow:hidden;text-overflow:ellipsis;margin-bottom:2em}.tlh-root .tlh-detail .tlh-copy{text-shadow:0 1px 3px #000}.tlh-root .tlh-detail .tlh-art:after{background:linear-gradient(90deg,#05090f 0%,rgba(5,9,15,.86) 37%,transparent 80%),linear-gradient(0deg,#05090f,transparent 90%)}.tlh-root .tlh-lite .tlh-side{width:100%;height:6.5em;background:#070d15;padding:1.6em 2em;border:0}.tlh-root .tlh-lite .tlh-brand{display:inline-block;vertical-align:top;margin:.52em 1.4em 0 0}.tlh-root .tlh-lite .tlh-nav{display:inline-block;position:relative;bottom:auto;width:auto;height:3.25em;padding:0 1.1em;margin:0 .45em 0 0}.tlh-root .tlh-lite .tlh-nav svg{display:none}.tlh-root .tlh-lite .tlh-content{left:0;top:7em;width:100em;height:49em}.tlh-root .tlh-lite .tlh-section{margin:.15em 0 .7em}.tlh-root .tlh-lite .tlh-film{width:17.82em}.tlh-root .tlh-lite .tlh-genre{width:22.62em}.tlh-root .tlh-lite .tlh-set{width:30.6em;height:11.3em}.tlh-root .tlh-lite .tlh-recent{margin-top:1em}.tlh-root .tlh-lite .tlh-rail{height:15.8em}.tlh-root .tlh-lite .tlh-meter{top:3em}.tlh-root .tlh-lite .tlh-image{object-fit:cover}.tlh-root .tlh-lite .tlh-art{background:#132130}.tlh-root .tlh-lite .tlh-on{box-shadow:none;outline:.2em solid #60f5ff;border-color:#60f5ff}.tlh-root .tlh-still button{transition:none;transform:none}@media (prefers-reduced-motion:reduce){.tlh-root button.tlh-on,.tlh-root button{transition:none;transform:none}}";
    var icons = {
        home:'M3 11L12 3 21 11V21H15V14H9V21H3Z',
        genres:'M3 5L20 2 21 7 4 10Z M4 10H21V21H4Z M8 5L12 8M14 4L18 7',
        sets:'M2 9L12 3 22 9 12 15Z M2 14L12 20 22 14',
        likes:'M12 21L4 13C-3 5 7 0 12 7 17 0 27 5 20 13Z',
        search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
        prefs:'M3 7H8M13 7H21M3 17H12M17 17H21M13 7A2.5 2.5 0 1 1 8 7A2.5 2.5 0 1 1 13 7M17 17A2.5 2.5 0 1 1 12 17A2.5 2.5 0 1 1 17 17',
        play:'M7 4V20L20 12Z', info:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 11V17M12 7V7.6',
        back:'M11 5L4 12 11 19M4 12H21'
    };
    function icon(key) {
        return '<svg width="24" height="24" viewBox="0 0 24 24" fill="'+(key==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
    }
    function has(obj, methods) {
        return !!obj && methods.split(' ').every(function (k) { return typeof obj[k] === 'function'; });
    }
    function attempt(fn, fallback) {
        try { return fn(); } catch (e) { return fallback; }
    }
    function list(a) { return Array.isArray(a) ? a : []; }
    function label(c) { return String(c.title || c.name || '').slice(0,180); }
    function films(data) {
        return list(data).filter(function (c) {
            return c && c.id && label(c) && c.media_type !== 'person' && !c.adult;
        }).slice(0,24);
    }
    function read(key) {
        return attempt(function () { return Number(L.Storage.get('tlh_'+key, '0')) === 1; }, false);
    }
    function save(key, value) {
        attempt(function () { L.Storage.set('tlh_'+key, value ? '1' : '0'); });
    }
    function source() {
        return attempt(function () { return L.Storage.field('source'); }, '');
    }
    function tell(message) {
        if (has(L.Noty,'show')) L.Noty.show(message);
    }
    function library() {
        var F = L.Favorite;
        function get(type) { return attempt(function () { return films(F.get({type:type})); }, []); }
        var resume = attempt(function () {
            var both = films(F.continues('movie')).concat(films(F.continues('tv')));
            var history = get('history');
            return history.filter(function (c) {
                return both.some(function (b) { return b.id===c.id && !!b.first_air_date===!!c.first_air_date; });
            }).concat(both.filter(function (b) {
                return !history.some(function (c) { return c.id===b.id && !!b.first_air_date===!!c.first_air_date; });
            })).slice(0,20);
        }, []);
        var likes=get('like');
        get('book').forEach(function (b) {
            if (!likes.some(function (c) {
                return b.id===c.id && !!(b.first_air_date || b.original_name)===!!(c.first_air_date || c.original_name) &&
                    (b.source || '')===(c.source || '');
            })) likes.push(b);
        });
        return {resume:resume, likes:likes};
    }
    function progress(c) {
        if (!c.original_title || c.original_name) return 0;
        return attempt(function () {
            return Math.min(100, Math.max(0, Number(L.Timeline.watched(c)) || 0));
        }, 0);
    }
    function poster(c, large) {
        var path = c.backdrop_path || c.poster_path;
        if (typeof path!=='string' || !/^\/?[a-z0-9_./-]+$/i.test(path) || path.indexOf('..')>=0) return '';
        var size = c.backdrop_path ? (large?'w1280':'w300') : (large?'w500':'w342');
        var src = attempt(function () { return L.Api.img(path,size); },'');
        return /^(https?:)?\/\/[^<>"'\s]+$/i.test(src) ? src : '';
    }
    function catalog(src, done) {
        var result = {fresh:[], family:[], groups:[], genres:[]}, left = 3, ended = false;
        function finish() {
            if (ended) return;
            ended = true;
            clearTimeout(timer);
            done(result);
        }
        var timer = setTimeout(finish, 10500), preview;
        function partial() {
            if (!ended && (result.fresh.length || result.groups.length || result.family.length)) done(result,true);
        }
        function request(method, params, use) {
            var called = false;
            function settle(data) {
                if (called || ended) return;
                called = true;
                attempt(function () { use(data); });
                if (!--left) finish();
                else {
                    clearTimeout(preview);
                    preview=setTimeout(partial,80);
                }
            }
            try { L.Api[method](params, settle, function () { settle(null); }); }
            catch (e) { settle(null); }
        }
        if (src!=='cub' && src!=='tmdb') finish();
        else {
            request('main',{source:src,page:1,url:''},function (rows) {
                list(rows).forEach(function (r) {
                    if (!r || !r.title) return;
                    var items = films(r.results);
                    if (!items.length) return;
                    var url = String(r.url || '');
                    if (/sort=latest|movie\/now_playing|with_release_type=|sort=now_playing/.test(url) &&
                        (!result.fresh.length || /sort=latest/.test(url))) result.fresh=items;
                    result.groups.push({title:label(r),items:items});
                });
            });
            request('list',{source:src,page:1,genres:10751,url:src==='cub'?'?cat=movie&sort=top':'discover/movie'},function (r) {
                result.family=films(r && r.results);
            });
            request('menu',{source:src},function (rows) {
                result.genres=list(rows).filter(function (g) { return g && g.id && label(g); });
            });
        }
        return function () { ended=true; clearTimeout(timer); clearTimeout(preview); };
    }
    function full(c, src) {
        if (has(L.Router,'call') && c.source) L.Router.call('full',c);
        else L.Activity.push({component:'full',id:c.id,card:c,method:c.original_name || c.first_air_date?'tv':'movie',
            source:c.source || src, page:1,url:'',title:label(c)});
    }
    function leave() {
        if (has(L.Activity,'all replace') && L.Activity.all().length===1) {
            L.Activity.replace({component:'main',source:source(),url:'',page:1,title:'Lampa'},true);
        } else L.Activity.backward();
    }
    function node(parent, tag, cls, value) {
        var el = document.createElement(tag);
        el.className = 'tlh-'+cls;
        if (value!==undefined) el.textContent = value;
        parent.appendChild(el);
        return el;
    }
    function artwork(parent, c, large) {
        var art = node(parent,'div','art'), src = poster(c,large);
        art.setAttribute('data-id',String(c.id));
        if (src) {
            var img = node(art,'img','image');
            img.alt='';
            img.onerror=function () { this.style.display='none'; };
            img.src=src;
        }
    }
    function screen(object) {
        var jq = L.Template.get(name,{}), root=jq[0], canvas=node(root,'div','canvas');
        var menu=[['home','Главная'],['genres','Жанры'],['sets','Подборки'],['likes','Избранное'],['search','Поиск'],['prefs','Настройки']];
        var lite=read('lite'), still=read('still'), src, personal, data, cancel, alive=true, active=false;
        var page='home', group, detail, selected, hero, nav=[], rows=[], x=0, y=0, mi=0, inMenu=false, focused;
        var stack=[], shift=0, first=0, content, rails, pending=false, heroTimer;
        node(root,'style','style',css);
        function fit() {
            var width=root.clientWidth || w.innerWidth, height=root.clientHeight || w.innerHeight;
            canvas.style.fontSize=Math.min(width/100,height/56.25)+'px';
        }
        function setFocus(el) {
            if (!el || !active) return;
            if (focused) { focused.classList.remove('tlh-on'); focused.tabIndex=-1; }
            focused=el;
            el.tabIndex=0;
            el.classList.add('tlh-on');
        }
        function focus() {
            if (!rows.length) inMenu=true;
            mi=Math.max(0,Math.min(mi,nav.length-1));
            if (inMenu) return setFocus(nav[mi]);
            y=Math.min(Math.max(0,y),rows.length-1);
            x=Math.min(Math.max(0,x),rows[y].length-1);
            var el=rows[y][x];
            setFocus(el);
            if (el.film && hero) touched=true;
            if (el.film && hero && selected!==el.film) {
                selected=el.film;
                showHero(true);
            }
        }
        function control(parent, cls, txt, ico, action, row) {
            var el=node(parent,'button',cls);
            el.type='button';
            el.tabIndex=-1;
            el.setAttribute('aria-label',txt);
            if (ico) el.innerHTML=icon(ico);
            node(el,'span','label',txt);
            el.action=action;
            var index=row.length, r=rows.indexOf(row);
            row.push(el);
            el.onclick=function () {
                if (!active || disabled) return;
                inMenu=row===nav;
                if (inMenu) mi=index;
                else { y=r; x=index; }
                focus();
                enter();
            };
            return el;
        }
        function newRow() { var row=[]; rows.push(row); return row; }
        function go(target, value) {
            stack.push({page:page,group:group,detail:detail,x:x,y:y,mi:mi,inMenu:inMenu,shift:shift,first:first,selected:selected});
            if (target==='group') group=value;
            if (target==='detail') detail=value;
            page=target; inMenu=false; x=y=shift=first=0;
            draw();
        }
        function back() {
            if (stack.length) {
                var prev=stack.pop();
                page=prev.page; group=prev.group; detail=prev.detail; x=prev.x; y=prev.y; mi=prev.mi;
                inMenu=prev.inMenu; shift=prev.shift; first=prev.first; selected=prev.selected;
                draw();
            } else if (page!=='home') openMenu(0);
            else if (!inMenu) { inMenu=true; mi=0; focus(); }
            else leave();
        }
        function openMenu(i) {
            var key=menu[i][0];
            if (key==='search') {
                if (has(L.Search,'open')) L.Search.open();
                else tell('Поиск недоступен в этой версии Lampa');
                return;
            }
            page=key; mi=i; inMenu=false; x=y=shift=first=0; stack=[]; group=null; detail=null;
            draw();
        }
        function enter() {
            if (active && focused && focused.action) focused.action();
        }
        function move(dx,dy) {
            if (!active) return;
            if (inMenu) {
                if ((!lite && dx>0 || lite && dy>0) && rows.length) inMenu=false;
                else if (!lite && dx<0 && has(L.Controller,'toggle')) return L.Controller.toggle('menu');
                else mi=Math.max(0,Math.min(nav.length-1,mi+(lite?dx:dy)));
            } else if ((lite && dy<0 && y===0 && !first) || (!lite && dx<0 && x===0 && !rows[y].offset)) {
                inMenu=true;
            } else if (dy<0 && first && y===(hero?1:0)) {
                first--; draw(); return;
            } else if (dy && (y+dy<0 || y+dy>=rows.length)) {
                if (rails && (dy<0 ? first>0 : first+rails.visible<rails.total)) {
                    first+=dy; draw(); return;
                }
                if (dy<0) inMenu=true;
            } else if (dy) {
                y+=dy;
            } else if (dx) {
                var line=rows[y];
                if ((dx<0 && !x && line.offset) || (dx>0 && x===line.length-1 && line.more)) {
                    shift=dx; draw(); return;
                }
                x+=dx;
            }
            focus();
        }
        function describe(parent,c) {
            var year=String(c.release_date || c.first_air_date || '').slice(0,4);
            var genre=list(c.genres).map(function (a) {return a && a.name;}).filter(Boolean)[0];
            if (!genre && data) data.genres.some(function (g) {
                if (list(c.genre_ids).indexOf(g.id)>=0) {genre=label(g);return true;}
            });
            var meta=[genre || (c.original_name || c.first_air_date?'Сериал':'Фильм'),year,c.pg || c.age_rating].filter(Boolean);
            node(parent,'h1','title',label(c));
            node(parent,'div','meta',meta.join('    •    '));
            node(parent,'p','summary',String(c.overview || 'Откройте карточку в Lampa, чтобы узнать больше.').slice(0,1600));
        }
        function showHero(defer) {
            clearTimeout(heroTimer);
            var copy=hero.querySelector('.tlh-copy');
            copy.innerHTML='';
            describe(copy,selected);
            function paint() {
                if (!hero || !alive) return;
                var old=hero.querySelector('.tlh-art');
                if (old) hero.removeChild(old);
                artwork(hero,selected,true);
            }
            if (defer) heroTimer=setTimeout(paint,110);
            else paint();
        }
        function banner() {
            hero=node(content,'div','hero');
            node(hero,'div','copy');
            showHero(false);
            var actions=node(hero,'div','actions'), line=newRow();
            control(actions,'action','Смотреть','play',function () { full(selected,src); },line);
            control(actions,'action','Подробнее','info',function () { go('detail',selected); },line);
        }
        function card(parent,row,c,showProgress) {
            var el=control(parent,'film',label(c),null,function () { full(c,src); },row);
            el.film=c;
            artwork(el,c,false);
            if (showProgress) {
                var percent=progress(c);
                if (percent) {
                    node(node(el,'div','track'),'div','bar').style.width=percent+'%';
                    el.setAttribute('aria-label',label(c)+', '+Math.round(percent)+'%');
                }
            }
        }
        function empty(txt, retry) {
            node(content,'div','empty',txt);
            var row=newRow();
            control(content,'action',retry?'Обновить':'Главная',retry?'sets':'home',function () {
                if (retry) load(); else openMenu(0);
            },row);
        }
        var offsets={}, touched=false;
        function home() {
            var lines=[
                {title:'Продолжить просмотр',items:personal.resume},
                {title:'Новинки',items:data.fresh},
                {title:'Семейное кино',items:data.family},
                {title:'Избранное',items:personal.likes}
            ].filter(function (a) { return a.items.length; });
            if (!lines.length && !data.groups.length) return empty(pending?'Загружаем из Lampa…':'Нет доступных фильмов. Проверьте источник в Lampa.',!pending);
            if (!lines.length) lines=data.groups.slice(0,2);
            selected=selected || data.fresh[0] || lines[0].items[0];
            if (!lite) banner();
            var count=lite?5:4;
            rails={total:lines.length,visible:lite?3:2};
            first=Math.max(0,Math.min(first,lines.length-rails.visible));
            lines.slice(first,first+rails.visible).forEach(function (a) {
                var row=newRow(), id='r'+a.title, index=rows.length-1;
                var off=Math.max(0,Math.min((offsets[id] || 0)+(index===y?shift:0),a.items.length-count));
                offsets[id]=off; row.offset=off; row.more=off+count<a.items.length;
                var section=node(content,'div','rail');
                var heading=node(section,'h2','heading',a.title);
                if (a.items.length>count) node(heading,'span','number',(off+1)+'–'+(off+count)+' / '+a.items.length);
                var strip=node(section,'div','strip');
                a.items.slice(off,off+count).forEach(function (c) { card(strip,row,c,a.items===personal.resume); });
            });
            shift=0;
            if (lines.length>rails.visible) {
                var meter=node(content,'div','meter');
                lines.forEach(function (a,i) { node(meter,'i',i>=first && i<first+rails.visible?'lit':'dim'); });
            }
        }
        function grid(items,kind) {
            var columns=kind==='genres'?4:kind==='sets'?3:lite?5:4;
            var visible=kind==='genres'?5:kind==='sets'?2:3;
            if (!items.length) return empty(pending?'Загружаем из Lampa…':kind==='likes'?'В избранном пока нет фильмов':'Раздел недоступен для этого источника',kind!=='likes' && !pending);
            rails={total:Math.ceil(items.length/columns),visible:visible};
            first=Math.max(0,Math.min(first,rails.total-visible));
            var line,strip;
            items.slice(first*columns,(first+visible)*columns).forEach(function (item,i) {
                if (!(i%columns)) { line=newRow(); strip=node(content,'div','strip'); }
                if (kind==='genres') {
                    control(strip,'genre',label(item),null,function () {
                        var args={url:'movie',title:label(item),genres:item.id,id:item.id,source:src,component:'category',page:1};
                        if (has(L.Router,'call')) L.Router.call('category',args); else L.Activity.push(args);
                    },line);
                } else if (kind==='sets') {
                    var el=control(strip,'set',item.title,null,function () {go('group',item);},line);
                    artwork(el,item.items[0],false);
                    node(el,'span','count',item.items.length+' в подборке');
                } else card(strip,line,item,kind==='recent');
            });
            if (rails.total>visible) node(content,'div','pager',(first+1)+'–'+(first+visible)+' / '+rails.total);
        }
        function settings() {
            function setting(txt, value, action) {
                var el=control(content,'setting',txt,null,action,newRow());
                node(el,'span','value',value);
                el.setAttribute('aria-label',txt+' '+value);
            }
            setting('Лёгкий режим',lite?'Вкл':'Выкл',function () {lite=!lite;save('lite',lite);draw();});
            setting('Анимация фокуса',still || lite?'Выкл':'Вкл',function () {
                if (lite) {tell('В лёгком режиме анимация отключена');return;}
                still=!still; save('still',still); draw();
            });
            setting('Обновить данные','Lampa',function () { openMenu(0);load(); });
            setting('Вернуться в Lampa','',leave);
            setting('Отключить до перезапуска','',disable);
            node(content,'p','hint','T-LAMPA HOME   ·   0.1.0');
        }
        function draw() {
            clearTimeout(heroTimer);
            canvas.innerHTML=''; nav=[]; rows=[]; focused=null; hero=null; rails=null;
            canvas.className='tlh-canvas'+(lite?' tlh-lite':'')+(still || lite?' tlh-still':'');
            var sidebar=node(canvas,'div','side');
            var brand=node(sidebar,'div','brand','T-LAMPA');
            node(brand,'span','light',' HOME');
            menu.forEach(function (m,i) {
                var el=control(sidebar,'nav',m[1],m[0],function () {openMenu(i);},nav);
                if (page===m[0] || page==='group' && i===2) el.classList.add('tlh-current');
            });
            content=node(canvas,'div','content');
            if (page==='home') home();
            else if (page==='detail') {
                var section=node(content,'div','detail');
                if (!lite) artwork(section,detail,true);
                var copy=node(section,'div','copy');
                describe(copy,detail);
                var facts=[];
                if (detail.vote_average>0) facts.push('Рейтинг '+Number(detail.vote_average).toFixed(1)+' / 10');
                if (Number(detail.runtime)>0) facts.push(Number(detail.runtime)+' мин');
                if (detail.production_countries && list(detail.production_countries).length) {
                    facts.push(detail.production_countries.map(function (c) { return c && c.name; }).filter(Boolean).join(', '));
                }
                if (facts.length) node(copy,'p','facts',facts.join('    •    '));
                var line=newRow();
                control(copy,'action','Смотреть','play',function () { full(detail,src); },line);
                control(copy,'action','Назад','back',back,line);
            } else {
                var h=page==='group'?group.title:menu.filter(function (m) {return m[0]===page;})[0][1];
                node(content,'h1','section',h);
                if (page==='prefs') settings();
                if (page==='genres') grid(data.genres,'genres');
                if (page==='likes') grid(personal.likes,'likes');
                if (page==='group') grid(group.items,'group');
                if (page==='sets') {
                    var sets=data.groups.slice();
                    if (data.family.length) sets.unshift({title:'Семейный вечер',items:data.family});
                    grid(sets,'sets');
                    if (sets.length && sets.length<=6 && personal.resume.length) {
                        var recent=node(content,'div','recent');
                        node(recent,'h2','heading','Недавно смотрели');
                        var strip=node(recent,'div','strip'), row=newRow();
                        personal.resume.slice(0,3).forEach(function (c) {card(strip,row,c,true);});
                    }
                }
            }
            focus();
        }
        function load() {
            if (cancel) cancel();
            src=source(); personal=library(); selected=null; offsets={}; touched=false;
            data={genres:[],groups:[],family:[],fresh:[]}; pending=true;
            if (active) draw();
            cancel=catalog(src,function (result,loading) {
                if (!alive || disabled) return;
                data=result; pending=!!loading;
                if (!touched && data.fresh.length) selected=data.fresh[0];
                if (active) { if (!selected) {x=y=0;} draw(); }
            });
        }
        this.create=function () { return jq; };
        this.render=function (js) { return js?root:jq; };
        this.resize=fit;
        this.start=function () {
            if (disabled) {setTimeout(function () {if (L.Activity.active()===object) leave();},0);return;}
            if (!alive) return;
            active=false;
            fit();
            if (!data || src!==source()) {page='home';stack=[];mi=first=x=y=0;load();}
            else personal=library();
            L.Controller.add('content',{
                invisible:true,
                toggle:function () {
                    if (!alive || disabled) return;
                    active=true;
                    if (has(L.Controller,'clear')) L.Controller.clear();
                    fit(); draw();
                },
                gone:function () {active=false;},
                left:function () {move(-1,0);},right:function () {move(1,0);},
                up:function () {move(0,-1);},down:function () {move(0,1);},
                enter:enter,back:back
            });
            L.Controller.toggle('content');
        };
        this.pause=this.stop=function () { active=false;clearTimeout(heroTimer); };
        this.destroy=function () {
            active=false; alive=false;
            if (cancel) cancel();
            clearTimeout(heroTimer);
            jq.remove();
        };
    }
    function open() {
        if (disabled) return;
        if ((L.Activity.active() || {}).component===name) return L.Controller.toggle('content');
        L.Activity.push({component:name,page:1,title:title,url:''});
    }
    function disable() {
        if (disabled) return;
        disabled=true;
        if (button) button.remove();
        if ((L.Activity.active() || {}).component===name) leave();
    }
    function ready(e) {
        if ((!w.appready && (!e || e.type!=='ready')) || disabled || button) return;
        if (has(L.Listener,'remove')) L.Listener.remove('app',ready);
        try {
            if (has(L.Menu,'addButton')) button=L.Menu.addButton(icon('home'),title,open);
            else if (typeof w.$==='function') {
                var target=w.$('.menu .menu__list').eq(0);
                if (target.length) {
                    button=w.$('<li class="menu__item selector"><div class="menu__ico">'+icon('home')+'</div><div class="menu__text">'+title+'</div></li>');
                    button.on('hover:enter',open);
                    target.append(button);
                }
            }
            if (!button) tell('T-LAMPA HOME: меню Lampa недоступно');
        } catch (e) { tell('T-LAMPA HOME: ошибка подключения меню'); }
    }
    if (!L || w.TLampaHome) return;
    if (!has(L.Activity,'active push backward') || !has(L.Component,'add') || !has(L.Template,'add get') ||
        !has(L.Controller,'add toggle') || !has(L.Storage,'get set field') ||
        (!w.appready && !has(L.Listener,'follow')) || (has(L.Component,'get') && L.Component.get(name))) return;
    L.Template.add(name,'<div class="tlh-root"></div>');
    L.Component.add(name,screen);
    w.TLampaHome={version:'0.1.0', disable:disable};
    if (w.appready) ready(); else L.Listener.follow('app',ready);
}(window,window.Lampa));
