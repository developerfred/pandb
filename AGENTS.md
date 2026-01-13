# AGENTS.md

**Project:** Universal Agent Commerce & Payment Protocols
**Version:** 1.0.0
**Last Updated:** 2026-01-12

This file provides context and instructions for AI agents working on this project.

## Project Overview

This project defines two open, HTTP-native protocols that enable AI agents to autonomously discover, purchase, and pay for services:

1. **pay.md** - Universal Agent Payment Protocol (UAPP): A payment protocol for autonomous agent transactions
2. **buy.md** - Agent Commerce and Discovery Protocol (ACDP): A commerce protocol for service discovery and procurement

The protocols are designed to be:
- **HTTP-native:** Built on standard HTTP semantics (402 Payment Required)
- **Network-agnostic:** Support for multiple payment networks (crypto, fiat, stablecoins)
- **Agent-first:** Optimized for autonomous agent operations
- **Interoperable:** Compatible with existing standards (UCP, AP2, A2A, MCP)
- **Extensible:** Support for custom schemes and extensions

## Project Structure

```
/Volumes/Codingsh/experimentos/pandb/
├── pay.md                    # UAPP specification
├── buy.md                    # ACDP specification
├── AGENTS.md                # This file - agent guidance
├── README.md                # Project overview
├── LICENSE.md               # MIT License
├── CONTRIBUTING.md          # Contribution guidelines
├── examples/               # Example implementations
│   ├── typescript/         # TypeScript SDK
│   └── python/             # Python SDK
├── docs/                   # Additional documentation
│   ├── architecture.md     # System architecture
│   ├── security.md         # Security considerations
│   └── integration.md      # Integration guides
└── tests/                  # Test suites
    ├── unit/              # Unit tests
    ├── integration/       # Integration tests
    └── e2e/              # End-to-end tests
```

## Roadmap

### Phase 1: Foundation (Current)
- [x] Design UAPP specification (pay.md)
- [x] Design ACDP specification (buy.md)
- [x] Create project structure and documentation
- [ ] Implement TypeScript SDK
- [ ] Implement Python SDK
- [ ] Create example implementations

### Phase 2: Core SDKs
- [ ] Complete TypeScript SDK implementation
- [ ] Complete Python SDK implementation
- [ ] Add Go SDK implementation
- [ ] Create comprehensive test suite
- [ ] Write integration examples
- [ ] Publish to npm/pypi

### Phase 3: Service Registry
- [ ] Design registry architecture
- [ ] Implement service registry backend
- [ ] Create registry API
- [ ] Add web UI for registry
- [ ] Implement search and discovery
- [ ] Add reputation tracking

### Phase 4: Facilitator Network
- [ ] Design facilitator architecture
- [ ] Implement payment verification service
- [ ] Implement payment settlement service
- [ ] Add gasless transaction support
- [ ] Create facilitator SDK
- [ ] Implement multi-network routing

### Phase 5: Integration & Ecosystem
- [ ] Create plugin for Model Context Protocol (MCP)
- [ ] Integrate with AP2 and A2A protocols
- [ ] Create WordPress plugin for merchants
- [ ] Create Shopify app
- [ ] Build agent marketplace
- [ ] Develop monitoring dashboard

### Phase 6: Advanced Features
- [ ] Service composition and workflows
- [ ] Dynamic pricing and auctions
- [ ] Multi-agent contract negotiation
- [ ] Reputation system enhancements
- [ ] Dispute resolution automation
- [ ] Advanced SLA management

### Phase 7: Production Readiness
- [ ] Security audit
- [ ] Load testing and optimization
- [ ] Documentation completion
- [ ] Production deployment guides
- [ ] Community management
- [ ] Governance framework

## Coding Standards

### File Naming Conventions
- Specification files: `kebab-case.md` (e.g., `pay.md`, `buy.md`)
- TypeScript files: `PascalCase.ts` for classes, `kebab-case.ts` for utilities
- Python files: `snake_case.py`
- Test files: `<name>.test.ts` or `test_<name>.py`

### Code Style
- **TypeScript:** Follow ESLint rules, use Prettier for formatting
- **Python:** Follow PEP 8, use Black for formatting
- **Documentation:** Follow MDN style guides for specifications

### Commenting
- Public APIs must have JSDoc/Python docstrings
- Complex logic requires inline comments
- Protocol specifications must be clear and unambiguous
- Include examples for all major use cases

### Testing Requirements
- Unit tests for all public functions
- Integration tests for protocol flows
- E2E tests for complete user journeys
- Minimum 80% code coverage
- Tests must be deterministic

## Protocol Design Principles

### 1. Backward Compatibility
- Protocol versions must be incrementally upgradeable
- New fields must be optional
- Default values for missing fields
- Clear deprecation policies

### 2. Security First
- All payments must be cryptographically signed
- Replay protection is mandatory
- Rate limiting on all endpoints
- Input validation and sanitization
- No secrets in logs

### 3. Simplicity
- Minimize protocol steps
- Reduce required dependencies
- Keep payloads small
- Use standard formats (JSON, HTTP)
- Clear error messages

### 4. Extensibility
- Plugin architecture for custom schemes
- Metadata fields for custom data
- Versioning strategy for breaking changes
- Extension points for new features

## Development Workflow

### Getting Started

1. **Clone and Setup:**
```bash
git clone <repository_url>
cd pandb
npm install  # or pip install -r requirements.txt
```

2. **Run Tests:**
```bash
npm test        # TypeScript
pytest          # Python
```

3. **Build Documentation:**
```bash
npm run docs    # TypeScript
sphinx-build    # Python
```

4. **Start Development Server:**
```bash
npm run dev     # TypeScript SDK
python -m examples.dev  # Python
```

### Making Changes

1. **Create a Feature Branch:**
```bash
git checkout -b feature/your-feature-name
```

2. **Implement Changes:**
   - Follow coding standards
   - Add tests for new functionality
   - Update documentation
   - Run linters and formatters

3. **Test Locally:**
```bash
npm test
npm run lint
npm run build
```

4. **Commit Changes:**
```bash
git add .
git commit -m "feat: add new feature"
```

### Pull Request Process

1. Ensure all tests pass
2. Update documentation if needed
3. Add tests for new functionality
4. Update CHANGELOG.md
5. Submit PR with clear description
6. Respond to review feedback
7. Address all review comments

## Testing Guidelines

### Unit Tests
- Test individual functions in isolation
- Mock external dependencies
- Test both success and error cases
- Use descriptive test names

### Integration Tests
- Test protocol flows end-to-end
- Test against real services when possible
- Test edge cases and error conditions
- Include setup and teardown logic

### E2E Tests
- Test complete user journeys
- Test across multiple networks
- Test with real payments (testnet)
- Include performance benchmarks

### Test Data
- Use consistent test fixtures
- Mock payment providers for tests
- Use deterministic random data
- Clean up test artifacts

## Common Tasks

### Adding a New Payment Scheme

1. Define the scheme interface in the specification
2. Implement the scheme in TypeScript and Python SDKs
3. Add unit tests
4. Add integration tests
5. Update documentation with examples
6. Submit PR with changes

### Adding Support for a New Network

1. Define network parameters in specification
2. Implement network adapter
3. Add blockchain-specific signing
4. Implement verification logic
5. Add testnet examples
6. Update documentation

### Creating a New Example

1. Determine the use case
2. Create example directory
3. Implement the example
4. Add README with instructions
5. Test the example
6. Document any prerequisites

### Updating Documentation

1. Read existing documentation
2. Identify what needs updating
3. Make clear, concise changes
4. Add examples for new features
5. Test examples locally
6. Update version and changelog

## Debugging Tips

### Protocol Issues
1. Enable debug logging
2. Check HTTP headers and status codes
3. Verify payload formats with JSON validators
4. Test with simplified payloads first
5. Compare with reference implementations

### Payment Issues
1. Verify transaction on blockchain explorer
2. Check signature construction
3. Validate nonce and timestamp
4. Test with small amounts first
5. Use testnet when possible

### Integration Issues
1. Check API compatibility
2. Verify network connectivity
3. Test with known-good credentials
4. Enable verbose error messages
5. Check firewall and CORS settings

## Performance Considerations

### Optimization Targets
- Protocol overhead: < 100ms
- Payment verification: < 2s
- Service discovery: < 500ms
- API response time: < 1s

### Best Practices
- Use connection pooling
- Cache payment proofs
- Batch multiple requests
- Use efficient data structures
- Minimize payload sizes

### Monitoring
- Track request latencies
- Monitor error rates
- Alert on payment failures
- Track service uptime
- Monitor reputation scores

## Security Considerations

### Critical Security Points
- Never log private keys or payment proofs
- Validate all inputs
- Use HTTPS/TLS everywhere
- Implement rate limiting
- Sanitize error messages

### Common Vulnerabilities
- Replay attacks (use nonces)
- Timing attacks (use constant-time comparison)
- XSS in web UIs (sanitize output)
- Injection attacks (use parameterized queries)
- Key leakage (use secure storage)

## Deployment Guidelines

### Development Environment
- Use Docker for consistency
- Environment variable configuration
- Local testnet nodes
- Mock payment facilitator

### Production Environment
- Use production-grade secrets management
- Configure proper rate limits
- Set up monitoring and alerting
- Use load balancers
- Implement failover logic

## Community Resources

### Documentation
- Official docs: https://docs.uapp.dev
- API reference: https://api.uapp.dev
- Example code: https://github.com/uapp/examples

### Communication
- Discord: https://discord.gg/uapp
- Twitter: https://twitter.com/uapp_protocol
- GitHub Discussions: https://github.com/uapp/protocol/discussions

### Support
- Issue tracker: https://github.com/uapp/protocol/issues
- Security issues: security@uapp.dev
- General questions: hello@uapp.dev

## Contribution Guidelines

### What to Contribute
- Bug fixes
- New payment schemes
- Additional network support
- Documentation improvements
- Example implementations
- Performance optimizations
- Security patches

### Before Contributing
1. Read the full CONTRIBUTING.md file
2. Check existing issues and PRs
3. Discuss major changes first
4. Follow coding standards
5. Write tests for your changes
6. Update documentation

### Recognition
Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Given contributor badges
- Invited to maintainer meetings (for major contributors)

## Contact

For questions about this AGENTS.md file or project in general:
- GitHub: https://github.com/developerfred/pandb
- Email: codingsh@pm.me
- Telegram: @codingsh
- Discord: https://discord.gg/uapp

---

## Multi-Agent Collaboration

This project uses **YAML-based swarm coordination system** for parallel agent communication and task management.

### Swarm Coordination System

The project uses `swarm.yml` as the central coordination file. This YAML file:

- Defines all agents in the swarm
- Tracks task assignments and status
- Manages dependencies between tasks
- Provides real-time coordination state
- Easier for agents to parse than markdown

**Read `swarm.yml` for current swarm state.**

### When to Spawn Multiple Agents

Multiple agents should work in parallel when:

1. **Cross-Language Implementation:**
   - One agent: TypeScript SDK implementation
   - One agent: Python SDK implementation
   - One agent: Go SDK implementation
   - Work simultaneously, not sequentially

2. **Documentation & Examples:**
   - One agent: Protocol documentation updates
   - One agent: Tutorial writing
   - One agent: Code examples
   - Parallel execution across files

3. **Testing & Validation:**
   - One agent: Unit tests
   - One agent: Integration tests
   - One agent: E2E tests
   - Concurrent test execution

4. **Infrastructure Components:**
   - One agent: Service registry backend
   - One agent: Payment facilitator service
   - One agent: Monitoring dashboard
   - Independent development paths

### YAML Communication Protocol

Agents communicate using the `swarm.yml` file as a shared state database.

**Agent Actions:**
- Claim a task: Update `assigned_to` field with agent ID
- Update status: Change task `status` field
- Report progress: Add progress updates to task metadata
- Mark complete: Set status to `completed`
- Request help: Create blocking issues in task metadata

**Coordinator Actions:**
- Assign task: Set `assigned_to` field
- Reassign task: Change `assigned_to` to different agent
- Cancel task: Set status to `cancelled` with reason
- Monitor progress: Read status updates from all agents
- Resolve conflicts: Handle task dependencies

**Example Agent Update:**
```yaml
tasks:
  - id: "task-001"
    title: "Implement UAPP TypeScript SDK core"
    status: "in_progress"
    progress: "Started payment client implementation"
    assigned_to: "ts-uapp"
```

### Current Swarm State

See `swarm.yml` for real-time swarm coordination state.

### Agent Roles

**Coordinator Agent (Oracle):**
- Task decomposition and planning
- Dependency management
- Conflict resolution
- Integration and finalization
- Monitors swarm.yml state

**Specialist Agents (Swarm Workers):**
- Autonomous execution of assigned tasks
- Parallel development
- Atomic commits
- Update swarm.yml with progress

**Verification Agents:**
- Code review and validation
- Test execution and reporting
- Security audit
- Documentation verification

### Coordination Protocol

**1. Task Assignment:**
- Coordinator assigns task to agent by updating `swarm.yml`
- Agent reads swarm.yml and claims task
- Agent updates status as they work

**2. Parallel Execution:**
- Agents work independently on assigned tasks
- No blocking dependencies between same-phase tasks
- Regular progress updates in swarm.yml
- Cross-agent communication only when needed

**3. Integration:**
- Coordinator collects completed work
- Integration agent validates compatibility
- Conflict resolution if needed
- Atomic commits to repository

**4. Verification:**
- Testing agent validates implementations
- Documentation agent reviews completeness
- Security agent audits code
- All checks pass before merging

### Communication Patterns

**Agent → Coordinator (via swarm.yml):**
```yaml
# Agent updates task status
tasks:
  - id: "task-001"
    status: "in_progress"
    progress: "40% complete"
    updated_at: "2026-01-13T12:00:00Z"
```

**Coordinator → Agent (via swarm.yml):**
```yaml
# Coordinator assigns task
tasks:
  - id: "task-002"
    assigned_to: "ts-acdp"
    status: "pending"
```

**Agent → Agent (Direct):**
- API clarification (comments in code)
- Code review (PR reviews)

### File Ownership Rules

When multiple agents work concurrently:

1. **Clear Ownership:**
   - Each task has assigned files in swarm.yml
   - Ownership tracked per task
   - Agents work in separate branches
   - Merge by coordinator

2. **Conflict Prevention:**
   - Shared specs (pay.md, buy.md): Read-only during parallel work
   - SDK implementations: Separate directories (typescript/, python/)
   - Common types: Shared library, atomic updates
   - Documentation: Separate sections per agent
   - swarm.yml: Single source of truth for coordination

3. **Merge Protocol:**
   - Feature branches for each agent
   - Coordinator integrates via pull requests
   - Automatic conflict resolution when possible
   - Manual resolution for conflicts

### Progress Tracking

**Real-time Dashboard (via swarm.yml):**
```bash
# View current swarm state
cat swarm.yml | yq '.tasks[] | select(.status == "in_progress")'
```

**Example Output:**
```
Phase 1: Foundation
  ✓ UAPP Spec Complete
  ✓ ACDP Spec Complete
  ⏳ TypeScript SDK - 40% (ts-uapp)
  ⏳ Python SDK - 0% (py-uapp)
  ⏳ Tests - 0% (test-agent)
```
┌──────────────────────────────────────────────────────────┐
│                  Coordinator Agent                   │
│  - Decomposes tasks into atomic subtasks          │
│  - Assigns work to specialist agents            │
│  - Monitors progress and collects results        │
│  - Handles conflicts and dependencies           │
└───────────────┬──────────────────────────────┘
                │
      ┌─────────┼─────────┐
      │         │         │
┌─────▼────┐ ┌──▼──┐ ┌──▼────┐
│  Agent A  │ │Agent B│ │Agent C │
│  (TS SDK) │ │(Python)│ │(Go SDK)│
└─────┬────┘ └───┬──┘ └───┬────┘
      │           │          │
      └─────────┴──────────┘
                │
          ┌─────▼─────┐
          │ Integration  │
          │   & Merge   │
          └─────┬─────┘
                │
        ┌───────▼────────┐
        │   Repository   │
        │   Updates     │
        └───────────────┘
```

### Agent Roles

**Coordinator Agent (Oracle):**
- Task decomposition and planning
- Dependency management
- Conflict resolution
- Integration and finalization

**Specialist Agents (Swarm Workers):**
- Autonomous execution of assigned tasks
- Parallel development
- Atomic commits
- Independent verification

**Verification Agents:**
- Code review and validation
- Test execution and reporting
- Security audit
- Documentation verification

### Current Active Tasks

**Phase 1: SDK Implementation (Parallel)**
- [ ] Agent 1: Implement UAPP TypeScript SDK core
  - Payment client
  - Signature verification
  - Network adapters (EVM, SVM)
  - Wallet integration
  - Middleware for Express/Next.js

- [ ] Agent 2: Implement ACDP TypeScript SDK core
  - Discovery client
  - Comparison engine
  - Procurement workflow
  - Registry API client

- [ ] Agent 3: Implement UAPP Python SDK core
  - Payment client
  - Signature verification
  - Network adapters
  - Wallet integration
  - Flask/FastAPI middleware

- [ ] Agent 4: Implement ACDP Python SDK core
  - Discovery client
  - Comparison engine
  - Procurement workflow
  - Registry API client

**Phase 2: Testing & Validation (Parallel)**
- [ ] Agent 5: Create comprehensive test suite
  - Unit tests for all SDK functions
  - Integration tests for protocol flows
  - E2E tests for complete journeys
  - Mock payment providers
  - Test coverage > 80%

- [ ] Agent 6: Create example implementations
  - Service provider examples
  - Agent usage examples
  - Integration tutorials
  - Best practices guide

**Phase 3: Infrastructure (Parallel)**
- [ ] Agent 7: Build service registry backend
  - REST API implementation
  - Database schema design
  - Search and filtering
  - Reputation tracking
  - Web UI for discovery

- [ ] Agent 8: Build payment facilitator service
  - Payment verification API
  - Gasless transaction support
  - Multi-network routing
  - Settlement orchestration
  - Monitoring dashboards

### Coordination Protocol

When multiple agents work on this project:

1. **Initialization:**
   - Swarm coordinator spawns specialist agents
   - Each agent receives specific task assignment
   - Clear ownership boundaries defined
   - Communication channels established

2. **Parallel Execution:**
   - Agents work independently on assigned tasks
   - No blocking dependencies between same-phase tasks
   - Regular progress reports to coordinator
   - Cross-agent communication only when needed

3. **Integration:**
   - Coordinator collects completed work
   - Integration agent validates compatibility
   - Conflict resolution if needed
   - Atomic commits to repository

4. **Verification:**
   - Testing agent validates implementations
   - Documentation agent reviews completeness
   - Security agent audits code
   - All checks pass before merging

### Communication Patterns

**Agent → Coordinator:**
- Status updates: `{"agent_id": "agent_1", "task_id": "10", "status": "in_progress", "progress": 60}`
- Blocking issues: `{"agent_id": "agent_1", "task_id": "10", "status": "blocked", "reason": "awaiting API spec"}`
- Completion: `{"agent_id": "agent_1", "task_id": "10", "status": "completed", "files": ["src/client.ts", "tests/client.test.ts"]}`

**Coordinator → Agent:**
- Task assignment: `{"task_id": "10", "description": "Implement UAPP TypeScript SDK", "priority": "high", "dependencies": []}`
- Reassignment: `{"task_id": "10", "reason": "Agent 1 blocked, moving to Agent 2"}`
- Cancellation: `{"task_id": "10", "reason": "Requirements changed"}`

**Agent → Agent (Direct):**
- API clarification: `{"from": "agent_1", "to": "agent_2", "question": "Signature format for EVM?"}`
- Code review: `{"from": "agent_5", "to": "agent_1", "file": "src/client.ts", "feedback": "Add error handling"}`

### File Ownership Rules

When multiple agents work concurrently:

1. **Clear Ownership:**
   - Each task has assigned files
   - Ownership tracked in task assignment
   - Agents work in separate branches
   - Merge by coordinator

2. **Conflict Prevention:**
   - Shared specs (pay.md, buy.md): Read-only during parallel work
   - SDK implementations: Separate directories (typescript/, python/)
   - Common types: Shared library, atomic updates
   - Documentation: Separate sections per agent

3. **Merge Protocol:**
   - Feature branches for each agent
   - Coordinator integrates via pull requests
   - Automatic conflict resolution when possible
   - Manual resolution for conflicts

### Progress Tracking

**Swarm Dashboard View:**
```
Phase 1: SDK Implementation
  Agent 1 (UAPP TS): ████████████████ 80% (pending)
  Agent 2 (ACDP TS): ████████████████ 75% (in_progress)
  Agent 3 (UAPP Python): ██████████ 50% (in_progress)
  Agent 4 (ACDP Python): ██████████ 45% (in_progress)

Phase 2: Testing
  Agent 5 (Tests): ████ 20% (pending)

Phase 3: Infrastructure
  Agent 7 (Registry): ██ 10% (pending)
  Agent 8 (Facilitator): ██ 10% (pending)
```

### Getting Started with Swarm

For agents working on this project:

1. **Load Swarm Coordination:**
   ```
   /swarm
   ```
   This skill provides patterns for decomposing tasks and coordinating multiple agents

2. **Check Current Tasks:**
   Review the "Current Active Tasks" section above
   Identify available work matching your capabilities
   Check dependencies before starting

3. **Claim Task:**
   Notify coordinator of task acceptance
   Start work immediately
   Report progress regularly

4. **Complete Task:**
   Mark task as completed
   Submit work for verification
   Await integration before starting new task

### Best Practices for Multi-Agent Work

- **Start immediately:** Don't announce, just work
- **Report progress:** Frequent, concise updates
- **Ask early:** Don't be blocked, communicate blockers
- **Atomic changes:** Complete one unit, commit, move to next
- **Verify locally:** Run tests before marking complete
- **Respect ownership:** Don't edit files owned by other agents
- **Merge carefully:** Use coordinator for integration

---

**Remember:** These protocols are open standards. They should remain simple, clear, and accessible to all agents and developers. Every line of code should serve the mission of enabling autonomous agent commerce.
