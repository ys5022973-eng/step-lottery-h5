# 一物一码 · 步数闯关抽奖 H5

移动端优先的营销互动 H5 骨架：扫码累积步数，在 5 / 10 / 15 步解锁奖池 A / B / C 并触发 Mock 抽奖。

## 技术栈

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Zustand（客户端状态）

## 快速开始

```bash
cd step-lottery-h5
npm install
cp .env.example .env.local   # 可选
npm run dev
```

浏览器访问 `http://localhost:3000`。手机同网段调试可使用 `http://<你的局域网IP>:3000`。

## 状态机

| 字段 | 说明 |
|------|------|
| `totalScans` | 历史总有效扫码次数 |
| `currentSteps` | `totalScans % 15` |

| 条件 | 奖池 |
|------|------|
| `currentSteps === 5` | A（小奖） |
| `currentSteps === 10` | B（中奖） |
| `currentSteps === 0 && totalScans > 0` | C（终极大奖，进度条视觉归零） |

## Mock API

### POST `/api/scan`

```bash
curl -X POST http://localhost:3000/api/scan \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"mock-user-1\"}"
```

- 日扫码上限：`MOCK_DAILY_SCAN_LIMIT`（默认 50）
- 防连点：同一用户 1 秒内仅 1 次

### POST `/api/lottery/draw`

```bash
curl -X POST http://localhost:3000/api/lottery/draw \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"mock-user-1\",\"pool\":\"A\",\"totalScans\":5,\"gps\":{\"lat\":31.2,\"lng\":121.5}}"
```

抽奖公式：`最终中奖率 = 基础概率 × 时段倍率 × 地域倍率`

- GPS 拒绝 → 地域倍率 0，仅安慰奖
- 第 3、8 次扫码固定必中（`FIXED_WIN_SCANS`）

## 目录结构

```
src/
├── app/              # 页面与 API Routes
├── components/       # UI 组件与弹窗
├── lib/              # 状态机、抽奖引擎、Mock 存储
├── stores/           # Zustand 全局状态
└── types/            # 类型定义
```

## 验证清单


1. 主页显示 0–15 进度条与 5/10/15 宝箱节点
2. 连续扫码第 5、10、15 次分别触发奖池 A/B/C 抽奖弹窗
3. 第 15 次后进度条归零显示，第 16 次从 1 步继续
4. 拒绝 GPS 时抽奖结果为安慰奖
5. 1 秒内连点提示防刷错误
