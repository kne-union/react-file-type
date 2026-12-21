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
