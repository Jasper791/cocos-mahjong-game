# ConfirmDialog 缺失资源修复报告

## 一、问题描述

Cocos Creator 编辑器提示以下错误：

```
The Asset used by component "cc.Sprite" in prefab "ConfirmDialog.prefab" is missing.
Node path: "ConfirmDialog/Dialog/Title"
Missing uuid: "b110342f-9d54-46c8-98b1-052cc6850755"
```

涉及文件：
- `assets/game/MJ_weihai_/res/1/prefab/ConfirmDialog.prefab`
- `assets/game/MJ_guangdong_/res/1/prefab/ConfirmDialog.prefab`
- `assets/game/MJ_sichuan_/res/1/prefab/ConfirmDialog.prefab`

## 二、问题原因

三个麻将模块的 `ConfirmDialog.prefab` 中，`Dialog/Title` 节点的 `cc.Sprite` 组件引用了一个不存在的资源 UUID `b110342f-9d54-46c8-98b1-052cc6850755`。

这通常是因为：
1. 从其他项目或模块复制预制体时，相关图片资源没有一起复制
2. 资源文件被删除或移动，但预制体中的引用没有更新

## 三、修复方案

将缺失的 UUID 替换为项目中已存在的有效资源：

| 替换项 | 原值 | 新值 |
|--------|------|------|
| SpriteFrame UUID | `b110342f-9d54-46c8-98b1-052cc6850755` | `91fad923-f5ae-42ed-972f-e316ed0c684d` |
| 对应的资源文件 | 不存在 | `assets/game/MJ_weihai_/res/1/img/TextBG@2x.png` |

### 3.1 使用的资源信息

**文件路径**：`assets/game/MJ_weihai_/res/1/img/TextBG@2x.png`

**Meta 信息**（来自 TextBG@2x.png.meta）：
```json
{
  "ver": "2.3.7",
  "uuid": "7bd90e07-531c-4f20-aa93-f11b3d28d080",
  "importer": "texture",
  "type": "sprite",
  "width": 168,
  "height": 24,
  "subMetas": {
    "TextBG@2x": {
      "uuid": "91fad923-f5ae-42ed-972f-e316ed0c684d",
      "importer": "sprite-frame"
    }
  }
}
```

**说明**：这是一个 168×24 的文本背景图片，适合作为对话框标题背景。

## 四、修改的文件

### 4.1 MJ_weihai_

**文件**：`assets/game/MJ_weihai_/res/1/prefab/ConfirmDialog.prefab`

**修改位置**：第 529 行
```json
// 修改前
"_spriteFrame": {
  "__uuid__": "b110342f-9d54-46c8-98b1-052cc6850755"
}

// 修改后
"_spriteFrame": {
  "__uuid__": "91fad923-f5ae-42ed-972f-e316ed0c684d"
}
```

### 4.2 MJ_guangdong_

**文件**：`assets/game/MJ_guangdong_/res/1/prefab/ConfirmDialog.prefab`

**修改位置**：第 529 行（同上）

### 4.3 MJ_sichuan_

**文件**：`assets/game/MJ_sichuan_/res/1/prefab/ConfirmDialog.prefab`

**修改位置**：第 529 行（同上）

## 五、清理缓存

删除了以下缓存文件以强制重新导入：
- `library/imports/69/69c1e034-ca51-459b-a614-62cdedb24c45.json`
- `library/imports/86/86fc161b-8ac7-4cce-857e-ebea60de554e.json`
- `library/imports/d6/d6f0f9ec-b2a6-4d55-9e51-eb14e90618c8.json`

## 六、验证步骤

修复后需要在 Cocos Creator 中验证：

1. **重新打开项目**：关闭当前项目，重新打开 `cocos-mahjong` 项目
2. **检查错误**：查看编辑器底部的错误面板，确认没有"Missing"相关错误
3. **预览验证**：运行游戏，打开 ConfirmDialog，确认标题背景显示正常

## 七、注意事项

### 7.1 资源引用问题

当从其他项目或模块复制预制体时，需要注意：
- 相关资源文件必须一起复制
- 如果资源已在当前项目中存在，需要更新引用的 UUID
- 建议在编辑器中手动重新绑定资源，而不是直接修改 UUID

### 7.2 更好的解决方案

如果需要三个麻将模块使用各自独立的标题背景图片，可以：
1. 在每个模块的 `res/1/img/` 目录下添加各自的 `TextBG@2x.png` 文件
2. 在编辑器中重新绑定 Sprite 组件的 spriteFrame
3. 这样可以避免跨模块的资源依赖

### 7.3 全局资源共享

项目中可以考虑创建一个 `assets/common/res/` 目录存放共享资源，这样：
- 所有模块都可以引用同一套资源
- 避免资源重复
- 方便统一管理和更新

## 八、总结

| 项目 | 状态 |
|------|------|
| 问题定位 | ✅ 已确认：三个 ConfirmDialog.prefab 引用了缺失的资源 UUID |
| 修复方案 | ✅ 已实施：替换为项目中已存在的 TextBG@2x.png |
| 缓存清理 | ✅ 已完成：删除了相关缓存文件 |
| 验证状态 | ⏳ 待在编辑器中验证 |

修复后，三个麻将模块的 ConfirmDialog 预制体应该能够正常加载标题背景图片，不会再出现"Missing"错误。