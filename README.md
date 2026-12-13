# 潮影 · Shadow Print

用现代皮影和套色版画设计游戏角色、异兽与技能动画。让玩家先看清谁在发力，再看清力量沿什么路径抵达哪里。

A Codex skill for designing expressive cut-paper characters, creatures and motion-driven game effects. Includes three interactive Canvas studies that run offline. The guides and demo controls are in Chinese.

[下载 Skill / Download ZIP](https://github.com/seelee1/shadow-print/releases/latest/download/shadow-print.zip) · [创作指南](skills/shadow-print/SKILL.md) · [English quick start](#english-quick-start)

![驮城鹿把花送上枯枝，调频蝉让两道声纹在空中交会。](media/duet.webp)

**驮城鹿 · 春山** 把远山和楼阁藏进腹腔。鹿角上扬时，枝端的一朵花离开角尖，落在另一根枯枝上。

**调频蝉 · 合声** 把节拍刻进机械翼脉。两侧前翼展开时，两道声纹沿弧线相遇，变成一排跳动的刻度。

这两只生物共用一条设计原则。先从身体找出一个有来由的形状，让它决定动作怎样发生。题材、配色和材质都可以换。

## 安装与试用

1. 下载 [shadow-print.zip](https://github.com/seelee1/shadow-print/releases/latest/download/shadow-print.zip) 并解压。也可以从本仓库取出 [skills/shadow-print](skills/shadow-print) 整个目录。
2. 将 `shadow-print` 文件夹放入 Codex 的用户技能目录。默认布局为 `~/.codex/skills/shadow-print/SKILL.md`。如果设置了 `CODEX_HOME`，使用其下的 `skills` 目录。更新前请先保留自己的本地改动。
3. 在 Codex 中打开新会话，输入 `$shadow-print` 和创作需求。可以从下面的提示词开始。

> 用 $shadow-print 设计一只在风里折叠的纸鳐。它能把一粒青色种子送进沙缝。让玩家在 100 像素高的画面里看出种子有没有落进去。做一个能暂停、逐帧查看的离线动画。

## 先玩一遍

解压后用浏览器直接打开下列 HTML。保留相邻的 JavaScript 文件即可，无需构建、服务器或网络连接。GitHub 文件页展示源码。

| 本地入口 | 建议试试 |
| --- | --- |
| [assets/atlas.html](skills/shadow-print/assets/atlas.html) | 选鹿或蝉，点「交接」，用数字键 1–6 在同一姿势下切换剪影、套色、刻纹、点睛、演出和轨迹。勾选 100 px 查看缩图。 |
| [assets/press.html](skills/shadow-print/assets/press.html) | 保留「匹配墨量」，拖动峰位，观察相同羽片上的定宽线与尖收色片。打开「显示轨线」看控制点。 |
| [assets/study.html](skills/shadow-print/assets/study.html) | 将观星师停在 599 和 640 毫秒，切换解锁、封闭与错过，检查三种结果何时分开。 |

## 画法与实现

| 想解决的问题 | 阅读 | 可复用代码 |
| --- | --- | --- |
| 怎样为不同题材建立各自的轮廓和视觉重心 | [构图与变奏](skills/shadow-print/references/voice.md) · [影人绘制](skills/shadow-print/references/characters.md) | [分片影人](skills/shadow-print/assets/study.js) |
| 怎样让纹样随身体弯曲 | [生物与内刻](skills/shadow-print/references/living.md) | [曲线与刻纹](skills/shadow-print/assets/carve.js) · [鹿](skills/shadow-print/assets/stag.js) · [蝉](skills/shadow-print/assets/cicada.js) |
| 怎样让动作、挂点和笔触同步 | [动作算法](skills/shadow-print/references/motion.md) · [特效绘制](skills/shadow-print/references/effects.md) | [骨链与笔触](skills/shadow-print/assets/ink.js) |
| 怎样把末端速度交给飞行物 | [动作的交接](skills/shadow-print/references/relay.md) | [交接曲线](skills/shadow-print/assets/relay.js) · [双生演出](skills/shadow-print/assets/performance.js) |

[使用与迁移](skills/shadow-print/references/transfer.md)介绍了坐标、图层、时间单位和文字提示词。引擎接入时，按实际游戏的接触事件决定结果。示例使用预设的时间和落点。

从仓库根目录运行两组独立的 Node.js 测试即可检查曲线、速度连续性和回放。无需安装依赖。

```sh
node skills/shadow-print/scripts/check-carve.cjs
node skills/shadow-print/scripts/check-relay.cjs
```

## English quick start

Download [shadow-print.zip](https://github.com/seelee1/shadow-print/releases/latest/download/shadow-print.zip) and extract the `shadow-print` folder into `~/.codex/skills/` or `$CODEX_HOME/skills/`. Keep `SKILL.md` directly inside `shadow-print`. Start a new Codex session and try this prompt.

> Use $shadow-print to animate a paper moth carrying a spark. Make a successful landing and a miss readable at 100 pixels. Give me a local HTML preview with frame stepping.

To preview the art without installing the skill, open `assets/atlas.html` in the extracted folder. Use Space to play or pause, arrow keys to step, and 1–6 to inspect the layers. Open `assets/press.html` to compare carving techniques or `assets/study.html` to explore a character rig and three possible outcomes.
