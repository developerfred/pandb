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

For questions about this AGENTS.md file or the project in general:
- GitHub: https://github.com/uapp/protocol
- Email: hello@uapp.dev
- Discord: https://discord.gg/uapp

---

**Remember:** These protocols are open standards. They should remain simple, clear, and accessible to all agents and developers. Every line of code should serve the mission of enabling autonomous agent commerce.
