/* ============================================================
   林草病虫害信息展示网站 — SPA 单页应用主脚本
   基于 Vue 3 CDN，hash 路由，无刷新页面切换
   ============================================================ */

// ------------------------------------------------------------
// 4. Vue 应用
// ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const { createApp, ref, computed, nextTick, onMounted } = Vue;

    const app = createApp({
        setup() {
            // --- 主题切换 ---
            var savedTheme = localStorage.getItem('pest_theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            const theme = ref(savedTheme);
            function toggleTheme() {
                var next = theme.value === 'dark' ? 'light' : 'dark';
                theme.value = next;
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('pest_theme', next);
            }

            // --- 季节日历 ---
            const n='n', P='●', M='◐';
            const pestSeason = [
                { name: '松材线虫病', months: [n,n,n,n,P,P,P,P,P,n,n,n] },
                { name: '马尾松毛虫', months: [n,n,n,P,P,P,P,M,M,n,n,n] },
                { name: '美国白蛾',   months: [n,n,n,n,P,P,P,P,P,M,n,n] },
                { name: '光肩星天牛', months: [n,n,n,n,n,P,P,P,n,n,n,n] },
                { name: '东亚飞蝗',   months: [n,n,n,n,n,P,P,P,P,n,n,n] },
                { name: '杨扇舟蛾',   months: [n,n,n,n,P,P,P,P,P,n,n,n] },
                { name: '落叶松毛虫', months: [n,n,n,P,P,P,P,P,n,n,n,n] },
                { name: '春尺蠖',     months: [n,n,P,P,P,n,n,n,n,n,n,n] },
                { name: '云杉八齿小蠹', months: [n,n,n,n,P,P,P,P,P,n,n,n] },
                { name: '亚洲飞蝗',   months: [n,n,n,n,n,P,P,P,P,n,n,n] },
                { name: '松褐天牛',   months: [n,n,n,n,P,P,P,P,P,n,n,n] },
                { name: '榆紫叶甲',   months: [n,n,n,P,P,P,n,n,n,n,n,n,n] },
            ];
            const diseaseSeason = [
                { name: '松材线虫病', months: [n,n,n,n,P,P,P,P,P,M,n,n] },
                { name: '杨树溃疡病', months: [n,n,P,P,P,n,n,n,P,P,n,n] },
                { name: '松疱锈病',   months: [n,n,n,P,P,P,P,P,P,n,n,n] },
                { name: '白粉病',     months: [n,n,n,P,P,P,n,n,P,P,n,n] },
                { name: '炭疽病',     months: [n,n,n,n,n,P,P,P,P,n,n,n] },
                { name: '松落针病',   months: [n,n,n,n,P,P,P,P,P,M,n,n] },
                { name: '杨树烂皮病', months: [n,n,P,P,P,n,n,n,P,P,n,n] },
                { name: '落叶松枯梢病', months: [n,n,n,n,P,P,P,P,n,n,n,n] },
                { name: '杉木赤枯病', months: [n,n,n,P,P,P,P,P,P,n,n,n] },
                { name: '松瘤锈病',   months: [n,n,n,P,P,P,P,P,P,n,n,n] },
                { name: '松针红斑病', months: [n,n,n,P,P,P,P,P,P,P,n,n] },
                { name: '杨树黑斑病', months: [n,n,n,n,n,P,P,P,P,n,n,n] },
            ];
            const controlCalendar = [
                { name: '诱捕器布设',   months: [n,n,P,P,P,P,P,P,P,n,n,n] },
                { name: '天敌释放',     months: [n,n,n,P,P,P,P,n,n,n,n,n] },
                { name: '生物制剂喷洒', months: [n,n,n,n,P,P,P,P,n,n,n,n] },
                { name: '化学防治窗口', months: [n,n,n,n,n,P,P,P,n,n,n,n] },
                { name: '树干注射',     months: [n,n,P,P,P,n,n,n,n,n,n,n] },
                { name: '清枯死木',     months: [P,P,n,n,n,n,n,n,n,P,P,P] },
            ];

            // --- 科普知识 ---
            const dykFacts = [
                '一棵成年松树可为松材线虫病媒介昆虫松褐天牛提供繁殖场所，单株病死木可羽化出上百头天牛成虫。',
                '美国白蛾的丝网（网幕）直径可达1.5米，是自然界中最大的群集性幼虫巢穴之一。',
                '东亚飞蝗群居型与散居型可因密度变化相互转换——拥挤触觉刺激是关键触发因子，4小时内即可启动行为转变。',
                '松材线虫自身无法在树木间移动，完全依赖松褐天牛作为"专车"在健康树与病树之间穿梭传播。',
                '我国自1982年首次发现松材线虫病以来，已累计致死松树逾亿株，造成的经济损失超过千亿元。',
                '光肩星天牛的触角长度可达体长的2.5倍，是昆虫界触角-体长比最大的物种之一。',
                '周氏啮小蜂是美国白蛾的专性寄生蜂——每头雌蜂可在白蛾蛹内产卵百余粒，寄生率可达80%以上。',
                '一平方公里蝗群（约5000万头）一天的食量相当于3.5万人一天的口粮。',
            ];
            const dykIndex = ref(Math.floor(Math.random() * dykFacts.length));

            // --- details 折叠动画 ---
            function initDetailsAnim() {
                document.querySelectorAll('details.faq-item:not([data-anim])').forEach(function(detail) {
                    detail.setAttribute('data-anim', '1');
                    var summary = detail.querySelector('summary');
                    var body = detail.querySelector('.faq-body');
                    if (!summary || !body) return;
                    summary.addEventListener('click', function(e) {
                        e.preventDefault();
                        if (detail.open) {
                            // 关闭
                            detail.setAttribute('aria-expanded', 'false');
                            body.style.height = body.scrollHeight + 'px';
                            requestAnimationFrame(function() {
                                body.style.height = '0px';
                            });
                            body.addEventListener('transitionend', function h() {
                                detail.removeAttribute('open');
                            }, { once: true });
                        } else {
                            // 打开
                            detail.setAttribute('open', '');
                            detail.setAttribute('aria-expanded', 'true');
                            body.style.height = '0px';
                            var h = body.scrollHeight;
                            requestAnimationFrame(function() {
                                requestAnimationFrame(function() {
                                    body.style.height = h + 'px';
                                });
                            });
                            body.addEventListener('transitionend', function h2() {
                                body.style.height = 'auto';
                                body.removeEventListener('transitionend', h2);
                            }, { once: true });
                        }
                    });
                });
            }

            // --- Toast ---
            const toast = ref({ show: false, msg: '', type: 'success' });
            var toastTimer = null;
            function showToast(msg, type) {
                if (toastTimer) clearTimeout(toastTimer);
                toast.value = { show: true, msg: msg, type: type || 'success' };
                toastTimer = setTimeout(function(){ toast.value.show = false; }, 3000);
            }

            // --- 路由 ---
            const currentPage = ref(getHashPage());
            const currentCategory = ref(null);  // 'pests' or 'diseases' for detail
            const currentDetailId = ref(null);  // 'p1' or 'd3' for detail
            const currentItem = ref(null);       // the actual data object
            const isPest = computed(function() { return currentCategory.value === 'pests'; });
            const relatedEntries = computed(function() {
                var list = currentCategory.value === 'pests' ? pestList : diseaseList;
                if (!currentItem.value) return [];
                return list.filter(function(x) { return x.id !== currentItem.value.id; }).slice(0, 5);
            });

            function syncRoute() {
                var parsed = parseHash();
                currentPage.value = parsed.page;
                currentCategory.value = parsed.category;
                currentDetailId.value = parsed.id;
                if (parsed.page === 'detail') {
                    currentItem.value = findById(parsed.category, parsed.id);
                } else {
                    currentItem.value = null;
                }
                window.scrollTo(0, 0);
                setTimeout(initDetailsAnim, 100);
            }

            // --- 回到顶部 ---
            const showBackTop = ref(false);
            function onScroll() { showBackTop.value = window.scrollY > 400; }
            function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
            window.addEventListener('scroll', onScroll, { passive: true });

            function navigate(page) {
                window.location.hash = '#/' + page;
                syncRoute();
            }
            window.addEventListener('hashchange', syncRoute);

            // --- 防治标签 ---
            const activeTab = ref('bio');

            // --- 用户认证（localStorage）---
            function getUsers() {
                try { return JSON.parse(localStorage.getItem('pest_users') || '[]'); } catch(e) { return []; }
            }
            function saveUsers(users) {
                localStorage.setItem('pest_users', JSON.stringify(users));
            }
            function getReports() {
                try { return JSON.parse(localStorage.getItem('pest_reports') || '[]'); } catch(e) { return []; }
            }
            function saveReports(reports) {
                localStorage.setItem('pest_reports', JSON.stringify(reports));
            }

            var savedUser = null;
            try { savedUser = JSON.parse(localStorage.getItem('pest_current_user') || 'null'); } catch(e) {}
            const loggedInUser = ref(savedUser);
            const reportList = ref(getReports());

            const loginMode = ref('login');
            const loginForm = ref({ username: '', password: '', captcha: '' });
            const loginError = ref('');
            const loginCaptcha = ref('');
            const regForm = ref({ username: '', studentId: '', password: '', confirmPassword: '', captcha: '' });
            const regError = ref('');
            const regCaptcha = ref('');
            const captchaCanvas = ref(null);
            const captchaCanvasReg = ref(null);

            function refreshCaptcha() {
                loginCaptcha.value = refreshCaptchaFunc(captchaCanvas.value);
                loginForm.value.captcha = '';
                loginError.value = '';
            }
            function refreshCaptchaReg() {
                regCaptcha.value = refreshCaptchaFunc(captchaCanvasReg.value);
                regForm.value.captcha = '';
                regError.value = '';
            }
            function switchLoginMode(m) {
                loginMode.value = m;
                loginError.value = '';
                regError.value = '';
                nextTick(function () {
                    if (m === 'login') refreshCaptcha();
                    else refreshCaptchaReg();
                });
            }
            function handleLogin() {
                loginError.value = '';
                if (!loginForm.value.username.trim()) { loginError.value = '请输入用户名'; return; }
                if (!loginForm.value.password) { loginError.value = '请输入密码'; return; }
                if (loginForm.value.captcha.toUpperCase() !== loginCaptcha.value) {
                    loginError.value = '验证码错误，请重新输入';
                    refreshCaptcha(); return;
                }
                var users = getUsers();
                var found = null;
                for (var i = 0; i < users.length; i++) {
                    if (users[i].username === loginForm.value.username && users[i].password === loginForm.value.password) {
                        found = users[i]; break;
                    }
                }
                if (!found) {
                    var exists = false;
                    for (var k = 0; k < users.length; k++) {
                        if (users[k].username === loginForm.value.username) { exists = true; break; }
                    }
                    if (exists) {
                        loginError.value = '密码错误'; refreshCaptcha(); showToast('密码错误，请重试', 'error');
                    } else {
                        loginError.value = '该用户不存在'; refreshCaptcha(); showToast('该用户不存在，请先注册', 'error');
                    }
                    return;
                }
                loggedInUser.value = found;
                localStorage.setItem('pest_current_user', JSON.stringify(found));
                loginForm.value = { username: '', password: '', captcha: '' };
                refreshCaptcha();
                showToast('登录成功，欢迎回来');
                setTimeout(function(){ navigate('report'); }, 600);
            }
            function handleRegister() {
                regError.value = '';
                if (!regForm.value.username.trim()) { regError.value = '请输入用户名'; return; }
                if (regForm.value.password.length < 6) { regError.value = '密码长度不能少于 6 位'; return; }
                if (regForm.value.password !== regForm.value.confirmPassword) { regError.value = '两次密码输入不一致'; return; }
                if (regForm.value.captcha.toUpperCase() !== regCaptcha.value) {
                    regError.value = '验证码错误，请重新输入';
                    refreshCaptchaReg(); return;
                }
                var users = getUsers();
                for (var j = 0; j < users.length; j++) {
                    if (users[j].username === regForm.value.username) { regError.value = '该用户名已被注册'; refreshCaptchaReg(); showToast('该用户名已被注册', 'error'); return; }
                }
                var newUser = { username: regForm.value.username, password: regForm.value.password, studentId: regForm.value.studentId };
                users.push(newUser);
                saveUsers(users);
                loggedInUser.value = newUser;
                localStorage.setItem('pest_current_user', JSON.stringify(newUser));
                regForm.value = { username: '', studentId: '', password: '', confirmPassword: '', captcha: '' };
                refreshCaptchaReg();
                showToast('注册成功，欢迎加入');
                setTimeout(function(){ navigate('report'); }, 600);
            }
            function logout() {
                loggedInUser.value = null;
                localStorage.removeItem('pest_current_user');
                navigate('home');
            }

            // --- 虫情上报 ---
            const reportForm = ref({ location: '', pestName: '', level: 'medium', note: '' });
            const reportSuccess = ref(false);
            const reportFilter = ref('all');
            const filteredReports = computed(function() {
                if (reportFilter.value === 'all') return reportList.value;
                return reportList.value.filter(function(r) { return r.level === reportFilter.value; });
            });
            function deleteReport(id) {
                if (!id) return;
                reportList.value = reportList.value.filter(function(r) { return r.id !== id; });
                saveReports(reportList.value);
            }
            const reportError = ref('');
            function submitReport() {
                if (!reportForm.value.location.trim()) { reportError.value = '请填写发现地点'; return; }
                if (!reportForm.value.pestName.trim()) { reportError.value = '请填写害虫或病害名称'; return; }
                reportError.value = '';
                var reports = getReports();
                reports.unshift({
                    id: 'rpt_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
                    location: reportForm.value.location,
                    pestName: reportForm.value.pestName,
                    level: reportForm.value.level,
                    note: reportForm.value.note,
                    reporter: loggedInUser.value.username,
                    time: new Date().toLocaleString('zh-CN'),
                });
                saveReports(reports);
                reportList.value = reports;
                reportForm.value = { location: '', pestName: '', level: 'medium', note: '' };
                reportSuccess.value = true;
                showToast('虫情上报成功');
                setTimeout(function(){ reportSuccess.value = false; }, 3000);
            }

            // --- 生命周期 ---
            onMounted(function () {
                // 延迟等 DOM 渲染完再绑 details 动画
                setTimeout(initDetailsAnim, 100);
                nextTick(function () { refreshCaptcha(); });
            });

            // --- 搜索功能 ---
            const searchQuery = ref('');
            const searchResults = ref([]);
            const showSearchDropdown = ref(false);

            // 构建搜索索引：合并害虫+病害，带页面归属
            const searchIndex = [
                ...pestList.map(function(p) { return { ...p, page: 'pests', type: '害虫' }; }),
                ...diseaseList.map(function(d) { return { ...d, page: 'diseases', type: '病害' }; }),
            ];

            function doSearch() {
                var q = searchQuery.value.trim().toLowerCase();
                if (q.length < 1) {
                    searchResults.value = [];
                    showSearchDropdown.value = false;
                    return;
                }
                var results = [];
                for (var i = 0; i < searchIndex.length; i++) {
                    var item = searchIndex[i];
                    if (item.name.toLowerCase().indexOf(q) >= 0 ||
                        item.scientific.toLowerCase().indexOf(q) >= 0 ||
                        (item.desc && item.desc.toLowerCase().indexOf(q) >= 0) ||
                        (item.targetTree && item.targetTree.toLowerCase().indexOf(q) >= 0) ||
                        (item.pathogen && item.pathogen.toLowerCase().indexOf(q) >= 0)) {
                        results.push(item);
                    }
                }
                searchResults.value = results.slice(0, 8);
                showSearchDropdown.value = results.length > 0;
            }

            function selectSearchResult(item) {
                searchQuery.value = '';
                searchResults.value = [];
                showSearchDropdown.value = false;
                navigate(item.page + '/' + item.id);
            }

            // --- 导航链接 ---
            const navLinks = [
                { page: 'home', label: '首页' },
                { page: 'pests', label: '主要害虫' },
                { page: 'diseases', label: '主要病害' },
                { page: 'prevention', label: '防治措施' },
            ];
            const authLink = computed(function(){
                return loggedInUser.value ? null : { page: 'login', label: '登录注册' };
            });

            // 暴露给模板
            return {
                currentPage, navigate, navLinks, authLink,
                currentCategory, currentDetailId, currentItem, isPest, relatedEntries,
                pestList, diseaseList, preventionData,
                activeTab,
                loggedInUser, logout,
                loginMode, loginForm, loginError, loginCaptcha,
                regForm, regError, regCaptcha,
                captchaCanvas, captchaCanvasReg,
                refreshCaptcha, refreshCaptchaReg,
                switchLoginMode, handleLogin, handleRegister,
                searchQuery, searchResults, showSearchDropdown, doSearch, selectSearchResult,
                showBackTop, scrollToTop, dykFacts, dykIndex, theme, toggleTheme, pestSeason, diseaseSeason, controlCalendar, toast, reportForm, reportError, reportList, reportSuccess, reportFilter, filteredReports, deleteReport, submitReport,
            };
        },
        template: /* html */`
        <!-- ========== 导航栏 ========== -->
        <a href="#main-content" class="skip-link">跳到主内容</a>
        <nav class="site-nav">
            <a href="#/home" class="nav-brand" @click.prevent="navigate('home')">
<i class="fa-solid fa-tree" style="font-size:20px;color:var(--label-green);"></i>
                林草病虫害监测
            </a>
            <ul class="nav-links">
                <li v-for="link in navLinks" :key="link.page">
                    <a :href="'#/' + link.page" :class="{ active: currentPage === link.page }"
                       @click.prevent="navigate(link.page)">{{ link.label }}</a>
                </li>
                <li v-if="authLink">
                    <a :href="'#/' + authLink.page" :class="{ active: currentPage === authLink.page }"
                       @click.prevent="navigate(authLink.page)">{{ authLink.label }}</a>
                </li>
                <li v-if="loggedInUser">
                    <a href="#/report" :class="{ active: currentPage === 'report' }"
                       @click.prevent="navigate('report')">上报虫情</a>
                </li>
                <li v-if="loggedInUser" class="nav-user">
                    <span><i class="fa-solid fa-user"></i>&ensp;{{ loggedInUser.username }}</span>
                    <a href="#" @click.prevent="logout" title="退出登录"><i class="fa-solid fa-right-from-bracket"></i></a>
                </li>
            </ul>
            <button class="theme-toggle" @click="toggleTheme" :title="theme === 'dark' ? '切换亮色' : '切换暗色'" :aria-label="theme === 'dark' ? '切换亮色主题' : '切换暗色主题'">
                <i :class="theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"></i>
            </button>
            <div class="nav-search">
                <input type="text" placeholder="搜索病虫害…" v-model="searchQuery" aria-label="搜索病虫害"
                       @input="doSearch" @focus="doSearch"
                       @blur="setTimeout(function(){showSearchDropdown=false}, 200)" />
                <span class="search-icon"><i class="fa-solid fa-magnifying-glass"></i></span>
                <div class="search-dropdown" v-show="showSearchDropdown">
                    <a v-for="(item, idx) in searchResults" :key="idx"
                       class="search-result-item" :href="'#/' + item.page"
                       @mousedown.prevent="selectSearchResult(item)">
                        <span class="search-result-type" :class="item.page === 'pests' ? 'pest-tag' : 'disease-tag'">{{ item.type }}</span>
                        <span class="search-result-name">{{ item.name }}</span>
                        <span class="search-result-sci">{{ item.scientific }}</span>
                    </a>
                </div>
            </div>
        </nav>

        <!-- Toast -->
        <div class="toast" :class="{ show: toast.show, 'toast-error': toast.type === 'error' }">
            <i :class="toast.type === 'error' ? 'fa-solid fa-circle-xmark' : 'fa-solid fa-circle-check'"></i>&ensp;{{ toast.msg }}
        </div>

        <!-- ========== 首页 ========== -->
        <main class="page-container" id="main-content" v-if="currentPage === 'home'">
            <section class="hero-section">
                <div class="hero-content">
                    <h1>林草病虫害<br>监测与防治信息平台</h1>
                    <p class="hero-subtitle">聚焦我国森林和草原生态系统的生物灾害监测，提供主要病虫害鉴定、预警信息发布、综合防治技术指导等一站式信息服务。</p>
                    <div class="hero-meta"><span>REF 2026-06</span><span>北京林业大学 · 计算机24-1</span><span>黄泽升 · 241002913</span></div>
                </div>
            </section>
            <section class="did-you-know">
                <div class="dyk-inner">
                    <i class="fa-solid fa-lightbulb"></i>
                    <span class="dyk-label">你知道吗</span>
                    <span class="dyk-text">{{ dykFacts[dykIndex] }}</span>
                    <button class="dyk-next" @click="dykIndex = (dykIndex + 1) % dykFacts.length" title="下一条" aria-label="下一条科普知识"><i class="fa-solid fa-forward-step"></i></button>
                </div>
            </section>
            <section>
                <div class="section-header"><h2>全国林草病虫害态势</h2></div>
                <div class="stats-grid">
                    <div class="stat-cell val-red"><div class="data-value">1,268<span style="font-size:13px;margin-left:4px;">万公顷</span></div><span class="data-label">年危害面积</span></div>
                    <div class="stat-cell val-blue"><div class="data-value">326<span style="font-size:13px;margin-left:4px;">种</span></div><span class="data-label">主要病虫害种类</span></div>
                    <div class="stat-cell val-yellow"><div class="data-value">2,450<span style="font-size:13px;margin-left:4px;">亿元</span></div><span class="data-label">年经济损失</span></div>
                    <div class="stat-cell val-green"><div class="data-value">892<span style="font-size:13px;margin-left:4px;">万公顷</span></div><span class="data-label">已防治面积</span></div>
                </div>
            </section>

            <!-- 概况 -->
            <section>
                <div class="section-header"><h2>我国林草生物灾害概况</h2></div>
                <div class="overview-text">
                    <p>我国是世界上林草生物灾害发生最严重的国家之一。据国家林草局统计，全国林草生物灾害年均发生面积超过 <strong>1,200 万公顷</strong>，造成的直接经济损失和生态服务价值损失合计超过 <strong>2,400 亿元/年</strong>。主要致灾因子包括松材线虫病、美国白蛾、杨树蛀干害虫、草原蝗虫等六大类 300 余种病虫害，其中 <strong>松材线虫病</strong> 自 1982 年传入以来已扩散至 18 个省市区，累计致死松树逾亿株，是我国目前危害最严重的林业有害生物。</p>
                    <p>气候变化（暖冬利于害虫越冬、极端降水触发蝗灾）、国际贸易（入侵物种随木材和苗木调运传入）、单一树种纯林面积过大（生态系统脆弱性高）是导致灾害频发的三大驱动因素。加强监测预警、推广综合防治（IPM）、提升基层林业工作者的病虫害识别与应急处置能力，是当前林草生物灾害防控的核心任务。</p>
                </div>
            </section>

            <!-- 风险等级摘要 -->
            <section>
                <div class="section-header"><h2>当前风险等级</h2></div>
                <div class="risk-row">
                    <div class="risk-card risk-high">
                        <span class="risk-icon"><i class="fa-solid fa-triangle-exclamation"></i></span>
                        <div><strong>高危</strong> — 松材线虫病、美国白蛾持续扩散，需立即采取防控措施</div>
                    </div>
                    <div class="risk-card risk-med">
                        <span class="risk-icon"><i class="fa-solid fa-circle-exclamation"></i></span>
                        <div><strong>中危</strong> — 草原蝗虫、落叶松毛虫基数偏高，建议加强监测</div>
                    </div>
                    <div class="risk-card risk-low">
                        <span class="risk-icon"><i class="fa-solid fa-circle-check"></i></span>
                        <div><strong>低危</strong> — 白粉病等常规病害在可控范围内，保持常规巡查即可</div>
                    </div>
                </div>
            </section>

            <!-- 主要害虫年发生面积 -->
            <section>
                <div class="section-header"><h2>2025 年主要害虫发生面积对比</h2></div>
                <div class="bar-chart">
                    <div class="bar-item">
                        <div class="bar-label">松材线虫病</div>
                        <div class="bar-track"><div class="bar-fill" style="width:92%;background:var(--label-red);">156</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                    <div class="bar-item">
                        <div class="bar-label">美国白蛾</div>
                        <div class="bar-track"><div class="bar-fill" style="width:78%;background:var(--label-yellow);">132</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                    <div class="bar-item">
                        <div class="bar-label">马尾松毛虫</div>
                        <div class="bar-track"><div class="bar-fill" style="width:55%;background:var(--label-yellow);">93</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                    <div class="bar-item">
                        <div class="bar-label">草原蝗虫</div>
                        <div class="bar-track"><div class="bar-fill" style="width:47%;background:var(--label-yellow);">80</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                    <div class="bar-item">
                        <div class="bar-label">光肩星天牛</div>
                        <div class="bar-track"><div class="bar-fill" style="width:35%;background:var(--label-blue);">60</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                    <div class="bar-item">
                        <div class="bar-label">杨扇舟蛾</div>
                        <div class="bar-track"><div class="bar-fill" style="width:28%;background:var(--label-blue);">48</div></div>
                        <span class="bar-unit">万公顷</span>
                    </div>
                </div>
            </section>

            <section>
                <div class="section-header"><h2>信息查询</h2></div>
                <div class="feature-cards">
                    <a href="#/pests" class="feature-card" @click.prevent="navigate('pests')">
                        <div class="card-icon pests"><i class="fa-solid fa-bug" style="font-size:20px;color:var(--label-red);"></i></div>
                        <h3>主要害虫图鉴</h3><p>涵盖松材线虫、松毛虫、美国白蛾等重大林业害虫的识别特征、危害状与分布区域。</p>
                    </a>
                    <a href="#/diseases" class="feature-card" @click.prevent="navigate('diseases')">
                        <div class="card-icon diseases"><i class="fa-solid fa-leaf" style="font-size:20px;color:var(--label-blue);"></i></div>
                        <h3>主要病害图鉴</h3><p>介绍松材线虫病、杨树溃疡病、松疱锈病等林木病害的病原特征、传播途径与识别要点。</p>
                    </a>
                    <a href="#/prevention" class="feature-card" @click.prevent="navigate('prevention')">
                        <div class="card-icon prevention"><i class="fa-solid fa-shield-halved" style="font-size:20px;color:var(--label-green);"></i></div>
                        <h3>防治技术措施</h3><p>介绍生物防治、化学防治及综合防治(IPM)技术体系，提供科学防控方案与实用操作指南。</p>
                    </a>
                </div>
            </section>
            <section>
                <div class="section-header"><h2>最新预警</h2><span class="meta-text" style="font-size:11px;">更新于 2026-06-18</span></div>
                <div class="alert-grid">
                    <div class="alert-card"><span class="alert-dot red"></span><div class="alert-info"><h4>松材线虫病扩散预警</h4><span class="alert-date">2026-06-15 · 浙江·安徽·江西</span><p>松材线虫病北扩趋势明显，新增疫区 12 个县级行政区。请加强松褐天牛诱捕监测，及时清理病死木。</p></div></div>
                    <div class="alert-card"><span class="alert-dot red"></span><div class="alert-info"><h4>美国白蛾第三代幼虫预警</h4><span class="alert-date">2026-06-12 · 华北·东北</span><p>预计 7 月上旬第三代幼虫进入孵化盛期，重点防治区域包括京津冀主要交通干线两侧绿化带。</p></div></div>
                    <div class="alert-card"><span class="alert-dot yellow"></span><div class="alert-info"><h4>草原蝗虫密度升高</h4><span class="alert-date">2026-06-10 · 内蒙古·新疆</span><p>部分草场蝗虫平均密度达 15 头/m²，接近防治指标。建议密切监测，适时开展生物防治。</p></div></div>
                    <div class="alert-card"><span class="alert-dot yellow"></span><div class="alert-info"><h4>杨树溃疡病发生趋势</h4><span class="alert-date">2026-06-08 · 黄淮海平原</span><p>春季低温多雨导致杨树溃疡病发病率较去年同期上升 23%，建议加强水肥管理提高树势。</p></div></div>
                    <div class="alert-card"><span class="alert-dot yellow"></span><div class="alert-info"><h4>落叶松毛虫越冬基数偏高</h4><span class="alert-date">2026-06-05 · 东北·内蒙古</span><p>大兴安岭及呼伦贝尔草原边缘落叶松林区越冬代虫口基数较常年偏高 35%，预计 7 月幼虫进入暴食期后将对林分造成较重危害。</p></div></div>
                    <div class="alert-card"><span class="alert-dot red"></span><div class="alert-info"><h4>杨扇舟蛾在华北多地暴发</h4><span class="alert-date">2026-06-02 · 华北·华东</span><p>河北中南部、山东西北部杨树人工林区杨扇舟蛾第 2 代幼虫已进入孵化盛期，部分林分叶片受害率达 60% 以上，需立即开展防治。</p></div></div>
                </div>
            </section>

            <!-- 行业动态 -->
            <section>
                <div class="section-header"><h2>行业动态</h2><span class="meta-text" style="font-size:11px;">INDUSTRY NEWS · 2026</span></div>
                <div class="news-list">
                    <div class="news-item">
                        <span class="news-date">2026-06</span>
                        <div class="news-body">
                            <h4>2026 年全国林草生物灾害防控工作要点发布</h4>
                            <p>国家林草局印发2026年工作要点，部署松材线虫病疫情防控五年攻坚收官、三北工程区林草有害生物防控、国家公园生态安全监测等七大重点任务，提出全国主要林业有害生物成灾率控制在 4‰ 以下的目标。</p>
                        </div>
                    </div>
                    <div class="news-item">
                        <span class="news-date">2026-05</span>
                        <div class="news-body">
                            <h4>FORSAID 项目发布 AI 害虫自动识别技术演示</h4>
                            <p>欧盟 FORSAID 项目发布 Entomoscope（AI 显微成像自动鉴定系统）和智能诱捕器技术演示视频，该系统可自动识别光肩星天牛、白蜡窄吉丁等检疫性蛀干害虫，准确率超过 92%。</p>
                        </div>
                    </div>
                    <div class="news-item">
                        <span class="news-date">2026-04</span>
                        <div class="news-body">
                            <h4>EPPO 举办国际 Agrilus 蛀干害虫防控学术研讨会</h4>
                            <p>欧洲及地中海植物保护组织（EPPO）在维也纳联合 FAO 召开专题研讨会，聚焦 Agrilus 属蛀干害虫（白蜡窄吉丁、栗色天牛等）的全球扩散风险、生物防治策略及跨境检疫协作机制。</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 防治案例 -->
            <section>
                <div class="section-header"><h2>防治成效案例</h2></div>
                <div class="case-grid">
                    <div class="case-card case-featured">
                        <span class="case-year">2019–2025</span>
                        <h3><i class="fa-solid fa-tree"></i>&ensp;松材线虫病五年攻坚行动</h3>
                        <p>国家林草局自 2019 年启动松材线虫病五年攻坚行动，在 18 个疫区省推行"清病死木+诱捕天牛+树干注射+检疫封锁"的综合防控体系。至 2025 年底，全国疫区数量较峰值减少 22%，松材线虫病年发生面积下降 18%，黄山、泰山、张家界等重点风景名胜区成功遏制疫情扩散。累计清理病死松树超 2,000 万株，直接减少经济损失逾 800 亿元。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2022–2026</span>
                        <h3><i class="fa-solid fa-bug-slash"></i>&ensp;美国白蛾京津冀联防联控</h3>
                        <p>京津冀三地建立跨区域联防联控机制，统一监测标准、同步防治时机、共享防治资源。推广释放周氏啮小蜂（美国白蛾专性寄生蜂）每年 50 亿头，配合性信息素诱捕和低毒生物制剂应急防治，2023–2026 年连续四年未出现大面积暴发成灾，示范区有虫株率从 12% 降至 2% 以下。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2020–2025</span>
                        <h3><i class="fa-solid fa-wind"></i>&ensp;内蒙古草原飞蝗绿色防控</h3>
                        <p>在内蒙古锡林郭勒和呼伦贝尔草原蝗区，运用卫星遥感+无人机航拍+地面巡查的三级监测体系精准定位蝗蝻聚集区，优先使用绿僵菌、白僵菌等生物制剂在蝗蝻 3 龄前集中防治。五年间累计防控面积超 300 万公顷，减少化学农药使用量 1,200 吨，草原蝗灾年均成灾面积较 2015–2019 年下降 41%。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2005–2025</span>
                        <h3><i class="fa-solid fa-mountain-sun"></i>&ensp;三北防护林光肩星天牛综合治理</h3>
                        <p>三北防护林区曾是光肩星天牛的重灾区，宁夏、甘肃等地杨树受害率一度高达 60%。通过"伐除严重受害木+树干注药（吡虫啉）+释放花绒寄甲+改植抗性树种（新疆杨、河北杨）"的四位一体治理方案，历时十五年使核心疫区有虫株率从 58% 降至 3% 以下，挽回防护林生态服务价值超 500 亿元，成为全球最大规模蛀干害虫成功治理范例。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2017–2025</span>
                        <h3><i class="fa-solid fa-leaf"></i>&ensp;南方五省松毛虫生物防治工程</h3>
                        <p>在湖南、江西、福建、广东、广西五省马尾松主产区，全面推广"白僵菌粉炮+赤眼蜂卡+频振式杀虫灯"的以菌治虫和以虫治虫技术体系，配合林分改造（补植木荷、火力楠等阔叶树）降低松毛虫暴发频次。八年累计释放赤眼蜂卡超 8 亿片、施用白僵菌粉 12 万吨，松毛虫年均发生面积较工程实施前下降 56%，化学农药使用量减少 70% 以上。</p>
                    </div>
                </div>
            </section>
        </main>

        <!-- ========== 图鉴（害虫/病害共用模板）========== -->
        <main class="page-container" v-if="currentPage === 'pests' || currentPage === 'diseases'">
            <div class="page-banner">
                <h1>主要林草{{ currentPage === 'pests' ? '害虫' : '病害' }}图鉴</h1>
                <p class="banner-subtitle">SPECIMEN CATALOG · {{ currentPage === 'pests' ? 'INSECT PESTS' : 'PLANT DISEASES' }} · 12 ENTRIES</p>
            </div>
            <p class="page-intro" v-if="currentPage === 'pests'">我国年均林草害虫发生面积逾 800 万公顷，其中松材线虫、美国白蛾等重大害虫已对森林生态安全和林区经济构成严重威胁。本图鉴收录 6 种代表性林草害虫，涵盖食叶害虫、蛀干害虫、检疫性害虫和草原害虫四大类别，提供识别特征、危害状、分布区域及防治建议等关键信息。点击卡片可查看详细资料。</p>
            <p class="page-intro" v-if="currentPage === 'diseases'">林木病害每年造成经济损失占林草生物灾害总损失的 40% 以上。病原菌通过气流、雨水、昆虫和人为调运等多种途径传播扩散，部分病害（如松材线虫病）可在数周内致死成年大树。本图鉴收录 6 种代表性林草病害，涵盖枯萎病、溃疡病、锈病、叶斑病和针叶病等主要病害类型，帮助基层林业工作者快速识别和准确诊断。</p>
            <div class="catalog-stats" v-if="currentPage === 'pests'">
                <div class="cstat"><span class="cstat-num">12</span><span class="cstat-lbl">收录种类</span></div>
                <div class="cstat"><span class="cstat-num">4</span><span class="cstat-lbl">危害类别</span></div>
                <div class="cstat"><span class="cstat-num">20+</span><span class="cstat-lbl">覆盖省份</span></div>
                <div class="cstat"><span class="cstat-num">800万</span><span class="cstat-lbl">年危害公顷</span></div>
            </div>
            <div class="catalog-stats" v-if="currentPage === 'diseases'">
                <div class="cstat"><span class="cstat-num">12</span><span class="cstat-lbl">收录种类</span></div>
                <div class="cstat"><span class="cstat-num">5</span><span class="cstat-lbl">病害类型</span></div>
                <div class="cstat"><span class="cstat-num">40%</span><span class="cstat-lbl">占总损失比</span></div>
                <div class="cstat"><span class="cstat-num">20+</span><span class="cstat-lbl">覆盖省份</span></div>
            </div>
            <div class="catalog-grid">
                <div class="specimen-card clickable"
                     v-for="item in (currentPage === 'pests' ? pestList : diseaseList)" :key="item.id"
                     @click="navigate(currentPage + '/' + item.id)">
                    <span class="danger-badge" :class="'level-' + item.dangerLevel">{{ item.dangerLabel }}</span>
                    <div class="specimen-illustration">
                        <img :src="'images/' + item.img" :alt="item.name" loading="lazy" style="width:100%;height:100%;object-fit:contain;" />
                    </div>
                    <div class="specimen-body">
                        <div class="specimen-title">{{ item.name }}</div>
                        <span class="specimen-scientific">{{ item.scientific }}</span>
                        <div class="specimen-metrics">
                            <div class="specimen-metric" v-for="m in item.metrics" :key="m.label">
                                <span class="metric-label">{{ m.label }}</span>
                                <span class="metric-value">{{ m.value }}</span>
                            </div>
                        </div>
                        <p class="specimen-desc">{{ item.desc }}</p>
                    </div>
                </div>
            </div>
            <!-- 季节活动日历 -->
            <section class="season-calendar">
                <div class="section-header"><h2>{{ currentPage === 'pests' ? '害虫' : '病害' }}季节活动日历</h2></div>
                <div class="cal-table-wrap">
                    <table class="cal-table">
                        <thead><tr><th></th><th v-for="m in ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']" :key="m">{{ m }}</th></tr></thead>
                        <tbody>
                            <tr v-for="row in (currentPage === 'pests' ? pestSeason : diseaseSeason)" :key="row.name">
                                <td class="cal-name">{{ row.name }}</td>
                                <td v-for="(s,i) in row.months" :key="i" :class="'cal-cell cal-' + s"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="cal-legend">█ 高发期 &ensp;▓ 偶见 &ensp;░ 不活跃</div>
            </section>
            <!-- 术语表 -->
            <section>
                <div class="section-header"><h2>常用术语</h2></div>
                <div class="glossary">
                    <div class="gloss-item"><span class="gloss-term">经济阈值</span><span class="gloss-def">害虫种群密度达到需采取防治措施以避免经济损失的临界值。低于阈值时不建议用药，以保护天敌和减少农药残留。</span></div>
                    <div class="gloss-item"><span class="gloss-term">天敌昆虫</span><span class="gloss-def">以害虫为食或寄生的昆虫，如赤眼蜂（寄生松毛虫卵）、周氏啮小蜂（寄生美国白蛾蛹）、瓢虫（捕食蚜虫）等，是生物防治的核心力量。</span></div>
                    <div class="gloss-item"><span class="gloss-term">转主寄生</span><span class="gloss-def">某些锈菌需要两种不同寄主植物才能完成完整生活史的现象。如松疱锈病需松树和茶藨子，松瘤锈病需松树和栎类。</span></div>
                    <div class="gloss-item"><span class="gloss-term">有效积温</span><span class="gloss-def">昆虫完成某一发育阶段所需的高于发育起点温度的热量总和（单位：度·日）。用于预测害虫发生期和世代数。</span></div>
                    <div class="gloss-item"><span class="gloss-term">无公害防治</span><span class="gloss-def">不使用化学合成农药，或使用生物制剂、信息素、天敌等对环境和非靶标生物安全的防治方法。我国目标无公害防治率达90%以上。</span></div>
                </div>
            </section>
        </main>

        <!-- ========== 防治措施 ========== -->
        <main class="page-container" v-if="currentPage === 'prevention'">
            <div class="page-banner"><h1>林草病虫害防治措施</h1><p class="banner-subtitle">CONTROL METHODS · BIO / CHEM / IPM</p></div>
            <p class="page-intro">我国林草病虫害防治坚持"预防为主、科学防控、依法治理、促进健康"的方针。生物防治环境友好但见效较慢，化学防治速效但需严格控制用量和施药时机，综合防治（IPM）将监测预警、多种防治手段和效果评估有机结合，是国际公认的最优实践。本页汇总三类防治技术的核心方法，供基层林业工作者参考选用。</p>
            <div class="tab-bar">
                <button class="tab-btn" :class="{ active: activeTab === 'bio' }" @click="activeTab = 'bio'" aria-label="生物防治方法">生物防治</button>
                <button class="tab-btn" :class="{ active: activeTab === 'chem' }" @click="activeTab = 'chem'" aria-label="化学防治方法">化学防治</button>
                <button class="tab-btn" :class="{ active: activeTab === 'ipm' }" @click="activeTab = 'ipm'" aria-label="综合防治IPM">综合防治（IPM）</button>
                <button class="tab-btn" :class="{ active: activeTab === 'monitor' }" @click="activeTab = 'monitor'" aria-label="监测预警技术">监测预警</button>
                <button class="tab-btn" :class="{ active: activeTab === 'physical' }" @click="activeTab = 'physical'" aria-label="物理防治方法">物理防治</button>
                <button class="tab-btn" :class="{ active: activeTab === 'silviculture' }" @click="activeTab = 'silviculture'" aria-label="营林措施">营林措施</button>
            </div>
            <div class="tab-panel" :class="{ active: activeTab === 'bio' }" v-show="activeTab === 'bio'">
                <div class="method-grid">
                    <div class="method-card" v-for="m in preventionData.bio" :key="m.title">
                        <div class="method-icon bio"><i class="fa-solid fa-seedling" style="font-size:18px;color:var(--label-green);"></i></div>
                        <h3>{{ m.title }}</h3><p>{{ m.desc }}</p>
                    </div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">赤眼蜂</span><span class="gloss-def">寄生松毛虫、玉米螟等鳞翅目害虫卵，是我国应用最广的天敌昆虫，每亩释放1–2万头，寄生率可达70%–90%。</span></div>
                    <div class="gloss-item"><span class="gloss-term">周氏啮小蜂</span><span class="gloss-def">美国白蛾专性寄生蜂，每头雌蜂在寄主蛹内产卵百余粒，寄生率可达80%以上。已在全国美国白蛾疫区大规模推广应用。</span></div>
                    <div class="gloss-item"><span class="gloss-term">花绒寄甲</span><span class="gloss-def">寄生光肩星天牛、松褐天牛等天牛幼虫和蛹，成虫主动搜索蛀道内的寄主。每亩释放30–50头成虫即可建立稳定种群。</span></div>
                    <div class="gloss-item"><span class="gloss-term">绿僵菌</span><span class="gloss-def">昆虫病原真菌，孢子附着蝗虫体壁萌发侵入，3–7天致死。专一性强，不伤天敌，是草原蝗灾绿色防控的核心生物制剂。</span></div>
                </div>
            </div>
            <div class="tab-panel" :class="{ active: activeTab === 'chem' }" v-show="activeTab === 'chem'">
                <div class="method-grid">
                    <div class="method-card" v-for="m in preventionData.chem" :key="m.title">
                        <div class="method-icon chem"><i class="fa-solid fa-flask" style="font-size:18px;color:var(--label-yellow);"></i></div>
                        <h3>{{ m.title }}</h3><p>{{ m.desc }}</p>
                    </div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">Bt 制剂</span><span class="gloss-def"><strong>苏云金芽孢杆菌</strong>——微生物杀虫剂，幼虫食入后肠壁穿孔致死。对鳞翅目幼虫高效，对天敌和人畜安全。3龄前施用效果最佳，避免强光和高温时段喷洒。</span></div>
                    <div class="gloss-item"><span class="gloss-term">灭幼脲</span><span class="gloss-def"><strong>昆虫生长调节剂</strong>——抑制几丁质合成，幼虫蜕皮受阻致死。对食叶害虫高效低毒，残效期长，但对家蚕高毒，桑园周边禁用。</span></div>
                    <div class="gloss-item"><span class="gloss-term">噻虫啉</span><span class="gloss-def"><strong>新烟碱类</strong>——胃毒+触杀，对天牛、小蠹等蛀干害虫成虫高效。微胶囊悬浮剂持效期可达30天，树干喷雾或注药使用。对蜜蜂高毒，花期禁用。</span></div>
                    <div class="gloss-item"><span class="gloss-term">阿维菌素</span><span class="gloss-def"><strong>大环内酯类</strong>——胃毒+触杀，对螨类和食叶害虫高效。树干注射用于松材线虫病预防（杀线虫+抑天牛），持效期2–3年。对水生生物高毒，远离水源施用。</span></div>
                    <div class="gloss-item"><span class="gloss-term">安全间隔期</span><span class="gloss-def">最后一次施药到采收或放牧的天数。Bt 制剂为0天（可采前施用），菊酯类7–14天，有机磷类14–21天。严格执行间隔期是保障林产品和生态环境安全的关键措施。</span></div>
                </div>
            </div>
            <div class="tab-panel" :class="{ active: activeTab === 'ipm' }" v-show="activeTab === 'ipm'">
                <div class="method-grid">
                    <div class="method-card" v-for="m in preventionData.ipm" :key="m.title">
                        <div class="method-icon ipm"><i class="fa-solid fa-arrows-spin" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>{{ m.title }}</h3><p>{{ m.desc }}</p>
                    </div>
                </div>
                <div class="ipm-steps">
                    <div class="ipm-step"><span class="step-num">01</span><h4>监测预警</h4><p>利用遥感、无人机和物联网传感器实时采集林间环境与虫情数据，建立固定监测点和移动巡查结合的监测网络。</p></div>
                    <div class="ipm-step"><span class="step-num">02</span><h4>防治决策</h4><p>基于经济阈值模型，综合虫口密度、天敌数量、气象条件和林分状况，制定最优防治方案，避免盲目用药。</p></div>
                    <div class="ipm-step"><span class="step-num">03</span><h4>效果评估</h4><p>防治后定期调查防治效果，统计虫口减退率和天敌恢复情况。将评估结果反馈至下一轮防治决策，实现持续改进。</p></div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">预防为主</span><span class="gloss-def">IPM 的核心理念——通过选用抗性品种、合理栽培、清洁田园等预防措施，降低害虫发生可能性，从源头减少对防治手段的依赖。</span></div>
                    <div class="gloss-item"><span class="gloss-term">多手段协同</span><span class="gloss-def">生物防治（天敌+微生物）、物理防治（灯光+粘虫板）、化学防治（精准用药）有机组合，互补增效，避免相互干扰（如广谱农药误杀天敌）。</span></div>
                    <div class="gloss-item"><span class="gloss-term">精准用药</span><span class="gloss-def">仅虫口超阈值且其他手段不足时使用农药。选靶标高效、非靶标安全的选择性药剂，精准施药（时间+部位+剂量），轮换机理防抗药性。</span></div>
                </div>
            </div>

            <!-- 监测预警 -->
            <div class="tab-panel" :class="{ active: activeTab === 'monitor' }" v-show="activeTab === 'monitor'">
                <div class="method-grid">
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-satellite-dish" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>遥感监测</h3>
                        <p>利用卫星遥感（Landsat、Sentinel-2）和无人机多光谱航拍获取大面积林区植被指数（NDVI），通过对比历史影像识别因病虫害导致的植被异常区域。适用于大尺度（>100km²）的早期发现和宏观态势评估，单次可覆盖数万公顷。</p>
                    </div>
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-tower-cell" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>物联网传感器</h3>
                        <p>在林间部署自动气象站和虫情测报灯，实时采集温度、湿度、降雨量等环境数据，配合性信息素诱捕器自动计数害虫捕获量。数据通过 4G/5G 或 LoRa 无线传输至云平台，实现 24/7 无人值守连续监测，适用于重点生态区和疫区的高频巡查。</p>
                    </div>
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-person-hiking" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>地面巡查</h3>
                        <p>护林员和基层林业站工作人员按照固定路线（样线法）定期巡查，在每个样点记录虫口密度、危害程度和林分健康状况。地面巡查是遥感监测的重要验证手段——遥感发现异常后需人工实地核实具体害虫种类和危害程度。每年 4–10 月为主要巡查期。</p>
                    </div>
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-chart-line" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>预测模型</h3>
                        <p>基于历史虫情数据、气象资料和害虫发育积温模型，建立害虫种群动态预测模型。例如利用有效积温法推算害虫各虫态的发育进度和发生世代数，结合中期天气预报预测未来 2–4 周的虫情趋势，为防治决策提供科学依据。</p>
                    </div>
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-helicopter" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>无人机巡查</h3>
                        <p>搭载多光谱相机和AI识别模块的无人机可对重点林区进行低空（50–120m）精细化巡查。单架次覆盖面积100–300亩，分辨率可达厘米级——可识别单株树木的冠层变色和早期枯黄。相较于卫星遥感，无人机巡查不受云层遮挡影响，可灵活安排在虫情监测的关键窗口期（如成虫羽化高峰期前后）执行密集巡查任务。</p>
                    </div>
                    <div class="method-card">
                        <div class="method-icon ipm"><i class="fa-solid fa-cloud" style="font-size:18px;color:var(--label-blue);"></i></div>
                        <h3>大数据预警平台</h3>
                        <p>整合气象数据（温湿度和降水）、历史虫情数据库、实时诱捕器计数和遥感影像等多源数据，利用机器学习和深度学习算法建立虫情预测模型。国家级林草生物灾害监测预警平台已实现全国尺度的主要害虫发生趋势预测，预测准确率达75%–85%，为省、市、县三级防治决策提供信息支撑。</p>
                    </div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">NDVI</span><span class="gloss-def"><strong>归一化植被指数</strong>——通过卫星遥感影像的近红外和红光波段反射率计算，反映植被健康状况。健康植被 NDVI 值 0.6–0.9，受害后降至 0.2–0.5，是遥感监测的核心指标。</span></div>
                    <div class="gloss-item"><span class="gloss-term">性信息素诱捕</span><span class="gloss-def">利用人工合成的雌虫性信息素引诱雄虫至诱捕器，用于种群动态监测和大量诱杀。专一性强（仅对目标种有效），不伤害天敌。每公顷1–3个诱捕器即可有效监测。</span></div>
                    <div class="gloss-item"><span class="gloss-term">发育起点温度</span><span class="gloss-def">昆虫开始生长发育所需的最低温度（如松褐天牛为 12°C）。当日均温高于起点温度时，超出部分累加即为有效积温，用于推算害虫各虫态的出现时间。</span></div>
                </div>
            </div>

            <!-- 物理防治 -->
            <div class="tab-panel" :class="{ active: activeTab === 'physical' }" v-show="activeTab === 'physical'">
                <div class="method-grid">
                    <div class="method-card" v-for="m in preventionData.physical" :key="m.title">
                        <div class="method-icon physical"><i class="fa-solid fa-bolt" style="font-size:18px;color:var(--label-yellow);"></i></div>
                        <h3>{{ m.title }}</h3><p>{{ m.desc }}</p>
                    </div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">频振式杀虫灯</span><span class="gloss-def"><strong>物理诱杀设备</strong>——利用特定波段（320–400nm近紫外光）吸引趋光性害虫成虫，配合高压电网击杀。单灯有效控制面积2–3公顷，对松毛虫、金龟子、天牛等大型鞘翅目和鳞翅目害虫效果显著。开灯时段应避开天敌活动高峰（22:00后），以保护寄生蜂等有益昆虫。</span></div>
                    <div class="gloss-item"><span class="gloss-term">粘虫胶带</span><span class="gloss-def"><strong>物理阻隔材料</strong>——缠绕于树干形成环状阻隔屏障，阻止越冬幼虫上树或下树。无毒无味、耐雨水冲刷，单次使用有效期3–6个月。适用于松毛虫、春尺蠖、枣尺蠖等具有上下树习性的害虫，防治效果可达85%–95%。</span></div>
                    <div class="gloss-item"><span class="gloss-term">ISPM 15</span><span class="gloss-def"><strong>国际植物检疫措施标准第15号</strong>——规定国际贸易中木质包装材料必须经热处理（56°C×30min）或溴甲烷熏蒸处理并加盖IPPC标识。我国2005年起全面实施，是防止外来林业有害生物跨境传播的关键检疫措施。</span></div>
                </div>
            </div>

            <!-- 营林措施 -->
            <div class="tab-panel" :class="{ active: activeTab === 'silviculture' }" v-show="activeTab === 'silviculture'">
                <div class="method-grid">
                    <div class="method-card" v-for="m in preventionData.silviculture" :key="m.title">
                        <div class="method-icon silviculture"><i class="fa-solid fa-tree" style="font-size:18px;color:var(--label-green);"></i></div>
                        <h3>{{ m.title }}</h3><p>{{ m.desc }}</p>
                    </div>
                </div>
                <div class="glossary" style="margin-top:16px;">
                    <div class="gloss-item"><span class="gloss-term">郁闭度</span><span class="gloss-def"><strong>林分密度的核心指标</strong>——林冠垂直投影面积占林地面积的比值（0.1–1.0）。松毛虫、舞毒蛾等喜光性害虫在郁闭度<0.5的稀疏林分中更易暴发；而湿度过高的密林（>0.9）利于病原真菌孢子萌发。合理间伐使郁闭度控制在0.6–0.7，可同时抑制虫害和病害发生。</span></div>
                    <div class="gloss-item"><span class="gloss-term">针阔混交</span><span class="gloss-def"><strong>最优的林分配置模式</strong>——将针叶树（松、杉、柏）与阔叶树（栎、桦、杨）按3:7至5:5的比例混交。乔木层树种多样性每增加1倍，捕食性天敌（蜘蛛、步甲、瓢虫）种类数增加40%–60%，害虫种群的年际波动幅度降低50%以上。</span></div>
                    <div class="gloss-item"><span class="gloss-term">卫生伐</span><span class="gloss-def"><strong>清除侵染源的关键营林作业</strong>——优先伐除病虫木、枯立木、风倒木和濒死木，将伐除物集中粉碎或焚烧。松材线虫病疫区严格遵守「即死即清」原则，病死木砍伐后伐桩高度<5cm并覆膜或施药密封，防止媒介天牛从伐桩羽化飞出。</span></div>
                </div>
            </div>

            <!-- FAQ -->
            <div class="faq-section">
                <h3><i class="fa-solid fa-circle-question"></i>&ensp;常见问题</h3>
                <details class="faq-item"><summary>什么时候应该优先选择生物防治？</summary><div class="faq-body"><p>在虫口密度较低、尚未达到经济阈值的初发阶段，以及在靠近水源地、居民区、养蜂场等对环境敏感的区域内，应优先采用生物防治手段（天敌释放、微生物制剂、信息素诱捕）。生物防治不污染环境、对非靶标生物安全，适合作为预防性和低强度治理的首选方案。</p></div></details>
                <details class="faq-item"><summary>化学防治需要注意什么？</summary><div class="faq-body"><p>① 严格在虫口超过经济阈值时才使用；② 优先选用高效低毒、低残留的选择性农药，避开天敌活动高峰期施药；③ 同一类农药不要连续使用超过两个世代，轮换不同作用机理的药剂以延缓抗药性产生；④ 施药人员应穿戴防护装备，遵守安全间隔期（最后一次施药到采收/放牧的天数）。</p></div></details>
                <details class="faq-item"><summary>IPM 与传统防治有什么区别？</summary><div class="faq-body"><p>传统防治以「见虫就打药」为主，容易导致农药滥用、天敌消亡和害虫抗药性。IPM（综合防治）强调整合多种手段——监测预警先行、生物防治优先、化学防治精准、营林措施兜底——以最小的环境代价和经济成本实现可持续的害虫种群控制。IPM 不追求100%消灭害虫，而是将害虫数量控制在经济允许水平以下。</p></div></details>
                <details class="faq-item"><summary>普通公众如何参与林草病虫害监测？</summary><div class="faq-body"><p>如果您在林区、公园或社区绿地发现异常虫情（如大面积树叶被吃光、树干出现大量蛀孔、树木成片枯死等），请通过本网站「上报虫情」页面提交发现地点、害虫外观描述和现场照片。您的一条上报信息可能帮助林业部门提早数周发现新的入侵或暴发，为及时防控争取关键时间窗口。</p></div></details>
            </div>

            <!-- 防治资源（折叠） -->
            <details class="faq-item faq-section">
                <summary><i class="fa-solid fa-calendar-days"></i>&ensp;防治作业时机日历</summary>
            <div class="faq-body"><section class="season-calendar">
                <div class="cal-table-wrap">
                    <table class="cal-table">
                        <thead><tr><th></th><th v-for="m in ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']" :key="m">{{ m }}</th></tr></thead>
                        <tbody>
                            <tr v-for="row in controlCalendar" :key="row.name">
                                <td class="cal-name">{{ row.name }}</td>
                                <td v-for="(s,i) in row.months" :key="i" :class="'cal-cell cal-' + s"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="cal-legend">● 最佳窗口 &ensp;◐ 适用期 &ensp;— 不适用</div>
            </section>
            </div></details>

            <details class="faq-item">
                <summary><i class="fa-solid fa-chart-pie"></i>&ensp;全国防治成效速览</summary>
            <div class="faq-body"><section class="season-calendar">
                <div class="case-grid" style="margin-bottom:12px;">
                    <div class="case-card case-featured">
                        <span class="case-year">2021–2024</span>
                        <h3><i class="fa-solid fa-chart-pie"></i>&ensp;全国有害生物发生面积持续下降</h3>
                        <p>2024 年全国主要林业有害生物发生面积 <strong>1.54 亿亩</strong>，同比下降 <strong>5.81%</strong>。松材线虫病发生面积 <strong>1583 万亩</strong>（↓13.66%），病死松树 <strong>571.68 万株</strong>（↓24.77%），连续三年实现县级疫区数、乡级疫点数、发生面积和病死树数量"四下降"，提前完成"十四五"总体目标。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2018–2024</span>
                        <h3><i class="fa-solid fa-arrow-trend-down"></i>&ensp;美国白蛾七年连降</h3>
                        <p>2024 年发生面积 <strong>857.63 万亩</strong>（↓8.06%），其中轻度发生占比 <strong>99.41%</strong>。连续 7 年发生面积下降，连续 2 年未新增县级疫区，疫情扩散势头得到有效遏制。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2024</span>
                        <h3><i class="fa-solid fa-handshake"></i>&ensp;京津冀联防联治 2300 万亩次</h3>
                        <p>三地对 1304 万亩松林开展松材线虫病普查，抽样检测 6850+ 份样品。累计完成美国白蛾等重大有害生物防治 <strong>1888 万亩次</strong>，区域内松材线虫病保持零发生。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2025.03</span>
                        <h3><i class="fa-solid fa-check-double"></i>&ensp;河南省拔除 12 个疫区</h3>
                        <p>国家林草局批复撤销洛阳栾川县、信阳罗山县和光山县 3 个松材线虫病疫区，以及开封新区、信阳浉河区等 9 个美国白蛾疫区，实现两种重大有害生物的疫区数量双下降。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">2024</span>
                        <h3><i class="fa-solid fa-microscope"></i>&ensp;绿色防治技术推广覆盖率达 92%</h3>
                        <p>全国主要林业有害生物无公害防治率突破 <strong>92%</strong>，较 2015 年的 65% 提升 27 个百分点。天敌昆虫规模化繁育年产能超 <strong>200 亿头</strong>，白僵菌、绿僵菌等微生物制剂年产量超 <strong>5 万吨</strong>，赤眼蜂防治玉米螟技术推广至全国 28 个省份，年应用面积超过 600 万公顷。</p>
                    </div>
                </div>
                <div class="cal-legend">数据来源：国家林草局防控中心 2024 年度统计</div>
            </section>
            </div></details>

            <details class="faq-item">
                <summary><i class="fa-solid fa-scale-balanced"></i>&ensp;相关法规与标准</summary>
            <div class="faq-body"><section class="season-calendar">
                <div class="case-grid" style="margin-bottom:0;">
                    <div class="case-card">
                        <span class="case-year">国务院令</span>
                        <h3><i class="fa-solid fa-scale-balanced"></i>&ensp;森林病虫害防治条例</h3>
                        <p>1989年颁布施行，确立「预防为主、综合治理」方针，明确各级政府及林业主管部门的防治责任，规定疫情报告、检疫封锁和除治义务。是我国森林病虫害防治的纲领性行政法规。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">国家林草局</span>
                        <h3><i class="fa-solid fa-file-shield"></i>&ensp;松材线虫病疫区和疫木管理办法</h3>
                        <p>规范松材线虫病疫区划定、疫木采伐、运输和加工利用的全链条管理。疫木未经除害处理严禁调出疫区，对违法违规调运疫木行为实施行政处罚乃至追究刑事责任。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">国家标准</span>
                        <h3><i class="fa-solid fa-clipboard-check"></i>&ensp;GB/T 23476-2009 松材线虫病检疫技术规程</h3>
                        <p>规定了松材线虫病的检疫检验方法——包括贝尔曼漏斗法分离线虫、形态学鉴定和分子检测（PCR），适用于进出境和国内调运松木及制品的检疫检验。</p>
                    </div>
                    <div class="case-card">
                        <span class="case-year">国家林草局</span>
                        <h3><i class="fa-solid fa-bullseye"></i>&ensp;全国林草有害生物防治规划（2021–2025）</h3>
                        <p>提出到2025年将主要林业有害生物成灾率控制在4‰以下、无公害防治率达90%以上的目标。部署了监测预警体系升级、检疫执法能力强化和绿色防治技术推广三大重点任务。</p>
                    </div>
                </div>
            </section>
            </div></details>
        </main>

        <!-- ========== 登录注册 ========== -->
        <main class="page-container" v-if="currentPage === 'login'">
            <div class="page-banner"><h1>用户登录 / 注册</h1><p class="banner-subtitle">AUTHENTICATION · CAPTCHA VERIFICATION</p></div>
            <!-- 已登录状态 -->
            <div v-if="loggedInUser" class="login-layout">
                <div class="form-panel" style="text-align:center;">
                    <div style="font-size:48px;color:var(--label-green);margin-bottom:16px;"><i class="fa-solid fa-circle-check"></i></div>
                    <h2 style="border:none;margin-bottom:8px;">{{ loggedInUser.username }}，您已登录</h2>
                    <p style="color:var(--ink-soft);margin-bottom:20px;" v-if="loggedInUser.studentId">学号：{{ loggedInUser.studentId }}</p>
                    <a href="#/report" class="btn-submit" style="display:inline-block;width:auto;padding:12px 32px;text-decoration:none;" @click.prevent="navigate('report')">前往上报虫情</a>
                    <p style="margin-top:16px;"><a href="#" @click.prevent="logout" style="color:var(--label-red);font-size:12px;">退出登录</a></p>
                </div>
            </div>
            <!-- 未登录 -->
            <div v-else class="login-layout">
                <div class="form-panel">
                    <div class="form-toggle">
                        <button :class="{ active: loginMode === 'login' }" @click="switchLoginMode('login')">登录</button>
                        <button :class="{ active: loginMode === 'register' }" @click="switchLoginMode('register')">注册</button>
                    </div>
                    <form v-show="loginMode === 'login'" @submit.prevent="handleLogin">
                        <div class="form-group"><label>用户名</label><input type="text" v-model="loginForm.username" placeholder="请输入用户名" required /></div>
                        <div class="form-group"><label>密码</label><input type="password" v-model="loginForm.password" placeholder="请输入密码" required /></div>
                        <div class="captcha-row">
                            <div class="form-group"><label>验证码</label><input type="text" v-model="loginForm.captcha" placeholder="请输入验证码" maxlength="4" style="text-transform:uppercase;" /></div>
                            <div class="captcha-canvas-wrap">
                                <canvas ref="captchaCanvas" width="100" height="38" @click="refreshCaptcha" title="点击刷新验证码"></canvas>
                                <button type="button" class="captcha-refresh" @click="refreshCaptcha" title="刷新验证码">↻</button>
                            </div>
                        </div>
                        <p class="form-error">{{ loginError }}</p>
                        <button type="submit" class="btn-submit">登 录</button>
                    </form>
                    <form v-show="loginMode === 'register'" @submit.prevent="handleRegister">
                        <div class="form-group"><label>用户名</label><input type="text" v-model="regForm.username" placeholder="请输入用户名" required /></div>
                        <div class="form-group"><label>学号/工号</label><input type="text" v-model="regForm.studentId" placeholder="请输入学号或工号" /></div>
                        <div class="form-group"><label>密码</label><input type="password" v-model="regForm.password" placeholder="请输入密码（6位以上）" required /></div>
                        <div class="form-group"><label>确认密码</label><input type="password" v-model="regForm.confirmPassword" placeholder="请再次输入密码" required /></div>
                        <div class="captcha-row">
                            <div class="form-group"><label>验证码</label><input type="text" v-model="regForm.captcha" placeholder="请输入验证码" maxlength="4" style="text-transform:uppercase;" /></div>
                            <div class="captcha-canvas-wrap">
                                <canvas ref="captchaCanvasReg" width="100" height="38" @click="refreshCaptchaReg" title="点击刷新验证码"></canvas>
                                <button type="button" class="captcha-refresh" @click="refreshCaptchaReg" title="刷新验证码">↻</button>
                            </div>
                        </div>
                        <p class="form-error">{{ regError }}</p>
                        <button type="submit" class="btn-submit">注 册</button>
                    </form>
                    <p style="margin-top:20px;text-align:center;font-size:12px;color:var(--pipette-tip);">
                        {{ loginMode === 'login' ? '没有账号？' : '已有账号？' }}
                        <a href="#" @click.prevent="switchLoginMode(loginMode === 'login' ? 'register' : 'login')" style="color:var(--label-blue);text-decoration:underline;">{{ loginMode === 'login' ? '立即注册' : '立即登录' }}</a>
                    </p>
                </div>
                <div class="info-panel">
                    <h3>平台使用须知</h3>
                    <p>本平台为林草病虫害监测与防治信息平台，面向林业工作者、科研人员和相关管理人员开放。</p>
                    <p>注册账号后可使用以下功能：病虫害数据查询与检索、监测预警信息订阅、防治技术方案下载、在线鉴定辅助工具、虫情上报与追踪。</p>
                    <div class="info-illustration">
                        <i class="fa-solid fa-shield-halved" style="font-size:64px;color:var(--label-blue);opacity:0.5;"></i>
                    </div>
                    <p style="font-size:11px;color:var(--pipette-tip);">数据存储于浏览器本地<br>北京林业大学 · 计算机24-1 · 黄泽升</p>
                </div>
            </div>
        </main>

        <!-- ========== 上报虫情 ========== -->
        <main class="page-container" v-if="currentPage === 'report'">
            <div class="page-banner"><h1>虫情上报</h1><p class="banner-subtitle">PEST REPORTING · COMMUNITY MONITORING</p></div>
            <p class="page-intro">群防群治是林草病虫害防控的基石。基层护林员、林业站工作人员和广大林农是病虫害监测网络的"第一道防线"——您在田间地头、林区巡查中发现的可疑虫情，经上报核实后将成为全国林草生物灾害预警体系的重要数据来源。请尽可能详细填写发现地点、害虫种类和危害程度，并可上传现场照片辅助鉴定。</p>
            <div v-if="loggedInUser" class="report-stats">
                <div class="rstat"><span class="rstat-num">{{ reportList.length }}</span><span class="rstat-lbl">累计上报</span></div>
                <div class="rstat"><span class="rstat-num">{{ [...new Set(reportList.map(function(r){return r.location}))].length }}</span><span class="rstat-lbl">覆盖地点</span></div>
                <div class="rstat"><span class="rstat-num">{{ reportList.filter(function(r){return r.level==='high'}).length }}</span><span class="rstat-lbl">高危预警</span></div>
            </div>
            <p class="report-motto" v-if="loggedInUser"><i class="fa-solid fa-hand-holding-heart"></i>&ensp;您的每一次上报，都是林草生物灾害监测网络的重要数据节点。正如 EDDMapS 所证明的——公民科学家的观察是实现早期发现和快速响应的第一道防线。感谢您的参与！</p>
            <details class="faq-item" style="margin-bottom:20px;" v-if="loggedInUser">
                <summary><i class="fa-solid fa-circle-info"></i>&ensp;如何有效上报虫情？</summary>
                <div class="faq-body"><p><strong>地点越具体越好：</strong>精确到村组或路段名称+参照物（如"XX村南200米路东杨树林"），而非仅写"北京市"。<br><strong>拍照时机：</strong>在自然光下拍摄受害状整体+细节（如蛀孔、网幕、病斑），避免逆光和模糊。<br><strong>数量估计：</strong>粗略统计受害株数或面积占比（如"约30%叶片被吃光"），帮助判断危害程度。<br><strong>及时上报：</strong>发现异常后24小时内上报，越早越好——早期发现是低成本防治的关键窗口。</p></div>
            </details>
            <div v-if="!loggedInUser" style="text-align:center;padding:60px 0;">
                <p style="color:var(--ink-soft);margin-bottom:16px;">请先登录后再上报虫情</p>
                <a href="#/login" class="btn-submit" style="display:inline-block;width:auto;padding:10px 28px;text-decoration:none;" @click.prevent="navigate('login')">前往登录</a>
            </div>
            <div v-else class="report-layout">
                <div class="form-panel" style="flex:1;">
                    <h2 style="margin-bottom:20px;">发现虫害？立即上报</h2>
                    <div v-if="reportSuccess" class="report-success"><i class="fa-solid fa-check-circle"></i>&ensp;上报成功！数据已保存。</div>
                    <div v-if="reportError" class="report-error"><i class="fa-solid fa-circle-exclamation"></i>&ensp;{{ reportError }}</div>
                    <form @submit.prevent="submitReport">
                        <div class="form-group"><label>发现地点</label><input type="text" v-model="reportForm.location" placeholder="如：北京市海淀区学研大厦北侧杨树林" required @input="reportError=''" /></div>
                        <div class="form-group"><label>害虫/病害名称</label><input type="text" v-model="reportForm.pestName" placeholder="如：美国白蛾、光肩星天牛……" required @input="reportError=''" /></div>
                        <div class="form-group"><label>危害程度</label>
                            <select v-model="reportForm.level" style="height:38px;padding:0 12px;border:1px solid var(--petri-shadow);border-radius:var(--radius);background:var(--media-agar);font-size:13px;font-family:inherit;color:var(--india-ink);">
                                <option value="low">低 — 零星发生</option>
                                <option value="medium">中 — 局部危害</option>
                                <option value="high">高 — 大面积暴发</option>
                            </select>
                        </div>
                        <div class="form-group"><label>备注</label><textarea v-model="reportForm.note" rows="3" placeholder="补充描述危害状、面积、时间等……" style="padding:10px 12px;border:1px solid var(--petri-shadow);border-radius:var(--radius);background:var(--media-agar);font-size:13px;font-family:inherit;color:var(--india-ink);resize:vertical;"></textarea></div>
                        <button type="submit" class="btn-submit">提交上报</button>
                    </form>
                </div>
                <div class="report-history" style="flex:1;">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                        <h2 style="margin:0;">上报记录（{{ filteredReports.length }} 条）</h2>
                        <select v-model="reportFilter" style="font-size:12px;padding:4px 8px;border:1px solid var(--petri-shadow);border-radius:var(--radius);background:var(--slide-glass);color:var(--ink-soft);">
                            <option value="all">全部（{{ reportList.length }}）</option>
                            <option value="high">高危（{{ reportList.filter(function(r){return r.level==='high'}).length }}）</option>
                            <option value="medium">中度（{{ reportList.filter(function(r){return r.level==='medium'}).length }}）</option>
                            <option value="low">低危（{{ reportList.filter(function(r){return r.level==='low'}).length }}）</option>
                        </select>
                    </div>
                    <div v-if="filteredReports.length === 0" style="color:var(--pipette-tip);font-size:13px;">暂无匹配记录</div>
                    <div v-for="(r, idx) in filteredReports" :key="idx" class="report-item">
                        <div class="report-item-head">
                            <span class="report-lvl" :class="'lvl-' + r.level">{{ r.level === 'high' ? '高危' : r.level === 'medium' ? '中度' : '低危' }}</span>
                            <strong>{{ r.pestName }}</strong>
                            <span class="report-time">{{ r.time }}</span>
                            <button class="report-del" @click.stop="deleteReport(r.id)" title="删除此条上报"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="report-item-body"><i class="fa-solid fa-location-dot"></i>&ensp;{{ r.location }}&ensp;·&ensp;上报人：{{ r.reporter }}</div>
                        <div class="report-item-body" v-if="r.note" style="color:var(--ink-soft);">{{ r.note }}</div>
                    </div>
                </div>
            </div>
        </main>

        <!-- ========== 详情页 ========== -->
        <main class="page-container" v-if="currentPage === 'detail' && currentItem">
            <a class="detail-back" :href="'#/' + currentCategory" @click.prevent="navigate(currentCategory)">
                <i class="fa-solid fa-arrow-left"></i>&ensp;返回{{ currentCategory === 'pests' ? '害虫' : '病害' }}图鉴
            </a>
            <!-- 危险等级条带 -->
            <div class="detail-strip" :class="'strip-' + currentItem.dangerLevel">
                <span class="strip-badge">{{ currentItem.dangerLabel }}</span>
                <span class="strip-label">林草有害生物 · {{ currentCategory === 'pests' ? '害虫' : '病害' }}图鉴</span>
            </div>

            <div class="detail-hero">
                <div class="detail-hero-img">
                    <img :src="'images/' + currentItem.img" :alt="currentItem.name" loading="lazy" />
                </div>
                <div class="detail-hero-body">
                    <h1 class="detail-name">{{ currentItem.name }}</h1>
                    <span class="detail-scientific">{{ currentItem.scientific }}</span>
                    <div class="detail-meta-grid">
                        <div class="detail-meta" v-for="m in currentItem.metrics" :key="m.label">
                            <span class="meta-num">{{ m.value }}</span>
                            <span class="meta-lbl">{{ m.label }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="detail-body">
                <div class="detail-section" v-if="currentItem.symptoms">
                    <h3><i class="fa-solid fa-magnifying-glass"></i>&ensp;危害症状</h3>
                    <p>{{ currentItem.symptoms }}</p>
                </div>

                <div class="detail-section" v-if="currentCategory === 'pests' && currentItem.vector">
                    <h3><i class="fa-solid fa-route"></i>&ensp;传播媒介</h3>
                    <p>{{ currentItem.vector }}</p>
                </div>
                <div class="detail-section" v-if="currentCategory === 'pests' && currentItem.conditions">
                    <h3><i class="fa-solid fa-cloud-sun"></i>&ensp;发生条件</h3>
                    <p>{{ currentItem.conditions }}</p>
                </div>
                <div class="detail-section" v-if="currentCategory === 'diseases' && currentItem.pathogen">
                    <h3><i class="fa-solid fa-bacterium"></i>&ensp;病原体</h3>
                    <p>{{ currentItem.pathogen }}</p>
                </div>
                <div class="detail-section" v-if="currentCategory === 'diseases' && currentItem.transmission">
                    <h3><i class="fa-solid fa-wind"></i>&ensp;传播途径</h3>
                    <p>{{ currentItem.transmission }}</p>
                </div>
                <div class="detail-section" v-if="currentCategory === 'diseases' && currentItem.conditions">
                    <h3><i class="fa-solid fa-cloud-rain"></i>&ensp;发病条件</h3>
                    <p>{{ currentItem.conditions }}</p>
                </div>

                <div class="detail-section" v-if="currentItem.diagnosis">
                    <h3><i class="fa-solid fa-fingerprint"></i>&ensp;识别要点</h3>
                    <p>{{ currentItem.diagnosis }}</p>
                </div>

                <div class="detail-section" v-if="currentItem.outbreak">
                    <h3><i class="fa-solid fa-chart-simple"></i>&ensp;暴发规律</h3>
                    <p>{{ currentItem.outbreak }}</p>
                </div>

                <div class="detail-section">
                    <h3><i class="fa-solid fa-circle-info"></i>&ensp;详细描述</h3>
                    <p>{{ currentItem.desc }}</p>
                </div>

                <div class="detail-section detail-control" v-if="currentItem.control">
                    <h3><i class="fa-solid fa-shield-halved"></i>&ensp;防治建议</h3>
                    <p>{{ currentItem.control }}</p>
                </div>
            </div>

            <div class="detail-related">
                <h3><i class="fa-solid fa-link"></i>&ensp;相关{{ isPest ? '害虫' : '病害' }}</h3>
                <div class="related-links">
                    <a v-for="rel in relatedEntries" :key="rel.id" :href="'#/' + (isPest ? 'pests' : 'diseases') + '/' + rel.id" @click.prevent="navigate((isPest ? 'pests' : 'diseases') + '/' + rel.id)" class="related-link">{{ rel.name }}</a>
                </div>
            </div>
        </main>

        <!-- ========== 回到顶部 ========== -->
        <button class="back-top" :class="{ visible: showBackTop }" @click="scrollToTop" title="回到顶部" aria-label="回到顶部"><i class="fa-solid fa-arrow-up"></i></button>

        <!-- ========== 页脚 ========== -->
        <footer class="site-footer">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>关于平台</h4>
                    <p>林草病虫害监测与防治信息平台，面向林业工作者、科研人员和公众开放。致力于提供准确、及时的林草有害生物识别、监测预警和防治技术信息服务。</p>
                </div>
                <div class="footer-col">
                    <h4>数据来源</h4>
                    <p>病虫害数据参考国家林草局《全国林业有害生物普查报告》、中国林业科学研究院森林生态环境与保护研究所公开资料、FAO全球森林病虫害数据库及Wikimedia Commons开放图像资源。预警信息为模拟演示数据。</p>
                </div>
                <div class="footer-col footer-credit">
                    <span>林草病虫害监测与防治信息平台</span>
                    <span>黄泽升&ensp;241002913&ensp;·&ensp;计算机24-1</span>
                    <span>北京林业大学 · 2026</span>
                </div>
            </div>
        </footer>
        `
    });

    app.mount('#app');
});
