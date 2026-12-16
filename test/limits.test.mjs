// 空闲超时默认值回归：长上下文/推理模型的静默思考可达数百秒，
// 默认值必须足够宽容，避免频繁被代理误杀成 429。
import { test } from 'node:test';
import assert from 'node:assert/strict';

delete process.env.CC_STREAM_IDLE_MS;
delete process.env.CC_NONSTREAM_IDLE_MS;

const { STREAM_IDLE_TIMEOUT_MS, NONSTREAM_IDLE_TIMEOUT_MS } = await import('../src/limits.mjs');

test('默认流式空闲超时为 5 分钟', () => {
  assert.equal(STREAM_IDLE_TIMEOUT_MS, 300000);
});

test('默认非流式空闲超时为 15 分钟', () => {
  assert.equal(NONSTREAM_IDLE_TIMEOUT_MS, 900000);
});
