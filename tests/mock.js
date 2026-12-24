// Mock of the Android NativeBridge, configured via window.__mockCfg
(function(){
  var cfg = Object.assign({ tts: true, lang: 'en_AU', asr: true, mic: false, grant: true, canAsk: true, asrMode: 'echo', dark: false }, window.__mockCfg || {});
  window.__calls = [];
  function emit(t, d){ setTimeout(function(){ window.__native && window.__native(t, d); }, 30); }
  window.NativeBridge = {
    ttsInfo: function(){ return JSON.stringify({ready: cfg.tts, lang: cfg.tts ? cfg.lang : '', engine: cfg.tts ? 'com.google.android.tts' : 'com.oplus.tts', error: cfg.tts ? '' : 'no_english'}); },
    speak: function(t, r, id){ window.__calls.push(['speak', t, r]); setTimeout(function(){ window.__native('ttsDone', id); }, 40); },
    stopSpeak: function(){}, reinitTts: function(){},
    speechInfo: function(){ return JSON.stringify({available: cfg.asr, services: cfg.asr ? ['com.google.android.googlequicksearchbox'] : [], mic: cfg.mic}); },
    micGranted: function(){ return cfg.mic; },
    offlineInfo: cfg.offline ? function(){ return JSON.stringify({state: cfg.offline, progress: 0, error: cfg.offline === 'error' ? 'UnsatisfiedLinkError: test' : ''}); } : undefined,
    requestMic: function(){ cfg.mic = cfg.grant; emit('perm', {granted: cfg.grant, canAskAgain: cfg.canAsk}); },
    startListen: function(lang){
      window.__calls.push(['listen', lang]);
      emit('speech', {type: 'ready'});
      setTimeout(function(){
        if (cfg.asrMode === 'unavailable') return window.__native('speech', {type:'error', code:'language'});
        if (cfg.asrMode === 'nomatch') return window.__native('speech', {type:'error', code:'nomatch'});
        var L = window.Lesson && Lesson._dbg(); var ex = L && L.items[L.idx];
        var t = ex && ex.en ? ex.en : '';
        if (cfg.asrMode === 'bad') t = 'banana'; if (cfg.asrMode === 'chinese') t = '你好我是';
        window.__native('speech', {type:'partial', texts:[t.split(' ')[0]]});
        setTimeout(function(){ window.__native('speech', {type:'result', texts:[t.replace(/[.,!?]/g,'').toLowerCase()]}); }, 60);
      }, 80);
    },
    stopListen: function(){}, cancelListen: function(){},
    offlinePrepare: function(){ window.__calls.push(['offPrep']);
      if (cfg.offline === 'error') { cfg.offline = 'loading'; setTimeout(function(){ if (cfg.failAgain) { cfg.offline = 'error'; window.__native('offline', {type:'error', code:'x'}); } else { cfg.offline = 'ready'; window.__native('offline', {type:'ready'}); } }, 600); }
      else if (cfg.offline === 'loading') setTimeout(function(){ cfg.offline = 'ready'; }, 200); },
    offlineDiag: function(){ return JSON.stringify({state: cfg.offline, error: cfg.offline === 'error' ? 'UnsatisfiedLinkError: test' : '', abi: 'arm64-v8a', sdk: 36, libs: '[libvosk.so, libjnidispatch.so]', model: 'installed', free: 9000}); },
    offlineStop: function(){}, offlineCancel: function(){},
    whisperInfo: cfg.whisper ? function(){ return JSON.stringify({state: cfg.whisper, progress: 0, error: '', mb: 155}); } : undefined,
    whisperPrepare: function(){},
    netInfo: function(){ return JSON.stringify({online: !!cfg.net, wifi: cfg.net === 'wifi', metered: !!cfg.metered}); },
    allowMetered: function(){ window.__calls.push(['allowMetered']); cfg.metered = true; if (cfg.whisper === 'missing') window.NativeBridge.whisperDownload(); },
    whisperDownload: function(){ window.__calls.push(['whDl']); cfg.whisper = 'downloading'; var p = 0;
      var t = setInterval(function(){ p += 25; if (p >= 100) { clearInterval(t); cfg.whisper = 'ready'; window.__native('whisper', {type:'progress', p:100}); setTimeout(function(){ window.__native('whisper', {type:'ready'}); }, 50); return; }
        window.__native('whisper', {type:'progress', p:p}); }, 100); },
    setReminder: function(h, m){ (window.__calls = window.__calls || []).push(['setReminder', h, m]); }, cancelReminder: function(){ (window.__calls = window.__calls || []).push(['cancelReminder']); },
    offlineDownload: function(){ window.__calls.push(['offDl']); cfg.offline = 'downloading'; var p = 0;
      var t = setInterval(function(){ p += 25;
        if (cfg.dlFail && p >= 50) { clearInterval(t); cfg.offline = 'dlerror'; cfg.dlFail = false; window.__native('offline', {type:'dlerror', code:'HTTP 403'}); return; }
        if (p >= 100) { clearInterval(t); cfg.offline = 'ready'; window.__native('offline', {type:'progress', p:100}); setTimeout(function(){ window.__native('offline', {type:'ready'}); }, 50); return; }
        window.__native('offline', {type:'progress', p:p, src: p > 50 ? 2 : 1}); }, 120); },
    offlineStart: function(grammar){
      window.__calls.push(['offStart', grammar]);
      emit('speech', {type: 'ready'});
      setTimeout(function(){
        var L = window.Lesson && Lesson._dbg(); var ex = L && L.items[L.idx];
        if (!ex && window.Placement && Placement._dbg()) ex = Placement._dbg().cur;
        var t = (ex && ex.en ? ex.en : '').replace(/[.,!?]/g,'').toLowerCase();
        var ws = t.split(/\s+/).filter(Boolean);
        var words, gwords;
        if (cfg.offMode === 'bad') { words = [{word:'banana',conf:0.9}]; gwords = [{word:'[unk]',conf:1}]; }
        else if (cfg.offMode === 'partial') { words = ws.map(function(w,i){ return {word: i === 1 ? 'blah' : w, conf: 0.9}; }); gwords = ws.map(function(w,i){ return {word: i === 1 ? '[unk]' : w, conf: i === 2 ? 0.6 : 1}; }); }
        else if (cfg.offMode === 'nomatch') { return window.__native('speech', {type:'error', code:'nomatch'}); }
        else { words = ws.map(function(w){ return {word:w, conf:1}; }); gwords = words; }
        window.__native('speech', {type:'partial', texts:[words[0].word]});
        var wt = cfg.whisper === 'ready' ? (cfg.wMode === 'bad' ? 'Banana split.' : cfg.wMode === 'homophone' ? (ex.en || '').replace(/\bbye\b/i, 'by') : (ex && ex.en) || '') : undefined;
        if (cfg.whisper === 'ready') window.__native('speech', {type:'scoring'});
        setTimeout(function(){ window.__native('speech', {type:'result', engine:'offline', texts:[words.map(function(x){return x.word;}).join(' ')], words: words, gwords: gwords, wtext: wt, wnote: cfg.whisper === 'ready' ? 'ok' : cfg.whisper ? 'state:' + cfg.whisper : 'none', wms: cfg.whisper === 'ready' ? 820 : 0}); }, 60);
      }, 80);
    },
    startRec: function(){ emit('rec', cfg.mic ? {type:'started'} : {type:'error', code:'permission'}); },
    stopRec: function(){ emit('rec', {type:'stopped'}); },
    playRec: function(){ emit('rec', {type:'playing'}); setTimeout(function(){ window.__native('rec', {type:'playdone'}); }, 100); },
    stopPlay: function(){},
    haptic: function(){}, systemDark: function(){ return cfg.dark; },
    setBars: function(c, l){ window.__calls.push(['bars', c, l]); },
    openTtsSettings: function(){ window.__calls.push(['openTts']); }, openAppSettings: function(){ window.__calls.push(['openApp']); },
    appInfo: function(){ return JSON.stringify({version:'1.0.0', sdk:36, model:'PHK110', brand:'OnePlus'}); },
    exitApp: function(){}
  };
})();
