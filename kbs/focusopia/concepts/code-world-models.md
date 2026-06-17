---
sources: [summaries/code-world-models-c9e324d6.md]
brief: LLM-synthesized code that predicts dynamics for planning and control.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2222
focusopia_cluster_tags:
  - focusopia/cluster/structural-memory-2222
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/code-world-models-1952
  - focusopia/cluster/structural-memory-2222
---

# Code World Models

**Code World Models (CWMs)** are **LLM-generated programs** that simulate how a system behaves, so downstream planning or control can be performed over the learned simulator rather than directly over the environment. They sit at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[hybrid-llm-symbolic-systems]], using executable code as an explicit world model.

## Core idea

Instead of learning a black-box policy, a CWM asks an LLM to synthesize a **Python program** that approximates the transition dynamics of a target process. Once the code model is produced, a planner can evaluate candidate actions or parameter choices by rolling the simulator forward and selecting the option with the best predicted outcome.

This makes CWMs especially attractive when:

- the environment is partially understood but hard to model analytically,
- expert demonstrations are unavailable or suboptimal,
- the control problem benefits from explicit simulation and search,
- or the system has combinatorial structure that an LLM can represent in code.

## How CWMs work

A typical CWM pipeline has three stages:

1. **Observe trajectories** from the target system.
2. **Synthesize code** that reproduces the observed dynamics.
3. **Plan over the simulator** to choose the next action, parameter, or control setting.

The key distinction is that the learned representation is not latent embeddings or a direct policy network, but **interpretable executable code**.

## What the source document shows

The paper [[summaries/code-world-models-c9e324d6]] demonstrates CWMs in the context of **parameter control for evolutionary algorithms**.

### Specific application

- The target system is the $(1{+}1)$-$\text{RLS}_k$ evolutionary algorithm.
- The LLM is prompted with **suboptimal trajectories**.
- It synthesizes a simulator for the optimizer’s behavior.
- Greedy planning over that simulator chooses the mutation strength $k$ at each step.

### Reported behavior

The concept is validated on multiple benchmark types:

- On **[[onemax]]** and **[[leading-ones]]**, the learned control policy is close to optimal.
- On **[[jump-k]]**, CWMs handle deceptive structure that defeats adaptive baselines.
- On **[[nk-landscape]]**, the approach remains useful even without a closed-form transition model, especially when prompts include empirical transition statistics.

The paper also reports strong sample efficiency and generalization relative to a DQN baseline.

## Why CWMs matter

CWMs are notable because they turn language models into **mechanistic model builders** rather than just predictors or chat agents. That makes them useful for domains where:

- the agent must reason about **causal dynamics**,
- the system is better understood through **simulation** than through direct imitation,
- and decision quality depends on the ability to test counterfactual actions before acting.

This connects CWMs to broader themes in [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and learned abstraction systems that can represent complex processes compactly.

## Related ideas

- [[concepts/program-synthesis]] — CWMs rely on synthesized executable programs.
- [[concepts/symbolic-reasoning]] — the simulator can encode explicit rules and transitions.
- [[hybrid-llm-symbolic-systems]] — combines LLM flexibility with structured execution.
- [[search-based-planning]] — uses a world model to evaluate candidate actions.
- [[evolutionary-algorithms]] — one important application area for parameter control.

## Practical takeaway

CWMs suggest a general pattern: **use an LLM to write the simulator, then use the simulator to choose actions**. This can be a powerful route for tasks where direct policy learning is brittle but the underlying dynamics can be approximated well enough in code.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0487__safety-guarantees-for-neural-network-dynamic-systems-via-stochastic-barrier-func]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0564__factorio-learning-environment]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0982__synthesis-of-procedural-models-for-deterministic-transition-systems]]