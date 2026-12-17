// 站点交互脚本:滚动显现、导航高亮、强调色切换、移动端菜单、卡片光效、复制邮箱、延迟加载 Giscus。
// 全部使用浏览器原生 API,没有引入任何运行时框架;任一功能出错都不会影响其他功能。

const root = document.documentElement;

/** 滚动显现:元素进入视口时播放一次淡入上移动画,结束后交还控制权给普通样式(悬停上浮等) */
function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (items.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => {
      el.classList.add('is-revealed');
      el.removeAttribute('data-reveal');
      el.style.removeProperty('--reveal-delay');
    });
    return;
  }

  const finish = (el: HTMLElement): void => {
    el.classList.add('is-revealed');
    let done = false;
    const cleanup = (): void => {
      if (done) return;
      done = true;
      el.removeAttribute('data-reveal');
      el.style.removeProperty('--reveal-delay');
      el.removeEventListener('animationend', onEnd);
    };
    const onEnd = (event: AnimationEvent): void => {
      if (event.target === el) cleanup();
    };
    el.addEventListener('animationend', onEnd);
    // 兜底:系统关闭了动画或页面在后台时,1.8 秒后也恢复成正常样式
    window.setTimeout(cleanup, 1800);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        finish(entry.target as HTMLElement);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  );

  items.forEach((el) => observer.observe(el));
}

/** 顶部导航:滚动后变成毛玻璃;小屏幕下的展开 / 收起菜单 */
function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const onScroll = (): void => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggle || !panel) return;

  const setMenu = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    header.classList.toggle('menu-open', open);
    panel.hidden = !open;
  };

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenu(panel.hidden);
  });

  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !header.contains(event.target as Node)) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia('(min-width: 960px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

/** 滚动时自动高亮当前板块对应的导航项 */
function initScrollSpy(): void {
  const links = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-link]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  if (links.length === 0 || sections.length === 0) return;

  let ticking = false;

  const update = (): void => {
    ticking = false;
    const line = Math.min(window.innerHeight * 0.36, 320);
    let current = sections[0].id;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    }
    // 滚到页面底部时,高亮最后一个板块(即使它比较矮)
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }

    links.forEach((link) => {
      const active = link.dataset.navLink === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const request = (): void => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

/** 强调色切换器:点击色板后立即换色并记住选择(存在浏览器 localStorage 里) */
function initAccentPicker(): void {
  const picker = document.querySelector<HTMLElement>('[data-accent-picker]');
  const toggle = picker?.querySelector<HTMLButtonElement>('[data-accent-toggle]');
  const menu = picker?.querySelector<HTMLElement>('[data-accent-menu]');
  if (!picker || !toggle || !menu) return;

  const options = Array.from(picker.querySelectorAll<HTMLButtonElement>('[data-accent-option]'));

  const sync = (current: string): void => {
    options.forEach((option) => {
      option.setAttribute('aria-pressed', String(option.dataset.accentOption === current));
    });
  };

  const close = (): void => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    picker.classList.remove('is-open');
  };

  const open = (): void => {
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    picker.classList.add('is-open');
  };

  sync(root.dataset.accent || '');

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    if (menu.hidden) open();
    else close();
  });

  options.forEach((option) => {
    option.addEventListener('click', () => {
      const value = option.dataset.accentOption || '';
      if (!value) return;
      root.dataset.accent = value;
      try {
        window.localStorage.setItem('site-accent', value);
      } catch {
        /* 浏览器禁用了本地存储也不影响本次换色 */
      }
      sync(value);
      close();
      toggle.focus();
    });
  });

  document.addEventListener('click', (event) => {
    if (!menu.hidden && !picker.contains(event.target as Node)) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      close();
      toggle.focus();
    }
  });
}

/** 卡片悬停光效:让卡片上的高光跟着鼠标位置走(仅精确指针设备启用) */
function initSpotlight(): void {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-spotlight]'));
  if (cards.length === 0) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

/** 联系板块的「复制邮箱」按钮 */
function initCopyEmail(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  if (!button) return;

  const email = button.dataset.copyEmail || '';
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const original = label?.textContent ?? '复制邮箱';
  let timer = 0;

  const fallbackCopy = (text: string): boolean => {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  };

  button.addEventListener('click', async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        ok = true;
      } else {
        ok = fallbackCopy(email);
      }
    } catch {
      ok = fallbackCopy(email);
    }

    if (label) label.textContent = ok ? '已复制!' : '复制失败,请手动复制';
    button.classList.toggle('is-copied', ok);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (label) label.textContent = original;
      button.classList.remove('is-copied');
    }, 2200);
  });
}

/** 留言板:滚动到附近时才加载 Giscus 脚本,不拖慢首屏 */
function initGiscus(): void {
  const host = document.querySelector<HTMLElement>('[data-giscus]');
  if (!host) return;

  let config: Record<string, string> = {};
  try {
    config = JSON.parse(host.dataset.giscusConfig || '{}') as Record<string, string>;
  } catch {
    return;
  }

  const mount = (): void => {
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    for (const [key, value] of Object.entries(config)) script.setAttribute(key, value);
    host.replaceChildren(script);
  };

  if (!('IntersectionObserver' in window)) {
    mount();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      mount();
    },
    { rootMargin: '420px 0px' },
  );
  observer.observe(host);
}

const tasks: Array<() => void> = [
  initReveal,
  initHeader,
  initScrollSpy,
  initAccentPicker,
  initSpotlight,
  initCopyEmail,
  initGiscus,
];

tasks.forEach((task) => {
  try {
    task();
  } catch (error) {
    console.error('[site]', error);
  }
});
