| 属性名 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 文件后缀名 | string | unknow |
| size | 图标大小 | number | 40 |

### type 支持的文件类型

- `doc` - Word 文档
- `docx` - Word 文档
- `gif` - GIF 图片
- `html` - HTML 文件
- `jpg` - JPG 图片
- `md` - Markdown 文件
- `mp3` - 音频文件
- `mp4` - MP4 视频
- `pdf` - PDF 文档
- `png` - PNG 图片
- `ppt` - PowerPoint 演示文稿
- `pptx` - PowerPoint 演示文稿
- `rar` - RAR 压缩包
- `svg` - SVG 矢量图
- `txt` - 纯文本文件
- `webp` - WebP 图片
- `xls` - Excel 表格
- `xlsx` - Excel 表格
- `zip` - ZIP 压缩包

音频类扩展名 `wav`、`m4a`、`aac`、`ogg`、`flac`、`amr`、`wma` 与 `mp3` 共用同一个音频图标，`jpeg` 与 `jpg` 共用同一个图标。

扩展名不区分大小写，`MP3`、`MP4`、`JPG` 等大写写法同样能匹配到对应图标。

其他不支持的文件类型将显示为通用图标，可通过 `preset` 扩展。

### preset

扩展或覆盖文件类型图标，在应用初始化时调用一次。注册表挂在 `globalThis` 上，多个联邦远程组件各自打包本库时共用同一份扩展。

```javascript
import { preset } from '@kne/react-file-type';

preset({
  icons: { glb: GlbIcon },
  alias: { gltf: 'glb', log: 'txt' }
});
```

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| icons | 类型 key 到图标组件的映射，可新增或覆盖内置图标；图标组件接收 `width` / `height` | object | - |
| alias | 扩展名（不含点、小写）到类型 key 的映射，优先于内置别名 | object | - |

### globalParams

当前生效的扩展配置 `{ icons, alias }`，只读查看用。
