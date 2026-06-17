---
brief: Looped state updates that refine decisions across timesteps or critiques
sources: [summaries/iterative-visual-self-correction.md, summaries/vla-recurrent-memory.md, summaries/foresight-navigation-clue-reasoning.md]
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2328
focusopia_cluster_tags:
  - focusopia/cluster/recurrent-reasoning-2328
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/recurrent-reasoning-2328
---

# Recurrent Reasoning

Recurrent reasoning is a pattern of cognition or inference in which an agent repeatedly updates its internal state, revises intermediate outputs, or reconsiders a decision through a looped process rather than relying on a single forward pass or a one-time trace.

It includes iterative critique, self-correction, plan refinement, repeated re-evaluation of evidence, and stateful memory updates. In embodied systems, it often appears as alternating between proposing an action, judging that action, and revising the next action based on the critique. In model architectures, it can also mean carrying memory across timesteps so the system can accumulate context that is no longer visible in the current observation.

## Core characteristics

- **Looped refinement**: outputs are revised over multiple rounds.
- **Stateful updates**: later steps depend on prior intermediate reasoning.
- **Critique-driven correction**: the system evaluates its own proposals before acting.
- **Context-sensitive planning**: new information can change what the agent considers important.
- **Test-time adaptation**: the reasoning loop can improve behavior without changing the base task formulation.
- **Memory persistence**: internal state can be carried forward across timesteps to handle partial observability.

## Why it matters

Recurrent reasoning is especially useful when goals are underspecified, the environment is partially observable, or the right cues are not known in advance. Instead of assuming all relevant factors can be detected up front, the agent can explore candidate interpretations, inspect consequences, and refine its plan as it reasons.

This is important for [[concepts/open-world-navigation]], [[concepts/test-time-reasoning]], and other settings where the agent must respond to novel cues, ambiguous instructions, or changing context. It is also central to robotics and [[concepts/physical-general-intelligence]], where useful information may disappear between observations and must be retained internally.

## Example pattern

A common recurrent reasoning loop looks like this:

1. Propose an initial plan or interpretation.
2. Critique it against the goal and current context.
3. Update the next proposal using the critique.
4. Repeat until the plan is sufficiently robust or executable.

A memory-based variant uses a similar idea across timesteps:

1. Observe the current scene.
2. Write useful information into internal memory.
3. Carry that memory into the next timestep.
4. Use the stored state to choose actions when the relevant evidence is no longer visible.

## Connection to navigation

The paper *Foresight: Iterative Reasoning About Clues that Matter for Navigation* provides a concrete embodied example of recurrent reasoning. In that system, a finetuned vision-language model alternates between proposing image-space motion plans and critiquing them with respect to the instruction and scene context. Subsequent plans are conditioned on prior critiques, enabling iterative motion refinement before execution.

This matters because navigation often depends on discovering which environmental cues actually matter. A ramp, sign, or detour may only become relevant after a tentative plan is formed. Foresight shows that recurrent reasoning can help a robot adapt to such open-set cues rather than relying on a fixed list of known factors.

## Connection to recurrent memory in VLA models

A related but architecturally distinct use of recurrence appears in [[summaries/vla-recurrent-memory]] on $μ$VLA. That work studies whether a strong vision-language-action backbone can benefit from a small set of learnable memory tokens carried across timesteps and updated through self-attention.

The key idea is not explicit critique, but **persistent internal state** for partially observable manipulation. By training the backbone end to end with truncated backpropagation through time and without auxiliary memory machinery, the study isolates recurrence itself.

The main findings refine the concept of recurrent reasoning in embodied models:

- Under **partial observability**, minimal in-backbone recurrence can substantially improve success on tasks whose memory demands match the learned structure.
- On related held-out tasks, the recurrent model generalizes better than a memoryless baseline, though still imperfectly.
- On tasks requiring a different memory structure, performance stays near baseline, showing that recurrence is helpful but not universally sufficient.
- Under **full observability**, recurrence does not harm performance, suggesting it can be added without regression when the environment already exposes the needed information.

This broadens recurrent reasoning beyond explicit self-critique loops: in robotics, recurrence can also mean keeping a compact evolving state that supports decisions over time in [[concepts/partially-observable-manipulation]].

## Mechanisms seen in practice

- **Plan-critique loops** in robot motion planning
- **Iterative self-correction** in language and multimodal models
- **Repeated state updates** in sequential decision-making
- **Reward-guided refinement** to steer the loop toward useful behavior
- **Learned memory tokens** that persist across timesteps in partially observable control
- **TBPTT-trained recurrence** as a controlled way to study memory effects in VLA models

In Foresight, human feedback is used to train a reward model, and reinforcement learning is applied inside the plan-critique loop. This links recurrent reasoning with [[concepts/reward-modeling]] and [[concepts/vision-language-models]]. In $μ$VLA, the recurrence mechanism instead lives inside the action model itself, showing how recurrent reasoning can be implemented as stateful memory rather than only as deliberative critique.

## What recurrent reasoning is not

Recurrent reasoning is broader than:

- simple chain-of-thought generation,
- one-shot planning,
- static retrieval of facts,
- or ordinary feedforward prediction.

The distinctive feature is that the agent's next step depends on its own earlier internal state, prior critique, or carried memory.

## Related ideas

- [[concepts/test-time-reasoning]]
- [[concepts/vision-language-models]]
- [[concepts/reward-modeling]]
- [[concepts/open-world-navigation]]
- [[concepts/physical-general-intelligence]]
- [[concepts/recurrent-memory]]
- [[concepts/partially-observable-manipulation]]
- [[concepts/vision-language-action-models]]

## Related sources

- [[summaries/foresight-navigation-clue-reasoning]] — Foresight uses an iterative plan-critique loop to refine navigation decisions around instruction-relevant cues.
- [[summaries/vla-recurrent-memory]] — $μ$VLA shows how minimal recurrent memory inside a VLA backbone helps under partial observability.

See also: [[summaries/iterative-visual-self-correction]]