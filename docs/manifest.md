---
title: Atlas 清单格式
outline: deep
---

# Atlas 清单格式

Live2D Studio 可以在模型目录中生成一份扩展清单：

```text
char.model3.json  →  char.live2d.json
```

文件名由模型名决定：去掉 `.model3.json` 后加上 `.live2d.json`。清单与 `model3.json` 放在同一目录，路径引用都相对于模型目录。

这份清单被以下场景读取：

- **Atlas**：动作别名、动作分组、气泡台词、表情、换装。
- **Live2D Pet**：托盘菜单中的动作、表情与换装。
- **Live2D Wallpaper**：模型的默认表情与默认换装。

## 生成与编辑

在编辑器中：

1. 打开模型。
2. 进入 **Live2D 参数 → 导出 Atlas 清单**。
3. 在对话框中选择要导出的动作、表情与服装。
4. 编辑显示名、分组、台词、时长和默认值。
5. 保存为 `.live2d.json`。

再次打开 **导入清单** 可以继续编辑。未勾选的条目会记录在 `excluded` 字段，下次导入时保持未勾选状态。

## 完整示例

```json
{
  "format": "atlas-live2d-manifest",
  "version": 1,
  "name": "光辉",
  "defaultDuration": 4000,
  "motions": [
    {
      "id": "idle",
      "name": "待机",
      "group": "Idle",
      "file": "motions/idle.motion3.json",
      "text": "今天也请多关照。",
      "duration": 4200
    },
    {
      "id": "greet",
      "name": "打招呼",
      "group": "TapBody",
      "file": "motions/greet.motion3.json",
      "text": "你回来啦！"
    }
  ],
  "motionGroups": [
    {
      "id": "daily",
      "name": "日常",
      "motions": ["idle", "greet"]
    }
  ],
  "expressions": [
    {
      "id": "smile",
      "name": "微笑",
      "runtimeName": "微笑"
    }
  ],
  "wardrobe": [
    {
      "id": "outfit",
      "name": "服装",
      "parameter": "ParamClothes",
      "options": [
        {
          "id": "black",
          "name": "黑色",
          "value": 0
        },
        {
          "id": "white",
          "name": "白色",
          "value": 1
        }
      ]
    }
  ],
  "defaults": {
    "entryMotion": "idle",
    "expression": "微笑",
    "wardrobe": {
      "outfit": "black"
    }
  },
  "excluded": {
    "motions": ["Idle|motions/old.motion3.json"],
    "expressions": ["生气"],
    "wardrobe": ["ParamHat"],
    "wardrobeOptions": ["ParamClothes|2"]
  }
}
```

## 字段说明

### 顶层

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `format` | string | 固定为 `atlas-live2d-manifest`，用于识别文件类型 |
| `version` | number | 清单格式版本，当前为 `1` |
| `name` | string | 模型显示名，留空时使用模型文件名 |
| `defaultDuration` | number | 未单独设置时长的动作，气泡停留时间（毫秒），默认 `4000` |
| `motions` | array | 动作列表 |
| `motionGroups` | array | 动作分组（只影响菜单显示） |
| `expressions` | array | 表情列表 |
| `wardrobe` | array | 换装组列表 |
| `defaults` | object | 默认动作、默认表情、默认换装 |
| `excluded` | object | 编辑器中未勾选的条目，用于下次导入时恢复选择 |

### `motions[]`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 清单内唯一 ID，`motionGroups` 与 `defaults.entryMotion` 通过它引用 |
| `name` | 否 | 菜单与气泡中显示的名称，缺省为 `id` |
| `group` | 否 | `model3.json` 中的动作组名；省略时按文件路径匹配 |
| `file` | 是 | 动作文件相对路径，例如 `motions/idle.motion3.json` |
| `text` | 否 | 播放时气泡显示的台词 |
| `duration` | 否 | 气泡停留时间（毫秒），优先于 `defaultDuration` |

动作必须能在 `model3.json` 的 `FileReferences.Motions` 中找到对应项，否则会被跳过。

### `motionGroups[]`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 分组 ID |
| `name` | 否 | 菜单中显示的分组名，缺省为 `id` |
| `motions` | 是 | 动作 `id` 数组，按顺序显示 |

没有出现在任何分组中的动作会集中到“其他动作”分组。如果清单没有 `motions` 或分组为空，桌宠会退回按 `model3.json` 的动作组展示。

### `expressions[]`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 清单内唯一 ID |
| `name` | 否 | 菜单显示名 |
| `runtimeName` | 是 | 必须与 `model3.json` 的 `FileReferences.Expressions[].Name` 完全一致 |

如果清单没有 `expressions` 字段，桌宠与壁纸会直接使用 `model3.json` 中登记的全部表情。

### `wardrobe[]`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 换装组 ID |
| `name` | 否 | 菜单显示名 |
| `parameter` | 是* | 单参数换装时使用的参数 ID |
| `parameters` | 是* | 多参数换装时使用的参数 ID 数组 |
| `options` | 是 | 选项列表 |

\* `parameter` 与 `parameters` 至少提供一个。多个换装组不能共用同一个参数。

#### `options[]`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 选项 ID |
| `name` | 否 | 选项显示名 |
| `value` | 否* | 单参数选项的取值 |
| `values` | 否* | 多参数选项的取值对象，例如 `{"ParamClothes": 1, "ParamHat": 0}` |

\* `value` 与 `values` 至少提供一个。`values` 中的参数必须在当前组的参数列表中，值必须是数字。

### `defaults`

| 字段 | 说明 |
| --- | --- |
| `entryMotion` | 默认进入动作，值为某个 `motions[].id`；缺省时优先选择 `Idle` 组，否则选第一个动作 |
| `expression` | 默认表情，值为某个 `expressions[].runtimeName` |
| `wardrobe` | 默认换装，格式为 `{ "换装组 id": "选项 id" }` |

无效或已取消勾选的默认值会被忽略。

### `excluded`

保存编辑器中的勾选状态：

| 键 | 内容 |
| --- | --- |
| `motions` | 未导出的动作，格式为“动作组 + 分隔符 + 文件路径” |
| `expressions` | 未导出的表情 `runtimeName` |
| `wardrobe` | 未导出的换装组参数签名 |
| `wardrobeOptions` | 未导出的换装选项签名 |

运行时不会读取 `excluded`，它只用于编辑器下一次导入时恢复选择。

## 与 exp3 的关系

换装与表情的取值来自 Cubism 表达式文件 `.exp3.json`：

- 只支持 `Blend: "Add"` 的参数。
- `Meta.studioKind` 为 `expression` 时归入表情，为 `wardrobe` 时归入换装。
- 生成清单时，Studio 会读取这些文件并汇总参数取值。

## 容错行为

- 清单缺失：桌宠与壁纸退回使用 `model3.json` 的动作组与表情。
- 动作文件找不到：该动作被跳过。
- 表情 `runtimeName` 不存在：该表情被跳过。
- 换装参数不存在或值非法：对应选项被跳过。
- 清单不是合法 JSON：视为没有清单，并回退到运行时数据。

## 长度限制

为避免生成异常大的清单，读取时会截断：

| 字段 | 上限 |
| --- | --- |
| ID | 64 字符 |
| 名称 | 128 字符 |
| 文件路径 | 1024 字符 |
| 台词 | 512 字符 |
