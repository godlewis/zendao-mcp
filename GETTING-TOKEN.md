# 如何获取 ZenTao Token

## 方法一：自动获取（推荐）

### 使用自动化脚本
```bash
# 获取新 Token
bash fetch-token.sh
```

脚本会自动：
1. 访问登录页面
2. 提交登录信息
3. 提取 zentaosid Cookie
4. 更新 .env 文件

### 使用更新脚本
```bash
# 交互式更新 Token
./update-token.sh

# 自动更新（如果你知道 zentaosid）
./update-token-auto.sh
```

## 方法二：手动获取

### 步骤 1：登录 ZenTao
1. 访问：http://localhost
2. 使用账号登录：`s000001` / `q1w2E#R$`

### 步骤 2：获取 zentaosid
1. 按 **F12** 打开开发者工具
2. **Application** → **Storage** → **Cookies** → **http://localhost**
3. 找到 **`zentaosid`** 条目
4. 复制 **Value**（32位十六进制字符串）

### 步骤 3：配置 Token
生成完整 Token 格式：`s000001:<zentaosid>`

更新 `.env` 文件：
```env
ZENDTAO_TOKEN=s000001:<你的zentaosid>
```

## 方法三：诊断现有 Token

如果 Token 无效，运行诊断脚本：
```bash
./diagnose-token.sh
```

## 常见问题

### Q: Token 多久过期？
**A**: zentaosid 通常有效期为 1-5 分钟。建议使用自动化脚本获取。

### Q: 出现 401 错误怎么办？
**A**: Token 已过期，需要重新获取：
```bash
bash fetch-token.sh
npm run build
```

### Q: 如何验证 Token 是否有效？
**A**: 运行测试：
```bash
npm run test:startup
```

## 重要提示

⚠️ **Token 安全**
- 不要将 Token 提交到版本控制系统
- 生产环境请使用环境变量或安全的密钥管理服务

⚠️ **有效期**
- zentaosid 有效期很短
- 测试前确保 Token 最新

## 相关脚本

| 脚本 | 用途 |
|------|------|
| `fetch-token.sh` | 自动获取 Token |
| `update-token.sh` | 手动更新 Token |
| `update-token-auto.sh` | 自动更新 Token |
| `diagnose-token.sh` | 诊断 Token 问题 |

## 参考文档

- `FINAL-AUTOMATED-TEST-REPORT.md` - 完整测试报告
- `tests/README.md` - 测试使用指南
