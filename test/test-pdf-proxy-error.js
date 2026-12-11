import assert from 'assert';
import { classifyUpstreamError } from '../src/utils/pdf-proxy-error';

describe('pdf proxy error utils', function() {
  describe('classifyUpstreamError', () => {
    it('should treat a 503 as a retryable upstream outage', () => {
      const { statusCode, retryable } = classifyUpstreamError(503);

      assert.equal(statusCode, 502);
      assert.equal(retryable, true);
    });

    it('should pass through a 404 without retrying', () => {
      const { statusCode, retryable } = classifyUpstreamError(404);

      assert.equal(statusCode, 404);
      assert.equal(retryable, false);
    });

    it('should treat a network error as an upstream outage', () => {
      const { statusCode, retryable } = classifyUpstreamError(null);

      assert.equal(statusCode, 502);
      assert.equal(retryable, true);
    });
  });
});
