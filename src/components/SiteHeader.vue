<script setup>
// 顶部导航 + Hero（v4.3 工程控制台）：路由控制台风格，带明暗主题切换。
import { computed } from 'vue';
import { useTheme } from '../composables/useTheme.js';
import { useNodes } from '../composables/useNodes.js';

defineProps({
    scrolled: { type: Boolean, default: false }
});

const { resolved, toggleTheme } = useTheme();
const { total } = useNodes();
const moreCount = computed(function () { return Math.max(total.value - 4, 0); });
</script>

<template>
    <nav class="nav" :class="{ scrolled }" aria-label="主导航">
        <div class="nav-inner">
            <a class="nav-logo" href="#top" aria-label="GitHub 加速 首页">
                <span class="nav-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                         stroke-linecap="square" stroke-linejoin="miter">
                        <path d="M5 6l6 6-6 6" />
                        <path d="M12 18h7" />
                    </svg>
                </span>
                <span class="nav-logo-text">GitHub 加速</span>
                <span class="nav-status"><i aria-hidden="true"></i>LOCAL</span>
            </a>

            <div class="nav-links">
                <a href="#how">使用方式</a>
                <a href="#tool">转换</a>
                <a href="#nodes">节点</a>
                <a href="#faq">FAQ</a>
            </div>

            <div class="nav-actions">
                <button class="theme-toggle" type="button"
                        :aria-label="resolved === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
                        :title="resolved === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
                        @click="toggleTheme">
                    <svg v-if="resolved === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         stroke-width="1.8" stroke-linecap="round">
                        <circle cx="12" cy="12" r="4.2" />
                        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20.5 14.2A8.6 8.6 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z" />
                    </svg>
                </button>
                <a class="btn btn-ghost btn-sm nav-repo" href="https://github.com/lopinnn56/github-fast"
                   target="_blank" rel="noopener">GitHub ↗</a>
                <a class="btn btn-primary btn-sm btn-nav" href="#tool">开始转换</a>
            </div>
        </div>
    </nav>

    <header id="top" class="hero">
        <div class="hero-inner">
            <div class="hero-copy">
                <p class="pill">
                    <span class="pill-dot" aria-hidden="true"></span>
                    <span class="pill-code">LOCAL ROUTING</span>
                    <span class="pill-sep">/</span>链接仅在本地拼接
                </p>
                <h1>GitHub 加速，<br /><span class="hero-green">一路绿灯。</span></h1>
                <p class="hero-sub">把 GitHub 链接路由到可用镜像节点。转换在浏览器本地完成，不上传链接，不缓存内容。</p>
                <div class="hero-cta">
                    <a class="btn btn-primary btn-lg" href="#tool">开始转换 <span aria-hidden="true">→</span></a>
                    <a class="btn btn-ghost btn-lg" href="#nodes">查看节点状态</a>
                </div>
                <dl class="hero-stats">
                    <div class="hero-stat">
                        <dt>NODE POOL</dt>
                        <dd>{{ total }}<small> nodes</small></dd>
                    </div>
                    <div class="hero-stat">
                        <dt>HEALTH CHECK</dt>
                        <dd>6h</dd>
                    </div>
                    <div class="hero-stat">
                        <dt>UPLOADS</dt>
                        <dd>0</dd>
                    </div>
                    <div class="hero-stat">
                        <dt>ROUTE</dt>
                        <dd>LOCAL</dd>
                    </div>
                </dl>
            </div>

            <div class="hero-visual">
                <div class="preview-wrap">
                    <div class="preview-card">
                        <div class="preview-head">
                            <span>ROUTE CONSOLE</span>
                            <span class="preview-live"><i aria-hidden="true"></i>ROUTE OK</span>
                        </div>
                        <div class="preview-route" aria-hidden="true">
                            <span>github.com</span><i>→</i><span>edge mirror</span><i>→</i><span>local</span>
                        </div>
                        <div class="preview-body">
                            <div class="preview-label">INPUT / GITHUB URL</div>
                            <div class="preview-url">https://github.com/lopinnn56/github-fast/releases/download/v4.3.0/app.zip</div>
                            <div class="preview-arrow">ROUTE TO MIRROR</div>
                            <div class="preview-label">OUTPUT / ACCELERATED URL</div>
                            <div class="preview-out">
                                <div class="preview-url">https://ghproxy.net/github.com/lopinnn56/github-fast/releases/download/v4.3.0/app.zip</div>
                            </div>
                            <div class="chips">
                                <span class="chip"><i aria-hidden="true"></i>ghproxy.net</span>
                                <span class="chip"><i aria-hidden="true"></i>ghfast.top</span>
                                <span class="chip"><i aria-hidden="true"></i>gh.dpik.top</span>
                                <span class="chip"><i aria-hidden="true"></i>github.tbap.top</span>
                                <span class="chip more">+{{ moreCount }} 个节点</span>
                            </div>
                        </div>
                        <div class="preview-foot">
                            <span>LOCAL ROUTING · NO UPLOAD</span>
                            <span>{{ total }} NODES</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>
