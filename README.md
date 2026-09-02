# Guess the Number

一个用原生 HTML / CSS / JavaScript 实现的猜数字小游戏：系统随机生成 1～100 之间的整数，你来猜出准确数值。

无需安装依赖，用浏览器直接打开即可游玩。

## 玩法

1. 点击 **开始游戏**，系统会生成一个 1～100 的随机整数。
2. 在输入框中填入你的猜测，点击 **提交**。
3. 根据提示继续缩小范围：
   - **太小了**：你猜的数字小于目标
   - **太大了**：你猜的数字大于目标
   - **恭喜你，猜对了**：猜中目标数字
4. 页面会同步显示：
   - 已尝试次数
   - 当前已知区间：`下限 < number < 上限`

重新点击 **开始游戏** 即可再来一局。

## 快速开始

克隆仓库后，用浏览器打开游戏页面：

```bash
git clone https://github.com/maoxiancat/Guess-the-number.git
cd Guess-the-number
```

然后打开 `Guess_the_number/index.html`。

macOS 也可以在终端中执行：

```bash
open Guess_the_number/index.html
```

## 项目结构

```
Guess-the-number/
└── Guess_the_number/
    ├── index.html   # 页面结构
    ├── index.css    # 样式
    └── index.js     # 游戏逻辑
```
