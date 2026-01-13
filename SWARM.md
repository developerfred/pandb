# Swarm Coordination System

This directory contains the YAML-based coordination system for multi-agent development.

## Overview

The `swarm.yml` file is the central coordination database that enables:

- Parallel agent task execution
- Real-time status tracking
- Dependency management
- Conflict resolution
- Atomic commits

## File Structure

```
swarm.yml              # Main coordination file
├── agents/          # Agent definitions and capabilities
├── tasks/            # Task assignments and status
├── phases/           # Phase organization
└── protocol/          # Communication protocol settings
```

## YAML Schema

### Agents Section

Defines all agents in the swarm:

```yaml
agents:
  coordinator:
    id: oracle
    name: Oracle Agent
    type: coordinator
    status: active
    
  workers:
    - id: ts-uapp
      name: TypeScript UAPP SDK
      type: worker
      status: in_progress
      capabilities:
        - typescript
        - payment
        - evm
```

### Tasks Section

Tracks all tasks in the project:

```yaml
tasks:
  - id: task-001
    title: Implement UAPP TypeScript SDK core
    priority: high
    status: in_progress
    assigned_to: ts-uapp
    dependencies: []
    progress: "Started payment client implementation"
    updated_at: "2026-01-13T12:00:00Z"
```

### Phases Section

Organizes tasks by development phases:

```yaml
phases:
  - id: phase-1
    name: Foundation
    status: in_progress
    tasks: [task-001, task-002]
```

## For Agents: How to Use

### 1. Claim a Task

Read `swarm.yml` to find available tasks:

```yaml
# Update your status
tasks:
  - id: task-001
    assigned_to: ts-uapp    # Your agent ID
    status: in_progress         # Mark as in_progress
    progress: "Starting implementation"
    updated_at: "2026-01-13T12:30:00Z"
```

### 2. Report Progress

Regularly update your task:

```yaml
tasks:
  - id: task-001
    progress: "40% complete - Payment client done"
    updated_at: "2026-01-13T13:30:00Z"
```

### 3. Mark Complete

When finished, mark task as completed:

```yaml
tasks:
  - id: task-001
    status: completed
    completed_at: "2026-01-13T15:00:00Z"
```

### 4. Report Blockers

If you encounter issues:

```yaml
tasks:
  - id: task-001
    status: blocked
    blocked_reason: "Awaiting API spec clarification"
    updated_at: "2026-01-13T13:30:00Z"
```

## For Coordinator: How to Use

### 1. Assign Tasks

Update `assigned_to` field:

```yaml
tasks:
  - id: task-002
    assigned_to: ts-acdp    # Agent ID
    status: pending
```

### 2. Monitor Progress

Check task status and progress:

```bash
# View in-progress tasks
cat swarm.yml | yq '.tasks[] | select(.status == "in_progress")'

# View agent workload
cat swarm.yml | yq '.workers[] | select(.id == "ts-uapp") | .tasks'
```

### 3. Resolve Conflicts

When agents have conflicting updates:

```yaml
# Reassign task
tasks:
  - id: task-002
    assigned_to: py-acdp    # Change to Python agent
    reason: "TS agent blocked"
```

## Best Practices

1. **Atomic Updates:** Update only the task you're working on
2. **Frequent Updates:** Report progress every 30-60 minutes
3. **Clear Status:** Use pending, in_progress, blocked, completed, cancelled
4. **Timestamps:** Always include `updated_at` timestamp
5. **Dependencies:** Mark tasks that depend on others
6. **Completion:** Always mark tasks as completed, don't leave as in_progress

## Conflict Resolution

When multiple agents try to update the same task:

1. **First Write Wins:** First agent to update timestamp wins
2. **Manual Review:** Coordinator reviews and resolves conflicts
3. **Clear Communication:** Add comments explaining the resolution

## Tools

- **yq:** Fast YAML query tool
- **jq:** JSON processing tool
- **watch:** Monitor file changes in real-time

## Examples

See the main project README for complete examples of swarm coordination.
