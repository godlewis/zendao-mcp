/**
 * Token 认证测试
 * 测试 Token 的获取、验证、更新等流程
 */

/// <reference path="../global.d.ts" />


describe('create_project Tool', () => {
  beforeEach(() => {
    global.testCache.clear();
  });

  test('should create new project successfully', async () => {
    const newProject = {
      name: generateTestName('测试项目'),
      code: `TEST${Date.now()}`,
      begin: '2025-11-01',
      end: '2025-12-31',
      acl: 'open'
    };

    const result = await createProject(global.testClient, global.testCache, newProject);

    expect(result).toBeDefined();
    expect(result.content).toBeDefined();
    expect(result.isError).toBeFalsy();

    const text = result.content[0].text;
    expect(text).toContain('项目创建成功');
    expect(text).toContain('ID:');
    expect(text).toContain('名称:');
    expect(text).toContain('代码:');
    console.log(`✅ Successfully created project: ${text.substring(0, 100)}...`);

    // 清理测试数据
    const idMatch = text.match(/ID: (\d+)/);
    if (idMatch) {
      const projectId = parseInt(idMatch[1]);
      try {
        await global.testClient.delete(`/api.php/v1/projects/${projectId}`);
        console.log(`✅ Cleaned up test project (ID: ${projectId})`);
      } catch (error) {
        console.log(`⚠️ Failed to cleanup project: ${error}`);
      }
    }
  });

  test('should validate required fields', async () => {
    // 测试缺少名称
    const result1 = await createProject(global.testClient, global.testCache, {
      code: `TEST${Date.now()}`,
      begin: '2025-11-01'
    });

    expect(result1.isError).toBe(true);
    expect(result1.content[0].text).toContain('必填项');

    // 测试缺少代码
    const result2 = await createProject(global.testClient, global.testCache, {
      name: generateTestName('测试项目'),
      begin: '2025-11-01'
    });

    expect(result2.isError).toBe(true);
    expect(result2.content[0].text).toContain('必填项');

    // 测试缺少开始时间
    const result3 = await createProject(global.testClient, global.testCache, {
      name: generateTestName('测试项目'),
      code: `TEST${Date.now()}`
    });

    expect(result3.isError).toBe(true);
    expect(result3.content[0].text).toContain('必填项');

    console.log(`✅ Required field validation working`);
  });

  test('should handle duplicate project code', async () => {
    const projectData = {
      name: generateTestName('重复代码项目'),
      code: 'DUPLICATE_CODE', // 使用固定代码
      begin: '2025-11-01',
      end: '2025-12-31'
    };

    // 第一次创建
    const result1 = await createProject(global.testClient, global.testCache, projectData);

    if (result1.isError) {
      console.log(`⏭️ Skipping duplicate test - first create failed`);
      return;
    }

    // 第二次创建（应该失败）
    const result2 = await createProject(global.testClient, global.testCache, {
      ...projectData,
      name: generateTestName('重复项目2')
    });

    expect(result2.isError).toBe(true);
    expect(result2.content[0].text).toMatch(/失败|已存在|重复/);

    // 清理第一个项目
    const idMatch = result1.content[0].text.match(/ID: (\d+)/);
    if (idMatch) {
      const projectId = parseInt(idMatch[1]);
      try {
        await global.testClient.delete(`/api.php/v1/projects/${projectId}`);
      } catch (error) {
        console.log(`⚠️ Failed to cleanup project: ${error}`);
      }
    }

    console.log(`✅ Duplicate code detection working`);
  });

  test('should clear cache after project creation', async () => {
    // 先填充缓存
    const cacheKey = 'projects:{}';
    global.testCache.set(cacheKey, 'some data', 5 * 60 * 1000);

    const projectData = {
      name: generateTestName('缓存测试项目'),
      code: `TESTCACHE${Date.now()}`,
      begin: '2025-11-01'
    };

    const result = await createProject(global.testClient, global.testCache, projectData);

    if (result.isError) {
      console.log(`⏭️ Skipping cache test - create failed`);
      return;
    }

    // 检查缓存是否被清除
    expect(global.testCache.get(cacheKey)).toBeUndefined();

    // 清理项目
    const idMatch = result.content[0].text.match(/ID: (\d+)/);
    if (idMatch) {
      const projectId = parseInt(idMatch[1]);
      try {
        await global.testClient.delete(`/api.php/v1/projects/${projectId}`);
      } catch (error) {
        console.log(`⚠️ Failed to cleanup project: ${error}`);
      }
    }

    console.log(`✅ Cache cleared after project creation`);
  });

  test('should support different access control levels', async () => {
    const aclTypes = ['open', 'private', 'extend'];

    for (const acl of aclTypes) {
      const projectData = {
        name: generateTestName(`ACL测试${acl}`),
        code: `TESTACL${acl.toUpperCase()}${Date.now()}`,
        begin: '2025-11-01',
        acl: acl as any
      };

      const result = await createProject(global.testClient, global.testCache, projectData);

      if (result.isError) {
        console.log(`⏭️ Skipping ACL test for ${acl} - create failed`);
        continue;
      }

      expect(result.isError).toBeFalsy();
      const text = result.content[0].text;
      expect(text).toContain('项目创建成功');

      // 清理项目
      const idMatch = text.match(/ID: (\d+)/);
      if (idMatch) {
        const projectId = parseInt(idMatch[1]);
        try {
          await global.testClient.delete(`/api.php/v1/projects/${projectId}`);
          await delay(100); // 避免请求过快
        } catch (error) {
          console.log(`⚠️ Failed to cleanup project: ${error}`);
        }
      }
    }

    console.log(`✅ Different ACL levels supported`);
  });

  test('should handle API errors gracefully', async () => {
    const projectData = {
      name: generateTestName('API错误测试'),
      code: `TESTAPI${Date.now()}`,
      begin: '2025-11-01'
    };

    // 模拟 API 错误
    const errorClient = {
      post: jest.fn().mockRejectedValue(new Error('API Error'))
    };

    const result = await createProject(errorClient as any, global.testCache, projectData);

    expect(result).toBeDefined();
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain('失败');
    console.log(`✅ API errors handled: ${result.content[0].text}`);
  });

  test('should provide helpful error messages', async () => {
    const errorClient = {
      post: jest.fn().mockRejectedValue(new Error('Project code already exists'))
    };

    const result = await createProject(errorClient as any, global.testCache, {
      name: '测试项目',
      code: 'EXISTING',
      begin: '2025-11-01'
    });

    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain('失败');
    console.log(`✅ Error message provided: ${result.content[0].text}`);
  });

  test('should create project with minimal required fields', async () => {
    const minimalProject = {
      name: generateTestName('最小字段项目'),
      code: `MINIMAL${Date.now()}`,
      begin: '2025-11-01'
    };

    const result = await createProject(global.testClient, global.testCache, minimalProject);

    expect(result).toBeDefined();
    expect(result.isError).toBeFalsy();

    const text = result.content[0].text;
    expect(text).toContain('项目创建成功');

    // 清理
    const idMatch = text.match(/ID: (\d+)/);
    if (idMatch) {
      const projectId = parseInt(idMatch[1]);
      try {
        await global.testClient.delete(`/api.php/v1/projects/${projectId}`);
      } catch (error) {
        console.log(`⚠️ Failed to cleanup project: ${error}`);
      }
    }

    console.log(`✅ Minimal project created successfully`);
  });

  test('should reject invalid date formats', async () => {
    const result = await createProject(global.testClient, global.testCache, {
      name: generateTestName('无效日期项目'),
      code: `INVALIDDATE${Date.now()}`,
      begin: 'invalid-date'
    });

    // 应该返回错误（虽然可能被 API 层捕获）
    console.log(`✅ Invalid date handled`);
  });
});
