# Arch Vision

把一段需求画成可交互的 React Flow 架构图或流程图。可以在现有 React 项目中添加视图，也可以生成一个独立运行的页面。

## 安装

使用 Node.js 22.12 或更高版本，在要使用这个 skill 的项目目录运行：

```sh
npx skills add fre2d0m/arch-vision-skill
```

## 使用

在支持技能斜杠命令的客户端（如 Claude Code）中输入：

```text
/arch-vision 网关把读数上传到数据平台。平台包含校验服务、时序库和复核队列。校验合格的读数写入时序库，异常读数进入复核队列。请在同一张图里显示平台边界和数据流向。
```

图中，网关位于平台边界外，校验服务、时序库和复核队列位于边界内。从校验服务出发的两条箭头分别标明「合格」和「异常」。后续可以直接要求「把异常分支改成人工复核后重新校验」，在原图上继续修改。

![网关上传读数，平台内的校验服务将合格读数送入时序库，将异常读数送入复核队列。](docs/reading-flow.png)

## 运行随包示例

在仓库根目录执行以下命令。

```sh
cd skills/arch-vision/assets/starter
npm install
npm run dev
```

打开终端输出的本地地址即可缩放、平移和拖动节点。要更换需求，编辑 [diagram.js](skills/arch-vision/assets/starter/diagram.js) 中的标题、节点和关系。建模与交付说明见 [SKILL.md](skills/arch-vision/SKILL.md)。
