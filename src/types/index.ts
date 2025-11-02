/**
 * 所有类型定义的统一导出
 */

// 实体类型
export * from './entities';

// 缓存类型
export * from './cache';

// 批量操作类型
export * from './batch';

// 错误类型
export class ZenTaoError extends Error {
  code: number = 0;
  status: number = 0;
  details?: any;
  hint?: string;

  constructor(message: string) {
    super(message);
    this.name = 'ZenTaoError';
  }
}

// 配置类型
export interface ZenTaoConfig {
  baseUrl: string;
  token: string;
  timeout?: number;
  retry?: number;
  retryDelay?: number;
}

// MCP 工具结果类型
export interface ToolResult {
  content: Array<{
    type: 'text' | 'image' | 'audio' | 'resource';
    text?: string;
    data?: string;
    mimeType?: string;
    resource?: {
      uri: string;
      name?: string;
    };
  }>;
  isError?: boolean;
}
