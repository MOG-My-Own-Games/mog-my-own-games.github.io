(() => {
  'use strict';
  const strings = {"en": {"navFeatures": "Features", "navHow": "How it works", "navGallery": "Gallery", "navDownload": "Get MOG", "navAbout": "About", "effects": "Motion on", "heroEyebrow": "OPEN SOURCE · SELF-HOSTED GAMING", "heroLine1": "Your games.", "heroLine2": "Your server.", "heroLine3": "Your rules.", "heroIntro": "Turn the game installers you own into your private, storefront-like library. Browse, install and play across your devices, with your saves in sync.", "downloadClient": "Download client ↗", "learnMore": "See how it works ↓", "beta": "MOG Server and Client are in beta. Back up your game saves.", "scroll": "SCROLL TO EXPLORE", "chapter1": "01 / THE EXPERIENCE", "experienceTitle": "Your own gaming ecosystem.", "experienceIntro": "The convenience of a game storefront, backed by infrastructure you control.", "feature1Title": "Keep your installers", "feature1Desc": "Your game installers remain on your own server. Browse your collection without copying giant setup files to each machine.", "feature2Title": "Install from the server", "feature2Desc": "MOG runs supported installers in a server-side isolated environment and streams the resulting game files directly to your device.", "feature3Title": "Sync your saves", "feature3Desc": "Pick up your progress from another device with save synchronization and version history.", "feature4Title": "Handheld ready", "feature4Desc": "A controller-friendly client made for PC gaming and handhelds like Steam Deck.", "feature5Title": "Play your way", "feature5Desc": "Steam shortcuts, desktop entries, Proton and Wine integration. Games launch locally, independently of the MOG client.", "feature6Title": "Make it yours", "feature6Desc": "Bring existing local games, manage basic addons and integrate MOG as an installation provider in other software.", "chapter2": "02 / HOW IT WORKS", "howTitle": "From your server to playtime.", "step1Title": "Collect", "step1Desc": "Keep game installers you are entitled to use on your private server.", "step2Title": "Discover", "step2Desc": "MOG scans your library and retrieves game metadata and artwork.", "step3Title": "Install", "step3Desc": "Choose a game in MOG Client. The server handles the supported installer and sends game files as they are produced.", "step4Title": "Play and sync", "step4Desc": "Play locally, and keep supported game saves synchronized across devices.", "chapter3": "03 / A CLOSER LOOK", "galleryTitle": "Made for games. Built for control.", "galleryNote": "A look at the project interfaces. Screenshots are from official project assets and may depict an earlier version.", "shot1": "Game overview", "shot2": "Game library", "shot3": "Save management", "shot4": "Installation", "chapter4": "04 / GET STARTED", "downloadTitle": "Your library starts with you.", "serverDesc": "Self-host your installer library. Manage metadata, installs, saves and connected devices.", "serverBtn": "Set up server ↗", "clientDesc": "Browse, install, play and sync. Linux builds are available; Windows is offered but remains untested.", "security": "Security note: keep your MOG server on a trusted local network. Direct public internet exposure is not officially supported.", "chapter5": "05 / MEET THE MASCOT", "meetMog": "Meet", "mascotDesc": "Part cat, part bat, 100% obsessed with video games. Mog is the playful spirit of the project, ready to keep you company on every install.", "mascotLink": "Get to know Mog ↗", "chapter6": "06 / THE HUMAN BEHIND IT", "aboutTitle": "Built with curiosity. Shared with everyone.", "aboutBody": "MOG is an open-source project founded by XargonWan. Free software, a self-hosted-first approach and room for the community to build on top.", "founder": "Meet the founder ↗", "source": "View source ↗", "supportTitle": "Like what we do?", "supportBody": "MOG is free and will stay free. If you enjoy the project, consider supporting its development.", "footer": "YOUR INSTALLERS. YOUR SERVER. YOUR GAMES.", "founderShort": "Founder", "top": "Back to top ↑", "effectsOn": "Motion on", "effectsOff": "Motion off", "launcherTitle": "Launcher integration & synchronization", "launcherDesc": "Integrate and synchronize your gaming library with external launchers such as Quiver Launcher and Recomp Launcher, with room for additional integrations in the future.", "moddingTitle": "Basic modding support", "moddingDesc": "MOG provides basic modding support, including the management and synchronization of mods, patches and DLC as addons. MOG is not a dedicated mod manager. For extensive modding, dependency management, conflict resolution and load order configuration, we recommend specialized tools such as Amethyst Mod Manager."}, "it": {"navFeatures": "Funzionalità", "navHow": "Come funziona", "navGallery": "Galleria", "navDownload": "Scarica MOG", "navAbout": "Informazioni", "heroEyebrow": "OPEN SOURCE · GAMING SELF-HOSTED", "heroLine1": "I tuoi giochi.", "heroLine2": "Il tuo server.", "heroLine3": "Le tue regole.", "heroIntro": "Trasforma gli installer dei giochi che possiedi in una libreria privata, simile a uno store. Sfoglia, installa e gioca sui tuoi dispositivi, con i salvataggi sincronizzati.", "downloadClient": "Scarica il client ↗", "learnMore": "Scopri come funziona ↓", "beta": "MOG Server e Client sono in beta. Conserva anche copie di sicurezza dei salvataggi.", "scroll": "SCORRI PER ESPLORARE", "chapter1": "01 / L’ESPERIENZA", "experienceTitle": "Il tuo ecosistema di gioco.", "experienceIntro": "La comodità di uno store, con l’infrastruttura sotto il tuo controllo.", "feature1Title": "Conserva i tuoi installer", "feature1Desc": "Gli installer rimangono sul tuo server. Sfoglia la collezione senza copiare enormi file di installazione su ogni dispositivo.", "feature2Title": "Installa dal server", "feature2Desc": "MOG esegue gli installer compatibili in un ambiente isolato sul server e trasferisce direttamente i file risultanti al dispositivo.", "feature3Title": "Sincronizza i salvataggi", "feature3Desc": "Riprendi la partita da un altro dispositivo grazie alla sincronizzazione dei salvataggi e alla cronologia delle versioni.", "feature4Title": "Ideale per le portatili", "feature4Desc": "Un client utilizzabile con controller, pensato anche per Steam Deck e PC portatili da gaming.", "feature5Title": "Gioca come preferisci", "feature5Desc": "Scorciatoie Steam e desktop, integrazione con Proton e Wine. I giochi si avviano localmente anche senza MOG Client.", "feature6Title": "Personalizza tutto", "feature6Desc": "Aggiungi giochi già installati, gestisci addon di base e integra MOG come provider di installazione in altre applicazioni.", "chapter2": "02 / COME FUNZIONA", "howTitle": "Dal server al divertimento.", "step1Title": "Raccogli", "step1Desc": "Conserva sul tuo server privato gli installer dei giochi che hai diritto a utilizzare.", "step2Title": "Scopri", "step2Desc": "MOG analizza la libreria e recupera metadati e immagini dei giochi.", "step3Title": "Installa", "step3Desc": "Scegli un gioco nel client. Il server esegue l’installer supportato e trasferisce i file man mano che vengono prodotti.", "step4Title": "Gioca e sincronizza", "step4Desc": "Gioca localmente e mantieni sincronizzati tra i dispositivi i salvataggi dei giochi supportati.", "chapter3": "03 / UNO SGUARDO DA VICINO", "galleryTitle": "Creato per giocare. Pensato per il controllo.", "galleryNote": "Le interfacce del progetto. Le immagini ufficiali potrebbero mostrare versioni precedenti.", "shot1": "Panoramica gioco", "shot2": "Libreria giochi", "shot3": "Gestione salvataggi", "shot4": "Installazione", "chapter4": "04 / INIZIA", "downloadTitle": "La tua libreria inizia da te.", "serverDesc": "Ospita la libreria dei tuoi installer. Gestisci metadati, installazioni, salvataggi e dispositivi collegati.", "serverBtn": "Configura il server ↗", "clientDesc": "Sfoglia, installa, gioca e sincronizza. Sono disponibili build Linux; quella Windows non è ancora stata testata.", "security": "Nota di sicurezza: tieni il server MOG in una rete locale fidata. L’esposizione diretta a Internet non è ufficialmente supportata.", "chapter5": "05 / LA MASCOTTE", "meetMog": "Ti presentiamo", "mascotDesc": "Un po’ gatto, un po’ pipistrello, appassionata di videogiochi al 100%. Mog è lo spirito giocoso del progetto e ti accompagna in ogni installazione.", "mascotLink": "Scopri Mog ↗", "chapter6": "06 / CHI C’È DIETRO", "aboutTitle": "Creato con curiosità. Condiviso con tutti.", "aboutBody": "MOG è un progetto open source fondato da XargonWan. Software libero, approccio self-hosted e spazio per i contributi della comunità.", "founder": "Conosci il fondatore ↗", "source": "Codice sorgente ↗", "supportTitle": "Ti piace ciò che facciamo?", "supportBody": "MOG è gratuito e rimarrà gratuito. Se ti piace il progetto, puoi sostenerne lo sviluppo.", "footer": "I TUOI INSTALLER. IL TUO SERVER. I TUOI GIOCHI.", "founderShort": "Fondatore", "top": "Torna su ↑", "effectsOn": "Effetti attivi", "effectsOff": "Effetti spenti", "launcherTitle": "Integrazione e sincronizzazione dei launcher", "launcherDesc": "Integra e sincronizza la tua libreria con launcher esterni come Quiver Launcher e Recomp Launcher, con la possibilità di aggiungere altre integrazioni in futuro.", "moddingTitle": "Supporto base al modding", "moddingDesc": "MOG offre un supporto base al modding, con gestione e sincronizzazione di mod, patch e DLC come addon. MOG non è un mod manager dedicato. Per modding avanzato, dipendenze, conflitti e configurazione del load order, consigliamo strumenti specializzati come Amethyst Mod Manager."}, "jp": {"navFeatures": "機能", "navHow": "仕組み", "navGallery": "ギャラリー", "navDownload": "MOGを入手", "navAbout": "MOGについて", "heroEyebrow": "オープンソース · セルフホスト型ゲーム環境", "heroLine1": "自分のゲーム。", "heroLine2": "自分のサーバー。", "heroLine3": "自分のルール。", "heroIntro": "所有しているゲームのインストーラーを、自分だけのストアのようなライブラリに。複数の端末から探してインストールし、セーブデータを同期できます。", "downloadClient": "クライアントをダウンロード ↗", "learnMore": "仕組みを見る ↓", "beta": "MOG ServerとClientはベータ版です。セーブデータは別途バックアップしてください。", "scroll": "スクロールして見る", "chapter1": "01 / MOGの体験", "experienceTitle": "自分だけのゲーム環境。", "experienceIntro": "ストアのような使いやすさと、自分で管理できるインフラを両立。", "feature1Title": "インストーラーを保管", "feature1Desc": "ゲームのインストーラーは自分のサーバーに保管。端末ごとに大きなファイルをコピーする必要はありません。", "feature2Title": "サーバーからインストール", "feature2Desc": "対応インストーラーをサーバー側の隔離環境で実行し、生成されたゲームファイルを端末へ転送します。", "feature3Title": "セーブを同期", "feature3Desc": "セーブデータの同期と履歴管理で、別の端末でも続きからプレイできます。", "feature4Title": "携帯型PCにも対応", "feature4Desc": "コントローラーで操作でき、Steam Deckなどの携帯型ゲーミングPCでも快適に使えます。", "feature5Title": "好きな方法でプレイ", "feature5Desc": "Steamやデスクトップのショートカット、ProtonとWineに対応。ゲームはクライアントなしでもローカルで動作します。", "feature6Title": "自由に組み合わせる", "feature6Desc": "既存のローカルゲームを登録し、基本的なアドオンを管理。他のソフトへのインストール機能の統合も可能です。", "chapter2": "02 / 仕組み", "howTitle": "サーバーからゲームプレイへ。", "step1Title": "保管", "step1Desc": "利用権のあるゲームのインストーラーを自分のサーバーに保管します。", "step2Title": "検出", "step2Desc": "MOGがライブラリをスキャンし、ゲーム情報や画像を取得します。", "step3Title": "インストール", "step3Desc": "クライアントでゲームを選択。サーバーが対応インストーラーを処理し、生成されたファイルを転送します。", "step4Title": "プレイと同期", "step4Desc": "ローカルでプレイし、対応ゲームのセーブデータを端末間で同期します。", "chapter3": "03 / 画面を見る", "galleryTitle": "ゲームのために。自由な管理のために。", "galleryNote": "公式画像による画面紹介です。現在より古いバージョンの場合があります。", "shot1": "ゲーム詳細", "shot2": "ゲームライブラリ", "shot3": "セーブ管理", "shot4": "インストール", "chapter4": "04 / はじめよう", "downloadTitle": "あなたのライブラリを始めよう。", "serverDesc": "自分のサーバーでインストーラーを管理。ゲーム情報、インストール、セーブ、接続端末を管理できます。", "serverBtn": "サーバーを設定 ↗", "clientDesc": "探す、インストールする、遊ぶ、同期する。Linux版を提供中。Windows版はまだ未検証です。", "security": "セキュリティ上の注意: MOG Serverは信頼できるローカルネットワーク内で利用してください。インターネットへの直接公開は公式にはサポートしていません。", "chapter5": "05 / マスコット", "meetMog": "紹介します", "mascotDesc": "猫とコウモリの特徴を持つ、ゲームが大好きなMog。インストールの時間にも寄り添う、プロジェクトの楽しい仲間です。", "mascotLink": "Mogについてもっと知る ↗", "chapter6": "06 / 開発者", "aboutTitle": "好奇心から生まれ、みんなに共有する。", "aboutBody": "MOGはXargonWanが立ち上げたオープンソースプロジェクト。自由なソフトウェア、セルフホスト、コミュニティとの開発を大切にしています。", "founder": "開発者を知る ↗", "source": "ソースコード ↗", "supportTitle": "この活動を応援しませんか？", "supportBody": "MOGは今後も無料です。気に入ったら開発を支援していただけると嬉しいです。", "footer": "自分のインストーラー。自分のサーバー。自分のゲーム。", "founderShort": "開発者", "top": "ページ上部へ ↑", "effectsOn": "動き：オン", "effectsOff": "動き：オフ", "launcherTitle": "ランチャー連携と同期", "launcherDesc": "Quiver LauncherやRecomp Launcherなどの外部ランチャーとゲームライブラリを連携・同期。将来的にさらに多くのランチャーとの連携を追加できます。", "moddingTitle": "基本的なMOD対応", "moddingDesc": "MOGはMOD、パッチ、DLCをアドオンとして管理・同期する基本的なMOD機能を提供します。専用のMODマネージャーではありません。大規模なMOD導入、依存関係や競合の管理、ロード順の設定には、Amethyst Mod Managerなどの専用ツールを推奨します。"}};
  const supported = ['en','it','jp'];
  const normalize = s => { const code=String(s||'').toLowerCase().split('-')[0]; return code==='ja'?'jp':code; };
  const safeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const safeSet = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  const langButtons = document.querySelectorAll('[data-lang]');
  const translatable = document.querySelectorAll('[data-i18n]');
  const toggle = document.getElementById('effects-toggle');
  const progress = document.querySelector('.scroll-meter');
  const mascot = document.getElementById('mascot-scroll');
  const stage = document.querySelector('.story');
  let language = 'en';
  let motionEnabled = true;
  let scheduled = false;

  function translate(lang, persist=false) {
    language = supported.includes(lang) ? lang : 'en';
    document.documentElement.lang = language === 'jp' ? 'ja' : language;
    for (const el of translatable) {
      const key = el.dataset.i18n;
      const val = strings[language][key] ?? strings.en[key];
      if (typeof val === 'string') el.textContent = val;
    }
    for (const btn of langButtons) btn.setAttribute('aria-pressed',String(btn.dataset.lang === language));
    if(persist) safeSet('mog-site-language',language);
    renderMotionToggle();
  }
  function renderMotionToggle(){
    if(!toggle) return;
    const label=toggle.querySelector('[data-i18n="effects"]');
    if(label) label.textContent = strings[language][motionEnabled?'effectsOn':'effectsOff'];
    toggle.setAttribute('aria-pressed',String(motionEnabled));
    toggle.setAttribute('aria-label',strings[language][motionEnabled?'effectsOn':'effectsOff']);
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storedMotion = safeGet('mog-site-effects');
  motionEnabled = storedMotion == null ? !reduced.matches : storedMotion === 'on';
  document.body.classList.toggle('motion-off',!motionEnabled);

  const observed = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) if(entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },{threshold:0.06,rootMargin:'0px 0px -30px 0px'});
    observed.forEach(el=>observer.observe(el));
  } else observed.forEach(el=>el.classList.add('is-visible'));

  function updateScroll(){
    scheduled=false;
    const docHeight=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    const y=window.scrollY||0;
    if(progress) progress.style.width = `${Math.max(0,Math.min(100,y/docHeight*100))}%`;
    if(!mascot || !stage) return;
    if(!motionEnabled || reduced.matches){
      mascot.style.opacity='1';
      mascot.style.transform='none';
      return;
    }
    const rect=stage.getBoundingClientRect();
    const viewport=window.innerHeight;
    // The full entrance and exit happen only while this chapter is onscreen.
    const span=Math.max(1,rect.height+viewport);
    const t=Math.max(0,Math.min(1,(viewport-rect.top)/span));
    const enter=Math.max(0,Math.min(1,(t-.09)/.34));
    const leave=Math.max(0,Math.min(1,(.96-t)/.17));
    const alpha=enter*leave;
    const ease=x=>x*x*(3-2*x);
    const settled=ease(enter);
    mascot.style.opacity=alpha.toFixed(3);
    mascot.style.transform=`translate3d(0,${Math.round((1-settled)*170 - settled*16)}px,0) scale(${(.81+settled*.19).toFixed(3)}) rotate(${((1-settled)*7-settled*3).toFixed(2)}deg)`;
  }
  function onScroll(){
    if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}
  }
  langButtons.forEach(btn=>btn.addEventListener('click',()=>translate(btn.dataset.lang,true)));
  if(toggle)toggle.addEventListener('click',()=>{
    motionEnabled=!motionEnabled;
    document.body.classList.toggle('motion-off',!motionEnabled);
    safeSet('mog-site-effects',motionEnabled?'on':'off');
    renderMotionToggle();
    onScroll();
  });
  const desired = safeGet('mog-site-language') || (navigator.languages||[navigator.language]).map(normalize).find(l=>supported.includes(l)) || 'en';
  translate(normalize(desired));
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  reduced.addEventListener?.('change',onScroll);
  onScroll();
})();