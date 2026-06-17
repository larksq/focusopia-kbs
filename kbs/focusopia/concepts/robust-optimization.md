---
sources: [summaries/polyhedral-lyapunov-mdps-71c849c9.md, summaries/energy-planning-uncertainty-fb370f55.md]
brief: Optimization that protects feasibility and performance against uncertainty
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
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/look-ahead-2242
---

# Robust Optimization

## Overview
Robust optimization is an optimization paradigm that seeks solutions that remain feasible and effective when inputs are uncertain. Rather than committing to a single forecast, it models uncertainty explicitly and prepares for adverse but plausible realizations of key parameters.

This makes it especially useful in planning problems where uncertainty is material and mistakes are costly, such as infrastructure investment, operations planning, and [[concepts/model-based-reasoning]] workflows that must account for real-world variability. It also connects naturally to control, policy synthesis, and decision-making settings where uncertainty must be handled without relying on a fully specified probability distribution.

## Core idea
A robust optimization model typically:
- defines an **uncertainty set** describing which parameter values may occur,
- optimizes against the **worst-case** or near-worst-case outcome over that set,
- returns a solution designed to stay feasible without frequent re-optimization.

The central tradeoff is between:
- **robustness**: protection against uncertainty,
- **performance**: avoiding excessive conservatism.

## Why it matters
Robust optimization is valuable when:
- forecasts are unreliable or incomplete,
- feasibility is more important than exact optimality under one predicted scenario,
- decision makers want protection against rare but harmful conditions,
- the system must perform well without assuming a full probability distribution.

Compared with [[concepts/stochastic-programming]], robust optimization does not require a full probabilistic description of uncertainty. Compared with [[concepts/distributionally-robust-optimization]], it is often framed more directly around explicit uncertainty sets rather than ambiguity over distributions.

## Relation to control and synthesis
Robust optimization is not limited to static planning. In control-oriented settings, it often appears through convex reformulations of synthesis problems.

A recent example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0351__distributionally-robust-lmi-synthesis-for-lti-systems]], which shows that distributionally robust controller synthesis for linear time-invariant (LTI) systems can be reformulated as a convex [[concepts/linear-matrix-inequalities|LMI]] synthesis problem. The paper uses established convexification techniques from robust control to expose the problem as an instance of [[concepts/robust-h2-synthesis|robust H2 synthesis]] and solve it efficiently with off-the-shelf [[concepts/semidefinite-programming|semidefinite programming (SDP)]] solvers.

This is an important extension of robust optimization ideas:
- uncertainty is not only handled through min-max planning,
- the robustness requirement can be translated into a structured convex constraint system,
- and the resulting synthesis problem becomes computationally tractable using standard optimization tools.

Another control-oriented example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0934__control-based-planning-over-probability-mass-function-measurements-via-robust-li]], which synthesizes linear feedback controllers for linear systems in polygonal environments under uncertain perception. There, a perception module outputs **probability mass functions (PMFs)** over landmarks, and the controller is designed with both [[concepts/control-lyapunov-functions|control Lyapunov function (CLF)]] and [[concepts/control-barrier-functions|control barrier function (CBF)]] constraints.

That work illustrates a different but closely related robust-optimization pattern:
- measurements are uncertain rather than exact,
- uncertainty is folded into the synthesis problem through robust optimization,
- and strong duality of linear programs is used to convert the design into an offline [[concepts/linear-programming|linear program (LP)]].

The result is a controller that can be synthesized efficiently offline while still accounting for uncertainty in perception and enforcing stability and safety requirements. More broadly, it shows how robust optimization can unify perception, planning, and control in a single design pipeline.

## Relation to policy synthesis under uncertainty
Robust optimization also appears in policy synthesis and dynamic decision-making settings. In [[summaries/polyhedral-lyapunov-mdps-71c849c9]], the authors study multi-objective interval Markov decision processes (interval MDPs) and handle transition uncertainty through a control-theoretic lens.

Their method reformulates value iteration as a switched affine system with interval uncertainties and uses [[concepts/lyapunov-functions|polyhedral Lyapunov functions]] to construct an invariant set of attraction. This provides convergence guarantees while reducing the impact of uncertainty in policy synthesis.

The connection to robust optimization is conceptual rather than identical: both aim to produce solutions that remain reliable under uncertainty, but this paper emphasizes stability, invariance, and direct policy synthesis instead of classical min-max optimization. It also removes the need for expensive Pareto-curve computation by directly synthesizing a policy that brings objectives into a target range.

## Key characteristics
### Strengths
- Provides feasibility guarantees under modeled uncertainty
- Often computationally manageable relative to full stochastic formulations
- Works well when worst-case protection is the priority
- Does not require detailed probability estimates
- Can be adapted to control, planning, and policy synthesis problems
- Can admit convex reformulations, such as LMI or SDP-based synthesis in control settings
- Can incorporate uncertain perceptual inputs, such as PMFs over landmarks, into controller synthesis

### Limitations
- Can be overly conservative if uncertainty sets are too broad
- Solution quality depends strongly on how uncertainty is specified
- May underuse useful probabilistic information if available
- Can become difficult to calibrate in high-dimensional settings

## Common modeling choices
Robust optimization problems often vary along these dimensions:
- **uncertainty set shape**: box, polyhedral, ellipsoidal, budgeted, or custom sets
- **objective protection**: worst-case cost, feasibility only, or min-max regret
- **constraint robustness**: all constraints protected vs only critical ones
- **adaptivity**: static decisions vs adjustable or recourse-based decisions

These choices determine how conservative the solution will be and how hard the problem is to solve.

## Connections to related concepts
- [[concepts/stochastic-programming]] — models uncertainty through probability distributions and scenarios
- [[concepts/distributionally-robust-optimization]] — protects against ambiguity in the probability distribution itself
- [[concepts/linear-matrix-inequalities]] — common convex form for robust control synthesis
- [[concepts/semidefinite-programming]] — standard solver technology for LMI-based robust design
- [[concepts/robust-h2-synthesis]] — control formulation closely related to the LTI synthesis example
- [[concepts/surrogate-modeling]] — can help approximate expensive evaluations inside robust planning workflows
- [[concepts/probabilistic-forecasting]] — may supply inputs that are later converted into robust uncertainty sets
- [[concepts/synthetic-scenarios]] — can support stress testing and uncertainty-set design
- [[concepts/decision-making-under-uncertainty]] — broader umbrella for methods that must act without exact future knowledge
- [[concepts/lyapunov-functions]] — useful in stability-oriented synthesis methods under uncertainty
- [[concepts/control-lyapunov-functions]] — stability constraints used in robust controller synthesis
- [[concepts/control-barrier-functions]] — safety constraints used in robust controller synthesis
- [[concepts/linear-programming]] — enables efficient offline synthesis after dualization
- [[concepts/uncertainty-aware-planning]] — planning frameworks that explicitly account for noisy or incomplete inputs

## In energy infrastructure planning
In energy infrastructure contexts, robust optimization is often used to:
- hedge against uncertain demand growth,
- protect transmission expansion plans against extreme weather or outages,
- account for uncertain fuel prices or technology costs,
- build investment strategies that remain viable under decarbonization uncertainty.

The source document on energy planning emphasizes that robust optimization is particularly attractive when planners need solutions that are not just optimal in expectation, but reliable across a wide range of future conditions.

## In interval MDP policy synthesis
The interval MDP paper broadens the practical reach of robust optimization ideas into control and sequential decision-making. Instead of optimizing a one-shot plan, it synthesizes policies that remain effective under transition uncertainty.

Key takeaways from that approach include:
- uncertainty can be handled through structured models such as interval MDPs,
- stability tools can help certify convergence and safety-like properties,
- polyhedral geometry can provide tighter handling of uncertainty than simpler quadratic approximations in some settings,
- direct synthesis can be preferable to enumerating all Pareto-optimal tradeoffs.

This makes robust optimization relevant not only for planning under uncertain parameters, but also for policy construction in systems that evolve over time.

## In perception-aware controller synthesis
The PMF-based control paper expands robust optimization into a setting where uncertainty comes from perception rather than from exogenous input parameters alone. The controller is synthesized from landmark probability distributions, making the optimization robust to noisy localization or ambiguous sensing.

Its main implications for robust optimization are:
- uncertainty can be represented as a probability mass function over discrete landmarks,
- CLF/CBF constraints can encode both goal progress and safety under uncertainty,
- strong duality can turn a robust synthesis problem into an offline LP,
- and the resulting controller may still exhibit rich, nonlinear behavior even though the synthesis pipeline is convex.

This connects robust optimization to [[concepts/uncertainty-aware-planning]] and to broader [[concepts/compositional-reasoning]] workflows where perception, constraints, and control are assembled into a single optimization structure.

## Takeaway
Robust optimization is a worst-case-oriented planning framework that prioritizes feasibility and resilience under uncertainty. It is a key method for infrastructure systems, control synthesis, and policy synthesis problems where error tolerance is low, uncertainty is unavoidable, and reliable performance matters more than single-scenario optimality.

It is especially powerful when uncertainty can be expressed in a structured way, whether as explicit uncertainty sets, interval transitions, or PMFs from perception modules, and when that structure can be converted into tractable convex programs such as LPs, LMIs, or SDPs.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0384__minimum-cost-synthetic-genome-planning-an-algorithmic-framework]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0571__cachequant-comprehensively-accelerated-diffusion-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0637__soft-constrained-output-feedback-guaranteed-cost-equilibria-in-infinite-horizon-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0791__real-time-safe-control-of-neural-network-dynamic-models-with-sound-approximation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0934__control-based-planning-over-probability-mass-function-measurements-via-robust-li]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-06:robust-optimization.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-06)

# Robust Optimization

## Overview
Robust optimization is a decision-making framework that chooses actions to remain feasible, safe, or near-optimal despite uncertainty in inputs, parameters, disturbances, future conditions, or probability distributions. Instead of optimizing for a single best estimate, it seeks solutions that perform well over a specified uncertainty set.

This is especially useful when failures are costly, environments may shift after a decision is made, or exact data is unavailable. In many settings, robust formulations also lead to tractable convex programs, making worst-case reasoning computationally practical.

## Core idea
A robust optimization problem typically has three ingredients:

- **Decision variables**: the actions chosen now
- **Uncertainty set**: the range of plausible future disturbances or model mismatch
- **Objective or constraints**: the performance target that must hold across all allowed disturbances

The goal is to find a solution that remains valid under the worst case within the modeled uncertainty.

A useful mental model is: *pick a decision that still works when reality turns out badly, but only within the bounds we have modeled.*

## Common uncertainty models
Robust optimization appears in several closely related forms:

- **ℓ_∞ uncertainty**: bounds each component independently, capturing diffuse perturbations spread across many dimensions
- **ℓ_1 uncertainty**: constrains total disturbance mass, capturing concentrated perturbations affecting a limited number of components
- **Wasserstein ambiguity sets**: define a neighborhood of plausible probability distributions around a nominal one, used in distributionally robust optimization
- **Combinatorial future uncertainty**: models uncertainty over future discrete choices or switching sequences, often handled by graph-based certificates or dynamic-programming relaxations

These choices can produce different robust solutions because they emphasize different failure patterns.

## Why it matters
Robust optimization is valuable when:

- uncertainty is unavoidable
- guarantees matter more than average-case performance
- the decision must be made before shocks are observed
- the system is safety-critical, fragile, or contagion-prone

It is widely used in control, operations research, finance, engineering design, machine learning, and quantum system design.

## How robust optimization is used in practice
Robust models often turn uncertainty-aware tasks into structured optimization problems that can be solved exactly or approximately with standard solvers.

Common solver forms include:

- linear programs
- convex programs
- semidefinite programs
- mixed-integer or graph-based relaxations
- disciplined convex programming formulations
- linear matrix inequality (LMI) constraints

This is one reason robust optimization is attractive: it offers a bridge between conservative reasoning and efficient computation.

## Connection to the source documents
In [[summaries/common-asset-interventions-36994b33]], robust optimization is used to design **pre-shock capital or liquidity buffers** for a financial network with interbank liabilities and common asset exposures.

That paper formulates the regulator’s task as a robust intervention problem:

- choose a nonnegative buffer vector before shocks occur
- respect a linear budget
- protect the system against asset-price disturbances
- optimize either resilience margins or worst-case systemic loss

A key result is that several of these design tasks reduce to **linear programs** under both ℓ_∞ and ℓ_1 uncertainty. This makes exact robustness computationally practical rather than heuristic.

### Source-specific takeaways
- Under **ℓ_∞** uncertainty, minimizing worst-case systemic loss is a linear program.
- Under **ℓ_1** uncertainty, exact robustness can be represented with one LP block per asset.
- The computational cost therefore grows linearly with the number of assets.
- The paper also derives budget certificates for achieving target resilience margins.

In [[summaries/error-tolerant-quantum-discrimination-c5715299]], robust optimization appears in a different form: the design of **error-tolerant quantum state discrimination** strategies under moderate noise.

That paper uses robust and convex optimization to:

- build **CrossQSD**, which generalizes unambiguous discrimination with tunable confidence bounds
- build **FitQSD**, which matches the observed outcome distribution to the ideal noiseless distribution
- define a **hybrid-objective framework** that interpolates between minimum-error discrimination and FitQSD
- solve the resulting problems via **convex programming** and, often, **semidefinite programming**

It also pairs optimization with **quantum circuit synthesis** through modified [[Naimark dilation]] and [[isometry synthesis]], showing that robust formulations can be compiled into efficient hardware-level implementations.

The source [[summaries/path-complete-control-ec79686d]] extends the theme into control of **discrete-time switched systems** with exogenous switching. There, exact value-function computation is intractable because the number of mode sequences grows exponentially, so the paper constructs **tractable upper bounds** using a path-complete graph framework.

Although this is not robust optimization in the narrow sense, it belongs to the same broader family of uncertainty-aware decision-making: the system must be controlled despite combinatorial uncertainty over future switching modes. The method:

- combines multiple quadratic functions through a directed graph
- encodes dynamic programming inequalities
- yields convex and sound formulations
- produces **LMI-based** relaxations for switched linear systems with quadratic cost
- offers approximation guarantees and asymptotic non-conservativeness
- extends to controller synthesis with affine control inputs

This broadens the robust-optimization perspective from parameter uncertainty to **structured uncertainty over future trajectories**. Instead of protecting against a fixed disturbance set, the method protects against an exponentially large family of possible mode sequences using graph-based certificates.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0795__efficient-strategy-synthesis-for-switched-stochastic-systems-with-distributional]], robust optimization appears as **distributionally robust control** for switched stochastic systems. The paper considers additive noise whose distribution lies in a Wasserstein neighborhood of a nominal one and seeks strategies that maximize reach-avoid satisfaction probabilities.

Its pipeline mirrors a robust-optimization workflow:

- build a **finite abstraction** of the stochastic system
- encode uncertainty as a **robust MDP**
- synthesize a strategy robust to distributional ambiguity
- reduce the problem to a set of **linear programs** using optimal transport and stochastic programming
- refine the abstract strategy back to the original switching controller

This shows that robust optimization is not limited to static parameter bounds: it also supports **distributional uncertainty**, **reachability objectives**, and **switching control synthesis**.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0927__linear-matrix-inequality-based-type-iii-compensator-synthesis-for-dc-dc-converte]], robust optimization is applied to **fixed-order controller synthesis** for DC-DC converters. The paper designs a **Type-III compensator** together with a **disturbance observer (DOB)** for boost, buck-boost, and fly-back converters that must regulate output voltage under unmeasured load and input disturbances.

The control problem is difficult because these converters are **bandwidth-limited** and **non-minimum phase**, making disturbance rejection challenging. The paper addresses this by:

- formulating the design as an **H∞ control** problem
- expressing controller synthesis with **LMI constraints** over parameterized controller coefficients
- using a **convex-concave procedure** to handle non-convexity
- solving the design with a **two-stage iterative algorithm**
- validating the method on a **200W interleaved boost converter prototype** implemented on a **TMS320F28335 DSP**

This is a particularly clear example of robust optimization in control engineering: the method searches for a controller that remains effective despite disturbance uncertainty and unmodeled dynamics, while keeping the synthesis problem computationally tractable.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0938__safe-exit-controllers-synthesis-for-continuous-time-stochastic-systems]], robust optimization is used to synthesize **safe exit controllers** for continuous-time stochastic systems described by SDEs. The objective is to maximize a lower bound on the probability of exiting a safe-but-uncomfortable set within a fixed time horizon and guiding the system toward a comfortable set.

This paper adds an important stochastic-control variant to the robust-optimization pattern:

- the system dynamics are probabilistic rather than deterministic
- the objective is a **lower bound on exit probability**, not a single trajectory guarantee
- the controller is synthesized through an **online linear program** derived from sufficient conditions
- the method handles two geometric cases: when the safe-set boundary lies inside the uncomfortable-set boundary, and when the two boundaries do not intersect

The key idea is that a difficult stochastic exit-control problem can be converted into tractable optimization over probabilistic safety/exiting bounds. This is robust optimization in a probabilistic sense: the controller is designed to be reliable under stochastic uncertainty while still satisfying time-sensitive objectives.

## Patterns across domains
Robust optimization tends to recur in four major modes:

1. **Worst-case protection** — choose decisions that remain safe or feasible under all disturbances in an uncertainty set
2. **Distributional robustness** — optimize against a family of plausible probability distributions rather than a single nominal model
3. **Certified approximation under combinatorial uncertainty** — derive tractable bounds or relaxations when exact reasoning over future possibilities is intractable
4. **Probabilistic safety or exit guarantees** — optimize lower bounds on success, safety, or escape probability under stochastic dynamics

The financial-network paper exemplifies the first mode, the quantum-state-discrimination paper combines the first mode with a distribution-matching perspective, the switched-stochastic control paper exemplifies the second mode, the switched-systems paper adds the third mode by using graph-based certificates to approximate hard dynamic-control problems, the DC-DC converter paper adds a classical control-engineering instance where **LMI-based synthesis** makes robust fixed-order controller design practical, and the safe-exit controller paper extends the theme to stochastic exit control with online LP synthesis.

## Related ideas
- [[concepts/linear-programming]] — a common solver form for robust problems
- [[concepts/robust-control]] — dynamic counterpart to robust decision-making
- [[concepts/distributionally-robust-control]] — robustness over families of probability distributions
- [[concepts/finite-abstraction]] — a way to reduce complex systems to tractable robust models
- [[concepts/robust-mdp]] — Markov decision processes with uncertainty in transitions or distributions
- [[concepts/optimal-transport]] — mathematical tool used in Wasserstein-robust formulations
- [[concepts/financial-stability]] — application area where worst-case guarantees matter
- [[concepts/optimization-for-systemic-risk]] — optimizing system-wide resilience under stress
- [[concepts/financial-contagion-models]] — network models where shocks propagate through liabilities and exposures
- [[concepts/semidefinite-programming]] — frequent solver for quantum and matrix-valued robust problems
- [[concepts/quantum-state-discrimination]] — quantum task where robust optimization helps manage noise
- [[concepts/quantum-circuit-synthesis]] — compiling optimized quantum measurements into hardware-efficient circuits
- [[concepts/path-complete-graphs]] — graph-based certificates for tractable control bounds
- [[concepts/dynamic-programming]] — conceptual link to value-function approximation and recursive inequalities
- [[concepts/switched-systems]] — systems whose mode sequences create combinatorial uncertainty
- [[concepts/wasserstein-ambiguity-sets]] — distribution neighborhoods used in robust stochastic control
- [[concepts/reach-avoid-specifications]] — safety and goal-reaching objectives under uncertainty
- [[concepts/linear-matrix-inequalities]] — convex constraints that often encode robust control design
- [[concepts/fixed-order-control-synthesis]] — controller design with a prescribed structure
- [[concepts/disturbance-observers]] — estimators that help reject unmeasured perturbations in control loops
- [[concepts/stochastic-systems]] — systems driven by randomness or stochastic differential equations
- [[concepts/controller-synthesis]] — designing controllers via optimization or synthesis constraints
- [[concepts/safe-control]] — control with explicit safety or exit guarantees
- [[concepts/probabilistic-verification]] — reasoning about chance-constrained or probability-bounded behavior
- [[concepts/optimization-for-control]] — control design framed as an optimization problem

## Intuition
Robust optimization asks: *What decision would still be acceptable if reality turns out badly, but only within known bounds?*

That makes it especially useful for systems where uncertainty cannot be eliminated, only bounded, modeled, and managed.

See also: [[summaries/tissf-input-safety-e34a0715]]

See also: [[summaries/code-world-models-c9e324d6]]

See also: [[summaries/row-constrained-strand-arrays-020a9911]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0245__piecewise-analysis-of-probabilistic-programs-via-k-induction]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0256__the-theory-of-strategic-evolution-games-with-endogenous-players-and-strategic-re]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0267__dynamic-boolean-synthesis-with-zero-suppressed-decision-diagrams]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0322__geometric-dynamical-systems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0443__safe-and-performant-controller-synthesis-using-gradient-based-model-predictive-c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0487__safety-guarantees-for-neural-network-dynamic-systems-via-stochastic-barrier-func]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0498__discrete-codebook-design-for-self-interference-suppression-in-mmwave-isac]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0542__aigc-assisted-federated-learning-for-vehicular-edge-intelligence-vehicle-selecti]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0553__certified-inductive-synthesis-for-online-mixed-integer-optimization]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0773__constraint-based-adversarial-example-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0795__efficient-strategy-synthesis-for-switched-stochastic-systems-with-distributional]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0817__mpc-based-linear-equivalence-with-control-barrier-functions-for-vtol-uavs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0938__safe-exit-controllers-synthesis-for-continuous-time-stochastic-systems]]
