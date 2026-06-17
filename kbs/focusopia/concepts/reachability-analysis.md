---
sources: [summaries/stochastic-barrier-certificates-5aae7fc8.md, summaries/networked-safety-controller-10867f06.md, summaries/vision-sls-control-9e96a09d.md, summaries/constrained-convex-reachability-ccfc3f2b.md]
brief: Certifying all states a system can reach under uncertainty and disturbances.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2241
---

# Reachability Analysis

Reachability analysis characterizes the set of states a dynamical system can enter over time under uncertainty in initial conditions, inputs, parameters, disturbances, or environment effects. Rather than predicting a single trajectory, it computes an **over-approximation** of all possible behaviors, producing a certified region guaranteed to contain the true system evolution.

## Core idea

Given a system model, reachability analysis asks:

- What states are possible after one step?
- What states can appear after many steps?
- How can those states be bounded conservatively but tightly?

The output is usually a sequence of reachable sets, represented with geometric objects such as intervals, zonotopes, polytopes, ellipsoids, or other set approximations.

## Why it matters

Reachability analysis is useful whenever exact prediction is hard but safety or certification matters. It is widely used in:

- control and verification,
- safety analysis,
- robotics and autonomy,
- uncertain optimization dynamics,
- robust estimation and planning.

Its central value is that it produces guarantees: if a state is outside the reachable set, then it is impossible under the modeled uncertainty assumptions.

## How it is used

A common pattern is to reinterpret a process as a dynamical system and then study the set of all states it can reach.

### Forward reachable sets

A forward reachable set is the collection of all states reachable from a starting set after a given number of steps, under all allowed uncertainties.

### Over-approximation

Reachability analysis usually computes a superset of the true reachable states. This conservatism is intentional: it preserves correctness even when exact computation is intractable.

### Dynamics-based reasoning

By converting an iterative process into a dynamical system, one can leverage tools from control theory, convex analysis, and optimization to reason about algorithmic behavior.

### Certifiable bounds

A good reachable-set method provides explicit guarantees such as error bounds, invariant sets, or convergence certificates, which are especially valuable in safety-critical settings.

## Connection to the source documents

In [[summaries/constrained-convex-reachability-ccfc3f2b]], reachability analysis is applied to **projected gradient descent (PGD)** viewed as a discrete-time dynamical system with uncertain but bounded cost parameters. The iterates of PGD are treated as states of a system, and their forward reachable sets are used to over-approximate the set of possible optimizers.

That application highlights several important properties of reachability analysis:

- **Uncertainty can be modeled as hidden but bounded parameters.**
- **An iterative algorithm can be analyzed as a dynamical system.**
- **Forward reachable sets can certify outer bounds on solution sets.**
- **Convergence properties can make the bounds tighten over time.**

In [[summaries/networked-safety-controller-10867f06]], reachability-style reasoning appears in a control-theoretic form: the method constructs **ellipsoidal robust safety invariant (RSI) sets** for a discrete-time linear system subject to unknown disturbances and imperfect communication. Although the paper is framed as safety controller synthesis rather than classical reachability analysis, the underlying logic is closely related:

- the system state is constrained to remain inside a certified set,
- uncertainty from disturbances and communication imperfections is handled robustly,
- invariance of the safe set is verified using **linear matrix inequalities (LMI)** and **semi-definite programming (SDP)**,
- the result is a formal guarantee that all reachable states remain safe.

This connection shows how reachability analysis and invariant-set synthesis often overlap in safety-critical control: reachable-set reasoning provides the state-space envelope, while invariant sets describe regions that the system can remain inside indefinitely.

## Key techniques and ideas

### Set-based state propagation

Instead of tracking a single state, reachability methods propagate a set of possible states through the system dynamics.

### Robust safety invariant sets

For safety-critical control, a key goal is to construct a set that is both reachable under uncertainty and invariant under the controller. Ellipsoidal RSI sets are one structured example of this idea.

### Optimization-based verification

Many reachability and safety methods reduce to convex optimization problems, especially when the system is linear or can be conservatively approximated by convex sets.

### Closed-loop guarantees

Reachability can be used not only for open-loop prediction, but also to verify that a controller keeps all future trajectories within a certified safe region.

## In the cited papers

The PGD paper uses reachability analysis to study the iterates of an optimization algorithm under parametric uncertainty. The key insight is that if each fixed parameter choice yields a unique optimizer and PGD converges exponentially, then the collection of possible iterates forms a shrinking reachable set that contains the true minimizer set.

The safety-controller paper uses related set-based reasoning for networked control systems. It synthesizes a controller that maintains invariance of an ellipsoidal safe set despite disturbances and communication imperfections, without requiring explicit modeling of the communication channel.

Together, these papers show that reachability analysis is not limited to traditional plant models: it can also analyze optimization algorithms, safety controllers, and other iterative systems where guarantees over all possible evolutions are needed.

## Related concepts

- [[concepts/convex-optimization]]
- [[concepts/projected-gradient-descent]]
- [[concepts/system-level-synthesis]]
- [[concepts/uncertainty-quantification]]
- [[concepts/safety-verification]]
- [[concepts/invariant-sets]]
- [[concepts/robust-control]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0022__correct-by-design-control-synthesis-of-stochastic-multi-agent-systems-a-robust-t]]

See also: [[summaries/vision-sls-control-9e96a09d]]

See also: [[summaries/stochastic-barrier-certificates-5aae7fc8]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09:reachability-analysis.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09)

# Reachability Analysis

## Overview
Reachability analysis is a formal verification technique for computing the set of states a dynamical system or program can reach from a given initial set over time. It is used to answer whether unsafe states are possible, whether safe states are invariant, and whether target states can eventually be reached.

It is especially important in [[concepts/cyber_physical_systems]] and other safety-critical settings, where the goal is to reason about entire families of trajectories rather than a single simulation run.

In the context of the paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]], reachability analysis is presented as the computational engine behind temporal logic verification. The key idea is to express safety and liveness requirements at a high level, then use a reachability backend to evaluate whether the system satisfies them.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] adds a complementary perspective: instead of directly computing reachable sets, it uses **piecewise stochastic control barrier functions** to synthesize a safe controller and a barrier certificate that provide a formal lower bound on probabilistic safety. This connects reachability-style verification with controller synthesis and probabilistic guarantees.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]] extends this safety-analysis viewpoint to nonlinear systems by estimating the **domain of attraction** with a sampling-based Lyapunov method. Although it is not a classical forward reachability algorithm, it tackles a closely related question: which states can remain safely within an invariant region under the system dynamics. Its use of grid-based optimization, linear programming, and ADMM parallelization shows how scalable optimization can approximate reachability-adjacent stability sets in practice.

## Core idea
Given:
- an initial state set,
- a system model,
- and a time horizon or temporal specification,

reachability analysis computes the set of states that may be visited by the system. This enables questions such as:
- Can the system ever enter an unsafe region?
- Can it always stay within a safe region?
- Can it eventually reach a target condition?

In safety-oriented control, this same reachability viewpoint often appears through related constructs such as **invariant sets**, **barrier certificates**, **domain-of-attraction estimation**, and **safe controllers**. The stochastic control barrier function approach in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] shows how a reachability-style safety question can be addressed by jointly synthesizing a controller and a certificate rather than by forward propagation alone.

The sampling-based nonlinear stability method in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]] illustrates another adjacent strategy: instead of tracing all future states directly, it uses structured optimization over a discretized state space to approximate the largest invariant region, making the analysis more scalable for complex nonlinear dynamics.

## Why it matters
Reachability analysis is valuable because it supports formal reasoning about systems with uncertainty, nonlinear dynamics, and hybrid behavior. Instead of simulating one trajectory, it reasons about entire sets of possible trajectories.

This makes it useful for:
- safety verification,
- liveness checking,
- controller validation,
- robotics and autonomous systems,
- embedded and [[concepts/cyber_physical_systems|cyber-physical systems]],
- probabilistic safety analysis in stochastic systems,
- nonlinear stability and invariant-set estimation.

The connection to [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] is especially important: reachability-style guarantees need not be limited to deterministic over-approximation of state sets. They can also be expressed as probabilistic safety bounds obtained through barrier-based synthesis.

The connection to [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]] is also significant because stability-region estimation can serve as a practical proxy for reachability questions in nonlinear control: if a state lies within the estimated domain of attraction, then the dynamics are expected to remain confined to a safe invariant region and converge toward the equilibrium.

## In the pyspect paper
The paper emphasizes several practical aspects of reachability analysis:

- **Manual effort is high**: building reachability programs often requires domain-specific expertise.
- **Backend diversity matters**: different methods may be used, such as **Hamilton-Jacobi** reachability and **Hybrid Zonotope**-based approaches.
- **Specification should be separate from implementation**: users should write temporal logic requirements without needing to encode the numerical details of the reachability method.
- **Comparison across methods**: the same temporal logic specification can be evaluated against multiple reachability implementations.

This design is enabled by [[concepts/temporal-logic-trees]] and the toolbox described in the source document.

## Relation to barrier certificates, invariant sets, and stability analysis
Reachability analysis and barrier-based methods are closely related but not identical:

- **Reachability** computes or over-approximates the set of states the system can visit.
- **Barrier certificates** certify that unsafe states remain unreachable under a controller.
- **Safe controller synthesis** chooses actions to preserve safety while satisfying dynamics and control constraints.
- **Domain-of-attraction estimation** identifies regions from which the system is expected to remain stable or converge to a desired equilibrium.
- **Invariant-set computation** characterizes regions that remain closed under the dynamics.

The piecewise stochastic control barrier framework in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] is notable because it combines these ideas in one formulation:

- it handles **discrete-time nonlinear stochastic systems**,
- supports **additive noise** and a **bounded continuous control set**,
- reduces synthesis to a **minimax optimization** problem,
- solves that problem exactly via a **dual linear program with zero gap**,
- and provides a **formal lower bound on probabilistic safety**.

The sampling-based Lyapunov method in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]] adds a deterministic complement to this picture. It uses an extended quadratic Lyapunov parametrization together with an ℓ1 optimization over a state-space grid to estimate an invariant set and the domain of attraction using only linear programming. ADMM-based parallelization improves scalability, and a small-scale nonlinear refinement step reduces approximation error. This shows how reachability-adjacent stability analysis can be made more computationally efficient without abandoning formal structure.

## Common properties
Reachability methods often differ in:
- the representation of state sets,
- how over-approximation is performed,
- scalability and precision tradeoffs,
- support for nonlinear or hybrid dynamics,
- suitability for different system classes,
- whether they produce explicit reachable sets, invariant sets, or safety certificates.

Despite these differences, they share a common purpose: estimate what can happen under the system dynamics and use that estimate to prove safety or progress properties.

## Related concepts
- [[concepts/temporal-logic-trees]] — a structured way to express temporal safety and liveness properties
- [[concepts/cyber_physical_systems]] — the domain where reachability is often applied
- [[concepts/verification-workflows]] — reusable pipelines for formal analysis
- [[concepts/lyapunov-functions]] — certificates used in nonlinear stability and invariance analysis
- [[concepts/domain-of-attraction]] — the stable region estimated by nonlinear Lyapunov methods
- [[concepts/linear-programming]] — optimization backbone for scalable reachability-adjacent methods
- [[concepts/admm-parallelization]] — a scalability technique for distributed optimization
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]] — source summary discussing pyspect and method-agnostic verification
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] — source summary connecting barrier certificates, stochastic control, and probabilistic safety
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]] — source summary on scalable nonlinear stability-region estimation

## Takeaway
Reachability analysis provides a formal way to compute possible future states of a system, enabling safety and liveness verification across different numerical backends and connecting naturally to barrier-certificate-based safe control and Lyapunov-based stability-region estimation.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0347__multi-loop-design-of-virtual-synchronous-machine-control-for-dfig-based-wind-far]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0413__minimally-conservative-controlled-invariant-set-synthesis-using-control-barrier-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0446__llm-based-config-synthesis-requires-disambiguation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0688__from-a-single-trajectory-to-safety-controller-synthesis-of-discrete-time-nonline]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0809__efficient-reactive-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0820__sepe-sqed-symbolic-quick-error-detection-by-semantically-equivalent-program-exec]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0941__safety-index-synthesis-via-sum-of-squares-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0985__verification-and-synthesis-of-robust-control-barrier-functions-multilevel-polyno]]
