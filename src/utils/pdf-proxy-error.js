const UNAVAILABLE_STATUSES = [502, 503, 504];

/**
 * Classify a failure of the preprint server behind the PDF proxy.
 * `upstreamStatus` is `null` when no response was received (network error).
 */
export function classifyUpstreamError(upstreamStatus = null) {
  if (
    upstreamStatus === null ||
    UNAVAILABLE_STATUSES.includes(upstreamStatus)
  ) {
    return {
      statusCode: 502,
      retryable: true,
      message:
        'The preprint server is temporarily unavailable. Please try again later.'
    };
  }

  return {
    statusCode: upstreamStatus,
    retryable: false,
    message: `The preprint server could not provide the PDF (HTTP ${upstreamStatus}).`
  };
}
