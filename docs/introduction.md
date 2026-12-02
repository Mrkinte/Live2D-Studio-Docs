---
title: 项目介绍
outline: deep
---

# 项目介绍

Live2D Studio 是一个围绕 Live2D Cubism **MOC3** 模型构建的桌面工具集。它不依赖 Cubism Editor，直接读取模型文件，提供编辑、预览、动作处理与桌面运行能力。

项目包含三个可以独立运行的应用：

| 应用 | 定位 | 主要能力 |
| --- | --- | --- |
| **Live2D Studio** | 编辑器 | Part / ArtMesh 可见性、参数默认值、动作合并、HitAreas 点击绑定、exp3 表情 / 换装、Atlas 清单 |
| **Live2D Pet** | 桌宠 | 透明桌面窗口、点击动作、台词气泡、语音、视线跟随、换装与表情菜单 |
| **Live2D Wallpaper** | 动态壁纸 | 桌面图标层下渲染、多显示器、模型库、外观、帧率与暂停策略 |

## 解决什么问题

从网上下载的 Live2D 模型，通常没有原始工程文件，只有导出的.moc3和一系列.json文件，Studio可以方便的改写这些文件，实现二次修改，以下是一些功能参考：

- 深度隐藏 Part 或 ArtMesh ，比如隐藏背景，适合用于桌宠、看板娘，只显示角色。
- 修改参数默认值、绑定一组参数成表情或换装。
- 把多段动作拼成一段。
- 给点击区域绑定动作。
- 为动作设置别名、台词与分组。

## 与 Atlas 的关系

[Atlas](https://github.com/mrkinte/Atlas) 是一款个人 NAS 导航页，支持展示 Live2D 角色。Live2D Studio最初其实是为它开发的配套软件，用以生成配套的描述文件，提供人类友好的交互方式，之后才衍生出了桌宠和壁纸功能，现在桌宠与壁纸也读取同一份清单，因此一次配置可以在三个应用间复用。

```text
<model>.model3.json  →  <model>.live2d.json
```

清单字段详见 [Atlas 清单格式](manifest.md)。

## 技术栈

| 组件 | 用途 |
| --- | --- |
| Python 3.12 | 运行环境 |
| PySide6 + PySide6-Fluent-Widgets | 桌面界面 |
| live2d-py | Cubism 模型渲染与动作播放 |
| py-moc3 | 读写 MOC3 结构 |
| uv | 依赖与运行管理 |
| PyInstaller / Nuitka / Inno Setup | Windows 打包与安装包 |