<!--START_SECTION:DOC_MD-->

# react-file-type

### 描述

显示文件类型图标

### 安装

```shell
npm i --save @kne/react-file-type
```

### 概述

根据文件后缀名显示对应的文件图标组件，支持 19 种常见文件格式（含 mp3 等音频格式）。


### 示例

#### 示例代码

- 基本用法
- 支持20种文件格式，包括：doc | docx | gif | html | jpg | md | mp3 | mp4 | pdf | png | ppt | pptx | rar | svg | txt | webp | xls | xlsx | zip，jpeg 与 jpg 共用图标
- fileType(@kne/current-lib_react-file-type),space(antd/lib/space)

```jsx
const { default: FileType } = fileType;
const { default: Space } = space;
const BaseExample = () => {
  return (
    <Space direction="vertical" size="large">
      <div>
        <div style={{ marginBottom: 12, fontWeight: 'bold' }}>支持的文件格式：</div>
        <Space wrap>
          <FileType type="doc" />
          <FileType type="docx" />
          <FileType type="gif" />
          <FileType type="html" />
          <FileType type="jpg" />
          <FileType type="md" />
          <FileType type="mp3" />
          <FileType type="mp4" />
          <FileType type="pdf" />
          <FileType type="png" />
          <FileType type="ppt" />
          <FileType type="pptx" />
          <FileType type="rar" />
          <FileType type="svg" />
          <FileType type="txt" />
          <FileType type="webp" />
          <FileType type="xls" />
          <FileType type="xlsx" />
          <FileType type="zip" />
        </Space>
      </div>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 'bold' }}>音频格式（共用音频图标）：</div>
        <Space wrap>
          <FileType type="mp3" />
          <FileType type="wav" />
          <FileType type="m4a" />
          <FileType type="aac" />
          <FileType type="flac" />
          <FileType type="MP3" />
        </Space>
      </div>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 'bold' }}>别名（jpeg 共用 jpg 图标）：</div>
        <Space wrap>
          <FileType type="jpg" />
          <FileType type="jpeg" />
          <FileType type="JPEG" />
        </Space>
      </div>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 'bold' }}>自定义尺寸：</div>
        <Space>
          <FileType type="doc" size={30} />
          <FileType type="doc" size={40} />
          <FileType type="doc" size={50} />
          <FileType type="doc" size={60} />
        </Space>
      </div>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 'bold' }}>不支持的文件格式：</div>
        <FileType type="msg" />
      </div>
    </Space>
  );
};

render(<BaseExample />);

```

- 扩展文件类型
- 通过 preset 注册 glb 图标，并把 gltf 映射到 glb、log 映射到 txt
- fileType(@kne/current-lib_react-file-type),space(antd/lib/space)

```jsx
const { default: FileType, preset } = fileType;
const { default: Space } = space;

const GlbIcon = ({ width, height }) => (
  <svg viewBox="0 0 1024 1024" width={width} height={height}>
    <path d="M793.6 0H152a152 152 0 0 0-152 152v720a152 152 0 0 0 152 152h720a152 152 0 0 0 152-152V256l-230.4-256z" fill="#EAEAEA" />
    <path d="M793.6 0l172.8 192 57.6 64h-153.6a76.8 76.8 0 0 1-76.8-76.8V0z" fill="#434854" />
    <path d="M704 832a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32V480a32 32 0 0 1 32-32h640a32 32 0 0 1 32 32z" fill="#8E7CF0" />
    <text x="352" y="740" textAnchor="middle" fontSize="220" fontWeight="bold" fill="#FFFFFF">
      GLB
    </text>
  </svg>
);

preset({
  icons: { glb: GlbIcon },
  alias: { gltf: 'glb', log: 'txt' }
});

const PresetExample = () => {
  return (
    <Space wrap>
      <FileType type="glb" />
      <FileType type="gltf" />
      <FileType type="log" />
      <FileType type="GLB" size={60} />
    </Space>
  );
};

render(<PresetExample />);

```

### API

| 属性名 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 文件后缀名 | string | unknow |
| size | 图标大小 | number | 40 |

#### type 支持的文件类型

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

#### preset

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

#### globalParams

当前生效的扩展配置 `{ icons, alias }`，只读查看用。

<!--END_SECTION:DOC_MD-->
