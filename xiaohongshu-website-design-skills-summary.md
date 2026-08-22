# 小红书「网站设计 Skill」收藏总结

整理日期：2026-08-10

## 范围与结论

本次从收藏页中读取到 364 篇可识别标题（页面显示共 390 篇），筛出 56 篇可能与网站设计、UI/UX、前端动效、AI 建站或 Skill 有关的笔记，并重点阅读了其中 21 篇。

这些收藏反复指向同一个结论：**高质量 AI 网站不是靠一句“做得高级一点”，而是靠“参考 → 设计系统 → 实现 → 审查 → 上线”的完整流程。** Skill 的主要价值不是替代设计判断，而是把判断标准、反模式和检查清单固定下来。

## 最值得保留的 Skill 与资源

| 资源 | 解决的问题 | 最适合的阶段 | 使用建议 |
|---|---|---|---|
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 减少模板味，改善布局、字体、留白和动效 | 初稿与重设计 | 用三个维度约束输出：设计变化度、动效强度、信息密度 |
| [Impeccable](https://github.com/pbakaus/impeccable) | 发现 AI 常见设计反模式，并做 audit、critique、polish | 设计前与交付前 | 先建立 `PRODUCT.md` / `DESIGN.md`，再逐项审查；它更像设计总监和质检员 |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 根据产品类型推荐风格、配色、字体和组件规则 | 从零搭设计系统 | 适合没有明确视觉方向的项目；与 Taste/Impeccable 有重叠，不必三者同时常驻 |
| [Emil Kowalski Design Engineering](https://github.com/emilkowalski/skills) | 交互细节、组件手感、动画决策 | 精修交互 | 重点不是“苹果皮肤”，而是可中断动画、速度继承、层次和物理感 |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | 把成熟品牌的设计语言变成 AI 可读规则 | 找参考、建立品牌方向 | 选一个主参考和一个辅助参考，不要把多个品牌混成拼盘 |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | 让 AI 正确实现复杂滚动与时间线动画 | 动效实现 | 只在 pin、scrub、横向滚动等复杂场景使用；普通 reveal/hover 保持轻量 |
| [React Bits](https://github.com/DavidHDev/react-bits) | 可复制的 React 动画与交互组件 | 局部增强 | 每页选 1–2 个记忆点即可，不要把组件库当特效自助餐 |
| [21st.dev](https://21st.dev/) | 可复用 UI 区块和页面片段 | 快速搭结构 | 先统一 token，再引入区块，否则容易出现风格不一致 |

收藏中还出现了 `Design Director`（面向网页、PPT、报告的六层设计审查）、`Open Design`、`Superdesign.dev`、Lottie、SVG、Awwwards、Land-book、Seesaw、MotionSites 和 Pinterest。前两项在笔记里更像作者整理或产品推荐，公开来源和版本不够明确，建议实际使用前再核对。

## 收藏里最重要的设计原则

### 1. 先给参考，再让 AI 写代码

不要只写“简约、高级、有苹果感”。更可靠的输入是：

- 2–4 个参考页面截图；
- 明确指出要借鉴的对象：版式、字体层级、配色、交互或品牌语气；
- 同时写清楚不想要什么；
- 让 AI 先总结视觉规律并生成 `DESIGN.md`，确认后再实现。

参考来源可以分工：Awwwards/Land-book 看整站与品牌；Seesaw/MotionSites 看排版和动效；21st.dev/React Bits 看可实现组件；Pinterest 更适合找图像和情绪板。

### 2. 用 DESIGN.md 固定视觉系统

收藏中多次出现的核心做法，是把设计决定从聊天里抽离出来，写成项目级规则：

- 产品定位、受众和语气；
- 主色、辅助色、背景色和语义色；
- 字体家族、字号层级和行高；
- 间距、网格、圆角、边框和阴影；
- 按钮、卡片、导航、表单的状态；
- 动效强度、时长、缓动和 reduced-motion 策略；
- 明确的反模式与禁用项；
- 响应式断点、触控目标和折叠方式。

`AGENTS.md` 告诉 AI “如何做项目”，`DESIGN.md` 告诉 AI “项目应该长什么样”。

### 3. 消灭典型的“AI 模板味”

高频反模式包括：

- 默认 Inter 字体、紫蓝渐变、到处毛玻璃；
- 所有内容都塞进大圆角卡片，甚至卡片套卡片；
- Hero 居中大标题 + 三列卡片的固定套路；
- 没有层级的留白、字号和颜色；
- 为了“高级”堆叠装饰和动画；
- 用自制 SVG 或 emoji 代替一致的图标系统；
- 在没有真实内容时伪造产品截图、品牌墙或状态数据。

应对方式不是换一种流行特效，而是强化内容层级、节奏、真实素材和一致的设计 token。

### 4. 微动效必须服务于反馈与理解

推荐掌握的动效类别可以归纳为：

- hover / press / focus 的即时反馈；
- 页面与组件进入、退出；
- 列表 stagger 与内容 reveal；
- 展开、折叠、抽屉、弹窗；
- shared-layout / morph；
- loading、skeleton、progress；
- 滚动触发、sticky、横向叙事；
- 拖拽、磁吸、回弹与速度继承；
- 数字、图表和状态变化；
- 空状态、成功状态和错误状态。

原则：动画可以被打断；尽量只动画 `transform` 和 `opacity`；支持 `prefers-reduced-motion`；每个页面只保留少数真正有意义的高强度动效。

### 5. 上线前不能只看桌面端截图

至少完成以下检查：

- 手机、平板、桌面三个主要宽度；
- 文字溢出、长标题、空数据、加载和错误状态；
- 键盘导航、焦点样式、对比度、图片替代文字；
- 动画性能、图片体积、字体加载和首屏速度；
- CTA 是否明确，导航是否稳定，表单是否可完成；
- 不同设备上的触控目标和弹窗行为；
- 真实浏览器逐屏验证，而不是只相信代码生成结果。

## 推荐的最小工作流

1. 写一页 brief：产品、用户、目标、内容优先级、技术栈。
2. 找 3 个参考：一个结构参考、一个视觉参考、一个动效参考。
3. 让 AI 提炼参考并创建 `DESIGN.md`，先确认再写页面。
4. 用 Taste Skill 或 UI/UX Pro Max 生成第一版；二选一即可。
5. 从 21st.dev 或 React Bits 引入少量确实需要的组件。
6. 复杂动效再使用 GSAP Skills；普通交互保持 CSS/Motion 级别。
7. 用 Impeccable 做 critique、audit、polish，并在真实浏览器验证响应式和可访问性。
8. 替换占位图与假文案，检查性能后再部署。

## 推荐组合

### 个人作品集 / 品牌官网

`Awesome DESIGN.md + Taste Skill + React Bits（少量）+ Impeccable`

### SaaS 落地页

`Taste Skill + 21st.dev + Impeccable`

### 数据产品 / 后台

`UI/UX Pro Max + 成熟组件库 + Impeccable`

这类页面应降低动效强度，提高信息密度和状态完整度。

### 强交互展示页

`Taste Skill + Emil Design Engineering + GSAP Skills + Impeccable audit`

## 可以直接交给 Codex 的任务说明

```text
请先不要写代码。先分析我提供的产品 brief 和 3 个参考页面，说明每个参考中值得借鉴的版式、字体、配色、留白、组件和动效，不要照搬品牌资产。

接着为项目创建 DESIGN.md，包含：视觉方向、颜色 token、字体层级、间距与网格、圆角和阴影、组件状态、动效原则、响应式规则、可访问性规则，以及明确的反模式清单。

我确认 DESIGN.md 后再实现页面。实现时保持内容层级清晰，不使用默认 AI 模板套路，不堆叠毛玻璃/渐变/大圆角卡片。每页最多设置 1–2 个强视觉记忆点。

完成后请在真实浏览器检查手机、平板和桌面布局，并对可访问性、性能、文字溢出、加载/错误/空状态做一次审查，再进行最终 polish。
```

## 重点小红书来源

- [5 个前端设计 Skill](https://www.xiaohongshu.com/explore/6a6abba7000000000f02ab28)
- [为什么 AI 网站需要好参考](https://www.xiaohongshu.com/explore/6a6593d5000000000503aea4)
- [Codex 网页构建流程](https://www.xiaohongshu.com/explore/6a5c1dfd00000000050389e4)
- [Taste Skill 与 Impeccable](https://www.xiaohongshu.com/explore/6a44eac2000000001101beb1)
- [苹果式设计工程 Skill](https://www.xiaohongshu.com/explore/6a58aaf90000000011014b9c)
- [Vibe Coding UI 进阶路径](https://www.xiaohongshu.com/explore/6a571e760000000017008220)
- [Claude 对话式交互网页教程](https://www.xiaohongshu.com/explore/6a34a46300000000110124bd)
- [Design Director Skill](https://www.xiaohongshu.com/explore/6a1835210000000035025ba3)
- [Awesome DESIGN.md 相关笔记](https://www.xiaohongshu.com/explore/6a02a8100000000036002ca2)
- [GSAP 动效 Skill 相关笔记](https://www.xiaohongshu.com/explore/6a1689cd0000000036031038)

## 注意事项

- 不要一次安装大量 Skill。规则重叠、相互冲突和上下文膨胀，可能让输出更差。
- 先从 `Taste Skill + Impeccable` 这个最小组合开始；只有遇到明确需求时再加地图、GSAP、图表或特定品牌 Skill。
- 收藏里的星标数、版本号和安装方式会变化；真正安装前以项目官方 README 为准。
- 部分小红书笔记是视频，网页端没有完整文字稿；上面的总结优先采用可读正文、评论中的内容摘要以及官方项目说明，并没有把视频标题当成已验证事实。
