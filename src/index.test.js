import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import FileType, {preset, globalParams} from './index';

const render = props => renderToStaticMarkup(<FileType {...props}/>);

afterEach(() => {
    globalParams.icons = {};
    globalParams.alias = {};
});

test('jpeg 与 jpg 共用图标，大小写不敏感', () => {
    expect(render({type: 'jpeg'})).toBe(render({type: 'jpg'}));
    expect(render({type: 'JPEG'})).toBe(render({type: 'jpg'}));
});

test('webp 内置独立图标', () => {
    expect(render({type: 'webp'})).not.toBe(render({type: 'unknow'}));
    expect(render({type: 'webp'})).not.toBe(render({type: 'png'}));
});

test('preset 扩展图标与别名', () => {
    const GlbIcon = ({width, height}) => <i data-type="glb" style={{width, height}}/>;
    expect(render({type: 'glb'})).toBe(render({type: 'unknow'}));
    preset({icons: {glb: GlbIcon}, alias: {gltf: 'glb', log: 'txt'}});
    expect(render({type: 'GLB', size: 24})).toBe(renderToStaticMarkup(<GlbIcon width={24} height={24}/>));
    expect(render({type: 'gltf'})).toBe(render({type: 'glb'}));
    expect(render({type: 'log'})).toBe(render({type: 'txt'}));
});

test('preset 注册表挂在 globalThis 上，多份打包实例共享', () => {
    expect(globalThis.__KNE_REACT_FILE_TYPE_GLOBAL_PARAMS__).toBe(globalParams);
});
