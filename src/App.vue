<script setup>
// 应用外壳（v4.3 工程控制台）：只负责编排区块与全局效果；静态内容拆到各 Site* / Section 组件。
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
        <div class="bg-glow"></div>
    </div>
    <a class="skip-link" href="#main">跳到主要内容</a>

    <SiteHeader :scrolled="scrolled" />

    <main id="main">
        <section id="tool" class="section tool" aria-labelledby="toolTitle">
            <div class="container">
                <div class="section-head">
                    <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>01 / WORKSPACE</p>
                    <h2 id="toolTitle">开始加速</h2>
                    <p class="section-desc">粘贴 GitHub 链接，路由到可用镜像节点。转换完全在本地完成，支持单条与批量。</p>
                </div>

                <div class="tool-panel">
                    <div class="tool-console-bar">
                        <span class="console-path">~/github-fast <span>/ convert</span></span>
                        <span class="console-status"><i aria-hidden="true"></i>READY</span>
                    </div>
                    <div class="tool-panel-body">
                        <ConverterPanel />
                    </div>
                </div>
            </div>
        </section>

        <HowItWorks />

        <section id="nodes" class="section nodes" aria-labelledby="nodesTitle">
            <div class="container">
                <div class="section-head">
                    <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>03 / NODE POOL</p>
                    <h2 id="nodesTitle">加速节点</h2>
                    <p class="section-desc">公开社区镜像。测速可检测节点可用性与延迟，失效节点会被标记；可置顶、拖拽或用 ↑↓ 排序、删除。</p>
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
