/* ============================================================
   林草病虫害信息展示网站 — SPA 单页应用主脚本
   基于 Vue 3 CDN，hash 路由，无刷新页面切换
   ============================================================ */

// ------------------------------------------------------------
// 2. 验证码工具函数
// ------------------------------------------------------------
const CAPTCHA_CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const CAPTCHA_COLORS = ['#3B6B8A', '#4A7A5C', '#A6504A', '#C8983B'];

function randomCaptchaText(len) {
    len = len || 4;
    let r = '';
    for (let i = 0; i < len; i++) r += CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length));
    return r;
}

function drawCaptcha(canvas, text) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FAF9F7'; ctx.fillRect(0, 0, w, h);
    var cw = w / text.length;
    for (var i = 0; i < text.length; i++) {
        var fs = 20 + Math.floor(Math.random() * 8);
        var rot = (Math.random() - 0.5) * 36 * (Math.PI / 180);
        var x = cw * i + cw / 2 + (Math.random() - 0.5) * 8;
        var y = h / 2 + (Math.random() - 0.5) * 8;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        ctx.font = 'bold ' + fs + 'px "JetBrains Mono","Fira Code",Consolas,monospace';
        ctx.fillStyle = CAPTCHA_COLORS[Math.floor(Math.random() * CAPTCHA_COLORS.length)];
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text.charAt(i), 0, 0);
        ctx.restore();
    }
    for (var l = 0; l < 4 + Math.floor(Math.random() * 2); l++) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * w, Math.random() * h);
        ctx.lineTo(Math.random() * w, Math.random() * h);
        ctx.strokeStyle = 'rgba(204,200,192,' + (0.3 + Math.random() * 0.3) + ')';
        ctx.lineWidth = 0.5 + Math.random() * 0.5; ctx.stroke();
    }
    for (var d = 0; d < 25 + Math.floor(Math.random() * 10); d++) {
        ctx.fillStyle = 'rgba(30,30,30,' + (0.04 + Math.random() * 0.06) + ')';
        ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random(), 1 + Math.random());
    }
}

function refreshCaptchaFunc(canvas) {
    var t = randomCaptchaText();
    drawCaptcha(canvas, t);
    return t;
}

// ------------------------------------------------------------
// 3. SPA 路由
// ------------------------------------------------------------
const TOP_ROUTES = ['home', 'pests', 'diseases', 'prevention', 'login', 'report'];

function parseHash() {
    var h = window.location.hash.replace('#/', '').replace('#', '');
    // Check for detail route: pests/p1, diseases/d3
    var parts = h.split('/');
    if (parts.length === 2 && TOP_ROUTES.indexOf(parts[0]) >= 0) {
        return { page: 'detail', category: parts[0], id: parts[1] };
    }
    var page = TOP_ROUTES.indexOf(h) >= 0 ? h : 'home';
    return { page: page, category: null, id: null };
}

function getHashPage() {
    return parseHash().page;
}

/** Find a pest or disease by id */
function findById(category, id) {
    if (category === 'pests') {
        for (var i = 0; i < pestList.length; i++) {
            if (pestList[i].id === id) return pestList[i];
        }
    } else if (category === 'diseases') {
        for (var i = 0; i < diseaseList.length; i++) {
            if (diseaseList[i].id === id) return diseaseList[i];
        }
    }
    return null;
}
