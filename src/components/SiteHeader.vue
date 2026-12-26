<script setup>
// 顶部导航 + Hero（v4.5 Signal Grid）：通栏吸顶导航 + 左编辑式大标题 + 右平涂「转换单」面板。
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
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 2 4 14.1h5.9L8.8 22 20 9.4h-6.3L13.2 2Z" /></svg>
                </span>
                <span class="nav-logo-text">GitHub 加速</span>
                <span class="nav-tag">纯前端</span>
            </a>

            <div class="nav-links">
                <a href="#tool">转换</a>
                <a href="#how">工作方式</a>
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
                   target="_blank" rel="noopener">GITHUB ↗</a>
                <a class="btn btn-primary btn-sm btn-nav" href="#tool">开始转换</a>
            </div>
        </div>
    </nav>

    <header id="top" class="hero">
        <div class="hero-inner">
            <div class="hero-copy">
                <p class="hero-eyebrow">
                    <span class="hero-eyebrow-mark" aria-hidden="true"></span>
                    <span class="hero-eyebrow-line" aria-hidden="true"></span>
                    GitHub Accelerator · 纯前端工具
                </p>
                <h1>GitHub 加速，<br /><span class="hero-green">一路绿灯。</span></h1>
                <p class="hero-sub">将 GitHub 链接转换为加速镜像，解决下载慢、克隆卡、Raw 打不开的问题。转换全程在浏览器本地完成，不上传任何链接。</p>
                <div class="hero-cta">
                    <a class="btn btn-primary btn-lg" href="#tool">立即转换 <span aria-hidden="true">→</span></a>
                    <a class="btn btn-ghost btn-lg" href="#how">查看使用说明</a>
                </div>
                <dl class="hero-stats">
                    <div class="hero-stat">
                        <dt>{{ total }}</dt>
                        <dd>内置可用节点</dd>
                    </div>
                    <div class="hero-stat">
                        <dt>6h</dt>
                        <dd>自动巡检周期</dd>
                    </div>
                    <div class="hero-stat">
                        <dt>0</dt>
                        <dd>链接上传</dd>
                    </div>
                </dl>
            </div>

            <div class="hero-visual">
                <div class="sheet">
                    <div class="sheet-head">
                        <span class="sheet-title">CONVERT.PREVIEW</span>
                        <span class="sheet-status"><i aria-hidden="true"></i>LOCAL</span>
                    </div>
                    <div class="sheet-body">
                        <div class="sheet-row">
                            <span class="sheet-key">IN</span>
                            <span class="sheet-url">https://github.com/lopinnn56/github-fast/releases/download/v4.5.0/app.zip</span>
                        </div>
                        <div class="sheet-flow" aria-hidden="true">
                            <span class="sheet-flow-line"></span>
                            <span class="sheet-flow-label">{{ total }} NODES · 6H CHECK</span>
                            <span class="sheet-flow-line"></span>
                        </div>
                        <div class="sheet-out">
                            <div class="sheet-row sheet-row-out">
                                <span class="sheet-key sheet-key-out">OUT</span>
                                <span class="sheet-url sheet-url-out">https://ghproxy.net/github.com/lopinnn56/github-fast/releases/download/v4.5.0/app.zip</span>
                            </div>
                            <div class="sheet-row sheet-row-out">
                                <span class="sheet-key"></span>
                                <span class="sheet-url">https://ghfast.top/github.com/lopinnn56/github-fast/releases/download/v4.5.0/app.zip</span>
                            </div>
                            <div class="sheet-row sheet-row-out">
                                <span class="sheet-key"></span>
                                <span class="sheet-url">https://gh.dpik.top/github.com/lopinnn56/github-fast/releases/download/v4.5.0/app.zip</span>
                            </div>
                        </div>
                        <div class="sheet-nodes">
                            <span class="sheet-node"><i aria-hidden="true"></i>ghproxy.net</span>
                            <span class="sheet-node"><i aria-hidden="true"></i>ghfast.top</span>
                            <span class="sheet-node"><i aria-hidden="true"></i>gh.dpik.top</span>
                            <span class="sheet-node"><i aria-hidden="true"></i>github.tbap.top</span>
                            <span class="sheet-node sheet-node-more">+{{ moreCount }} 个节点</span>
                        </div>
                    </div>
                    <div class="sheet-foot">
                        <span>本地拼接 · 不上传链接</span>
                        <span>{{ total }} 个节点可用</span>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>
