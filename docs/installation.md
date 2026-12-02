---
title: 安装与运行
outline: deep
---

# 安装与运行

## 方式一：使用 uv 运行源码

### 环境要求

- Python **3.12**（项目要求 `>=3.12,<3.13`）
- [uv](https://docs.astral.sh/uv/)
- Windows

### 安装依赖

在项目根目录执行：

```bash
uv sync
```

`uv` 会根据 `.python-version` 与 `pyproject.toml` 准备虚拟环境，并安装 `live2d-py`、`py-moc3`、`pyside6`、`pyside6-fluent-widgets` 等依赖。

### 启动应用

```bash
# 编辑器
uv run live2d-studio

# 桌宠
uv run live2d-pet

# 动态壁纸
uv run live2d-wallpaper
```

也可以直接使用仓库中的入口脚本：

```bash
uv run python run_studio.py
uv run python run_pet.py
uv run python run_wallpaper.py
```

### 打开指定模型

三个应用都支持通过参数指定 `model3.json`：

```bash
uv run live2d-studio --model "D:/Models/char/char.model3.json"
uv run live2d-pet --model "D:/Models/char/char.model3.json"
uv run live2d-wallpaper --model "D:/Models/char/char.model3.json"
```

桌宠会记住上次使用的模型；壁纸会把指定模型应用到主显示器。

## 方式二：使用预构建版本

GitHub Releases 提供 Windows x64 产物：

| 产物 | 说明 |
| --- | --- |
| `Live2D Studio.exe` | 编辑器，解压后运行 |
| `Live2D Pet.exe` | 桌宠，解压后运行 |
| `Live2D Wallpaper.exe` | 动态壁纸，解压后运行并在设置窗口选择模型 |
| `Live2D-Suite-<version>-Setup.exe` | 安装包，一次安装三个组件并创建快捷方式 |

安装包会把三个程序安装到独立子目录，并可选创建桌面快捷方式。安装前会尝试结束正在运行的旧版本进程。

下载地址：[GitHub Releases](https://github.com/mrkinte/Live2D-Studio/releases)

## 模型目录要求

一个可以正常加载的 Live2D 模型通常包含：

```text
char/
  char.model3.json
  char.moc3
  textures/
    texture_00.png
  motions/
    idle.motion3.json
  expressions/
    smile.exp3.json
  sounds/
    voice_01.wav
```

其中：

- `.model3.json` 是入口文件，编辑器、桌宠和壁纸都通过它加载模型。
- `.moc3` 保存模型结构、Part、ArtMesh 与参数定义。
- 贴图、动作、表情、声音的路径以 `model3.json` 中的相对路径为准。
- 可选：与模型同名的 `<model>.live2d.json` 是 Atlas / 桌宠 / 壁纸使用的扩展清单。

## 首次运行

### 编辑器

1. 启动后选择 **文件 → 打开模型**，或按 `Ctrl+O`。
2. 选择 `.model3.json`。
3. 在预览区确认模型与动作正常加载。

### 桌宠

1. 启动时如果没有指定模型，会弹出文件选择框。
2. 选择 `.model3.json` 后，路径会写入桌宠配置，下次自动加载。

### 动态壁纸

1. 启动后会打开设置窗口。
2. 进入 **模型设置 → 导入**，选择一个模型文件夹，复制到模型库。
3. 回到 **显示设置**，为显示器选择模型与动画。

## 运行前建议

::: warning 先备份
编辑器会直接修改 `.moc3` 与 `model3.json`。虽然写入前会自动生成 `.bak-时间戳` 备份，仍建议在重要模型上先手动复制一份。
:::

- 关闭正在使用该模型的其他程序（Cubism Viewer、网页、其他桌宠实例等）。
- 不要把模型放在只读目录或需要管理员权限的路径下。
- 如果模型来自网络，先确认许可证允许修改与再分发。

## 卸载与清理

- 源码方式：删除虚拟环境与项目目录即可。
- 安装包方式：使用 Windows 的“应用和功能”卸载。
- 配置与模型库不会随程序删除，需要手动清理，位置见[配置文件](configuration.md)。

## 下一步

- 编辑模型：[编辑器指南](studio.md)