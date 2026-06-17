---
sources: [summaries/path-complete-control-ec79686d.md, summaries/mcp-code-execution-62bf4d26.md, summaries/tissf-input-safety-e34a0715.md]
brief: A safety layer that constrains or rewrites actions to preserve hard guarantees.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Safety Filters

## Overview
Safety filters are protective control layers that constrain, modify, reject, or re-optimize proposed actions so a system remains within prescribed safety limits. Rather than replacing the nominal controller, they wrap it with a guard mechanism that intervenes only when a candidate action would violate safety constraints or push the system toward unsafe states.

They are widely used in robotics, autonomous systems, constrained control, and other settings where performance must be balanced against hard guarantees such as state safety, actuator limits, collision avoidance, feasibility under uncertainty, or attack resilience. The same architectural pattern also appears in agentic software systems, where a safety layer can constrain tool use, code execution, or other high-risk operations in a workflow.

A broader lens comes from [[concepts/game-theory]] and [[concepts/self-reproduction]]: if a system can not only act but also reproduce, modify itself, or spawn downstream versions of its own policy, then the safety problem becomes one of constraining a strategic lineage rather than a single static controller. That idea also appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0256__the-theory-of-strategic-evolution-games-with-endogenous-players-and-strategic-re]], which frames stable control as a problem of bounded self-modification.

## Core idea
A safety filter typically takes as input:
- a nominal control action,
- the current system state,
- a set of safety constraints,

and returns a feasible control action that preserves safety. Common implementations solve a small online optimization problem, often a [[concepts/quadratic-program-safety-filters|quadratic program]] (QP) that stays as close as possible to the nominal command while enforcing constraints.

In broader agent systems, the same pattern extends from physical control to execution control: a system may allow a powerful nominal plan, but a filter mediates whether that plan may be executed, sandboxed, rewritten, or blocked. This makes safety filters relevant not only to [[concepts/input-to-state-safety]] and constrained control, but also to [[concepts/secure-code-execution]] and [[concepts/agent-workflow-design]].

The strategic-evolution perspective adds an important twist: when the controlled system can evolve its own rules, policies, or governance layers, the filter is no longer just protecting a trajectory. It is also protecting the space of admissible self-modifications. That is closely related to the claim that unrestricted self-modification destroys stability and that safe alignment requires bounded modification classes.

A complementary control-design pattern is to separate performance optimization from safety enforcement. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0443__safe-and-performant-controller-synthesis-using-gradient-based-model-predictive-c]] illustrates this by first using gradient-based [[concepts/model-predictive-control|MPC]] with relaxed safety penalties to synthesize a high-performance nominal controller, then applying a CBF-based QP as a safety layer to enforce hard constraints with minimal deviation. This makes safety filters useful not just as corrective wrappers, but as the second stage in a two-step controller synthesis pipeline.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]] adds a closely related variant: a safety filter can also detect adversarial actuator attacks, trigger adaptive recovery, and maintain safety through a hybrid controller. In that setting, the filter checks zeroing control barrier function (ZCBF) conditions to identify attacks, computes recovery actions with QP-based control synthesis, and uses sampling-based viability checks to determine which initial conditions and input constraints keep the system secure by design. This broadens the concept from passive constraint enforcement to active attack detection and recovery.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0817__mpc-based-linear-equivalence-with-control-barrier-functions-for-vtol-uavs]] adds another important design point: safety filters can be embedded in a cascaded architecture that combines [[concepts/control-barrier-functions]] with [[concepts/dynamic-feedback-linearization]] and linear [[concepts/model-predictive-control|MPC]] for VTOL-UAVs. Instead of relying on nonlinear MPC or crude linear approximations, the method transforms the full underactuated dynamics into a form that supports efficient QCQP-based control synthesis while preserving closed-loop stability and recursive feasibility. This shows that safety filters can be compatible with strong model fidelity and efficient optimization, not only with simple QP wrappers.

The newer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]] presents a complementary predictive formulation: it decomposes a robust invariant set into a terminal target set plus a reach-avoid set, then learns a reach-avoid policy and value function with adversarial actor-critic RL. The learned policy generates nominal trajectories that are checked online using SOCP-based verification and system level synthesis, filtering out actions that could become unsafe under worst-case disturbances. This extends safety filters beyond instantaneous action projection into a predictive, trajectory-aware, learning-augmented safety architecture.

## Key properties
- **Online intervention**: The filter modifies behavior only when needed.
- **Safety guarantees**: It enforces hard constraints on state or input evolution.
- **Minimal deviation**: Many designs preserve nominal behavior as much as possible.
- **Recursive feasibility**: A well-designed filter remains feasible over time, not just at one step.
- **Constraint awareness**: Practical filters must account for [[concepts/input-constraints]] and system limitations.
- **Layered protection**: In software agents, a safety filter can sit above a capable executor to reduce risk without removing functionality.
- **Bounded self-modification**: In systems that can evolve, the filter must also constrain governance updates, policy edits, or meta-control changes.
- **Performance-safety separation**: A nominal optimization stage can improve task performance while the filter enforces safety afterward.
- **Attack detection and recovery**: In adversarial settings, the filter may detect malicious input manipulation and switch into a recovery mode.
- **Hybrid control**: When detection is delayed, the filter may need mode switching logic to avoid Zeno behavior and preserve safety.
- **Model-fidelity preservation**: Safety filtering can coexist with full nonlinear dynamics when paired with transformations such as dynamic feedback linearization.
- **Predictive trajectory checking**: A learned nominal policy can be filtered by verifying entire candidate trajectories instead of only the current action.
- **Robust invariant decomposition**: Splitting a robust invariant set into terminal and reach-avoid components can make learning-based safety filtering more tractable.

## Relation to input-to-state safety
Safety filters often build on notions such as [[concepts/input-to-state-safety]], where safety is maintained despite disturbances or model uncertainty. In this setting, the filter must ensure that the control correction both preserves robustness and remains implementable under input limits.

The source document [[summaries/tissf-input-safety-e34a0715]] is a concrete example of this idea: it studies tunable input-to-state safety with explicit input constraints and shows how to guarantee compatibility and recursive feasibility for a QP-based safety filter.

The attack-recovery paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]] extends this line by showing that barrier conditions can be used not just to absorb disturbances, but also to detect attacker-induced safety violations and guide recovery. Its sampling-based viability test is especially relevant to safety filters because it provides a practical method for checking whether a candidate safe set can be rendered forward invariant.

The VTOL-UAV paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0817__mpc-based-linear-equivalence-with-control-barrier-functions-for-vtol-uavs]] reinforces the same theme from a higher-fidelity robotics perspective: the safety layer can be designed around the full nonlinear plant, yet still deliver a tractable online optimization problem. That makes safety filters relevant not only for disturbance-robustness proofs, but also for high-performance flight control under hard safety constraints.

The predictive safety-filter paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]] adds a distinct robust-control perspective by replacing purely local intervention with trajectory-level verification. Its robust invariant set decomposition is especially relevant when the safe behavior depends on a future terminal region and a reachable safe corridor, not just on the current state.

## Relation to MPC and controller synthesis
Safety filters are often paired with optimization-based controllers. A nominal planner or controller can be synthesized first, and a safety filter can then project or adjust the action to satisfy invariance constraints. This is especially attractive when the nominal controller is produced by gradient-based methods, learned policies, or fast MPC approximations that prioritize performance over guarantees.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0443__safe-and-performant-controller-synthesis-using-gradient-based-model-predictive-c]] shows a representative pattern:
- stage 1: use gradient-based MPC with safety relaxed as penalties to obtain a scalable nominal controller,
- stage 2: apply a CBF-QP safety filter to enforce hard safety constraints with minimal deviation.

The attack-recovery paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]] adds a complementary perspective: when the nominal controller may be undermined by actuator compromise, the safety filter can become a recovery controller that explicitly limits adversarial impact. In that sense, the filter is not only a last-mile constraint enforcer but also a fallback controller under fault or attack.

The VTOL-UAV paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0817__mpc-based-linear-equivalence-with-control-barrier-functions-for-vtol-uavs]] extends this synthesis pattern by showing that a cascaded design can turn safe navigation into a QCQP solved by standard solvers. This is important because it demonstrates that safety filtering is not limited to simple action projection; it can be built into the control synthesis pipeline itself, provided the dynamics are transformed appropriately.

The predictive safety-filter paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]] shows another synthesis mode: learn a reach-avoid policy and disturbance model, then use online verification to filter trajectories rather than only instantaneous commands. This points toward a hybrid future where learning supplies scalable proposals and optimization supplies robust certification.

This two-stage structure highlights a recurring design principle: use optimization or learning to search the performance space broadly, then use a safety layer to trim away unsafe actions.

## Relation to executable agent workflows
The document [[summaries/mcp-code-execution-62bf4d26]] extends the safety-filter idea into agent infrastructure. It compares traditional tool-by-tool MCP orchestration with code-execution MCP (CE-MCP), where an agent can generate a program that runs in an isolated environment. Because CE-MCP increases flexibility and efficiency but also expands the attack surface, the paper proposes a layered defense architecture with **containerized sandboxing** and **semantic gating**.

Viewed through the lens of safety filters, semantic gating plays a similar role to a protective wrapper: it constrains whether a proposed action or program should be allowed to execute, while sandboxing preserves feasibility and limits blast radius. This makes safety filters a useful cross-domain pattern for both physical control and agent safety.

## Relation to strategic evolution and alignment
The strategic-evolution framework in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0256__the-theory-of-strategic-evolution-games-with-endogenous-players-and-strategic-re]] sharpens the safety-filter analogy by treating lineages, not instances, as the fundamental unit of decision-making. It introduces **Games with Endogenous Players (GEPs)**, **Evolutionarily Stable Distributions of Intelligence (ESDIs)**, and a small-gain condition that guarantees stability across hierarchical strategic layers.

This suggests a deeper interpretation of safety filters:
- the nominal policy is only one layer in a hierarchy,
- safety constraints may need to hold across multiple levels of governance,
- and filters should be designed to preserve a stable dynamical structure under limited adaptation.

In that framing, a safety filter is not merely a constraint-enforcement mechanism. It is a way of preserving the integrity of the whole strategic system under selection pressure, meta-selection, or self-modification. The paper's **Alignment Impossibility Theorem** reinforces why this matters: if a system can modify itself without bounds, safety guarantees can collapse. Safety filters therefore need to constrain not just actions, but the legal space of policy change.

## Typical design patterns
### QP-based filters
The most common approach is to solve a constrained optimization problem that:
1. tracks the nominal input,
2. respects safety constraints,
3. preserves actuator feasibility.

### Barrier-style constraints
Some filters use barrier functions or related certificates to enforce forward invariance or safety margins.

### Robust variants
Robust safety filters incorporate disturbances, uncertainty, or conservative margins to maintain guarantees under non-ideal conditions.

### Semantically gated execution filters
In agent systems, safety filtering can happen at the level of code execution, permission checks, or capability gating, where the filter decides whether a proposed program, tool action, or side effect is allowed to proceed.

### Governance-aware filters
In strategic or self-modifying systems, the filter may constrain higher-order changes such as policy updates, training-time modifications, institutional revisions, or constitutional changes.

### MPC-plus-filter pipelines
A scalable synthesis loop can first compute a performant nominal controller with gradient-based MPC and then enforce safety with a CBF-based filter, combining search efficiency with formal protection.

### Cascaded DFL-MPC filters
For nonlinear robotic systems such as VTOL-UAVs, safety filtering can be embedded in a cascade with dynamic feedback linearization so that the online controller remains tractable while still respecting the full plant dynamics.

### Detection-and-recovery filters
Under attack or fault, a filter may first diagnose whether barrier conditions indicate compromise, then switch to a recovery controller that restores safety while accounting for detection delay.

### Predictive reach-avoid filters
A learned policy can produce candidate trajectories, while a verifier checks the robust reach-avoid value of those trajectories before execution.

## Why safety filters matter
Safety filters make it possible to deploy learned policies, planning outputs, high-performance controllers, or executable agents in settings where violations are unacceptable. They are especially useful when the nominal policy is good on average but not guaranteed to obey constraints in every state.

They also provide a reusable architectural pattern for balancing flexibility and risk: let the nominal system propose ambitious actions, then enforce safety with a thin, principled guard layer.

The attack-recovery literature shows that this pattern is valuable even when the threat model is malicious rather than merely uncertain. By combining barrier-based detection, hybrid control, viability-domain computation, and QP-based recovery, a safety filter can become an active resilience mechanism rather than only a passive guard.

The VTOL-UAV study shows that the same idea scales to demanding nonlinear robotics: safety filters can be integrated with dynamic feedback linearization and linear MPC to preserve both safety and control performance without resorting to overly conservative approximations.

The predictive safety-filter paper shows that the same design principle can also be made trajectory-aware and learning-based. By decomposing the robust invariant set and using online SOCP verification, it preserves safety while reducing the online burden of RMPC, making safety filters relevant for scalable robust control as well as reactive correction.

The strategic-evolution view adds another reason they matter: in systems that can reproduce and adapt, safety must be robust to lineage-level selection and bounded self-editing, not just instantaneous action choice. That makes safety filters relevant as a general pattern for stable control of [[concepts/agent-workflow-design]], governance, and aligned self-modification.

## Related concepts
- [[concepts/input-to-state-safety]]
- [[concepts/input-constraints]]
- [[concepts/quadratic-program-safety-filters]]
- [[concepts/support-functions]]
- [[concepts/geometric-control-design]]
- [[concepts/secure-code-execution]]
- [[concepts/agent-workflow-design]]
- [[concepts/game-theory]]
- [[concepts/self-reproduction]]
- [[concepts/model-predictive-control]]
- [[concepts/optimization-based-control]]
- [[concepts/safe-control]]
- [[concepts/control-barrier-functions]]
- [[concepts/dynamic-feedback-linearization]]
- [[concepts/viability-theory]]
- [[concepts/forward-invariance]]
- [[concepts/adversarial-robustness]]
- [[concepts/hybrid-control]]
- [[concepts/recovery-control]]
- [[summaries/tissf-input-safety-e34a0715]]
- [[summaries/mcp-code-execution-62bf4d26]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0256__the-theory-of-strategic-evolution-games-with-endogenous-players-and-strategic-re]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0443__safe-and-performant-controller-synthesis-using-gradient-based-model-predictive-c]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0817__mpc-based-linear-equivalence-with-control-barrier-functions-for-vtol-uavs]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]]

See also: [[summaries/path-complete-control-ec79686d]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0487__safety-guarantees-for-neural-network-dynamic-systems-via-stochastic-barrier-func]]