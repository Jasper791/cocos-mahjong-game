# Spine 资源修复报告

## 一、问题描述

Cocos Creator 编辑器提示以下错误：

```
Can not find texture "MJ_weihai_Text.png" for atlas "MJ_sichuan_Text.atlas.txt"
TypeError: Cannot read property 'setFilters' of null
```

## 二、问题原因

当从威海麻将（MJ_weihai_）复制资源到广东麻将（MJ_guangdong_）和四川麻将（MJ_sichuan_）时，只复制了文件内容，但没有更新文件名和 atlas.txt 文件中的图片引用。

### 2.1 四川麻将问题

| 文件 | 实际文件名 | atlas.txt 引用 | 状态 |
|------|-----------|---------------|------|
| 图片文件 | `MJ_sichuan_Text.png` | `MJ_weihai_Text.png` | ❌ 引用错误 |

### 2.2 广东麻将问题

| 文件 | 实际文件名 | 正确文件名 | 状态 |
|------|-----------|-----------|------|
| 图片文件 | `MJ_weihai_Text.png` | `MJ_guangdong_Text.png` | ❌ 文件名错误 |
| JSON文件 | `MJ_weihai_Text.json` | `MJ_guangdong_Text.json` | ❌ 文件名错误 |
| atlas.txt | `MJ_weihai_Text.atlas.txt` | `MJ_guangdong_Text.atlas.txt` | ❌ 文件名错误 |
| atlas.txt 引用 | `MJ_weihai_Text.png` | `MJ_guangdong_Text.png` | ❌ 引用错误 |

## 三、修复方案

### 3.1 四川麻将

**文件**：`assets/game/MJ_sichuan_/res/1/spine/text/MJ_sichuan_Text.atlas.txt`

**修改**：第 2 行
```
// 修改前
MJ_weihai_Text.png

// 修改后
MJ_sichuan_Text.png
```

### 3.2 广东麻将

#### 步骤1：重命名文件

| 旧文件名 | 新文件名 |
|---------|---------|
| `MJ_weihai_Text.png` | `MJ_guangdong_Text.png` |
| `MJ_weihai_Text.json` | `MJ_guangdong_Text.json` |
| `MJ_weihai_Text.atlas.txt` | `MJ_guangdong_Text.atlas.txt` |
| `MJ_weihai_Text.png.meta` | `MJ_guangdong_Text.png.meta` |
| `MJ_weihai_Text.json.meta` | `MJ_guangdong_Text.json.meta` |
| `MJ_weihai_Text.atlas.txt.meta` | `MJ_guangdong_Text.atlas.txt.meta` |

#### 步骤2：更新 atlas.txt 引用

**文件**：`assets/game/MJ_guangdong_/res/1/spine/text/MJ_guangdong_Text.atlas.txt`

**修改**：第 2 行
```
// 修改前
MJ_weihai_Text.png

// 修改后
MJ_guangdong_Text.png
```

## 四、修改的文件清单

### 4.1 四川麻将

| 文件 | 修改内容 |
|------|---------|
| [MJ_sichuan_Text.atlas.txt](file:///D:/workspace-sts/cocos_mahjong_web3/cocos-mahjong/assets/game/MJ_sichuan_/res/1/spine/text/MJ_sichuan_Text.atlas.txt) | 更新图片引用 |

### 4.2 广东麻将

| 文件 | 修改内容 |
|------|---------|
| `MJ_weihai_Text.png` → `MJ_guangdong_Text.png` | 重命名 |
| `MJ_weihai_Text.json` → `MJ_guangdong_Text.json` | 重命名 |
| `MJ_weihai_Text.atlas.txt` → `MJ_guangdong_Text.atlas.txt` | 重命名 |
| `MJ_weihai_Text.png.meta` → `MJ_guangdong_Text.png.meta` | 重命名 |
| `MJ_weihai_Text.json.meta` → `MJ_guangdong_Text.json.meta` | 重命名 |
| `MJ_weihai_Text.atlas.txt.meta` → `MJ_guangdong_Text.atlas.txt.meta` | 重命名 |
| [MJ_guangdong_Text.atlas.txt](file:///D:/workspace-sts/cocos_mahjong_web3/cocos-mahjong/assets/game/MJ_guangdong_/res/1/spine/text/MJ_guangdong_Text.atlas.txt) | 更新图片引用 |

## 五、清理缓存

删除了以下缓存文件以强制重新导入：

| 缓存文件 | 对应资源 |
|---------|---------|
| `library/imports/37/370fe91f-f2f0-407f-8523-2ee40773d47f.json` | MJ_sichuan_Text.atlas |
| `library/imports/6e/6ec49d4e-95e0-4466-9491-a16821ae4648.json` | MJ_sichuan_Text |
| `library/imports/de/decc4782-a80e-4fb5-8929-d7f2cd234d10.json` | MJ_sichuan_Text |

## 六、验证步骤

修复后需要在 Cocos Creator 中验证：

1. **重新打开项目**：关闭当前项目，重新打开 `cocos-mahjong` 项目
2. **检查错误**：查看编辑器底部的错误面板，确认没有"Can not find texture"相关错误
3. **预览验证**：运行游戏，进入广东麻将和四川麻将场景，确认 Spine 动画（如吃、碰、杠、胡等文字动画）显示正常

## 七、注意事项

### 7.1 资源复制的正确流程

当从一个模块复制资源到另一个模块时，需要注意：

1. **复制文件**：复制所有相关文件（.png、.json、.atlas.txt、.meta）
2. **重命名文件**：将文件名中的模块标识替换为目标模块（如 `MJ_weihai_` → `MJ_guangdong_`）
3. **更新引用**：更新 atlas.txt 文件中的图片名称引用
4. **更新 meta 文件**：meta 文件中的 `uuid` 会自动重新生成，无需手动修改

### 7.2 Spine 资源结构

一个完整的 Spine 动画资源包含：

| 文件类型 | 说明 |
|---------|------|
| `.json` | Spine 骨骼数据文件 |
| `.png` | 纹理图集图片 |
| `.atlas.txt` | 纹理图集描述文件，记录图片名称和各个子图的位置信息 |
| `.meta` | Cocos Creator 资源元数据文件 |

### 7.3 atlas.txt 文件格式

atlas.txt 文件的第一行是图片文件名，必须与实际 PNG 文件名称一致：

```
MJ_sichuan_Text.png      ← 这里必须是实际的图片文件名
size: 1339,327
format: RGBA8888
filter: Linear,Linear
repeat: none
...
```

## 八、总结

| 项目 | 状态 |
|------|------|
| 问题定位 | ✅ 已确认：四川麻将和广东麻将的 Spine 资源存在文件名与引用不一致的问题 |
| 修复方案 | ✅ 已实施：更新 atlas.txt 中的图片引用，并为广东麻将重命名所有资源文件 |
| 缓存清理 | ✅ 已完成：删除了相关缓存文件 |
| 验证状态 | ⏳ 待在编辑器中验证 |

修复后，广东麻将和四川麻将的 Spine 动画资源应该能够正常加载，不会再出现"Can not find texture"错误。