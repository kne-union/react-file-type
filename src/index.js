import React from 'react';
import Icon from "./icon";

// 音频类扩展名共用同一个音频图标（图标集里只维护了 mp3 一个音频字形）
const AUDIO_TYPES = ["mp3", "wav", "m4a", "aac", "ogg", "flac", "amr", "wma"];

const BUILTIN_ALIAS = Object.assign({jpeg: "jpg"}, ...AUDIO_TYPES.map(type => ({[type]: "mp3"})));

// 挂在 globalThis 上：多个联邦远程组件各自打包本库时，仍共用同一份 preset 扩展
const GLOBAL_KEY = "__KNE_REACT_FILE_TYPE_GLOBAL_PARAMS__";

export const globalParams = globalThis[GLOBAL_KEY] || (globalThis[GLOBAL_KEY] = {icons: {}, alias: {}});

export const preset = ({icons, alias} = {}) => {
    Object.assign(globalParams.icons, icons);
    Object.assign(globalParams.alias, alias);
};

const resolveIcon = (type) => {
    // 文件列表直接取扩展名原文，".MP4" / ".JPG" 这类大写同样常见
    const normalizedType = typeof type === "string" ? type.toLowerCase() : type;
    const resolvedType = globalParams.alias[normalizedType] || BUILTIN_ALIAS[normalizedType] || normalizedType;
    return globalParams.icons[resolvedType] || Icon[resolvedType] || globalParams.icons['unknow'] || Icon['unknow'];
};

const FileType = (p) => {
    const {size, type} = Object.assign({}, {
        size: 40, type: "unknow"
    }, p);
    const IconComponent = resolveIcon(type);
    return <IconComponent width={size} height={size}/>;
};

export default FileType;
