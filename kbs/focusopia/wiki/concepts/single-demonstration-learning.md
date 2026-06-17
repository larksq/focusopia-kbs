---
sources: [summaries/genhoi-contact-imitation.md, summaries/egoengine-dexterous-demos.md, summaries/synthicl-synthetic-imitation.md, summaries/regil-single-demo-imitation.md]
brief: Learning a task from one demonstration, or one generated example, with minimal supervision.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2083
focusopia_cluster_tags:
  - focusopia/cluster/single-demonstration-learning-2083
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/single-demonstration-learning-2083
---

# Single-Demonstration Learning

Single-demonstration learning is a form of imitation learning where a system learns a task from just one example trajectory, one demonstration, or one test-time interaction example. It is attractive when demonstrations are expensive to collect, but it is also fragile: small deviations from the demonstrated behavior can compound into failure, and sparse supervision often leaves the learner without enough signal to recover.

## Core idea

Instead of treating the single demonstration as a fixed target to copy once, single-demonstration learning usually benefits from mechanisms that make the example more reusable during training or inference. Across the source documents, three broad strategies appear:

- **Demonstration reuse during learning**, where the demo is queried repeatedly to provide guidance, reward, or regularization.
- **Training on synthetic in-context examples**, where a model is trained so that one demonstration at test time is enough to condition behavior.
- **Imitation from a generated exemplar**, where a single synthesized video or scene rollout serves as the reusable reference for control.

In [[summaries/regil-single-demo-imitation]], the demonstration is treated as external memory that can be queried repeatedly to guide exploration, populate a regularization buffer, and construct rewards. In [[summaries/synthicl-synthetic-imitation]], the model is trained entirely on RGB-only synthetic data so that it can perform in-context imitation from a single demonstration at inference time. In [[summaries/genhoi-contact-imitation]], the reference is not a human demonstration but a generated interaction video: the system uses one synthesized video as the task exemplar, extracts contact-aware priors from it, and turns those priors into a physically grounded trajectory for humanoid execution.

## Why it is hard

With only one demonstration, the learner faces several constraints:

- **Limited coverage**: one trajectory rarely spans all valid states or recoveries.
- **Compounding error**: minor early mistakes can quickly lead to unseen states.
- **Sparse feedback**: success/failure signals alone are often too weak for efficient improvement.
- **Overfitting risk**: the policy may memorize the demonstration instead of learning a robust behavior.
- **Poor generalization across appearances or layouts**: a single example may not capture visual variation, which is especially important in [[concepts/robot-manipulation]].
- **Physical ambiguity**: a visual demonstration may omit contact geometry, scale, or hidden constraints needed for real execution, as highlighted by [[summaries/genhoi-contact-imitation]].

These difficulties are especially prominent in [[concepts/robot-imitation-learning]] and [[concepts/robot-manipulation]], where execution must remain stable under real-world variation.

## Three major design patterns

### 1. Demonstration as reusable memory

A classic approach is to make the demonstration an active part of learning rather than a static label. [[summaries/regil-single-demo-imitation]] presents ReGIL, which frames the single demonstration as reusable memory. Its main conceptual move is **retrieval-guided learning**:

1. retrieve relevant segments from the demonstration,
2. compare the current trajectory to those segments,
3. compute step-wise reward from local temporal alignment,
4. and use that reward to improve the policy.

This makes the demonstration act as a training resource that can shape exploration and reward design.

### 2. In-context policy training on synthetic data

A newer strategy is to train the policy itself for one-shot adaptation from demonstrations. [[summaries/synthicl-synthetic-imitation]] introduces SynthICL, which trains a flow-matching transformer entirely from RGB-only synthetic data. At test time, the model conditions on one or a few demonstrations without retraining.

Key ingredients in SynthICL include:

- **RGB-only synthetic training data**, avoiding real-world data collection during training.
- **Flow-matching transformer policy**, used to model action generation from demonstration context.
- **Subgoal prediction**, where the model predicts next subgoal images to improve visual grounding and control.
- **No depth sensing or precise calibration requirement**, which lowers the operational burden compared with prior approaches.

This is a different path to single-demonstration learning: rather than extracting more signal from one demo during training, it teaches a model to generalize from a single demo through synthetic pretraining at scale.

### 3. Generated exemplar as a contact-aware reference

[[summaries/genhoi-contact-imitation]] extends the idea of one-shot imitation into humanoid robotics by using a generated interaction video as the reference example. GenHOI reconstructs the scene in simulation, generates a task-oriented video from a first-frame image and a language command, then analyzes that video to infer contact events and hand-object regions.

Those inferred cues are converted into **object-centric geometric constraints** that guide optimization of a reference trajectory. The key conceptual shift is that the single example is not merely a visual target; it becomes a source of **contact-aware priors** that ground motion in physically feasible interaction.

This matters because humanoid-object interaction couples balance, reachability, and contact stability. A single generated video can show what should happen, but GenHOI adds a refinement stage to address the scale ambiguity and physical mismatch that arise when transferring from 2D generation to 3D execution.

## Benefits

Single-demonstration learning can offer:

- **lower data requirements** than standard imitation learning,
- **denser learning signals** through alignment, retrieval, contact inference, or subgoal prediction,
- **better exploration support** when the demo is used as guidance,
- **practical real-robot applicability** when online data collection is limited,
- **scalable training** when synthetic data can replace real demonstrations,
- and **physical grounding** when generated or visual examples are converted into contact-aware constraints, as in [[summaries/genhoi-contact-imitation]].

In the ReGIL case, the approach is evaluated on [[concepts/LIBERO]] and [[concepts/Meta-World]], and it is reported to transfer to real-robot manipulation with strong success under tight training budgets. In the SynthICL case, the approach is evaluated on 16 unseen real-world manipulation tasks and reports an average success rate of 79% with only one demonstration at test time. In the GenHOI case, the approach is validated in simulation and real-world experiments on diverse humanoid-object interaction tasks, including box grasping, asymmetric bimanual chair carrying, table lifting from below, and cylindrical-object enveloping.

## Implications

The combined picture from ReGIL, SynthICL, and GenHOI suggests that single-demonstration learning is evolving along three complementary axes:

- **better use of the demonstration itself** through retrieval, alignment, reward shaping, and contact extraction,
- **better pretraining for one-shot inference** through synthetic in-context imitation,
- **and better grounding of the exemplar** by converting a visual reference into physically meaningful constraints for execution.

Together, these approaches make one-demo robot learning more realistic for [[concepts/sample-efficient-robot-learning]], especially in settings where collecting many human demonstrations is expensive, slow, or unsafe.

## Related concepts

- [[concepts/robot-imitation-learning]]
- [[concepts/sample-efficient-robot-learning]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/reward-shaping]]
- [[concepts/temporal-alignment]]
- [[concepts/external-memory]]
- [[concepts/real-robot-transfer]]
- [[concepts/in-context-imitation-learning]]
- [[concepts/synthetic-data]]
- [[concepts/subgoal-prediction]]
- [[concepts/robot-manipulation]]
- [[concepts/humanoid-robot-manipulation]]
- [[concepts/contact-aware-control]]
- [[concepts/video-generation]]
- [[concepts/simulation-to-real-transfer]]
- [[summaries/regil-single-demo-imitation]]
- [[summaries/synthicl-synthetic-imitation]]
- [[summaries/genhoi-contact-imitation]]

See also: [[summaries/egoengine-dexterous-demos]]