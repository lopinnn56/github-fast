<template>
    <!-- v4.3：使用方式区块，改为 Runbook 步骤网格。 -->
    <section id="how" class="section how" aria-labelledby="howTitle">
        <div class="container">
            <div class="section-head">
                <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>02 / RUNBOOK</p>
                <h2 id="howTitle">一条链接，三种走法</h2>
                <p class="section-desc">粘贴 GitHub 链接，选择链接或 Clone 模式，剩下的交给节点池。</p>
            </div>
            <div class="feature-grid">
                <article class="feature-card">
                    <span class="feature-num">01 / LINK</span>
                    <h3>链接模式</h3>
                    <p>直接打开 / 下载文件、Release、Archive。转换后地址栏自动带上 <code>?url=...</code>，复制即可分享。</p>
                </article>
                <article class="feature-card">
                    <span class="feature-num">02 / CLONE</span>
                    <h3>Clone 命令</h3>
                    <p>将仓库地址包装为镜像，一条 <code>git clone</code> 命令直接跑。适用于 clone 与仓库主页链接。</p>
                </article>
                <article class="feature-card">
                    <span class="feature-num">03 / BATCH</span>
                    <h3>批量转换</h3>
                    <p>一次粘贴多行链接，每行一个；结果按链接分组，可逐组复制，Ctrl+Enter 快速转换。</p>
                </article>
            </div>
        </div>
    </section>
</template>
