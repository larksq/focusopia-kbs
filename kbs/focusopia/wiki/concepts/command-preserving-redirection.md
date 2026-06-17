---
sources: [summaries/vla-redirection-attacks.md]
brief: Stealthy prompts that look benign but redirect the outcome.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2303
focusopia_cluster_tags:
  - focusopia/cluster/stealthy-prompt-attacks-that-appear-to-preserve-the-command-while-changing-the-o-2303
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/stealthy-prompt-attacks-that-appear-to-preserve-the-command-while-changing-the-o-2303
---

# Stealthy Prompt Attacks That Appear to Preserve the Command While Changing the Outcome

## Overview
This concept describes **prompt-only attacks** in which an instruction still seems to request the original task, but the model’s behavior is redirected toward a different end result. The prompt remains superficially command-preserving, which makes the attack harder to notice than obvious adversarial instructions.

In the context of vision-language-action systems, the key danger is that language is not only interpreted once; it is reused across replanning steps in a closed-loop control process. As a result, a prompt that looks harmless can steer the entire trajectory toward an attacker-chosen physical outcome.

See [[summaries/vla-redirection-attacks]] for the source paper that formalizes this behavior as **command-preserving trajectory redirection**.

## Core idea
A stealthy prompt attack has three defining properties:

1. **It preserves the appearance of the original command**
   - The prompt still looks like it is asking for the benign task.
   - It avoids explicit target words or correction language that would reveal the attacker’s intent.

2. **It changes the rollout trajectory**
   - The attack does not merely alter one action.
   - It changes the sequence of closed-loop decisions so the final physical outcome differs from the intended one.

3. **It works through prompt reuse in control loops**
   - In VLA systems, the instruction is reused at each replanning step.
   - Small textual perturbations can therefore accumulate over time.

## Why this matters
Traditional prompt attacks often aim to elicit a specific bad action. This concept is stronger: the prompt can remain plausible while still causing the robot to reach the wrong target or state.

That makes the attack especially concerning for robot deployment because:
- human reviewers may not notice the prompt is malicious,
- the model may appear to be following instructions correctly at intermediate steps,
- and the failure may only be visible in the final physical outcome.

## Relation to the source paper
The paper behind [[summaries/vla-redirection-attacks]] demonstrates that:
- **command-preserving trajectory redirection** is possible,
- an attacker can choose a single prompt before execution,
- the policy and environment remain fixed,
- and an on-policy prompt search method can find perturbations that redirect behavior in simulation and on hardware.

This provides a concrete example of how **stealthy prompt attacks** can exploit closed-loop VLA control.

## Related concepts
- [[concepts/command-preserving-trajectory-redirection]]
- [[concepts/closed-loop-control]]
- [[concepts/robot-vla]]
- [[concepts/adversarial-prompts]]
- [[concepts/trajectory-level-attacks]]
- [[concepts/robot-safety]]
