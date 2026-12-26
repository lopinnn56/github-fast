<script setup>
// 应用外壳（v4.5 Signal Grid）：只负责编排区块与全局效果；静态内容拆到各 Site* / Section 组件。
// 所有 store 经 installAppContext() 注入，useXxx() 只是取容器实例的薄封装。
import { onBeforeUnmount, onMounted } from 'vue';
import { useConverter } from './composables/useConverter.js';
import { useToast } from './composables/useToast.js';
import { useAutoPrune } from './composables/useAutoPrune.js';
import { useScrollFx, initReveal } from './lib/ui-fx.js';
import SiteHeader from './components/SiteHeader.vue';
import HowItWorks from './components/HowItWorks.vue';
import FaqSection from './components/FaqSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import ToastHost from './components/ToastHost.vue';
import BackToTop from './components/BackToTop.vue';
import ConverterPanel from './components/ConverterPanel.vue';
import NodeManager from './components/NodeManager.vue';

const { applyUrlParams } = useConverter();
const { toast } = useToast();
const { autoCheckIfDue } = useAutoPrune();
const { scrolled, showBackTop, backToTop, bind, unbind } = useScrollFx();

let revealCleanup = null;

onMounted(function () {
    bind();
    revealCleanup = initReveal() || null;
    // 地址栏 ?url= 直达：回填输入并出结果
    applyUrlParams();
    // 节点自动巡检：距上次检测超过设定间隔（默认 6h）才跑，失效节点自动剔除
    autoCheckIfDue();
});

onBeforeUnmount(function () {
    unbind();
    if (revealCleanup) revealCleanup();
});
</script>

<template>
    <div class="bg" aria-hidden="true">
        <div class="bg-grid"></div>
    </div>
    <a class="skip-link" href="#main">跳到主要内容</a>

    <SiteHeader :scrolled="scrolled" />

    <main id="main">
        <section id="tool" class="section tool" aria-labelledby="toolTitle">
            <div class="container">
                <div class="section-head">
                    <div class="section-head-main">
                        <p class="sec-eyebrow"><span class="sec-index" aria-hidden="true">01</span><span class="sec-rule" aria-hidden="true"></span>转换</p>
                        <h2 id="toolTitle">开始加速</h2>
                    </div>
                    <p class="section-desc">粘贴 GitHub 链接，一键转换为加速镜像。转换完全在本地完成，支持单条与批量。</p>
                </div>

                <div class="tool-panel">
                    <ConverterPanel />
                </div>
            </div>
        </section>

        <HowItWorks />

        <section id="nodes" class="section nodes" aria-labelledby="nodesTitle">
            <div class="container">
                <div class="section-head">
                    <div class="section-head-main">
                        <p class="sec-eyebrow"><span class="sec-index" aria-hidden="true">03</span><span class="sec-rule" aria-hidden="true"></span>节点</p>
                        <h2 id="nodesTitle">加速节点</h2>
                    </div>
                    <p class="section-desc">公开社区镜像，点击「测速」可检测节点可用性与延迟，超时 / 不可达节点会标记 ✕；可置顶、拖拽或用 ↑↓ 排序、删除。</p>
                </div>

                <div class="nodes-card">
                    <NodeManager />
                </div>
            </div>
        </section>

        <FaqSection />
    </main>

    <SiteFooter />

    <BackToTop :visible="showBackTop" @go="backToTop" />
    <ToastHost :toast="toast" />
</template>
