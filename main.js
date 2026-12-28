/* ============================================================
   页面逻辑：读取 data.js 中的内容并渲染到页面
   一般不需要改这个文件
   ============================================================ */
(function () {
    "use strict";

    const D = window.SITE_DATA;
    if (!D) {
        console.error("未找到 SITE_DATA，请确认 data.js 已正确加载");
        return;
    }

    const $ = (id) => document.getElementById(id);

    // 生成「待上传」占位块
    function placeholderEl(path, label) {
        const div = document.createElement("div");
        div.className = "placeholder";
        const strong = document.createElement("strong");
        strong.textContent = label || "待上传";
        div.appendChild(strong);
        if (path) {
            const code = document.createElement("code");
            code.textContent = "放入文件：" + path;
            div.appendChild(code);
        }
        return div;
    }

    // ---------- 文本填充 ----------
    document.title = D.site.title;
    $("navLogo").textContent = D.site.logo;
    $("heroEyebrow").textContent = "影像创作 · 个人作品集";
    $("heroName").textContent = D.profile.name;
    $("heroTagline").textContent = D.profile.tagline;
    $("videosDesc").textContent = D.videosDesc;
    $("galleryDesc").textContent = D.galleryDesc;
    $("aboutName").textContent = D.profile.name;
    $("aboutRole").textContent = D.profile.role;
    $("contactDesc").textContent = D.contactDesc;
    $("footerText").textContent = D.footer;

    // ---------- 首屏数据 ----------
    D.stats.forEach((s) => {
        const wrap = document.createElement("div");
        wrap.className = "stat";
        const dd = document.createElement("dd");
        dd.textContent = s.value;
        const dt = document.createElement("dt");
        dt.textContent = s.label;
        wrap.appendChild(dd);
        wrap.appendChild(dt);
        $("heroStats").appendChild(wrap);
    });

    // ---------- 01 影像作品 ----------
    D.videos.forEach((v) => {
        const card = document.createElement("article");
        card.className = "video-card";

        const frame = document.createElement("div");
        frame.className = "video-frame";

        if (v.src) {
            const video = document.createElement("video");
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;
            if (v.poster) video.poster = v.poster;
            video.addEventListener("error", () => {
                video.replaceWith(placeholderEl(v.src, "视频待上传"));
            });
            video.src = v.src;
            frame.appendChild(video);
        } else {
            frame.appendChild(placeholderEl("", "视频待上传"));
        }

        const body = document.createElement("div");
        body.className = "video-body";
        const h3 = document.createElement("h3");
        h3.textContent = v.title;
        const p = document.createElement("p");
        p.textContent = v.desc;
        body.appendChild(h3);
        body.appendChild(p);
        if (v.tags && v.tags.length) {
            const tags = document.createElement("div");
            tags.className = "video-tags";
            v.tags.forEach((t) => {
                const span = document.createElement("span");
                span.className = "tag";
                span.textContent = t;
                tags.appendChild(span);
            });
            body.appendChild(tags);
        }

        card.appendChild(frame);
        card.appendChild(body);
        $("videoGrid").appendChild(card);
    });

    // ---------- 02 作品图集 + 灯箱 ----------
    const lightbox = $("lightbox");
    const lightboxImg = $("lightboxImg");
    const lightboxCaption = $("lightboxCaption");

    function openLightbox(src, title, note) {
        lightboxImg.src = src;
        lightboxImg.alt = title || "";
        lightboxCaption.innerHTML = "";
        if (title) {
            const strong = document.createElement("strong");
            strong.textContent = title;
            lightboxCaption.appendChild(strong);
        }
        if (note) lightboxCaption.appendChild(document.createTextNode(note));
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
        document.body.style.overflow = "";
    }
    $("lightboxClose").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

    D.gallery.forEach((g) => {
        const item = document.createElement("div");
        item.className = "gallery-item";
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");

        let loaded = false;
        const open = () => {
            if (loaded) openLightbox(g.src, g.title, g.note);
        };
        item.addEventListener("click", open);
        item.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });

        if (g.src) {
            const img = document.createElement("img");
            img.alt = g.title || "";
            img.loading = "lazy";
            img.addEventListener("load", () => { loaded = true; });
            img.addEventListener("error", () => {
                img.replaceWith(placeholderEl(g.src, "图片待上传"));
            });
            img.src = g.src;
            item.appendChild(img);
        } else {
            item.appendChild(placeholderEl("", "图片待上传"));
        }

        const cap = document.createElement("div");
        cap.className = "gallery-caption";
        const h3 = document.createElement("h3");
        h3.textContent = g.title || "";
        cap.appendChild(h3);
        if (g.note) {
            const p = document.createElement("p");
            p.textContent = g.note;
            cap.appendChild(p);
        }
        item.appendChild(cap);
        $("galleryGrid").appendChild(item);
    });

    // ---------- 03 关于我 ----------
    // 个人照片
    const portrait = $("portrait");
    if (D.profile.photo) {
        const img = document.createElement("img");
        img.alt = "个人照片";
        img.addEventListener("error", () => {
            img.replaceWith(placeholderEl(D.profile.photo, "照片待上传"));
        });
        img.src = D.profile.photo;
        portrait.appendChild(img);
    } else {
        portrait.appendChild(placeholderEl("assets/images/portrait.jpg", "照片待上传"));
    }

    // 基本信息
    D.profile.info.forEach((i) => {
        const li = document.createElement("li");
        const label = document.createElement("span");
        label.className = "label";
        label.textContent = i.label;
        const value = document.createElement("span");
        value.className = "value";
        value.textContent = i.value;
        li.appendChild(label);
        li.appendChild(value);
        $("infoList").appendChild(li);
    });

    // 教育背景
    D.education.forEach((e) => {
        const item = document.createElement("div");
        item.className = "edu-item";
        const h4 = document.createElement("h4");
        h4.textContent = e.school;
        const meta = document.createElement("p");
        meta.className = "meta";
        meta.textContent = [e.major, e.period].filter(Boolean).join(" · ");
        item.appendChild(h4);
        item.appendChild(meta);
        if (e.note) {
            const note = document.createElement("p");
            note.className = "note";
            note.textContent = e.note;
            item.appendChild(note);
        }
        $("educationList").appendChild(item);
    });

    // 经历
    D.experiences.forEach((x) => {
        const li = document.createElement("li");
        const period = document.createElement("p");
        period.className = "period";
        period.textContent = x.period;
        const h4 = document.createElement("h4");
        h4.textContent = x.title;
        li.appendChild(period);
        li.appendChild(h4);
        if (x.org) {
            const org = document.createElement("p");
            org.className = "org";
            org.textContent = x.org;
            li.appendChild(org);
        }
        const p = document.createElement("p");
        p.textContent = x.desc;
        li.appendChild(p);
        $("experienceList").appendChild(li);
    });

    // 技能
    D.skills.forEach((s) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = s;
        $("skillList").appendChild(span);
    });

    // ---------- 04 联系 ----------
    D.contacts.forEach((c) => {
        const item = document.createElement("div");
        item.className = "contact-item";
        const label = document.createElement("p");
        label.className = "label";
        label.textContent = c.label;
        item.appendChild(label);
        if (c.link) {
            const a = document.createElement("a");
            a.href = c.link;
            a.textContent = c.value;
            item.appendChild(a);
        } else {
            const v = document.createElement("p");
            v.className = "value";
            v.textContent = c.value;
            item.appendChild(v);
        }
        $("contactGrid").appendChild(item);
    });
    $("resumeLink").href = D.resumePdf;

    // 简历文件是否存在（仅 http/https 下可检测；本地双击打开时跳过检测）
    if (location.protocol.startsWith("http") && D.resumePdf) {
        fetch(D.resumePdf, { method: "HEAD" }).then((r) => {
            if (!r.ok) $("resumeLink").title = "简历文件尚未上传：" + D.resumePdf;
        }).catch(() => {});
    }

    // ---------- 导航 ----------
    const header = $("siteHeader");
    const toggle = $("navToggle");
    const nav = $("siteNav");

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }));

    // 当前所在区块高亮
    const navLinks = Array.from(nav.querySelectorAll("a"));
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => sectionObserver.observe(s));

    // ---------- 滚动淡入 ----------
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
})();
