---
sources: [summaries/networked-safety-controller-10867f06.md, summaries/vision-sls-control-9e96a09d.md, summaries/constrained-convex-reachability-ccfc3f2b.md, summaries/sars-cov-2-pseudoknot-binding-c1a5dbcc.md, summaries/spatial-regret-control-synthesis-b1ddb38a.md]
brief: Control design using measured data rather than only a full model.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# Data-Driven Control

Data-driven control is an approach to controller design that uses **measured system data**—often input-output or frequency-response data—directly in the synthesis process, instead of relying exclusively on a complete first-principles model.

## Core idea

Rather than identifying a fully detailed model first and then designing a controller, data-driven control tries to **design performance and stability into the control law from observed behavior**. This makes it attractive when:

- the plant is difficult to model precisely,
- the available model is incomplete or uncertain,
- or the system is only partially known but can be experimentally probed.

## Common themes

Data-driven control methods often emphasize:

- **frequency-response or input-output data** as the design substrate,
- **stability guarantees** despite limited model knowledge,
- **structured controllers** that respect communication or implementation constraints,
- **robustness** to uncertainty and noise,
- and **optimization-based synthesis** from data.

## Relation to the source document

The document [[summaries/spatial-regret-control-synthesis-b1ddb38a]] is a concrete example of data-driven control in a distributed setting. It proposes synthesizing an optimal distributed controller from experimentally obtained frequency-response data.

Key details from that paper include:

- controller synthesis directly from **frequency-response data**,
- a **spatial regret** objective that compares a structured controller to an oracle with more communication power,
- preservation of **stability** and the desired **distributed communication structure**,
- and a tractable iterative algorithm that replaces a single convex formulation under more general assumptions.

The paper also reports that the resulting controllers can outperform classical **H2** and **H∞** designs in numerical examples.

## Related concepts

- [[concepts/distributed-control]] — control of networked or multi-agent systems with locality constraints
- [[concepts/robust-control]] — control under uncertainty and performance guarantees
- [[concepts/frequency-response-data]] — experimental data used to characterize system behavior
- [[concepts/controller-synthesis]] — methods for constructing controllers from specifications or data
- [[concepts/spatial-regret]] — performance gap relative to a more capable oracle controller

## Why it matters

Data-driven control is important because it offers a practical path to control design when modeling is expensive, uncertain, or impossible to complete. It also enables methods that combine **optimization, structure, and empirical data** to produce controllers that are both implementable and high-performing.


See also: [[summaries/sars-cov-2-pseudoknot-binding-c1a5dbcc]]

See also: [[summaries/constrained-convex-reachability-ccfc3f2b]]

See also: [[summaries/vision-sls-control-9e96a09d]]

See also: [[summaries/networked-safety-controller-10867f06]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0042__evolvesignal-a-large-language-model-powered-coding-agent-for-discovering-traffic]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-02:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-02)

# Data-Driven Control

## Overview
**Data-driven control** designs controllers using measured system data rather than relying only on a fully known mathematical model. The goal is to infer enough about the system from observations to synthesize a controller that is effective, stable, and often formally certified under uncertainty.

This concept is especially useful when the plant model is incomplete, partially unknown, or changes over time. It connects estimation, identification, optimization, and control synthesis into a single workflow.

## Core idea
Instead of assuming perfect knowledge of dynamics, data-driven control uses observed trajectories, input-output measurements, or other sensor data to:
- identify or bound the system model,
- characterize uncertainty,
- synthesize a controller that is robust to that uncertainty,
- and update the controller as new data becomes available.

## Key properties
- **Model informed by data:** learned from measurements rather than fixed a priori.
- **Robustness:** controller accounts for uncertainty in the inferred dynamics.
- **Adaptivity:** can respond to changing operating conditions or new data.
- **Formal guarantees:** may provide stability, safety, or contraction guarantees.
- **Practical focus:** useful when exact physics are unavailable or sensors are unreliable.

## In the source document
The summarized paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]] presents a data-driven control method for polynomial control-affine systems with alternating sensor quality.

Its main pattern is:
1. Use **high-quality sensor periods** to perform robust system identification through the [[concepts/data-informativity]] framework.
2. Use the acquired data to synthesize a **robustly contracting controller** via a [[concepts/sum-of-squares-optimization|sum-of-squares]] program.
3. During **low-quality sensor periods**, apply that controller online to keep the state close to the desired trajectory until better data returns.

This makes the approach suitable for systems facing intermittent sensing, such as vehicles losing GPS or vision systems degraded by glare or occlusion.

## Why it matters
Data-driven control is important because many real systems operate under uncertainty that is too complex, expensive, or dynamic to model exactly. By combining measurement-based learning with control design, it enables safer and more reliable operation in realistic environments.

## Related concepts
- [[concepts/robust-control]]
- [[concepts/system-identification]]
- [[concepts/data-informativity]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/contractive-systems]]
- [[concepts/formal-guarantees]]
- [[concepts/intermittent-sensing]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-04:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-04)

# Data-Driven Control

## Overview
Data-driven control is a control-design approach that constructs controllers, certificates, or structured surrogate models from measured data, structural decompositions, or experimentally grounded abstractions rather than requiring a complete first-principles model upfront. The goal is to synthesize, refine, or certify control policies directly from observations while still preserving meaningful guarantees about closed-loop behavior.

In practice, this includes pipelines that learn reduced models from data, derive interfaces or certificates that relate the surrogate to the full system, and design controllers on the surrogate while guaranteeing behavior on the original plant. More broadly, it also includes structurally informed synthesis methods where a control problem is cast into an optimization or dynamical-systems form that supports automated design. A newer branch of the literature extends this idea to **uncertainty-aware permissive synthesis**, where the controller is not a single policy but a flexible set of allowed actions that remains safe under model uncertainty.

The concept also reaches into **algorithmic discovery**: instead of only learning controllers for a known plant, one can use data-driven search to rediscover or improve classical control algorithms themselves. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0397__data-driven-discovery-of-interpretable-kalman-filter-variants-through-large-lang]] shows that a [[Kalman filter]] can be recovered through [[concepts/cartesian-genetic-programming]] and [[Large Language Models]], and that when standard assumptions fail, the same framework can synthesize interpretable alternatives that outperform the classical filter. This broadens data-driven control from model fitting and controller synthesis to the data-driven discovery of control modules.

A related frontier is **data-driven contraction certification**. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0474__convex-data-driven-contraction-with-riemannian-metrics]] extends data-driven stability analysis from Euclidean norms to **Riemannian metrics** for polynomial dynamics. Instead of only learning reduced models or refining controllers, this line of work certifies that closed-loop trajectories exponentially converge toward one another under a learned or chosen metric. It shows how convex criteria and duality can be used to check infinite-dimensional membership constraints, giving a computationally tractable way to verify contraction directly from data.

Another important branch is **direct data-driven analysis and synthesis under measurement corruption**. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0529__a-system-parametrization-for-direct-data-driven-analysis-and-control-with-error-]] introduces a parametrization for the error-in-variables case, where noisy measurements and disturbances are handled explicitly as structured uncertainty. By using the Sherman-Morrison-Woodbury formula, the method rewrites the problem as a [[concepts/linear-fractional-transformation]] and then applies [[concepts/robust-control]] techniques to derive a guaranteed upper bound on the true system's [[H2 norm]]. The resulting formulation requires solving only a single [[concepts/semidefinite-programming]] problem, with complexity independent of the amount of data, and it also provides a signal-to-noise-ratio-based condition that determines whether the parametrization is applicable. This adds an important direct-analysis perspective to the concept: data-driven control is not only about constructing surrogates, but also about certifying performance bounds from noisy data in a way that scales cleanly.

A complementary example comes from soft robotics. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0595__environment-centric-learning-approach-for-gait-synthesis-in-terrestrial-soft-rob]] proposes an environment-centric, data-driven probabilistic Model-Free Control (pMFC) framework for synthesizing locomotion gaits in terrestrial soft robots. Rather than relying on a full mechanistic model of robot-environment interaction, the method discretizes the factors that dominate motion and builds an environment-specific graph whose edges encode experimentally observed motion primitives. In that graph, gaits are represented as **simple cycles**, which makes them transformation invariant and therefore independent of the starting vertex.

The gait-synthesis problem is then formulated as a **Binary Integer Linear Programming** (BILP) problem with a linearized cost function, linear constraints, and iterative simple-cycle detection. Experiments across robot morphologies, substrates, and actuator-failure conditions show that the synthesized gaits can substantially improve translation and rotation performance. This paper extends the notion of data-driven control beyond abstract surrogate modeling: the environment itself becomes part of the learned control representation, and the resulting graph abstraction supports optimization-based synthesis of robust open-loop behavior.

## Core idea
Instead of treating system identification as a mandatory first step, data-driven control uses input-output, state, or structural information to:

- infer a usable surrogate model or decomposition,
- design controllers or subcontrollers on that surrogate,
- certify closed-loop properties such as stability, safety, contraction, or performance,
- and transfer the result back to the original system with formal guarantees.

This is especially useful when the true dynamics are unknown, expensive to model, networked, or contaminated by noise. It is also valuable when the system model is not exact but only known within bounds, as in [[concepts/interval-mdps]], where the design must remain correct for all admissible transition realizations.

A related but more synthesis-oriented interpretation is that data can be used not only to tune parameters, but to search over the space of controller structures themselves. In that view, the learned object may be a reduced-order surrogate, a simulation relation, an interface, a permissive policy set, a contraction metric, a robust uncertainty parametrization, an environment-specific motion graph, or even an interpretable algorithmic variant such as a Kalman-like estimator discovered by hybrid [[concepts/symbolic-reasoning]] and machine learning.

## Key patterns
Common patterns in data-driven control include:

- **Model reduction from data**: building a smaller representation of the plant that is easier to control.
- **Certified abstraction**: relating the original system to a simplified one through a formal error bound.
- **Simulation or interface relations**: using a relation that bounds the mismatch between the surrogate and the full system.
- **Controller refinement**: mapping a controller designed for the surrogate back to the real system.
- **Robust synthesis under noise**: accounting for corrupted measurements, disturbances, or uncertainty.
- **Direct analysis with uncertainty parametrization**: expressing unknown measurement errors and disturbances as structured uncertainty and solving a data-independent optimization problem.
- **Optimization-based construction**: using convex programs, semidefinite programs, or structured search to enforce constraints and certificates.
- **Structure-aware synthesis**: factorizing a control law into reusable pieces that reflect network or dynamical constraints.
- **Permissive synthesis**: computing a safe set of enabled actions rather than a single policy, preserving flexibility while maintaining correctness.
- **Robust synthesis under interval uncertainty**: optimizing over uncertainty sets such as interval-valued transition probabilities while guaranteeing specification satisfaction for all admissible models.
- **Algorithm discovery for control modules**: using evolutionary search and LLM assistance to discover interpretable estimator or filter variants when classical assumptions are violated.
- **Contraction certification with learned metrics**: checking whether all trajectories contract under a closed-loop metric certificate, including via [[concepts/riemannian-metrics]] for nonlinear systems.
- **Performance certification from noisy data**: deriving guaranteed bounds, such as an H2 upper bound, directly from measured data without full model identification.
- **Environment-centric motion synthesis**: constructing a graph of motion primitives from experiments and optimizing over cycles to produce robust robot gaits.

## Source-linked examples
The paper [[summaries/hierarchical-model-reduction-5add6350]] presents a concrete data-driven control pipeline for discrete-time linear systems with unknown dynamics and noise.

Its main contribution is a direct method for constructing:

- a **reduced-order model (ROM)** from noisy input-state data,
- a **simulation function** that bounds the mismatch between the ROM and the original system,
- and an **interface function** that refines ROM-based control back to the full system.

The key idea is that the controller is synthesized on the reduced system, but the final closed-loop behavior is guaranteed for the original system through the learned interface relation.

A complementary perspective appears in [[summaries/first-order-algorithm-synthesis-9d4b7c45]]. That paper reframes first-order optimization algorithms as dynamical systems made of linear components and subgradient nonlinearities, then uses the internal model principle to factorize convergent algorithms into network-dependent internal models and core subcontrollers.

Although the target domain is optimization rather than plant control, the design pattern is highly relevant to data-driven control: it shows how a complex algorithm can be decomposed into structured components and synthesized automatically under network effects such as time delays, channel memory, and crosstalk. This reinforces a broader theme in the concept: control design can be guided by data, structure, or both, as long as the resulting closed-loop behavior remains certifiable.

A third example broadens the notion of data-driven control beyond numerical trajectories into **optimization-based robust synthesis**. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0133__optimization-based-robust-permissive-synthesis-for-interval-mdps]] studies robust permissive synthesis for [[concepts/interval-mdps]] in robotic decision-making under transition uncertainty. It formulates synthesis as a global MILP that encodes robust Bellman constraints, maximizes the number of enabled state-action pairs, and guarantees that every compliant strategy satisfies probabilistic reachability or expected reward specifications under all admissible transition realizations.

This is important because it shows that data-driven or uncertainty-aware control need not return a single deterministic controller. Instead, it can synthesize a **permissive controller**: a safe policy envelope that preserves flexibility for downstream execution while still being formally robust. The paper also introduces a dualization-based encoding that avoids explicit vertex enumeration and scales linearly with the number of successors, making the approach practical for large robotic systems.

The Kalman-filter discovery paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0397__data-driven-discovery-of-interpretable-kalman-filter-variants-through-large-lang]] adds a fourth pattern: data-driven control can be used to **discover the algorithmic form of an estimator itself**. By combining [[concepts/genetic-programming]] with [[LLMs]], the framework searches over interpretable computational graphs and can recover near-optimal Kalman behavior when assumptions hold, while producing alternative variants when they do not. This suggests a bridge between data-driven control and [[concepts/program-synthesis]]: the object being synthesized may be a controller, estimator, or update rule, not just a numerical parameterization.

The contraction paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0474__convex-data-driven-contraction-with-riemannian-metrics]] adds a fifth pattern: data-driven control can also certify **pairwise trajectory convergence** rather than only stabilization to an equilibrium. By extending closed-loop contraction analysis to polynomial dynamics under [[concepts/riemannian-metrics]], it shows that data can support the synthesis or verification of a metric under which all trajectories contract. This matters for nonlinear systems where Euclidean-norm guarantees are too restrictive, and it highlights the role of convexity and duality in turning infinite-dimensional conditions into tractable checks.

The direct parametrization paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0529__a-system-parametrization-for-direct-data-driven-analysis-and-control-with-error-]] contributes a sixth pattern: data-driven control can be formulated as **robust direct analysis** under measurement noise, not just surrogate-based design. Its use of an [[LFT]] representation, a single SDP, and an SNR-based applicability condition shows how robust control and data-driven control can meet in a modular framework that is independent of sample size. This makes the approach especially relevant for settings where collected data are plentiful but imperfect, and where one wants guaranteed bounds without explicitly reconstructing the hidden plant.

The soft-robot gait paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0595__environment-centric-learning-approach-for-gait-synthesis-in-terrestrial-soft-rob]] contributes a seventh pattern: data-driven control can be **environment-centric** rather than plant-centric. Instead of identifying a global model of the robot, it builds an interaction graph from experimentally grounded motion primitives and searches for transformation-invariant cycles that correspond to useful gaits. This is especially relevant for soft robots, where morphology, substrate, and actuator failures can change the optimal control law. The work shows that control synthesis can emerge from the environment-specific structure of observed behavior and then be cast into a combinatorial optimization problem.

## Why it matters
Data-driven control is important because it supports control design in settings where classical model-based control is difficult or impractical. It enables:

- control from limited data,
- use of noisy real-world measurements,
- reduction of modeling burden,
- formal guarantees without full identification,
- scalable synthesis in structured or networked environments,
- environment-specific gait synthesis for soft robots,
- and direct performance certification from corrupted observations.

The related optimization paper broadens this view by showing that even when the uncertainty is explicitly represented as intervals, the synthesis problem can still be solved by optimization while preserving flexibility. The Kalman-filter discovery paper broadens it further by showing that data-driven search can recover or improve the structure of canonical control/estimation algorithms themselves. The contraction paper broadens it again by showing that data can support certification of **metric-dependent convergence**, not just equilibrium stabilization. The direct parametrization paper adds that even when data are noisy and corrupted, one can still derive tractable, guaranteed bounds via a robust reformulation. The soft-robot gait paper expands the scope once more by showing that robot-environment interaction can be turned into an executable graph abstraction whose cycles encode robust open-loop locomotion.

Together, these examples show that data-driven control includes both **certified controller refinement** and **data-driven discovery of interpretable control primitives**, as well as **convex certification of contraction, stability, and performance properties**. It also includes the synthesis of motion policies from experimentally grounded environment graphs when classical modeling is too brittle to capture the relevant dynamics.

## Related concepts
- [[concepts/model-order-reduction]]
- [[concepts/simulation-functions]]
- [[concepts/robust-control]]
- [[concepts/hierarchical-control]]
- [[concepts/semidefinite-programming]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/abstraction-learning]]
- [[concepts/networked-control]]
- [[concepts/interval-MDPs]]
- [[concepts/permissive-synthesis]]
- [[concepts/optimization-based-synthesis]]
- [[concepts/genetic-programming]]
- [[concepts/kalman-filter]]
- [[concepts/llm-assisted-discovery]]
- [[concepts/contraction-theory]]
- [[concepts/riemannian-metrics]]
- [[concepts/convex-optimization]]
- [[concepts/error-in-variables]]
- [[concepts/linear-fractional-transformation]]
- [[concepts/h2-norm]]
- [[concepts/system-identification]]
- [[concepts/soft-robotics]]
- [[concepts/graph-based-representation]]
- [[concepts/environment-centric-learning]]
- [[concepts/motion-primitive]]

## Summary
Data-driven control turns measurements and structure into a control-design substrate: it uses data to build certified surrogates, synthesize controllers or subcontrollers, refine them back to the real system, certify stability, contraction, and performance, and increasingly even discover interpretable algorithmic variants of classical estimators and filters under uncertainty.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0122__test-time-alignment-for-large-language-models-via-textual-model-predictive-contr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0496__synthesis-of-safety-certificates-for-discrete-time-uncertain-systems-via-convex-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0606__verification-and-synthesis-methods-for-high-order-control-barrier-functions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0760__model-predictive-bang-bang-controller-synthesis-via-approximate-value-functions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0826__real-time-safety-index-adaptation-for-parameter-varying-systems-via-determinant-]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-05:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-05)

# Data-Driven Control

## Overview
Data-driven control is a control design approach that uses measured data directly to synthesize controllers, constraints, or safety guarantees, rather than first identifying a full mathematical model of the plant. It is especially useful when the system is hard to model accurately, partially unknown, or expensive to identify.

In practice, data-driven control often uses finite trajectory data such as state, input, disturbance, or scheduling-signal measurements to derive guarantees about stability, performance, safety, or feasibility. Depending on the application, the method may produce a controller, a reachable set, or an invariant set directly from observations.

## Core idea
Instead of assuming a fully known system model, data-driven control asks:
- What can be guaranteed from the available data?
- What structure makes the synthesis problem tractable?
- What assumptions on data richness, excitation, or persistence are needed for correctness?

This shifts the focus from model identification to **direct synthesis from data**.

## Key properties
- **Model-light or model-free synthesis**: avoids explicit identification when possible.
- **Finite-sample operation**: works from a bounded amount of measured data.
- **Constraint awareness**: can incorporate state, input, and disturbance constraints.
- **Robustness**: often targets guarantees under uncertainty or bounded disturbances.
- **Optimization-based computation**: frequently formulated as linear programs, convex programs, or other tractable problems.
- **Excitation-sensitive design**: performance depends on obtaining informative data with sufficient persistence of excitation.
- **Scalable decomposition**: can exploit subsystem partitioning to reduce dimensionality and improve interpretability.

## How it appears in the literature
Data-driven control appears in several distinct but related forms:

- **Invariant-set synthesis** from finite data, where safety or feasibility regions are computed directly without full model recovery.
- **Robust control design** based on data-conditioned uncertainty sets.
- **Adaptive and reinforcement-learning control**, where controller parameters are learned from interaction data rather than from an identified dynamics model.
- **Decomposed or decentralized control**, where larger systems are split into smaller subproblems to improve tractability.

## Example from the source document
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0948__data-driven-synthesis-of-configuration-constrained-robust-invariant-sets-for-lin]], data-driven control is used to synthesize **robust control invariant (RCI) sets** for [[concepts/linear-parameter-varying-systems]] without identifying an LPV model.

The method:
- uses measured state, input, and scheduling-signal data,
- parameterizes the invariant set as a fixed-orientation polytope with variable offsets,
- and solves a single [[concepts/linear-programming]] problem.

This is a strong example of data-driven control because the guarantee is derived directly from data, while still preserving a clear optimization structure and robustness against bounded disturbances.

## Related example: continuous-time reinforcement learning
A different but complementary instance of data-driven control appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0992__continuous-time-reinforcement-learning-new-design-algorithms-with-theoretical-in]]. That paper proposes continuous-time reinforcement learning methods for affine nonlinear systems with two design principles:
- partition the physical system into smaller subproblems to reduce dimensionality,
- use a new excitation framework to improve [[concepts/persistence-of-excitation]] and numerical conditioning.

It introduces a suite of decentralized excitable integral reinforcement learning (EIRL) algorithms with convergence and closed-loop stability guarantees, and demonstrates them on an unstable, nonminimum-phase hypersonic vehicle.

This example shows that data-driven control is not only about replacing models; it can also be about **designing learning procedures that remain mathematically analyzable, excitation-aware, and scalable**. In that sense, it connects to [[concepts/reinforcement-learning]], [[concepts/closed-loop-stability]], [[concepts/decentralized-control]], and [[concepts/continuous-time-systems]].

## Why it matters
Data-driven control is important when accurate system models are unavailable or costly to obtain. It enables safety- and constraint-aware control synthesis in settings where classical model-based methods are difficult to apply.

In the broader wiki, this concept connects to any method that derives structure, guarantees, or actions from observed examples rather than hand-specified rules or exact equations.

## Related concepts
- [[concepts/linear-parameter-varying-systems]]
- [[concepts/robust-control-invariant-sets]]
- [[concepts/linear-programming]]
- [[concepts/constraint-satisfaction-under-uncertainty]]
- [[concepts/data-driven-system-identification]]
- [[concepts/reinforcement-learning]]
- [[concepts/persistence-of-excitation]]
- [[concepts/closed-loop-stability]]
- [[concepts/decentralized-control]]
- [[concepts/continuous-time-systems]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-08:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-08)

# Data-Driven Control

Data-driven control is a control-design approach that uses **measured data** to synthesize controllers, rather than requiring a complete first-principles model of the plant. The central goal is to recover guarantees such as stability, tracking, robustness, safety, or performance directly from data.

## Core idea

Instead of identifying the full nonlinear dynamics and then designing a controller, data-driven control builds the controller from observed input-output or state data. This is especially useful when the system is complicated, partially known, stochastic, or expensive to model.

Common ingredients include:

- **System data** collected from experiments, simulations, or operation
- **Optimization-based synthesis**, often via convex programs or robust programs
- **Safety and stability certificates** derived from the data
- **Robustness conditions** that account for uncertainty, disturbance, or model mismatch
- **Probabilistic guarantees** when the learned or estimated model is only approximate

## What it enables

Data-driven control can support:

- **Stabilization** of unknown or partially known systems
- **Reference tracking** for constant or time-varying targets
- **Disturbance rejection** under structured or unstructured noise
- **Controller synthesis** without explicit parametric identification
- **Scalable design** when exact modeling is hard or impossible
- **Safety-constrained control** under uncertainty and logical specifications

## Common formulations

Several data-driven control formulations appear across the literature:

- **Semidefinite programs** for certificate-based synthesis, especially in nonlinear settings
- **Robust optimization** to handle uncertainty in measured data
- **Distributionally robust optimization (DRO)** when the underlying data distribution is only partially known
- **Chance-constrained control** when constraints must hold with high probability
- **Risk-aware objectives** such as CVaR to control tail behavior
- **Logic-constrained control** when temporal or safety requirements must be expressed symbolically

These methods often trade exact modeling for tractable optimization and explicit guarantees.

## Connection to the source documents

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0467__enforcing-contraction-via-data]] is a concrete example of data-driven control in nonlinear systems. It shows how to:

- represent unknown nonlinear vector fields using a **dictionary of functions**
- derive **data-dependent semidefinite programs** for controller synthesis
- enforce **contractivity** from data
- handle disturbances made of known-frequency sinusoids and constants
- design a **data-driven integral controller** for constant reference tracking and constant disturbance rejection

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0555__data-driven-distributionally-robust-control-for-interacting-agents-under-logical]] extends the same basic philosophy to a more uncertain, multi-agent setting. It shows how data can support control synthesis when the system must satisfy **signal temporal logic (STL)** constraints under interaction uncertainty:

- the control problem is first posed as a **chance-constrained program (CCP)**
- the CCP is relaxed into an **expectation-constrained program (ECP)** using either **concentration of measure (CoM)** or **conditional value at risk (CVaR)**
- the expectation is estimated from finite samples via **distributionally robust optimization (DRO)**
- the resulting robust data-driven optimization gives a probabilistic under-approximation of the original specification-aware controller synthesis problem
- under feasibility, the method provides **two layers of confidence**: one from the chance constraint and one from the sample-based approximation

This makes the paper a useful illustration of how data-driven control can merge **measured data**, **risk control**, and **logical safety requirements** into a single synthesis pipeline.

## Related concepts

- [[concepts/nonlinear-systems]]
- [[concepts/contractivity]]
- [[concepts/semidefinite-programming]]
- [[concepts/robust-control]]
- [[concepts/integral-control]]
- [[concepts/reference-tracking]]
- [[concepts/disturbance-rejection]]
- [[concepts/closed-loop-stability]]
- [[concepts/distributionally-robust-optimization]]
- [[concepts/chance-constraints]]
- [[concepts/conditional-value-at-risk]]
- [[concepts/signal-temporal-logic]]
- [[concepts/safe-control]]
- [[concepts/multi-agent-control]]

## Concept summary

Data-driven control uses observed data to synthesize controllers and certify properties that are usually obtained from explicit models. It is especially valuable for unknown, nonlinear, stochastic, or multi-agent systems, where optimization-based methods can recover stability, robustness, and safety guarantees directly from measurements.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0511__synthesis-of-discrete-time-control-barrier-functions-for-polynomial-systems-base]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0973__sq-cars-a-scalable-quantum-control-and-readout-system]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09)

# Data-Driven Control

Data-driven control designs controllers, certificates, or policies directly from observed trajectories or collected measurements, rather than from a fully known system model. It is especially useful when the dynamics are unknown, partially specified, noisy, difficult to identify accurately, or only available through finite experiments.

## What it is

In a data-driven control workflow, the system is treated as an observed dynamical process whose behavior can be inferred from input-state or input-output data. The goal is to produce control laws, safety guarantees, or invariant certificates using optimization, identification-free synthesis, or certificate construction over the data itself, often without building an explicit first-principles model.

This includes methods that work from:

- multiple measured trajectories,
- a single sufficiently informative trajectory,
- finite-horizon input-output observations,
- randomly sampled trajectory data,
- or data gathered under persistent excitation assumptions.

## Why it matters

This approach is valuable when:

- the plant model is unavailable or unreliable,
- the system is affected by disturbances or uncertainty,
- safety guarantees must be derived from limited observations,
- direct symbolic or optimization-based synthesis is preferable to black-box policy learning,
- or the system is too complex to identify accurately before control design.

Data-driven control often bridges numerical learning and formal methods, enabling controllers that are both practical and analyzable. It is especially powerful in safety-critical settings where the end product must be a certificate, not just a high-performing policy.

## Key patterns

Common ingredients include:

- **Observed trajectories** collected over finite time windows
- **Input-output or input-state measurements** used directly in synthesis
- **Optimization-based synthesis** of controllers or certificates
- **Rank or excitation conditions** ensuring the data are informative enough for inference
- **Robustness handling** for disturbances and uncertainty
- **Formal guarantees** such as stability, safety, invariance, or probabilistic confidence bounds
- **Algebraic formulations** such as [[concepts/sum-of-squares-optimization]]
- **Certificate synthesis** including [[concepts/control-barrier-certificates]]
- **Scenario approximations** that replace infinite constraint sets with finite samples

## Example from the source document

In [[summaries/krasovskii-safety-control-e4fd42b8]], data-driven control is used to synthesize **robust Krasovskii control barrier certificates** and **robust safety controllers** for uncertain polynomial systems with delays. The method:

- uses only observed input-state data,
- avoids requiring an explicit system model,
- accounts for unknown-but-bounded disturbances,
- incorporates time delays through a Krasovskii-style barrier construction,
- and formulates synthesis as a structured SOS optimization problem.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0688__from-a-single-trajectory-to-safety-controller-synthesis-of-discrete-time-nonline]], the same overall paradigm is applied to **discrete-time nonlinear polynomial systems** with unknown dynamics. The authors show that a **single observed trajectory** can be enough, provided a rank condition indicates sufficient excitation. From that finite data, they synthesize a **control barrier certificate** and an associated **safety controller** via a **data-based SOS program**, without explicitly identifying the system. This extends data-driven control toward settings where only one informative experiment is available.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]], the paradigm is extended to **unknown discrete-time stochastic systems**. Instead of requiring a full model, the authors formulate barrier-certificate computation as a **robust convex program** and then approximate it with a **scenario convex program** built from random trajectory samples. This yields a probabilistic guarantee: when the number of samples is large enough, the scenario solution is certified to solve the original robust problem with a priori confidence. The approach also provides a lower bound on the safety probability of the unknown stochastic system and a controller in the synthesis setting.

Together, these examples show that data-driven control can support **formal safety synthesis** in settings where the dynamics are delayed, uncertain, nonlinear, stochastic, and only partially observed.

## Related concepts

- [[concepts/control-barrier-certificates]]
- [[concepts/robust-control]]
- [[concepts/safety-critical-systems]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/time-delay-systems]]
- [[concepts/symbolic-reasoning]]
- [[concepts/persistent-excitation]]
- [[concepts/safety-controller-synthesis]]
- [[concepts/robust-convex-programming]]
- [[concepts/data-driven-verification]]
- [[concepts/scenario-optimization]]

## In this wiki

This concept is useful for understanding methods that synthesize control artifacts from data while preserving guarantees, especially when combined with symbolic or optimization-based reasoning over system constraints.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0314__distributionally-robust-control-synthesis-for-stochastic-systems-with-safety-and]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0347__multi-loop-design-of-virtual-synchronous-machine-control-for-dfig-based-wind-far]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0941__safety-index-synthesis-via-sum-of-squares-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10:data-driven-control.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10)

# Data-Driven Control

**Data-driven control** is a control-design paradigm that computes feedback laws directly from measured trajectories, without first building an explicit first-principles model of the plant. It is especially useful when the system is partially unknown, hard to identify, or observed under noise and disturbances.

## Core idea

Traditional control workflows often follow a **model identification → controller design** pipeline. Data-driven control collapses that pipeline by using input-output data, state measurements, scheduling signals, or trajectory statistics directly in the synthesis step. The goal is to produce a controller that is both **stable** and **performant** while avoiding the errors introduced by imperfect system identification.

A common feature across the field is that the data must be informative enough to support the desired guarantee. This is often expressed through rank conditions, persistent excitation assumptions, or other richness requirements on the observed trajectories.

## Common themes

- **Unknown dynamics**: the plant model is not fully available.
- **Trajectory-based learning**: controllers are inferred from one or more recorded rollouts.
- **Optimization-based synthesis**: convex programs, especially [[concepts/semidefinite-programming|semidefinite programming (SDP)]], are often used.
- **Robustness under uncertainty**: methods frequently incorporate noise, disturbances, and measurement error.
- **Stability guarantees**: many approaches seek formal guarantees such as [[concepts/linear-matrix-inequalities|linear matrix inequalities (LMIs)]], mean-square stability, or barrier-based safety certificates.
- **Safety and specification satisfaction**: data can be used not only for stabilization or performance, but also to enforce temporal or logical constraints.
- **Data sufficiency conditions**: some methods rely on persistent excitation or related rank conditions to make synthesis possible from finite data.
- **Direct use of structured dynamics**: in some settings, the data are used not just for a specific controller class like LQR, but to represent larger closed-loop behaviors such as [[concepts/linear-parameter-varying-systems|linear parameter-varying (LPV) systems]].

## What the source documents show

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0502__direct-data-driven-control-using-noisy-measurements]] is a concrete example of this paradigm. It presents a direct data-driven solution to the [[concepts/lqr|linear quadratic regulator (LQR)]] problem using only a single noisy input-output trajectory.

Key points from that work:

- The controller is learned **without system identification**.
- Noise statistics are incorporated directly into synthesis.
- A robust stability condition is derived using [[concepts/linear-matrix-inequalities|LMIs]].
- The resulting LQR design is formulated as an [[concepts/semidefinite-programming|SDP]].
- The approach targets **mean-square stability (MSS)** and steady-state covariance minimization.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0557__trust-stability-and-safety-controller-synthesis-for-unknown-dynamical-models-usi]] extends the data-driven control idea in a more general synthesis setting. TRUST is an open-source tool for controller synthesis from a **single input-state trajectory** of an unknown dynamical system, provided a rank condition ensures persistent excitation in the sense of Willems' fundamental lemma.

Key points from TRUST:

- It synthesizes either a **control Lyapunov function (CLF)** for stability or a **control barrier certificate (CBC)** for safety.
- It builds **sum-of-squares (SOS)** optimization programs directly from data.
- It supports four system classes: continuous-time nonlinear polynomial, continuous-time linear, discrete-time nonlinear polynomial, and discrete-time linear systems.
- It demonstrates that data-driven synthesis can produce either **stability** or **safety** guarantees, not just performance objectives.
- It is implemented as a Python-based web application with a reactive GUI, showing how data-driven control can be made practical and accessible.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0623__direct-data-driven-state-feedback-control-of-linear-parameter-varying-systems]] broadens the paradigm to LPV systems and state-feedback synthesis. It shows that if measured open-loop data satisfy a persistency of excitation condition, then the full open-loop and closed-loop input-scheduling-state behavior can be represented directly from data.

Key points from that work:

- LPV state-feedback controllers are synthesized directly from a single sequence of data.
- The method provides closed-loop stability and performance guarantees.
- Performance objectives include infinite-horizon quadratic cost, generalized [[concepts/h2-norm|H₂ norm]], and [[concepts/l2-gain|ℓ₂-gain]].
- The controller is obtained by solving a **semi-definite program**.
- A variant is provided for noisy measurement data.
- Simulation results show competitive performance against model-based synthesis, including on a nonlinear unbalanced disc system.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0821__direct-data-driven-control-with-signal-temporal-logic-specifications]] expands the paradigm from stabilization and performance to **formal specification enforcement**. It develops a direct data-driven controller synthesis method for **signal temporal logic (STL)** specifications that avoids explicit model identification and remains applicable to linear systems.

Key points from that work:

- A single input-output data sequence is used to construct a data-driven characterization of system behavior.
- The resulting characterization supports synthesis of a controller that satisfies a **possibly unbounded temporal logic specification**.
- The method provides certificates for the general class of linear systems.
- The synthesis problem is solved as a **mixed-integer linear program (MILP)**.
- The framework shows that data-driven control can enforce rich temporal constraints, not only classical stability or quadratic performance objectives.

Together, these examples show that data-driven control spans both classical optimal control and more formal safety-critical synthesis, with the common thread being direct use of measured trajectories as the basis for controller construction.

## Why it matters

Data-driven control is attractive in settings where:

- modeling is expensive or unreliable,
- measurements are noisy,
- the plant changes faster than models can be rebuilt,
- or safety, stability, and performance must still be guaranteed.

This makes it relevant to robust control, adaptive systems, safety-critical autonomy, and learning-based automation. Compared with pure black-box policy learning, data-driven control often keeps a stronger emphasis on formal guarantees and structure.

It is also relevant to broader themes of [[concepts/symbolic-reasoning|symbolic reasoning]] and [[concepts/program-synthesis|program synthesis]] when data are translated into structured optimization problems, certificates, temporal-logic constraints, or controller templates.

## Related concepts

- [[concepts/lqr|LQR]] — a canonical optimal control problem often used as a benchmark.
- [[concepts/linear-matrix-inequalities|Linear Matrix Inequalities]] — a common convex tool for controller synthesis.
- [[concepts/semidefinite-programming|Semidefinite Programming]] — the optimization framework used for many direct-design methods.
- [[concepts/mixed-integer-linear-programming|Mixed-Integer Linear Programming]] — used when temporal logic constraints introduce discrete decisions.
- [[concepts/robust-control|Robust Control]] — control under uncertainty and disturbances.
- [[concepts/system-identification|System Identification]] — the model-first alternative that data-driven control can bypass.
- [[concepts/mean-square-stability|Mean-Square Stability]] — a stability notion important under stochastic noise.
- [[concepts/control-lyapunov-functions|Control Lyapunov Functions]] — certificates for stability from data.
- [[concepts/control-barrier-certificates|Control Barrier Certificates]] — certificates for safety from data.
- [[concepts/sum-of-squares-optimization|Sum-of-Squares Optimization]] — polynomial certificate synthesis used in TRUST.
- [[concepts/persistent-excitation|Persistent Excitation]] — a data richness condition enabling synthesis from trajectories.
- [[concepts/linear-parameter-varying-systems|Linear Parameter-Varying Systems]] — a setting where data-driven synthesis can exploit scheduling-dependent structure.
- [[concepts/h2-norm|H₂ Norm]] — a performance measure used in direct LPV synthesis.
- [[concepts/l2-gain|ℓ₂-Gain]] — an input-output robustness/performance measure used in direct LPV synthesis.
- [[concepts/signal-temporal-logic|Signal Temporal Logic]] — a formal language for temporal specifications over signals.
- [[concepts/formal_specification_synthesis|Formal Specification Synthesis]] — synthesis problems driven by logic or temporal constraints.

## Summary

Data-driven control replaces explicit modeling with controller synthesis from measured data, aiming to retain stability, safety, and performance guarantees even in noisy, uncertain environments. Recent work extends the paradigm from LQR and certificate synthesis to LPV state-feedback design and signal-temporal-logic-constrained control, showing that direct synthesis can work for richer dynamical classes while preserving formal guarantees.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0810__distributed-sequential-receding-horizon-control-of-multi-agent-systems-under-rec]]
