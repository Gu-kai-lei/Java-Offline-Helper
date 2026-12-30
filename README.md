# Java Offline Helper

两款离线 Java 学习工具，用于检查 Java 代码和练习 JavaFX 编程。下载仓库后，直接用浏览器打开所需的 HTML 文件。

| 工具 | 用途 | 离线入口 |
| --- | --- | --- |
| [Java Offline Checker](Java-Offline-Checker/README.md) | 检查常见语法错误、预览修正草稿，或连接本机 JDK 查看编译诊断。 | [index.html](Java-Offline-Checker/index.html) |
| [JavaFX Offline Builder](JavaFX-Offline-Builder/README.md) | 用表单或积木生成 JavaFX 代码，预览交互，导出 `.java` 或 BlueJ 项目。提供 API 速查、例程和模拟题。 | [JavaFX-Offline-Builder.html](JavaFX-Offline-Builder/dist/JavaFX-Offline-Builder.html) |

另附 [Part 1 笔试复习指南](JavaFX-Offline-Builder/part1-prep/README.md)。解压后直接打开 [复习页](JavaFX-Offline-Builder/part1-prep/dist/EIE3320-Test2-Part1-Prep.html)，可以按类别自测、筛选未掌握的题目，或打印 A4 速查纸。

## 下载和使用

1. 在 GitHub 仓库首页选择 **Code → Download ZIP**，完整解压到本机，或用 Git 克隆仓库。
2. 用 Chrome 或 Edge 打开表格里的本地 HTML 文件。规则检查、代码生成和复习页面都可离线运行。
3. Checker 的真实编译需要完整的 JDK 17 或更新版本。Windows 可双击 `Java-Offline-Checker/CHECK_WITH_JDK.cmd`，其他系统见 Checker 的启动说明。Builder 生成的程序可在配有 JavaFX 的 BlueJ 中编译运行。[Checker 启动说明](Java-Offline-Checker/README.md#下载与启动--download-and-run) · [Builder 使用说明](JavaFX-Offline-Builder/README.md#使用)

## 本地回归测试

在仓库根目录用 Node.js 18 或更高版本运行以下命令，无需安装 npm 依赖。

```sh
node test.mjs
```

脚本依次检查 Checker 的规则与示例、Builder 的生成逻辑和 Part 1 复习页，并核对两份离线 HTML 是否与源码一致。任一模块失败时，脚本会继续检查其余模块，最后列出失败的脚本并返回非零退出码。

如需验证真实编译，请安装 JDK 17 或更高版本，再运行 `node Java-Offline-Checker/tests/run_tests.mjs --jdk`。Builder 的编译和界面测试还需要 JavaFX，详见 [Builder 测试说明](JavaFX-Offline-Builder/README.md)。

## 仓库结构

```text
Java-Offline-Checker/      检查页面、本机编译启动器、示例和测试
JavaFX-Offline-Builder/    生成器源码、离线 HTML、练习和测试
  src/                     生成逻辑和界面
  dist/                    可直接打开的离线 Builder
  part1-prep/              独立复习页、题库和测试
.github/workflows/         自动回归检查
```

浏览器里的草稿和个人信息由各页面保存在本地。Builder 会将填写的姓名、学号等信息写入生成文件的注释。分享 Java 文件、BlueJ ZIP 或打印版速查纸前，可以先检查其中填写的内容。
