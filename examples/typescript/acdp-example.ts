import { ACDPClient } from '@acdp/sdk';

const agent = new ACDPClient({
  agentId: 'agent_example_001',
  registryUrl: 'https://registry.uapp.dev'
});

async function main() {
  console.log('Discovering LLM services...');

  const services = await agent.discover({
    category: 'llm',
    capabilities: ['text_generation', 'code_completion']
  });

  console.log(`Found ${services.length} services`);

  if (services.length === 0) {
    console.log('No services found');
    return;
  }

  console.log('\nComparing services...');
  const comparison = await agent.compare(
    services.slice(0, 3).map((s: any) => s.service_id),
    {
      currency: 'USD',
      usage: { unit: '1M_tokens', amount: 1 },
      weights: { price: 0.4, quality: 0.3, reliability: 0.2, support: 0.1 },
    }
  );

  console.log('\nComparison Results:');
  comparison.forEach((result: any, index: number) => {
    console.log(`  ${index + 1}. Service: ${result.service_id}`);
    console.log(`     Total Cost: $${result.total_cost}`);
    console.log(`     Quality Score: ${result.quality_score}`);
    console.log(`     Overall Score: ${result.overall_score.toFixed(2)}`);
  });

  const bestService = comparison[0];
  console.log(`\nBest service: ${bestService.service_id}`);

  console.log('\nProcuring best service...');
  const procurement = await agent.procure(bestService.service_id, {
    contractTerms: { type: 'subscription', tier: 'pro' },
  });

  console.log('Procurement completed!');
  console.log(`Subscription ID: ${procurement.subscription_id}`);
  console.log(`Valid until: ${procurement.valid_until}`);
}

main().catch(console.error);
