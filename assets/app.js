/* ==========================================================================
   杨啟坤个人网站 交互脚本
   由 Codex App + DeepSeek 生成，随课程学时逐步修改
   功能：页面切换彩带动画 / 滚动浮现 / 摄影灯箱 / 返回顶部
   ========================================================================== */
(function () {
  'use strict';

  /* 创建切换彩带层 */
  var velo = document.createElement('div');
  velo.id = 'velo';
  velo.innerHTML = '<i></i><i></i><i></i><i></i>';
  document.body.appendChild(velo);

  /* 标记 JS 已生效：仅此时才启用滚动浮现隐藏 */
    document.documentElement.classList.add('js');

  /* 进入页面：彩带滑出 + 内容逐项浮现 */
  document.documentElement.classList.add('opening');
  window.setTimeout(function () {
    document.documentElement.classList.remove('opening');
  }, 700);

  /* 站内链接：先收起再跳转 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || !/\.html?(#|$)/.test(href)) return; // 只接管站内页面跳转
    if (/#/.test(href) && href.split('#')[0].replace(/[^/]*$/, '') === location.href.replace(/[^/]*$/, '')) return; // 同页锚点不拦截
    e.preventDefault();
    document.documentElement.classList.add('closing');
    window.setTimeout(function () { location.href = href; }, 500);
  });

  /* 进入新页面前恢复 BFCache 中的展示状态 */
  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) document.documentElement.classList.remove('closing', 'opening');
  });

  /* 滚动浮现 */
  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('seen'); });
  }

  /* 摄影灯箱 */
  var lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.innerHTML = '<button class="lb-close" aria-label="关闭">&times;</button><img alt=""><div class="lb-cap"></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('.lb-cap');

  document.querySelectorAll('.gallery figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var full = fig.querySelector('a');
      lbImg.src = full ? full.getAttribute('href') : fig.querySelector('img').src;
      lbCap.textContent = fig.querySelector('figcaption').textContent;
      lb.classList.add('on');
      document.documentElement.style.overflow = 'hidden';
    });
  });
  function closeLb() {
    lb.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLb();
  });

  /* 返回顶部 */
  var toTop = document.createElement('button');
  toTop.id = 'toTop';
  toTop.setAttribute('aria-label', '返回顶部');
  toTop.textContent = '\u2191';
  document.body.appendChild(toTop);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 520);
  }, { passive: true });

  /* 留言表单：拼装 mailto 链接，纯前端实现 */
  var form = document.getElementById('mailForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim() || '朋友';
      var topic = form.topic.value.trim() || '网页留言';
      var body = form.message.value.trim() || '（空）';
      var mailto = 'mailto:3099467385@qq.com' +
        '?subject=' + encodeURIComponent('【' + name + '】' + topic) +
        '&body=' + encodeURIComponent(body + '\n\n—— 来自个人网站的留言');
      location.href = mailto;
    });
  }
})();
