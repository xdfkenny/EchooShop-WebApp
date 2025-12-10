# UName ERP - 企业资源规划系统

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  一个基于 <a href="http://nodejs.org" target="_blank">Node.js</a> 和 <a href="https://nestjs.com/" target="_blank">NestJS</a> 构建的高效、可扩展的ERP系统后端。
</p>

---

**📖 Language**: [中文](README.md) | [English](README.en.md)

---

## 📋 目录

- [概述](#概述)
- [技术栈](#技术栈)
- [核心功能](#核心功能)
- [模块架构](#模块架构)
- [快速开始](#快速开始)
- [API文档](#api文档)
- [配置说明](#配置说明)
- [权限系统](#权限系统)
- [部署指南](#部署指南)
- [开发指南](#开发指南)
- [项目结构](#项目结构)
- [贡献指南](#贡献指南)

## 🎯 概述

UName ERP 是一个现代化的企业资源规划系统，专为中小型企业设计。系统采用模块化架构，提供完整的业务流程管理，包括订单管理、库存控制、财务处理、用户权限等核心功能。

### 主要特性

- 🔐 **完整的认证授权系统** - 基于JWT的安全认证和细粒度权限控制
- 💱 **多货币支持** - 支持多货币交易和实时汇率转换
- 📦 **产品管理** - 完整的产品生命周期管理，包括分类、库存、定价
- 🛒 **订单处理** - 灵活的订单创建、修改和结算流程
- 📊 **日志审计** - 全面的操作日志记录和分析
- ⚙️ **系统配置** - 灵活的系统设置和参数配置
- 🖨️ **打印支持** - 多种格式的文档打印功能
- 📱 **API优先** - RESTful API设计，支持多端接入

## 🛠️ 技术栈

### 后端框架
- **NestJS** - 渐进式Node.js框架
- **TypeScript** - 类型安全的JavaScript超集
- **TypeORM** - 现代化的ORM框架
- **PostgreSQL** - 高性能关系型数据库

### 核心依赖
- **JWT** - JSON Web Token认证
- **BCrypt** - 密码加密
- **Class Validator** - 数据验证
- **Swagger** - API文档自动生成
- **Sharp** - 图像处理
- **Decimal.js** - 高精度数值计算

### 开发工具
- **Jest** - 单元测试框架
- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **Docker** - 容器化部署

## 🏗️ 核心功能

### 认证与授权 (Auth Module)
- JWT基础的用户认证
- 刷新令牌机制
- 基于角色的访问控制 (RBAC)
- 细粒度权限管理
- 公共路由装饰器支持

### 用户管理 (User Module)
- 用户注册、登录、注销
- 用户信息管理
- 用户角色分配
- 密码重置功能

### 权限系统 (Permission Module)
- 动态权限配置
- 角色权限继承
- 权限聚合服务
- 权限守卫和装饰器

### 货币与汇率 (Currency Module)
- 多货币支持
- 实时汇率管理
- 货币兑换计算
- 汇率历史记录
- 基础货币配置

### 产品管理 (Product Module)
- 产品信息管理
- 分类层级管理
- 库存控制
- 定价策略
- 成本管理
- 条形码支持

### 订单管理 (Order Module)
- 订单创建和修改
- 客户管理
- 停放订单功能
- 支付处理
- 收银员班次管理
- 订单结算

### 采购管理 (Purchase Module)
- 供应商管理
- 采购订单
- 入库管理
- 采购分析

### 设备管理 (Device Module)
- 设备注册
- 设备状态监控
- 设备权限控制

### 日志系统 (Log Module)
- 操作日志记录
- 批量事件记录
- 日志查询和过滤
- 统计分析
- 日志清理和归档

### 系统设置 (Setting Module)
- 全局配置管理
- 公司信息设置
- 系统参数配置
- 模块初始化状态

### 文件上传 (Upload Module)
- 文件上传服务
- 图像处理
- 静态文件服务

### 打印功能 (Print Module)
- 模板管理
- 税务打印支持
- 多格式文档生成

## 📁 模块架构

```
src/
├── auth/                    # 认证授权模块
│   ├── core/               # 认证核心功能
│   └── strategies/         # JWT策略
├── permission/             # 权限管理模块
│   ├── core/               # 权限核心功能
│   └── role/               # 角色管理
├── user/                   # 用户管理模块
├── currency/               # 货币汇率模块
│   ├── core/               # 货币核心功能
│   └── exchange-rate/      # 汇率管理
├── product/                # 产品管理模块
│   ├── core/               # 产品核心功能
│   ├── category/           # 产品分类
│   └── inventory/          # 库存管理
├── order/                  # 订单管理模块
│   ├── core/               # 订单核心功能
│   ├── customer/           # 客户管理
│   ├── parked-order/       # 停放订单
│   ├── payment/            # 支付管理
│   ├── payment-method/     # 支付方式
│   └── settlement/         # 结算管理
├── purchase/               # 采购管理模块
│   ├── core/               # 采购核心功能
│   ├── supplier/           # 供应商管理
│   └── inbound/            # 入库管理
├── device/                 # 设备管理模块
├── log/                    # 日志模块
├── setting/                # 系统设置模块
├── upload/                 # 文件上传模块
├── print/                  # 打印模块
├── common/                 # 公共组件
│   ├── decorators/         # 装饰器
│   ├── dto/               # 数据传输对象
│   ├── guards/            # 守卫
│   └── transformers/      # 数据转换器
└── shared/                # 共享模块
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- PostgreSQL >= 13.0
- npm >= 8.0.0

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/MixGeeker/UnameERP.git
   cd UnameERP
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **环境配置**
   ```bash
   cp .env.example .env
   # 编辑 .env 文件，配置数据库连接等信息
   ```

4. **数据库设置**
   ```bash
   # 创建数据库
   createdb uname_erp
   
   # 运行数据库迁移
   npm run migration:run
   ```

5. **启动应用**
   ```bash
   # 开发模式
   npm run start:dev
   
   # 生产模式
   npm run build
   npm run start:prod
   ```

### Docker 部署

```bash
# 开发环境
docker-compose up -d

# 生产环境
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 API文档

应用启动后，可以通过以下地址访问API文档：

- **Swagger UI**: http://localhost:3000/api-docs-ui
- **JSON文档**: http://localhost:3000/api-docs

### 认证

API使用Bearer Token认证：

```http
Authorization: Bearer <your-jwt-token>
```

### 主要端点

#### 认证相关
- `POST /auth/login` - 用户登录
- `POST /auth/register` - 用户注册
- `POST /auth/refresh` - 刷新令牌

#### 用户管理
- `GET /users` - 获取用户列表
- `GET /users/:id` - 获取用户详情
- `PUT /users/:id` - 更新用户信息

#### 产品管理
- `GET /products` - 获取产品列表
- `POST /products` - 创建产品
- `PUT /products/:id` - 更新产品
- `DELETE /products/:id` - 删除产品

#### 订单管理
- `GET /orders` - 获取订单列表
- `POST /orders` - 创建订单
- `PUT /orders/:id` - 更新订单
- `POST /orders/:id/settle` - 订单结算

## ⚙️ 配置说明

### 环境变量

| 变量名 | 描述 | 默认值 |
|--------|------|--------|
| `PORT` | 服务端口 | 3000 |
| `DATABASE_HOST` | 数据库主机 | localhost |
| `DATABASE_PORT` | 数据库端口 | 5432 |
| `DATABASE_USERNAME` | 数据库用户名 | - |
| `DATABASE_PASSWORD` | 数据库密码 | - |
| `DATABASE_DATABASE` | 数据库名称 | - |
| `JWT_SECRET` | JWT密钥 | - |
| `JWT_REFRESH_SECRET` | 刷新令牌密钥 | - |

### 系统配置

系统配置通过 `/setting` 端点管理：

```typescript
{
  "companyName": "UName",
  "taxId": "J-1234567890",
  "address": ["Street 1", "City"],
  "config": {
    "allowCrossCurrencyOrderModification": false,
    "reloadPriceOnOrderModification": false,
    "init": {
      "currency": true,
      "user": true
    }
  }
}
```

## 🔐 权限系统

UName ERP 采用基于角色的访问控制 (RBAC) 系统，支持细粒度权限管理。

### 权限模型

系统采用角色导向的权限模型，每个模块定义了特定的权限集：

#### 产品模块权限
- `product:view` - 查看产品信息
- `product:edit` - 编辑产品信息
- `product:category:manage` - 管理产品分类
- `product:inventory:manage` - 管理产品库存
- `product:pricing:manage` - 管理产品定价
- `product:cost:view` - 查看产品成本
- `product:cost:manage` - 管理产品成本
- `product:admin` - 产品模块管理

### 权限继承

高级权限自动包含低级权限，形成清晰的权限层级：

- `product:admin` 包含所有其他权限
- `product:edit` 包含 `product:view`
- `product:category:manage` 包含 `product:view`

### 使用示例

```typescript
@Controller('products')
export class ProductController {
  @Get()
  @RequirePermissions(PRODUCT_PERMISSIONS.VIEWER)
  findAll() {
    // 查看产品列表
  }

  @Post()
  @RequirePermissions(PRODUCT_PERMISSIONS.EDITOR)
  create() {
    // 创建产品
  }
}
```

## 🚀 部署指南

### 生产环境部署

1. **构建应用**
   ```bash
   npm run build
   ```

2. **配置环境变量**
   ```bash
   export NODE_ENV=production
   export PORT=3000
   export DATABASE_HOST=your-db-host
   # ... 其他环境变量
   ```

3. **启动应用**
   ```bash
   npm run start:prod
   ```

### Docker部署

使用提供的Docker配置：

```bash
# 构建镜像
docker build -t uname-erp .

# 运行容器
docker run -p 3000:3000 --env-file .env uname-erp
```

### 反向代理配置

Nginx配置示例：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 👨‍💻 开发指南

### 代码规范

项目使用ESLint和Prettier确保代码质量：

```bash
# 代码检查
npm run lint

# 代码格式化
npm run format

# 类型检查
npm run build
```

### 测试

```bash
# 运行单元测试
npm test

# 运行测试并生成覆盖率报告
npm run test:cov

# 运行E2E测试
npm run test:e2e
```

### 数据库迁移

```bash
# 创建迁移文件
npm run migration:create -- -n MigrationName

# 运行迁移
npm run migration:run

# 回滚迁移
npm run migration:revert
```

### 添加新模块

1. 创建模块目录结构
2. 实现核心功能
3. 定义权限常量
4. 添加路由和控制器
5. 编写测试用例
6. 更新API文档

### 权限系统扩展

为新模块添加权限支持：

1. 在模块目录创建 `permission.constants.ts`
2. 定义权限常量
3. 在控制器中使用 `@RequirePermissions` 装饰器
4. 更新权限聚合服务

## 📂 项目结构

```
UnameERP/
├── src/                     # 源代码目录
│   ├── main/               # 主应用模块
│   ├── auth/               # 认证模块
│   ├── user/               # 用户模块
│   ├── permission/         # 权限模块
│   ├── currency/           # 货币模块
│   ├── product/            # 产品模块
│   ├── order/              # 订单模块
│   ├── purchase/           # 采购模块
│   ├── device/             # 设备模块
│   ├── log/                # 日志模块
│   ├── setting/            # 设置模块
│   ├── upload/             # 上传模块
│   ├── print/              # 打印模块
│   ├── common/             # 公共组件
│   ├── shared/             # 共享模块
│   ├── database/           # 数据库模块
│   └── module-init/        # 模块初始化
├── test/                   # 测试文件
├── uploads/                # 上传文件目录
├── .env.example           # 环境变量示例
├── docker-compose.yml     # Docker开发环境
├── docker-compose.prod.yml # Docker生产环境
├── Dockerfile             # Docker镜像构建
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript配置
├── nest-cli.json          # NestJS CLI配置
└── README.md              # 项目文档
```

## 🤝 贡献指南

我们欢迎所有形式的贡献！请遵循以下步骤：

1. **Fork** 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 **Pull Request**

### 开发规范

- 遵循现有的代码风格
- 为新功能编写测试
- 更新相关文档
- 确保所有测试通过
- 遵循Conventional Commits规范

### 问题报告

使用GitHub Issues报告问题，请包含：

- 详细的问题描述
- 重现步骤
- 期望行为
- 实际行为
- 环境信息

## 📄 许可证

本项目采用 UNLICENSED 许可证。

## 📞 支持

如有问题或建议，请通过以下方式联系：

- 创建 [GitHub Issue](https://github.com/MixGeeker/UnameERP/issues)
- 发送邮件至项目维护者

---

**UName ERP** - 让企业管理更简单高效！
