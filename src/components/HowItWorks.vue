<template>
    <!-- v4.5 Signal Grid：使用方式区块 —— 编辑式编号行，发丝线分隔，不做重复卡片。 -->
    <section id="how" class="section how" aria-labelledby="howTitle">
        <div class="container">
            <div class="section-head">
                <div class="section-head-main">
                    <p class="sec-eyebrow"><span class="sec-index" aria-hidden="true">02</span><span class="sec-rule" aria-hidden="true"></span>工作方式</p>
                    <h2 id="howTitle">三种方式，一条链接</h2>
                </div>
                <p class="section-desc">把 GitHub 链接粘贴进来，剩下的交给镜像节点。</p>
            </div>
            <div class="feature-grid">
                <article class="feature-card">
                    <span class="feature-num" aria-hidden="true">01</span>
                    <div class="feature-body">
                        <h3>链接模式</h3>
                        <p>直接打开 / 下载文件、Release、Archive。转换后地址栏自动带上 <code>?url=...</code>，复制即可分享。</p>
                    </div>
                    <span class="feature-tag" aria-hidden="true">LINK</span>
                </article>
                <article class="feature-card">
                    <span class="feature-num" aria-hidden="true">02</span>
                    <div class="feature-body">
                        <h3>Clone 命令</h3>
                        <p>将仓库地址包装为镜像，一条 <code>git clone</code> 命令直接跑。适用于 clone 与仓库主页链接。</p>
                    </div>
                    <span class="feature-tag" aria-hidden="true">CLONE</span>
                </article>
                <article class="feature-card">
                    <span class="feature-num" aria-hidden="true">03</span>
                    <div class="feature-body">
                        <h3>批量转换</h3>
                        <p>一次粘贴多行链接，每行一个；结果按链接分组，可逐组复制，Ctrl+Enter 快速转换。</p>
                    </div>
                    <span class="feature-tag" aria-hidden="true">BATCH</span>
                </article>
            </div>
        </div>
    </section>
</template>
