---
sources: [summaries/hypulse-qubit-oscillator-gates-7854e8a0.md, summaries/haven-testbench-synthesis-40ae6803.md, summaries/iterate-wi-fi-rate-control-1ef4faec.md, summaries/experiment-as-code-labs-865b9866.md]
brief: Experiment-as-Code compiles high-level experiment intent into executable device actions.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Experiment-as-Code

Experiment-as-Code (EaC) is a paradigm for describing scientific experiments as **declarative configurations** that can be compiled into lower-level device actions. Rather than having researchers or AI agents hand-script instruments imperatively, EaC treats an experiment like a program: it is specified at a high level, validated and analyzed by a systems layer, and then translated into device APIs for execution.

## Core idea

EaC separates **intent** from **execution**:

- **AI or researchers define hypotheses and experiments** as structured, declarative specifications.
- A **systems layer** performs program analysis, safety checks, resource allocation, and orchestration.
- The platform then **compiles** the experiment into device-level API calls that operate laboratory or embedded hardware.

This makes experiments more composable, safer to run, and easier to manage across different labs, instruments, and deployment targets.

## Why it matters

The concept arises from the idea that AI for science should not remain purely digital. Scientific discovery often depends on direct interaction with physical systems, where unexpected observations can change a research direction in real time. EaC provides a software architecture for bringing those real-world interactions into a more structured computational workflow.

The idea also extends beyond traditional wet-lab automation. The same pattern appears in systems research, where AI-generated experimental logic must be compiled and deployed into constrained environments such as kernel modules, embedded devices, or wireless testbeds. In that setting, the “experiment” is not just a lab protocol but a deployable control program.

## Key characteristics

- **Declarative**: users specify what experiment they want, not every step of how to perform it.
- **Compilable**: experiment descriptions are transformed into device-specific actions.
- **Safety-aware**: system checks can validate constraints before execution.
- **Resource-managed**: lab equipment and scheduling can be coordinated automatically.
- **Lab-independent**: the approach is intended to work across scientific domains and instrument types.
- **Deployment-oriented**: EaC can target not only lab hardware but also embedded and in-kernel execution environments.

## Relationship to related ideas

EaC overlaps with several broader concepts:

- [[concepts/declarative-programming]] — specifying outcomes rather than procedural steps.
- [[concepts/program-synthesis]] — generating structured plans from high-level intent.
- [[concepts/symbolic-reasoning]] — reasoning over constraints, experiment structure, and execution logic.
- [[concepts/autonomous-labs]] — AI-controlled laboratory systems.
- [[concepts/experiment-orchestration]] — coordinating scheduling, execution, and resource use.
- [[concepts/closed-loop-optimization]] — iterating experiments based on measured outcomes.
- [[concepts/kernel-level-ai-systems]] — compiling AI-generated logic into low-level execution environments.

## In the source document

The source document frames EaC Labs as a **general stack for AI-driven scientific discovery**. It proposes a layered architecture that connects:

1. the **intelligence layer** where agents propose hypotheses,
2. the **systems layer** where configurations are checked and compiled,
3. and the **physical layer** where instruments are actuated through APIs.

A related systems paper, [[summaries/iterate-wi-fi-rate-control-1ef4faec]], shows the same pattern in a different domain: a multi-agent system formulates hypotheses, writes eBPF programs, deploys them into the Linux kernel, collects telemetry, and iterates on the design. That work reinforces EaC as a general pattern for turning experimental intent into executable control logic with feedback-driven refinement.

## Practical implication

EaC suggests that future autonomous science platforms may behave less like robot scripts and more like **programming environments for experiments**: expressive at the top, safe in the middle, and precise at the bottom. In practice, this means the same abstraction can support both laboratory automation and deployable systems experimentation, provided the platform can compile high-level experimental intent into trustworthy low-level actions.

## Related summary

- [[summaries/experiment-as-code-labs-865b9866]]
- [[summaries/iterate-wi-fi-rate-control-1ef4faec]]

See also: [[summaries/haven-testbench-synthesis-40ae6803]]

See also: [[summaries/hypulse-qubit-oscillator-gates-7854e8a0]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0027__ai-augmented-bibliometric-framework-a-paradigm-shift-with-agentic-ai-for-dynamic]]