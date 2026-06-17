---
sources: [summaries/multi-agent-path-planning-8d95bc8b.md, summaries/cuda-agent-rl-4f13e017.md, summaries/memory-aware-function-specs-7248f578.md, summaries/neurosymbolic-counterfactual-code-d62b88ab.md]
brief: Adapting a demonstrated procedure so it still works in a new domain.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/unification-1975
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# Cross-Domain Procedure Repair

## Overview
Cross-domain procedure repair is the process of taking a demonstrated task procedure and revising it so it remains valid when the execution environment changes. The goal is not just to imitate a demo, but to **repair the procedure** when perceptual or physical differences between training and deployment would otherwise break it.

This concept appears in [[summaries/neurosymbolic-counterfactual-code-d62b88ab]], where the authors frame video-instructed robotic programming as a cross-domain adaptation problem and introduce **NeSyCR**, a neurosymbolic counterfactual reasoning framework for producing verifiable procedural revisions.

## Why it matters
A raw demo-to-code system can fail when the deployment setting differs from the demonstration setting. Small shifts in camera view, object pose, contact dynamics, or robot state can cause a copied procedure to become incompatible. Cross-domain procedure repair addresses this by explicitly identifying what must change in the procedure, rather than assuming the demonstration transfers unchanged.

This makes the concept important for:
- [[concepts/cross-domain-adaptation]]
- [[concepts/program-synthesis]]
- [[concepts/neurosymbolic-reasoning]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/verifiable-reasoning]]

## Core idea
Cross-domain procedure repair usually involves four steps:

1. **Abstract the original procedure**
   - Convert a demonstration into a structured representation, such as a symbolic trajectory.

2. **Compare with deployment conditions**
   - Observe the target environment and detect where the original procedure no longer fits.

3. **Derive counterfactual incompatibilities**
   - Ask what must be different in the deployment state for the demonstrated procedure to succeed.

4. **Revise and verify**
   - Search for procedural changes and check them against symbolic constraints or executable validation rules.

## In the source document
In the cited paper, cross-domain procedure repair is operationalized through **NeSyCR**:

- Demonstrations are abstracted into **symbolic trajectories**.
- Deployment observations are used to infer **counterfactual states** that reveal mismatches.
- The system explores the symbolic state space to propose **procedural revisions**.
- These revisions are checked with **verifiable checks**, making the adaptation more reliable than purely generative output.

The result is a code policy that better matches the new domain while preserving the intent of the original demonstration.

## Conceptual relationships
Cross-domain procedure repair sits at the intersection of:

- **Program synthesis**: generating executable behavior from examples or demonstrations.
- **Symbolic abstraction**: representing procedures in a compact, manipulable form.
- **Counterfactual reasoning**: reasoning about what would need to change for success.
- **Robotics and manipulation**: where real-world variation makes transfer difficult.
- **Task repair**: modifying an existing solution instead of synthesizing from scratch.

It is closely related to ARC-style reasoning because both emphasize **structured adaptation under constraints** rather than direct pattern matching.

## Key takeaways
- Cross-domain procedure repair focuses on **fixing a transferred procedure**, not merely copying it.
- Symbolic representations make it easier to locate where a procedure breaks.
- Counterfactual reasoning helps explain how to restore compatibility.
- Verification is important because repaired procedures must still be executable and safe.

## Related pages
- [[summaries/neurosymbolic-counterfactual-code-d62b88ab]]
- [[concepts/cross-domain-adaptation]]
- [[concepts/neurosymbolic-reasoning]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/verifiable-reasoning]]
- [[concepts/robotic-programming]]

See also: [[summaries/memory-aware-function-specs-7248f578]]

See also: [[summaries/cuda-agent-rl-4f13e017]]

See also: [[summaries/multi-agent-path-planning-8d95bc8b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0412__synthesizing-json-schema-transformers]]