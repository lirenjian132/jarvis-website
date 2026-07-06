---
title: Web 网关
description: 通过浏览器使用 Jarvis，支持分布式部署
---

## 启动 Web 服务

```bash
jarvis-service
```

默认监听 `localhost:8000`。浏览器访问 `http://localhost:8000` 即可使用。

## 自定义监听

```bash
jarvis-service --host 0.0.0.0 --port 9000
```

## 设置访问密码

```bash
jarvis-service --gateway-password your_password
```

## 分布式部署

### Master 节点（统一入口）

```bash
jarvis-service \
  --node-mode master \
  --gateway-host 0.0.0.0 \
  --gateway-port 8000 \
  --gateway-password your_password
```

### Child 节点（执行 Agent）

```bash
jarvis-service \
  --node-mode child \
  --node-id worker-01 \
  --master-url ws://master-host:8000 \
  --node-secret your_secret_key
```

:::tip[获取节点密钥]
启动 Master 后，可通过前端管理页面的"设置"→"节点连接私钥"获取。Child 节点启动时需要使用相同的密钥。
:::
