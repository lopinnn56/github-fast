// v4.2 新界面：主题 Store（明 / 暗 / 跟随系统）单测。
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createThemeStore } from '../src/composables/useTheme.js';
import { createAppContext } from '../src/app/createAppContext.js';
import { STORAGE_KEYS } from '../src/config/constants.js';

function memoryStorage(initial = {}) {
    const data = new Map(Object.entries(initial));
    return {
        getItem(k) { return data.has(k) ? data.get(k) : null; },
        setItem(k, v) { data.set(k, String(v)); },
        removeItem(k) { data.delete(k); }
    };
}

function fakeRoot() {
    const attrs = {};
    return {
        setAttribute(k, v) { attrs[k] = String(v); },
        removeAttribute(k) { delete attrs[k]; },
        getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; }
    };
}

function fakeMatchMedia(matches) {
    const listeners = [];
    return {
        listeners,
        fn(query) {
            assert.strictEqual(query, '(prefers-color-scheme: dark)');
            return {
                matches,
                addEventListener(type, fn) { if (type === 'change') listeners.push(fn); }
            };
        },
        emit(next) { listeners.forEach(fn => fn({ matches: next })); }
    };
}

describe('createThemeStore', () => {
    it('默认 system：未设置 data-theme，resolved 跟随系统', () => {
        const root = fakeRoot();
        const mm = fakeMatchMedia(true);
        const store = createThemeStore({ storage: memoryStorage(), matchMedia: mm.fn, root });
        assert.strictEqual(store.theme.value, 'system');
        assert.strictEqual(store.resolved.value, 'dark');
        assert.strictEqual(root.getAttribute('data-theme'), null);
    });

    it('系统为浅色时 resolved 为 light', () => {
        const store = createThemeStore({ matchMedia: fakeMatchMedia(false).fn, root: fakeRoot() });
        assert.strictEqual(store.resolved.value, 'light');
    });

    it('setTheme 持久化并写入 data-theme；切回 system 移除属性', () => {
        const storage = memoryStorage();
        const root = fakeRoot();
        const store = createThemeStore({ storage, matchMedia: fakeMatchMedia(true).fn, root });
        store.setTheme('light');
        assert.strictEqual(store.theme.value, 'light');
        assert.strictEqual(store.resolved.value, 'light');
        assert.strictEqual(storage.getItem(STORAGE_KEYS.theme), 'light');
        assert.strictEqual(root.getAttribute('data-theme'), 'light');
        store.setTheme('system');
        assert.strictEqual(store.theme.value, 'system');
        assert.strictEqual(root.getAttribute('data-theme'), null);
        assert.strictEqual(storage.getItem(STORAGE_KEYS.theme), 'system');
    });

    it('初始值从 storage 读取；非法值回退 system', () => {
        const a = createThemeStore({ storage: memoryStorage({ [STORAGE_KEYS.theme]: 'dark' }), root: fakeRoot() });
        assert.strictEqual(a.theme.value, 'dark');
        const b = createThemeStore({ storage: memoryStorage({ [STORAGE_KEYS.theme]: 'pink' }), root: fakeRoot() });
        assert.strictEqual(b.theme.value, 'system');
        a.setTheme('pink');
        assert.strictEqual(a.theme.value, 'dark');
    });

    it('toggleTheme 在明 / 暗间切换并记住选择', () => {
        const storage = memoryStorage();
        const root = fakeRoot();
        const store = createThemeStore({ storage, matchMedia: fakeMatchMedia(true).fn, root });
        store.toggleTheme();
        assert.strictEqual(store.theme.value, 'light');
        assert.strictEqual(storage.getItem(STORAGE_KEYS.theme), 'light');
        store.toggleTheme();
        assert.strictEqual(store.theme.value, 'dark');
        assert.strictEqual(root.getAttribute('data-theme'), 'dark');
    });

    it('system 模式下系统主题变化会更新 resolved；显式主题不受影响', () => {
        const mm = fakeMatchMedia(true);
        const store = createThemeStore({ storage: memoryStorage(), matchMedia: mm.fn, root: fakeRoot() });
        assert.strictEqual(store.resolved.value, 'dark');
        mm.emit(false);
        assert.strictEqual(store.resolved.value, 'light');
        store.setTheme('dark');
        mm.emit(false);
        assert.strictEqual(store.resolved.value, 'dark');
    });

    it('无 storage / matchMedia / root 时安全降级（Node 环境）', () => {
        const store = createThemeStore();
        assert.strictEqual(store.theme.value, 'system');
        assert.strictEqual(store.resolved.value, 'dark');
        assert.doesNotThrow(() => store.setTheme('light'));
        assert.doesNotThrow(() => store.toggleTheme());
    });

    it('storage 抛错时静默', () => {
        const broken = {
            getItem() { throw new Error('denied'); },
            setItem() { throw new Error('denied'); }
        };
        const store = createThemeStore({ storage: broken, root: fakeRoot() });
        assert.strictEqual(store.theme.value, 'system');
        assert.doesNotThrow(() => store.setTheme('light'));
        assert.strictEqual(store.theme.value, 'light');
    });
});

describe('createAppContext 包含 theme', () => {
    it('容器返回 theme store，且可注入假 matchMedia', () => {
        const mm = fakeMatchMedia(false);
        const storage = memoryStorage();
        const ctx = createAppContext({
            platform: {
                localStorage: storage,
                sessionStorage: memoryStorage(),
                location: null,
                history: null,
                fetchFn: async () => ({ status: 200, json: async () => ({}) }),
                timers: { setTimer: () => 0, clearTimer() {} },
                matchMedia: mm.fn,
                document: null
            }
        });
        assert.ok(ctx.theme);
        assert.strictEqual(ctx.theme.resolved.value, 'light');
        ctx.theme.setTheme('dark');
        assert.strictEqual(storage.getItem(STORAGE_KEYS.theme), 'dark');
    });
});
