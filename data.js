/*
 * ============================================================
 *  内容配置文件 —— 你的所有文字内容都在这里改，不用碰其他文件
 * ============================================================
 *
 *  文件放哪里：
 *    图片  → assets/images/   （jpg / png / webp）
 *    视频  → assets/videos/   （mp4）
 *    简历  → assets/docs/resume.pdf
 *
 *  写路径时从 assets/ 开始写，例如 "assets/images/poster-01.jpg"
 *  文件没放进去也没关系，页面会显示「待上传」占位块，放好后自动替换。
 */

window.SITE_DATA = {

    // ---------- 站点基本信息 ----------
    site: {
        title: "个人作品集 | 影像 · 视觉 · 创意",   // 浏览器标签页标题
        logo: "PORTFOLIO"                           // 左上角 logo 文字
    },

    // ---------- 个人信息 ----------
    profile: {
        name: "你的名字",
        tagline: "用照片与影像记录想法，也用作品讲述自己的创作方向。",
        role: "影像创作 · 个人作品集",
        photo: "assets/images/portrait.jpg",        // 个人照片，可留空 ""

        // 下面会显示在照片下方，可自行增减条目
        info: [
            { label: "学校 / 专业", value: "请填写你的学校与专业" },
            { label: "求职方向",    value: "请填写意向岗位或合作方向" },
            { label: "所在地",      value: "请填写所在城市" }
        ]
    },

    // ---------- 首屏的三个关键数据 ----------
    stats: [
        { value: "01", label: "影像作品" },
        { value: "02", label: "照片与视觉" },
        { value: "03", label: "个人简历" }
    ],

    // ---------- 01 影像作品 ----------
    videosDesc: "精选视频作品。将你的视频文件放入 assets/videos/，再在此处填写作品信息。",
    videos: [
        {
            title: "视频作品 01",
            desc: "填写作品简介、你的职责与创作亮点。",
            src: "assets/videos/work-01.mp4",         // 视频文件
            poster: "assets/images/video-01-cover.jpg", // 封面图，可留空 ""
            tags: ["作品类型", "你的职责"]
        },
        {
            title: "视频作品 02",
            desc: "填写作品简介、你的职责与创作亮点。",
            src: "assets/videos/work-02.mp4",
            poster: "",
            tags: ["作品类型", "你的职责"]
        },
        {
            title: "视频作品 03",
            desc: "填写作品简介、你的职责与创作亮点。",
            src: "assets/videos/work-03.mp4",
            poster: "",
            tags: ["作品类型", "你的职责"]
        }
        // 需要更多作品，复制上面一段并修改即可
    ],

    // ---------- 02 作品图集 ----------
    galleryDesc: "摄影、海报与视觉作品。点击图片可查看大图。",
    gallery: [
        { src: "assets/images/snow-temple-01.jpg", title: "雪中寺庙", note: "雪景摄影" },
        { src: "assets/images/snow-temple-02.jpg", title: "雪中的寺庙与雕塑", note: "雪景摄影" },
        { src: "assets/images/work-01.jpg", title: "视觉作品 01", note: "填写创作背景、工具或年份" },
        { src: "assets/images/work-02.jpg", title: "视觉作品 02", note: "" },
        { src: "assets/images/work-03.jpg", title: "视觉作品 03", note: "" },
        { src: "assets/images/work-04.jpg", title: "视觉作品 04", note: "" },
        { src: "assets/images/work-05.jpg", title: "视觉作品 05", note: "" },
        { src: "assets/images/work-06.jpg", title: "视觉作品 06", note: "" }
        // 需要更多图片，复制上面一段并修改即可
    ],

    // ---------- 03 教育背景 ----------
    education: [
        {
            school: "请填写学校与学院",
            major: "请填写专业与学历",
            period: "请填写起止时间",
            note: "可补充主修课程、荣誉或相关成果"
        }
    ],

    // ---------- 03 项目 / 实践经历（按时间倒序） ----------
    experiences: [
        {
            period: "起止时间",
            title: "项目名称 · 你的角色",
            org: "公司 / 机构 / 项目团队",
            desc: "介绍你的工作内容、使用的方法，以及可量化的成果。"
        },
        {
            period: "起止时间",
            title: "项目名称 · 你的角色",
            org: "公司 / 机构 / 项目团队",
            desc: "介绍你的工作内容、使用的方法，以及可量化的成果。"
        }
    ],

    // ---------- 03 技能与工具 ----------
    skills: ["请填写你掌握的软件与工具"],

    // ---------- 04 联系方式 ----------
    contactDesc: "欢迎联系我，期待交流与合作。",
    contacts: [
        { label: "电话", value: "请填写联系电话", link: "" },
        { label: "邮箱", value: "请填写联系邮箱", link: "" }
    ],
    resumePdf: "assets/docs/resume.pdf",   // 简历 PDF，放在 assets/docs/ 下

    footer: "© 2026 你的名字"
};
