---
title: 桌宠
outline: deep
---

# Live2D 桌宠

Live2D Pet 是一个轻量的透明桌面角色。它把模型放在桌面上，支持点击动作、台词气泡、动作语音、视线跟随和换装。

![Live2D 桌宠](/images/home/pet.png)

## 启动

首次启动时如果没有配置模型，会弹出文件选择框。选择 `.model3.json` 后，路径会写入桌宠配置，下次直接加载。

也可以显式指定模型：

```bash
live2d-pet.exe --model "D:/Models/char/char.model3.json"
```

## 桌面交互

| 操作 | 效果 |
| --- | --- |
| 左键拖动 | 移动桌宠位置 |
| 单击模型 | 命中 `HitAreas` 时播放对应动作组 |
| 右键 | 打开托盘菜单 |
| 双击托盘图标 | 显示 / 隐藏桌宠 |
| 鼠标移动 | 开启“视线跟随”后，模型会看向鼠标 |

单击时的匹配顺序：

1. 先检查 `model3.json` 的 `HitAreas`，`IsAreaHit` 命中后播放 `HitAreas[].Name` 对应的动作组。
2. 如果没有命中，再调用 `HitPart`，若 Part ID 本身是动作组名，也会播放。

因此，没有配置 `HitAreas` 的模型仍然可以通过 Part 名获得基础点击反馈。

## 托盘菜单

| 菜单项 | 说明 |
| --- | --- |
| **隐藏桌宠 / 显示桌宠** | 切换窗口可见性 |
| **自动播放** | 开关随机待机台词 |
| **台词气泡** | 开关气泡显示 |
| **播放声音** | 开关动作语音 |
| **视线跟随** | 开关鼠标跟随 |
| **开机自启** | 写入当前用户启动项 |
| **编辑尺寸** | 解锁窗口边缘缩放，显示虚线边框 |
| **窗口置顶** | 开关 `WindowStaysOnTopHint` |
| **边缘吸附** | 拖动时限制在屏幕可见范围内 |
| **换装** | 按清单中的换装组选择选项 |
| **表情** | 播放清单中的表情 |
| **动作** | 播放清单分组的动作 |
| **打开模型…** | 选择新的 `model3.json` |
| **重新加载模型** | 重新读取当前模型 |
| **打开 Live2D Studio** | 启动编辑器 |
| **退出** | 关闭桌宠 |

换装、表情和动作菜单来自 `<model>.live2d.json` 清单。没有清单时，动作菜单会退回按 `model3.json` 的动作组展示，表情则使用 `model3.json` 中登记的表情。

## 台词与气泡

待机台词由清单中带 `text` 的动作驱动：

- 在随机的 `min_seconds` 到 `max_seconds` 秒之间挑选一个台词动作播放。
- 气泡显示台词，停留时间由动作的 `duration` 或清单的 `defaultDuration` 决定。
- 如果动作绑定了 `Sound`，会同时播放语音。
- 播放期间不会重复触发，动作结束后重新计时。

相关配置：

```json
{
  "bubble": { "enabled": true },
  "line": {
    "enabled": true,
    "min_seconds": 20,
    "max_seconds": 45
  },
  "voice": {
    "enabled": true,
    "volume": 0.8
  }
}
```

## 换装与表情

- 换装选项来自清单的 `wardrobe`，每个选项会把一组参数设置为固定值。
- 选择的换装会按模型路径保存在配置的 `outfits` 字段中，下次启动恢复。
- 清单中的 `defaults.wardrobe` 提供初始选择；用户选择优先。
- 表情会调用模型的 `SetExpression`，可随时切换。

## 窗口与配置

桌宠配置位于用户配置目录的 `live2d-pet/config.json`：

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `model` | `""` | 上次使用的 `model3.json` 路径 |
| `window.x` / `window.y` | `null` | 上次窗口位置 |
| `window.height` | `420` | 窗口高度，宽度按比例 |
| `window.always_on_top` | `true` | 窗口置顶 |
| `window.edge_snap` | `true` | 边缘吸附 |
| `bubble.enabled` | `true` | 显示台词气泡 |
| `line.enabled` | `true` | 自动播放待机台词 |
| `line.min_seconds` | `20` | 随机间隔下限 |
| `line.max_seconds` | `45` | 随机间隔上限 |
| `voice.enabled` | `true` | 播放动作声音 |
| `voice.volume` | `0.8` | 音量，`0–1` |
| `cursor_tracking` | `true` | 视线跟随鼠标 |
| `outfits` | `{}` | 每个模型保存的换装选择 |

完整路径见[配置文件](configuration.md)。

## 下一步

- 准备台词与换装：[Atlas 清单格式](manifest.md)
- 编辑模型：[编辑器指南](studio.md)
- 做成壁纸：[动态壁纸](wallpaper.md)
