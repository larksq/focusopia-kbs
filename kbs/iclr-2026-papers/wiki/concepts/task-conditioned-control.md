---
sources: [summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow.md, summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md, summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks.md, summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents.md, summaries/0007 - Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth.md, summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models.md]
brief: Control behavior by conditioning on explicit task context or inference settings.
---

# Task-Conditioned Control

## Overview
Task-conditioned control is a control paradigm where a policy adapts its behavior based on an explicit representation of the task. Instead of using a single fixed policy for all situations, the controller receives task information such as goals, prompts, rewards, latent codes, compute budgets, or learned tokens and uses that context to shape its actions.

This approach is especially useful in robotics, reinforcement learning, and scientific simulation, where one underlying system may need to perform many behaviors while still retaining broad generalization. It sits between fully general zero-shot control and fully specialized per-task training.

A useful way to think about task-conditioned control is that the task signal becomes an extra control input. In some systems, that signal describes *what outcome is desired*; in others, it specifies *how much computation or refinement to spend* on producing the outcome. That broader view connects task conditioning to [[concepts/accuracy-cost-tradeoffs]] and [[concepts/adaptive-compute]].

## Core idea
A task-conditioned controller separates:
- the **base behavior model** or policy
- the **task signal** that specifies what should be done or how inference should be configured

The task signal can be represented in different forms:
- natural-language prompts
- goal coordinates or target states
- reward descriptors
- learned latent embeddings
- tokenized task representations
- test-time compute settings or iteration counts

The policy then uses that signal to modulate its behavior.

## How task conditioning is used in behavior models
In [[summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models]], task-conditioned control is implemented through **Task Tokens**. The paper shows that a behavior foundation model can remain frozen while a separate reinforcement-trained encoder learns task-specific tokens. Those tokens are then fed into the model to steer behavior.

This design illustrates a particularly flexible version of task-conditioned control:
- the task representation is learned rather than hand-designed
- the main policy is left unchanged
- task adaptation becomes lightweight and modular
- user priors and prompt engineering can both influence control

This pattern is closely related to [[concepts/task-adaptation]] and [[concepts/behavior-foundation-models]]: a general pretrained policy is preserved while a task-specific interface selects or shapes the behavior.

## How task conditioning appears in neural simulators
The paper **[[summaries/0007 - Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth]]** extends the idea of task conditioning to **test-time compute control** in neural simulators.

Its **Recurrent-Depth Simulator (RecurrSim)** framework exposes the number of recurrent iterations **K** as an explicit inference-time control signal. Here, the “task” is not only the physical problem being simulated, but also the desired point on the **accuracy-cost trade-off** curve. Smaller K yields faster and cheaper approximate simulations, while larger K yields more accurate results for critical applications or offline studies.

This is a notable example of task-conditioned control because:
- the control signal is an inference configuration rather than a classical goal prompt
- the same base simulator can be reused across compute budgets
- the user can trade speed for fidelity without retraining or redesigning the architecture
- the control interface is simple enough to apply across multiple model families

In other words, RecurrSim treats recurrent depth as a task-like conditioning variable for deployment. That makes it a practical bridge between [[concepts/neural-simulators]], [[concepts/recurrent-depth]], and [[concepts/accuracy-cost-tradeoffs]].

## Key characteristics
### 1. Task information shapes action or inference selection
The policy does not merely react to observations; it also interprets task context when deciding what to do or how much compute to spend.

### 2. Adaptation without full retraining
Instead of fine-tuning the entire controller, many systems only learn a small task adapter, encoder, prompt mechanism, or inference-time control knob.

### 3. Better reuse of general behavior
A shared foundation model can support many tasks while preserving the general skills learned during pretraining.

### 4. Compatibility with multiple task interfaces
Task conditioning can work with prompts, goals, priors, reward signals, latent tokens, or compute-depth settings, depending on the system design.

### 5. Can control fidelity as well as behavior
In some domains, the conditioning signal does not select a semantic task alone; it also determines how carefully the system should solve it. RecurrSim is an example of this broader interpretation.

## Why it matters
Task-conditioned control is valuable when:
- a single agent must solve many tasks
- training a separate policy for each task is too expensive
- preserving generalization is important
- task specification needs to be flexible
- human preferences or priors should be injected into control behavior
- compute budgets vary across deployments and need to be adjustable at inference time

In robotics, this can make controllers more practical for deployment across changing environments and varying objectives. In scientific simulation, it can let users choose between exploratory fast runs and high-fidelity analysis without changing the model itself.

## Relationship to related concepts
- [[concepts/behavior-foundation-models]] — large pretrained models that provide broad control capabilities
- [[concepts/task-adaptation]] — methods for specializing a general policy to a new task
- [[concepts/hierarchical-reinforcement-learning]] — a related framework where higher-level task structure guides behavior
- [[concepts/robotics-prompting]] — prompt-based task specification for control systems
- [[concepts/adaptive-compute]] — methods that vary computation based on the input or deployment setting
- [[concepts/accuracy-cost-tradeoffs]] — the design space of balancing performance and computation
- [[concepts/neural-simulators]] — learned simulation systems that may benefit from inference-time control
- [[concepts/recurrent-depth]] — recurrent unrolling used as a controllable refinement mechanism

## Example pattern
A common task-conditioned setup looks like this:
1. observe the environment state or simulation input
2. encode the task into a compact representation, or choose a test-time compute setting
3. combine the state and task/control representation inside the policy
4. produce actions or predictions tailored to that task and budget

The Task Tokens paper demonstrates that this can be done efficiently by learning a tokenizer while keeping the base behavior foundation model fixed. RecurrSim demonstrates a parallel idea for simulators: keep the model fixed and vary recurrent depth to control the quality-cost balance at inference time.

## Takeaway
Task-conditioned control is a general strategy for steering a reusable policy with explicit task context. The Task Tokens method shows that this can be achieved efficiently and flexibly for behavior models, while RecurrSim shows that the same principle can also govern **test-time accuracy-cost control** in neural simulators.

Together, these examples suggest that task conditioning is not limited to selecting what behavior to perform; it can also select how much computation to spend in order to perform it.

See also: [[summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents]]

See also: [[summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks]]

See also: [[summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer]]

See also: [[summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow]]