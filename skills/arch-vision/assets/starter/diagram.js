import { MarkerType } from '@xyflow/react';

export const title = '读数校验与入库';
export const description = '网关上传读数，数据平台按校验结果分流。';

export const nodes = [
  {
    id: 'gateway',
    type: 'input',
    data: { label: '网关' },
    position: { x: 155, y: 0 },
  },
  {
    id: 'platform',
    type: 'boundary',
    data: { label: '数据平台' },
    position: { x: 0, y: 140 },
    style: { width: 460, height: 270 },
  },
  {
    id: 'validator',
    parentId: 'platform',
    extent: 'parent',
    data: { label: '校验服务' },
    position: { x: 155, y: 55 },
  },
  {
    id: 'storage',
    type: 'output',
    parentId: 'platform',
    extent: 'parent',
    data: { label: '时序库' },
    position: { x: 25, y: 186 },
  },
  {
    id: 'review',
    type: 'output',
    parentId: 'platform',
    extent: 'parent',
    data: { label: '复核队列' },
    position: { x: 285, y: 186 },
  },
];

const relations = [
  { id: 'upload', source: 'gateway', target: 'validator', label: '上传读数' },
  { id: 'accepted', source: 'validator', target: 'storage', label: '合格' },
  { id: 'flagged', source: 'validator', target: 'review', label: '异常' },
];

export const edges = relations.map((relation) => ({
  ...relation,
  type: 'smoothstep',
  markerEnd: { type: MarkerType.ArrowClosed, color: '#425e69' },
}));
