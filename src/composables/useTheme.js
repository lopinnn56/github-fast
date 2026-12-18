import { computed, ref } from 'vue';
import { STORAGE_KEYS } from '../config/constants.js';
import { createBrowserPlatform } from '../platform/browser.js';
import { defineFallback, useStore } from '../app/context.js';

const THEMES = ['system', 'light', 'dark'];
const DEFAULT_THEME = 'system';

function readTheme(storage) {
    try {
        if (!storage) return DEFAULT_THEME;
        const raw = storage.getItem(STORAGE_KEYS.theme);
        return THEMES.includes(raw) ? raw : DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME;
    }
}

/**
 * 主题 Store（v4.3 工程控制台）：system / light / dark，选择写入 localStorage。
 *
 * 应用方式：在 <html> 上写 data-theme="light|dark"，system 时移除该属性，
 * 由 CSS 的 prefers-color-scheme 媒体查询决定。所有环境能力（storage / matchMedia /
 * documentElement）都可注入，Node 单测不需要浏览器全局。
 */
export function createThemeStore({ storage = null, matchMedia = null, root = null } = {}) {
    const theme = ref(readTheme(storage));

    let media = null;
    try {
        media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
    } catch {
        media = null;
    }
    const systemDark = ref(media ? Boolean(media.matches) : true);

    function apply() {
        if (!root) return;
        try {
            if (theme.value === 'system') root.removeAttribute('data-theme');
            else root.setAttribute('data-theme', theme.value);
        } catch { /* 只读 documentElement：静默 */ }
    }

    if (media && typeof media.addEventListener === 'function') {
        media.addEventListener('change', function (e) {
            systemDark.value = Boolean(e && e.matches);
        });
    }

    const resolved = computed(function () {
        return theme.value === 'system' ? (systemDark.value ? 'dark' : 'light') : theme.value;
    });

    function setTheme(next) {
        if (!THEMES.includes(next)) return;
        theme.value = next;
        try {
            if (storage) storage.setItem(STORAGE_KEYS.theme, next);
        } catch { /* 隐私模式 */ }
        apply();
    }

    /** 在明 / 暗之间切换（当前是 system 时切到与系统相反的那一档）。 */
    function toggleTheme() {
        setTheme(resolved.value === 'dark' ? 'light' : 'dark');
    }

    apply();

    return { theme, resolved, setTheme, toggleTheme };
}

// 容器外（node:test / 脚本）：首次调用时才探测浏览器全局。
defineFallback('theme', () => {
    const platform = createBrowserPlatform();
    const doc = platform.document;
    return createThemeStore({
        storage: platform.localStorage,
        matchMedia: platform.matchMedia,
        root: doc ? doc.documentElement : null
    });
});

/** 应用级共享主题状态。 */
export function useTheme() {
    return useStore('theme');
}
