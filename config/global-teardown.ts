async function globalTeardown() {
  // Add any post-run cleanup here:
  // - close database connections
  // - clean up test data via API
  // - send Slack/Teams notification with results summary
  console.log('[global-teardown] Test run complete.');
}

export default globalTeardown;
