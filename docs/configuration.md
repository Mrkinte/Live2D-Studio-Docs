---
title: 配置文件
outline: deep
---

# 配置文件

三个应用都使用 JSON 配置，保存在当前用户配置目录，程序读取时会用默认值补齐缺失字段。

## 配置目录

| 应用 | Windows |
| --- | --- |
| Live2D Studio | `%APPDATA%\live2d-studio\` |
| Live2D Pet | `%APPDATA%\live2d-pet\` |
| Live2D Wallpaper | `%APPDATA%\live2d-wallpaper\` |

壁纸的模型保存位置：

```text
<配置目录>/live2d-wallpaper/models/
```

## Live2D Studio

配置文件：`<配置目录>/live2d-studio/config.json`

```json
{
  "version": 1,
  "appearance": {
    "theme": "dark"
  }
}
```

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `appearance.theme` | `"dark"` | 主题，可选 `light`、`dark`、`auto` |

窗口布局、分栏宽度等界面状态由 Qt `QSettings` 单独保存，不在这个 JSON 中。

## Live2D Pet

配置文件：`<配置目录>/live2d-pet/config.json`

```json
{
  "version": 1,
  "model": "C:/Models/char/char.model3.json",
  "window": {
    "x": 120,
    "y": 80,
    "height": 420,
    "always_on_top": true,
    "edge_snap": true
  },
  "bubble": {
    "enabled": true
  },
  "line": {
    "enabled": true,
    "min_seconds": 20,
    "max_seconds": 45
  },
  "voice": {
    "enabled": true,
    "volume": 0.8
  },
  "cursor_tracking": true,
  "outfits": {
    "C:/Models/char/char.model3.json": {
      "outfit": "black"
    }
  }
}
```

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `model` | `""` | 上次打开的 `model3.json` |
| `window.x` / `window.y` | `null` | 窗口左上角坐标；`null` 表示自动放置 |
| `window.height` | `420` | 窗口高度，宽度按模型比例 |
| `window.always_on_top` | `true` | 窗口置顶 |
| `window.edge_snap` | `true` | 拖动时限制在屏幕内 |
| `bubble.enabled` | `true` | 显示台词气泡 |
| `line.enabled` | `true` | 自动播放待机台词 |
| `line.min_seconds` | `20` | 台词间隔下限（秒） |
| `line.max_seconds` | `45` | 台词间隔上限（秒） |
| `voice.enabled` | `true` | 播放动作声音 |
| `voice.volume` | `0.8` | 音量，`0–1` |
| `cursor_tracking` | `true` | 视线跟随鼠标 |
| `outfits` | `{}` | 按模型路径保存的换装选择 |

`line.min_seconds` 与 `line.max_seconds` 只影响随机间隔；两者顺序写反时程序会自动纠正。

## Live2D Wallpaper

配置文件：`<配置目录>/live2d-wallpaper/config.json`

```json
{
  "version": 1,
  "appearance": {
    "theme": "dark"
  },
  "monitors": {},
  "fps": 30,
  "interaction": {
    "sound": true,
    "volume": 0.8
  },
  "pause": {
    "fullscreen": true,
    "locked": true,
    "battery": false
  },
  "display": {
    "auto_reload": false
  }
}
```

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `appearance.theme` | `"dark"` | `light`、`dark`、`auto` |
| `monitors` | `{}` | 显示器设备名 → 显示器设置 |
| `fps` | `30` | 目标帧率，`10–120` |
| `interaction.sound` | `true` | 播放动作声音 |
| `interaction.volume` | `0.8` | 音量，`0–1` |
| `pause.fullscreen` | `true` | 全屏应用时暂停 |
| `pause.locked` | `true` | 锁屏时暂停 |
| `pause.battery` | `false` | 使用电池时暂停 |
| `display.auto_reload` | `false` | 模型文件变化时自动重载 |

### `monitors`

每个键是系统枚举出的显示器设备名，值为：

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `enabled` | 主屏 `true`，其他 `false` | 是否在该显示器渲染 |
| `inherit` | 主屏 `false`，其他 `true` | 是否继承主显示器设置 |
| `model` | `""` | 模型 `model3.json` 路径 |
| `animation.group` | `""` | 默认动画组 |
| `animation.index` | `-1` | 组内序号，`-1` 表示自动 |
| `loop` | `true` | 循环播放 |
| `fit` | `"cover"` | `cover`、`contain`、`original` |
| `scale` | `1.0` | 额外缩放 |
| `offset_x` | `0.0` | 水平偏移 |
| `offset_y` | `0.0` | 垂直偏移 |

主显示器不使用 `inherit`。非主屏开启 `inherit` 时，模型、动画、适配与缩放都跟随主屏。

### 每个模型的外观文件

壁纸会在模型目录写入 `.live2d-wallpaper.json`：

```json
{
  "version": 1,
  "expression": "微笑",
  "wardrobe": {
    "outfit": "black"
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `expression` | 默认表情的 `runtimeName` |
| `wardrobe` | 换装组 ID → 选项 ID |

该文件随模型目录一起移动，便于分发。

## 手动编辑配置

::: warning 先关闭应用
应用退出时可能写回配置。手动编辑前请先退出对应程序，修改后再启动，避免改动被覆盖。
:::

- 文件必须是 UTF-8 编码的 JSON 对象。
- 未知字段会保留，缺失字段会用默认值补齐。
- 类型不正确时，对应字段会退回默认值。
- 配置损坏时程序不会崩溃，而是使用默认配置运行。

## 重置配置

删除对应的 `config.json` 后重新启动即可。注意：

- 删除 `live2d-pet/config.json` 会丢失模型路径、窗口位置与换装选择。
- 删除 `live2d-wallpaper/config.json` 会丢失显示器配置与模型库引用；模型库目录本身不会删除。
- 删除 Studio 配置只会重置主题等偏好。
