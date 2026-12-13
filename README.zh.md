# dsh-harunosakura-theme

[English](README.md) · **中文**

把「春日樱花」的配色印象移植到 DeepSeek Harness Web GUI 的主题插件：浅色是奶油纸与樱粉，
深色是梅色暮樱或月夜紫樱，再以新叶绿和花蕊金作为点缀。

## 三套变体

| 变体 | 方案 | 何时生效 |
| --- | --- | --- |
| 樱昼 Sakura Bloom | 浅色 | 浅色外观（跟随系统时为系统浅色） |
| 樱暮 Sakura Dusk | 深色 | 深色外观 + 选中「樱暮」 |
| 夜樱 Night Sakura | 深色 | 深色外观 + 选中「夜樱」 |

### 界面截图

| 樱昼 Sakura Bloom | 樱暮 Sakura Dusk | 夜樱 Night Sakura |
| --- | --- | --- |
| ![奶油纸底色与樱粉点缀的 Web 界面](docs/screenshots/bloom.png) | ![梅色底与粉紫点缀的 Web 界面](docs/screenshots/dusk.png) | ![月夜紫底与樱粉点缀的 Web 界面](docs/screenshots/night.png) |

内置的「浅色 / 深色 / 跟随系统」偏好仍然决定当前是浅色还是深色；插件只在其上叠加樱花的
alias token 层，因此系统配色切换、外观卡片和字体设置都照常工作。

## 配色

| 角色 | 樱昼 | 樱暮 | 夜樱 |
| --- | --- | --- | --- |
| 背景 base | `#fdf6f3` | `#1e151a` | `#16131d` |
| 卡片 surface | `#fffbfa` | `#271c22` | `#1f1a29` |
| 主色 skra（樱粉） | `#a83258` | `#f2a3ba` | `#f4a6c2` |
| 错误 love | `#a8352e` | `#f28b80` | `#f78f8f` |
| 紫藤 iris | `#784c8a` | `#d3a6dc` | `#c9a8f2` |
| 新叶 leaf | `#306944` | `#93cba1` | `#92c9a5` |
| 花蕊 gold | `#81530d` | `#e9b76f` | `#ecc37b` |
| 文字 text | `#443039` | `#f7e9e9` | `#f0e8f6` |


## 使用

1. 安装并启用本插件后，界面会自动切换主题。
2. 打开 **设置 > 通用**，找到 **樱花配色** 行：
   - **樱昼** 是浅色变体，点击会把外观切换到浅色；
   - **樱暮** 与 **夜樱** 是两套深色变体，点击会把外观切换到深色；
   - 点击变体卡片会替换掉 **跟随系统**；点击已经选中的卡片不会改变外观。需要恢复时请用上方的 **外观** 卡片重新选择。
3. 行底部会显示当前深色变体与保存状态。

深色变体保存在 profile 配置里：插件行 `harunosakura-theme` 的 `config.darkVariant`，由 DSH
设置服务写入 profile 的 `cordis.patch.yml`。因此刷新、重启 DSH 或换浏览器都会保留，也可以直接
编辑该行手动设置。


## 已知限制

- 写入依赖 profile 启用 DSH 设置服务与 `configForms`（Web 应用自带）。若该服务缺失，主题仍然生效，
  但没有设置行、也无法保存；此时可手动编辑 profile patch 中 `harunosakura-theme` 行的 `config.darkVariant`。
- 「浅色」始终等于樱昼，不提供第二套浅色变体。
- 主题叠加在内置配色之上；「跟随系统」只按系统浅色/深色切换，不会按系统时间切换整套樱花配色。
- 若同时启用其他 token 主题插件，后加载的插件会覆盖同名 token；保留一个主题插件可避免选择冲突。
- 设置行目前提供英文与中文；其他界面语言回退到英文。


## Thirdparty

调色盘结构与框架参考了 Rosé Pine 主题
