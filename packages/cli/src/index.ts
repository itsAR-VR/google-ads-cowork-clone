#!/usr/bin/env node

import { StubReadAdapter } from '@gacc/core';
import { mineSearchTerms } from '@gacc/workflows';

async function main() {
  const command = process.argv[2];

  if (command === 'mine-search-terms') {
    const read = new StubReadAdapter();
    const result = await mineSearchTerms(read, {
      customerId: process.argv[3] || 'INSERT_CUSTOMER_ID',
      workflowId: 'mine-search-terms'
    });

    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log('Usage: gacc mine-search-terms <customerId>');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
