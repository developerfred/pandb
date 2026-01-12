# Contributing to Universal Agent Payment and Commerce Protocols

Thank you for your interest in contributing to the UAPP and ACDP protocols! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Contribution Guidelines](#contribution-guidelines)
- [Testing Requirements](#testing-requirements)
- [Documentation Standards](#documentation-standards)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

This project adheres to the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/). By participating, you are expected to uphold this code.

**Summary:**
- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

Before contributing, ensure you have:
- Git installed
- Node.js 18+ and/or Python 3.10+
- Familiarity with TypeScript or Python
- Understanding of HTTP and REST APIs
- Basic knowledge of blockchain concepts (optional for documentation/specs)

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/uapp.git
   cd uapp
   ```

3. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/uapp/protocol.git
   ```

### Setup Development Environment

**For TypeScript:**
```bash
cd typescript
npm install
npm run build
npm test
```

**For Python:**
```bash
cd python
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
pip install -r requirements-dev.txt
pytest
```

## Development Workflow

### 1. Create a Branch

Create a new branch for your contribution:
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
# or
git checkout -b docs/your-doc-update
```

**Branch Naming Convention:**
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions or changes
- `chore/` - Maintenance tasks

### 2. Make Changes

Follow the coding standards defined in [AGENTS.md](AGENTS.md):
- Write clean, readable code
- Add tests for new functionality
- Update documentation as needed
- Ensure your code passes linters

### 3. Test Locally

Run the full test suite:
```bash
# TypeScript
npm test
npm run lint
npm run build

# Python
pytest
black .
flake8 .
mypy .
```

### 4. Commit Your Changes

Write clear, descriptive commit messages:
```bash
git add .
git commit -m "feat: add support for Solana network in UAPP"
```

**Commit Message Format:**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Maintenance tasks

**Example:**
```
feat(uapp): add Solana network support

Implement SVM network adapter for UAPP protocol with
Ed25519 signature verification and transaction handling.

- Add SVMNetwork interface
- Implement Solana transaction signing
- Add integration tests
- Update documentation

Closes #123
```

### 5. Sync with Upstream

Keep your branch up-to-date:
```bash
git fetch upstream
git rebase upstream/main
```

Resolve any conflicts that arise.

### 6. Push and Create PR

Push to your fork:
```bash
git push origin feature/your-feature-name
```

Create a Pull Request on GitHub with:
- Clear title and description
- Reference related issues
- Link to documentation or examples
- Screenshots for UI changes (if applicable)

## Contribution Guidelines

### What We Welcome

✅ **Protocol Specifications:**
- Clarifications and improvements to specs
- New payment schemes
- Additional network support
- Extension proposals

✅ **SDK Implementations:**
- Bug fixes
- Performance improvements
- Additional language bindings
- Better error handling

✅ **Documentation:**
- Tutorials and guides
- API documentation
- Example implementations
- Translation efforts

✅ **Testing:**
- Unit tests
- Integration tests
- E2E tests
- Test coverage improvements

✅ **Tools & Infrastructure:**
- Build scripts
- CI/CD improvements
- Developer tooling
- Monitoring dashboards

### What We Don't Accept

❌ **Unnecessary complexity:**
- Over-engineered solutions
- Excessive abstractions
- Unused dependencies

❌ **Breaking changes:**
- Without proper deprecation notice
- Without backward compatibility plan
- Without community discussion

❌ **Low quality:**
- Inadequately tested code
- Poorly documented features
- Inconsistent with existing patterns

❌ **Duplicative work:**
- Reimplementing existing solutions
- Without clear justification

## Testing Requirements

### Test Coverage

- **Minimum coverage:** 80%
- **Target coverage:** 90%+
- **Critical paths:** 100%

### Test Types

**Unit Tests:**
- Test individual functions in isolation
- Mock external dependencies
- Cover success and error cases
- Use descriptive test names

**Integration Tests:**
- Test protocol flows
- Test with real services (testnet)
- Test edge cases
- Include setup/teardown

**E2E Tests:**
- Test complete user journeys
- Test across multiple networks
- Include performance benchmarks
- Test with real payments (testnet only)

### Writing Tests

**TypeScript Example:**
```typescript
describe('UAPP Client', () => {
  it('should handle 402 Payment Required', async () => {
    const client = new UAPPPClient({ agentId: 'test' });
    const response = await client.get('/test');

    expect(response.status).toBe(402);
    expect(response.paymentRequirements).toBeDefined();
  });

  it('should verify payment signature', async () => {
    const payload = createTestPayload();
    const isValid = verifySignature(payload);

    expect(isValid).toBe(true);
  });
});
```

**Python Example:**
```python
def test_payment_verification():
    """Test payment payload signature verification."""
    payload = create_test_payload()
    client = UAPPClient(agent_id="test")

    assert client.verify_signature(payload) is True

def test_402_payment_required():
    """Test 402 response handling."""
    client = UAPPClient(agent_id="test")
    response = client.get("/test")

    assert response.status_code == 402
    assert response.payment_requirements is not None
```

## Documentation Standards

### Code Documentation

**JSDoc (TypeScript):**
```typescript
/**
 * Verifies a payment payload signature
 * @param payload - The payment payload to verify
 * @param publicKey - The public key for verification
 * @returns Promise<boolean> True if signature is valid
 * @throws {SignatureError} If signature is malformed
 *
 * @example
 * const isValid = await verifySignature(payload, publicKey);
 */
export async function verifySignature(
  payload: PaymentPayload,
  publicKey: string
): Promise<boolean> {
  // implementation
}
```

**Python Docstrings:**
```python
def verify_signature(payload: PaymentPayload, public_key: str) -> bool:
    """
    Verify a payment payload signature.

    Args:
        payload: The payment payload to verify
        public_key: The public key for verification

    Returns:
        True if signature is valid

    Raises:
        SignatureError: If signature is malformed

    Example:
        >>> is_valid = verify_signature(payload, public_key)
    """
    # implementation
```

### Protocol Documentation

- Use clear, unambiguous language
- Include concrete examples for all features
- Specify error conditions and codes
- Define all data structures with types
- Include sequence diagrams for flows
- Reference related protocols and standards

## Pull Request Process

### PR Checklist

Before submitting, ensure:

- [ ] Code follows project style guidelines
- [ ] All tests pass locally
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] Commit messages follow convention
- [ ] No unnecessary dependencies added
- [ ] Linters pass without warnings

### PR Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #123
Relates to #456

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing performed
- [ ] Screenshots included (if UI changes)

## Documentation
- [ ] Code documented
- [ ] API docs updated
- [ ] Examples added
- [ ] AGENTS.md updated (if needed)

## Breaking Changes
None (or describe breaking changes and migration path)
```

### Review Process

1. **Automated Checks:**
   - CI/CD runs tests
   - Linting and formatting
   - Security scans

2. **Peer Review:**
   - At least one maintainer approval
   - All feedback addressed
   - No outstanding requests

3. **Final Approval:**
   - Maintainer merges to main
   - Release notes updated
   - Version bumped (if needed)

### Review Guidelines

**For Reviewers:**
- Be constructive and specific
- Explain the "why" behind feedback
- Suggest improvements, not just point out issues
- Be respectful of contributor's time
- Test changes locally before approving

**For Contributors:**
- Respond to all feedback
- Clarify if something is unclear
- Refactor if major issues found
- Be patient with review process
- Learn from feedback

## Reporting Issues

### Bug Reports

Include:
1. **Clear description:** What happened and what you expected
2. **Steps to reproduce:** Minimal reproduction case
3. **Environment:** OS, Node/Python version, network
4. **Error messages:** Full stack traces
5. **Screenshots:** For UI issues

**Template:**
```markdown
**Describe the bug**
Clear description of the issue

**To Reproduce**
1. Step 1
2. Step 2
3. Step 3

**Expected behavior**
What should happen

**Actual behavior**
What actually happened

**Environment**
- OS: [e.g., macOS 14.0]
- Node/Python version: [e.g., Node 20.0.0]
- Network: [e.g., Ethereum Mainnet]

**Additional context**
Logs, screenshots, etc.
```

### Feature Requests

Include:
1. **Problem statement:** What problem does this solve?
2. **Proposed solution:** How should it work?
3. **Alternatives considered:** Other approaches evaluated
4. **Use cases:** Specific scenarios where helpful

### Documentation Issues

For typos, unclear sections, or missing examples:
1. Link to the specific section
2. Describe the issue
3. Suggest the fix (if known)

## Recognition

Contributors will be:

- Listed in [CONTRIBUTORS.md](CONTRIBUTORS.md)
- Mentioned in release notes
- Given contributor badges on Discord
- Invited to maintainer meetings (for major contributors)

## Getting Help

- **Discord:** [discord.gg/uapp](https://discord.gg/uapp) - Chat with community
- **GitHub Discussions:** [discussions](https://github.com/uapp/protocol/discussions) - Questions and ideas
- **Email:** hello@uapp.dev - Private inquiries

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing!** 🙏

Your contributions help build the future of autonomous agent commerce.
