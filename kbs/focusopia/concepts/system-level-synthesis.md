---
sources: [summaries/sinkhorn-system-level-synthesis-e383a2b8.md]
brief: A response-level control framework for shaping closed-loop behavior with convex synthesis.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/penalty-methods-2248
---

# System Level Synthesis

**System level synthesis (SLS)** is a control and estimation design framework that parameterizes closed-loop behavior directly in terms of system responses. Instead of designing only a controller or estimator gain, SLS focuses on how disturbances, noises, inputs, and uncertainties propagate through the full closed-loop system.

## Core idea

SLS is useful when the design goal is not just stability, but shaping the entire input-output behavior of a system under uncertainty. It provides a structured way to express constraints on closed-loop responses and then optimize over those responses using convex methods when possible.

This makes SLS especially attractive for problems in [[concepts/robust-estimation]], [[concepts/distributionally-robust-optimization]], and related control design settings.

## Why it matters

Traditional design methods often work through local controller or estimator parameters. SLS instead works at the level of the **closed-loop system map**, which can make it easier to:

- encode performance objectives,
- impose robustness requirements,
- handle uncertainty in a structured way,
- derive convex reformulations for difficult design problems,
- and synthesize estimators or controllers from response-level constraints rather than only gain tuning.

## Common SLS patterns

SLS typically appears when a problem can be expressed in terms of:

- response operators from disturbances to states or outputs,
- affine constraints on those responses,
- convex performance objectives,
- and structured uncertainty models that preserve tractability.

This response-centric view often supports scalable optimization and can connect control design to tools from convex optimization, robust estimation, and system identification.

## In the source documents

In [[summaries/sinkhorn-system-level-synthesis-e383a2b8]], SLS is used as the optimization backbone for a new **Sinkhorn distributionally robust state estimation** method. The paper combines SLS with a Sinkhorn ambiguity set to shape closed-loop estimation errors under unknown continuous disturbance distributions.

Key uses of SLS in that work include:

- expressing the estimation problem as a closed-loop response design task,
- reformulating the resulting min-max problem into a finite-dimensional convex program,
- and enabling a tailored Frank-Wolfe solver for the final optimization.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0526__computationally-efficient-state-and-model-estimation-via-interval-observers-for-]], the broader SLS-like philosophy appears in an interval-observer setting for partially unknown nonlinear systems. Although the paper is framed around interval observers rather than canonical SLS, it similarly emphasizes **response shaping under uncertainty**: the observer is designed by constructing bounded state and model estimates, using Jacobian sign-stable decompositions, recursive over-approximation of unknown dynamics, and SDP-based gain synthesis to ensure stability and efficiency.

That paper highlights a related design pattern:

- estimate and bound the closed-loop estimation response,
- propagate uncertainty through a structured model of the dynamics,
- and use convex optimization to synthesize gains with stability guarantees.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0768__robust-fault-estimators-for-nonlinear-systems-an-ultra-local-model-design]], a related response-oriented design logic appears in fault estimation for uncertain nonlinear systems. The method augments the plant with an ultra-local internal model of the fault and then designs a nonlinear observer to reconstruct both the system state and fault signal.

While this paper is not an SLS formulation, it shares several conceptual themes with SLS:

- augmenting the plant with additional structured dynamics,
- designing an estimator around known parts of the augmented system,
- guaranteeing stability of the estimation error dynamics,
- and using LMI conditions to synthesize gains that trade off robustness against disturbances, model mismatch, and measurement noise.

This makes it a useful adjacent example of **response-level synthesis under uncertainty**, even though the mathematical machinery is observer design rather than formal SLS.

## Related concepts

- [[concepts/robust-estimation]]
- [[concepts/distributionally-robust-optimization]]
- [[concepts/convex-optimization]]
- [[concepts/frank-wolfe-method]]
- [[concepts/optimal-transport]]
- [[concepts/h2-control]]
- [[concepts/interval-observers]]
- [[concepts/semidefinite-programming]]
- [[concepts/over-approximation]]
- [[concepts/uncertainty-quantification]]
- [[concepts/linear-matrix-inequality]]
- [[concepts/input-to-state-stability]]
- [[concepts/observer-design]]
- [[concepts/ultra-local-model]]

## Summary

System level synthesis is a design methodology for shaping closed-loop behavior directly, often yielding convex and structured formulations for robust control and estimation problems. In the linked papers, it provides a framework for tractable robust estimation: explicitly as the backbone for Sinkhorn distributionally robust state estimation, and more broadly as a response-level design philosophy echoed by interval observers and ultra-local fault estimators that combine structured modeling, stability guarantees, and convex or LMI-based gain synthesis.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0284__adaptive-meshing-for-cpa-lyapunov-function-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0515__advancing-frontiers-of-path-integral-theory-for-stochastic-optimal-control]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0669__convergence-of-iterative-quadratic-programming-for-robust-fixed-endpoint-transfe]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0779__reach-avoid-control-synthesis-for-a-quadrotor-uav-with-formal-safety-guarantees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0834__cafe-mpc-a-cascaded-fidelity-model-predictive-control-framework-with-tuning-free]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0889__feasibility-analysis-and-regularity-characterization-of-distributionally-robust-]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-05:system-level-synthesis.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-05)

# System-Level Synthesis

## Overview
System-Level Synthesis is a control and reasoning framework for constructing robust, distributed closed-loop behavior from local models, skills, constraints, or specifications. The emphasis is on synthesizing the behavior of the full system rather than tuning isolated controllers or policies.

This concept sits at the intersection of [[concepts/compositional-control]], [[concepts/robust-control]], [[concepts/model-predictive-control]], and [[concepts/reachability-analysis]]. It is also closely related to [[concepts/abstraction-reuse]] because the same symbolic or optimization structure can be reused across multiple tasks, and to [[concepts/neuro-symbolic-reasoning]] because local learned components may be combined with symbolic structure. A newer adjacent thread is [[concepts/reactive-synthesis]], where task specifications are turned into executable strategies for multi-agent systems. Another important adjacent direction is [[concepts/signal-temporal-logic]], where temporal logic constraints can be compiled into structured synthesis problems.

A broader and increasingly important extension of the same idea appears in differentiable optimization over formal analysis frameworks. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0981__differentiable-programming-network-calculus-configuration-synthesis-under-delay-]] shows that even network configuration can be treated as a system-level synthesis problem: by differentiating delay bounds in Network Calculus with respect to routing and priority parameters, the analysis itself becomes part of a nonlinear optimization loop. That makes it possible to synthesize whole-network configurations under delay constraints in seconds, rather than enumerating alternatives one by one.

## Core Idea
The framework starts from local models of dynamics, task structure, or skills and then synthesizes a closed-loop controller that coordinates them under uncertainty. Rather than treating controller design as a single monolithic policy search problem, the system-level objective is expressed in terms of:
- nominal behavior,
- tracking or stabilizing feedback,
- disturbance response,
- constraints on safety and feasibility,
- and, when needed, distributed coordination across subsystems.

This makes the approach especially useful when local models are easier to learn or specify than a global controller, but the deployed system still needs coherent behavior at the whole-system level.

The same synthesis philosophy also appears outside classical control. In the Network Calculus paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0981__differentiable-programming-network-calculus-configuration-synthesis-under-delay-]], the local object is not a robot skill or subsystem controller but a delay analysis model. By making the delay bound differentiable with respect to configuration variables such as flow paths and priority order, the authors transform analysis into a design primitive. This is a strong example of system-level synthesis because the final artifact is a complete configuration of the network, not an isolated parameter update.

## What Is Being Synthesized
Depending on the application, the synthesis target may include:
- a nominal trajectory or plan,
- local feedback controllers,
- a closed-loop reachable set under disturbances,
- a distributed policy over several coupled subsystems,
- or a hybrid structure that merges learned local behavior with symbolic coordination.

In the broader synthesis view, the result may also be an executable strategy derived from a formal game or temporal-logic specification. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0552__research-vision-multi-agent-path-planning-for-cops-and-robbers-via-reactive-synt]] illustrates this perspective: a generalized Cops and Robbers problem is formalized as a reactive synthesis task, realizability is checked, and if successful, the outcome is not just a proof but a program for the multiple system players.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0871__continuous-time-control-synthesis-under-nested-signal-temporal-logic-specificati]] extends the same synthesis mindset to continuous-time nonlinear control under nested temporal specifications. It introduces **signal temporal logic trees (sTLTs)** and pairs them with **control barrier functions (CBFs)** so that nested STL formulas can be converted into explicit state-in-set constraints over time intervals. The resulting controller is implemented as an online CBF-based program with event-triggered updates, providing correctness by construction. This is a strong example of how symbolic specification structure can be turned into executable system-level behavior.

## Key Characteristics
- **Closed-loop first**: designs the behavior of the full feedback system.
- **Local-model driven**: leverages smaller models or skill-level components instead of requiring one global policy.
- **Robust**: explicitly accounts for disturbances and uncertainty.
- **Distributed**: can structure computation and control across interacting subsystems.
- **Constraint-aware**: supports safety, feasibility, and reachability requirements.
- **Reusable**: optimization and abstraction machinery can often be reused across tasks.
- **Compatible with planning**: can integrate with MPC, formal methods, or symbolic planning pipelines.
- **Strategy-producing**: in reactive synthesis settings, the synthesis output can be an executable winning strategy rather than a controller alone.
- **Specification-compiling**: temporal-logic or formal constraints can be transformed into structured control problems, as in nested STL synthesis.
- **Differentiable over analysis**: formal bounds themselves can sometimes be differentiated and optimized, as in differential Network Calculus.

## How It Shows Up in Practice
In classical control settings, this idea appears in frameworks such as System Level Synthesis, where one directly optimizes closed-loop responses subject to dynamics and structure. In robot learning and neuro-symbolic systems, the same principle appears in a different form: local skills, learned from demonstrations or inferred from perception, are stitched into a task-level behavior through planning and control constraints.

A useful example is [[summaries/vision-language-neuro-symbolic-imitation-fc231563]]. That paper does not use SLS specifically, but it embodies the same synthesis philosophy: it segments demonstrations into local skills, uses a VLM to infer high-level equivalences, constructs a state-transition graph, synthesizes a PDDL planning domain with Answer Set Programming, and then learns compact skill policies at the control reference level. In other words, local models are not treated as isolated pieces; they are organized into a coherent closed-loop task structure.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0552__research-vision-multi-agent-path-planning-for-cops-and-robbers-via-reactive-synt]] extends the same logic to multi-agent games: instead of a single plant/controller pair, the synthesis problem involves multiple cooperating system players, formal game objectives, and executable strategies that guarantee a desired outcome when realizable.

The nested STL control paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0871__continuous-time-control-synthesis-under-nested-signal-temporal-logic-specificati]] shows another practical instantiation: the control objective is not a generic cost function but a logical specification with nested temporal operators. By constructing an sTLT and using CBFs to enforce time-local set constraints, the synthesis problem becomes an online program that can be updated as the system evolves. This makes the controller a specification-aware artifact rather than a purely numerical optimizer.

The Network Calculus paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0981__differentiable-programming-network-calculus-configuration-synthesis-under-delay-]] demonstrates a different but closely related instantiation: the system is a communication network, the specification is a delay constraint, and the synthesis output is a routing and priority configuration. Instead of checking each candidate design separately, the authors differentiate the delay bound with respect to network parameters and then use nonlinear optimization to synthesize a feasible configuration. This shifts the workflow from enumerate-and-verify to gradient-guided design.

## Relation to SLS
System Level Synthesis (SLS) is one concrete instantiation of this broader concept. In SLS, the controller is designed through closed-loop system responses rather than only through a conventional state-space controller parameterization. That makes SLS a natural tool for robust and distributed synthesis problems.

The paper [[summaries/gpu-sls-mpc-ba4b9b53]] uses SLS as the backbone for reachability-constrained control on the GPU. Its main contribution is not the SLS idea itself, but a fast implementation that makes SLS practical at large scale.

Highlights from that use of SLS:
- the same GPU QP backend is reused for nominal trajectory optimization and SLS-based control,
- SLS is used to optimize robust tracking controllers and reachable sets,
- the method supports both fixed-horizon and receding-horizon operation,
- and the reported acceleration for SLS-based control and reachability is 237x.

## Why This Matters
This framework matters because it turns robustness, safety, coordination, realizability, and even formal analysis itself into explicit synthesis targets instead of post-hoc checks. That is valuable whenever a system must act under uncertainty and still satisfy operational constraints.

It is especially relevant in:
- robotics,
- safety-critical autonomy,
- distributed embedded systems,
- constrained planning and control,
- formal multi-agent games,
- networked systems with timing guarantees,
- and hybrid neuro-symbolic pipelines where learned local models need to be assembled into task-level behavior.

The nested STL result adds an important capability here: it shows that even more complex temporal requirements can be handled by structured synthesis rather than by ad hoc controller tuning. The differentiable Network Calculus result adds a complementary capability: formal performance analysis can itself become part of an optimization loop, enabling synthesis under delay constraints in communication networks.

## Broader Connections
This concept connects to several nearby ideas in the wiki:
- [[concepts/reachability-analysis]] for formal safety envelopes,
- [[concepts/model-predictive-control]] for receding-horizon optimization,
- [[concepts/robust-control]] for uncertainty-aware design,
- [[concepts/compositional-control]] for building global behavior from local pieces,
- [[concepts/gpu-acceleration]] for practical large-scale implementation,
- [[concepts/safe-robotics]] for embodied systems that must remain safe while acting,
- [[concepts/neuro-symbolic-reasoning]] for pipelines that combine learned perception with symbolic structure,
- [[concepts/abstraction-reuse]] for reusing the same optimization or representation across tasks,
- [[concepts/reactive-synthesis]] for turning logical specifications into executable strategies,
- [[concepts/multi-agent-planning]] for coordinating multiple system players under shared objectives,
- [[concepts/signal-temporal-logic]] for time-based logical constraints,
- [[concepts/control-barrier-functions]] for enforcing safety and set invariance,
- [[concepts/formal-methods]] for correctness-by-construction synthesis,
- [[concepts/network-calculus]] for delay analysis and timing guarantees,
- [[concepts/differentiable-programming]] for gradient-based optimization through structured models.

## Related Concepts
- [[concepts/model-predictive-control]]
- [[concepts/reachability-analysis]]
- [[concepts/robust-control]]
- [[concepts/compositional-control]]
- [[concepts/gpu-acceleration]]
- [[concepts/safe-robotics]]
- [[concepts/neuro-symbolic-reasoning]]
- [[concepts/abstraction-reuse]]
- [[concepts/reactive-synthesis]]
- [[concepts/multi-agent-planning]]
- [[concepts/signal-temporal-logic]]
- [[concepts/control-barrier-functions]]
- [[concepts/formal-methods]]
- [[concepts/network-calculus]]
- [[concepts/differentiable-programming]]
- [[summaries/gpu-sls-mpc-ba4b9b53]]
- [[summaries/vision-language-neuro-symbolic-imitation-fc231563]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0552__research-vision-multi-agent-path-planning-for-cops-and-robbers-via-reactive-synt]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0871__continuous-time-control-synthesis-under-nested-signal-temporal-logic-specificati]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0981__differentiable-programming-network-calculus-configuration-synthesis-under-delay-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0099__towards-automated-knowledge-transfer-in-evolutionary-multitasking-via-large-lang]]

See also: [[summaries/free-market-algorithm-4ef6527f]]

See also: [[summaries/type-based-non-interference-fb5107b7]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0244__successor-generator-planning-with-llm-generated-heuristics]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0266__optimal-pulse-patterns-through-a-hybrid-optimal-control-perspective]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0299__synthesis-of-mass-spring-networks-from-high-level-code-descriptions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0332__architect-in-the-loop-agentic-hardware-design-and-verification]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0365__modeling-and-control-of-deep-sign-definite-dynamics-with-application-to-hybrid-p]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0508__coyote-v2-raising-the-level-of-abstraction-for-data-center-fpgas]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0706__sdp-synthesis-of-distributionally-robust-backward-reachable-trees-for-probabilis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0717__optimization-based-model-checking-and-trace-synthesis-for-complex-stl-specificat]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0761__mkidgen3-energy-resolving-single-photon-counting-mkid-readout-on-an-rfsoc]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0816__flow-based-synthesis-of-reactive-tests-for-discrete-decision-making-systems-with]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0827__sdp-synthesis-of-maximum-coverage-trees-for-probabilistic-planning-under-control]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0904__grasp-force-optimization-as-a-bilinear-matrix-inequality-problem-a-deep-learning]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10:system-level-synthesis.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10)

# System-Level Synthesis

## Overview
System-level synthesis (SLS) is a control design framework that optimizes **closed-loop system responses** directly rather than parameterizing controllers only in traditional state-space form. Its central idea is to describe what the system should do in terms of system-level variables, then solve for controllers that realize those responses while satisfying structural, robustness, and performance constraints.

SLS is especially useful when control problems have complicated constraints but become easier after rewriting them in terms of response maps. This often turns hard controller-design problems into **convex optimization** problems.

## Core idea
Instead of designing a controller only through gains or transfer functions, SLS works with the desired mappings from disturbances, initial conditions, and reference signals to states and inputs. These mappings are constrained so they correspond to a valid internally stabilizing controller.

Key benefits:
- **Direct closed-loop design**: optimize the behavior of the entire system response.
- **Convex reformulation**: many structured control problems become tractable.
- **Modularity**: constraints can encode locality, sparsity, delay, and information patterns.
- **Scalability**: easier to incorporate large structured systems than many classical formulations.

## How it appears in the source documents
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0469__mode-prefix-based-control-of-switched-linear-systems-with-applications-to-fault-]], SLS is used to convert a prefix-based controller synthesis problem for switched linear systems into a convex program.

The paper’s workflow is:
1. Synthesize one controller for each switching signal.
2. Impose **prefix constraints** so controllers agree on shared mode histories.
3. Rewrite the problem in system-level variables.
4. Show that the prefix constraints become **linear** in those variables.
5. Solve the resulting convex optimization problem.

This is a strong example of SLS as a bridge between a combinatorial control problem and a tractable optimization formulation.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0502__direct-data-driven-control-using-noisy-measurements]], the same broader design philosophy appears in a data-driven form: the controller is synthesized directly from noisy input-output data without explicit system identification. Although this paper does not frame itself as SLS, it aligns with the SLS emphasis on optimizing closed-loop behavior through convex programs rather than relying on a full parametric model.

That paper’s workflow is:
1. Start from a single noisy trajectory of measured input-output data.
2. Derive a robust stability condition using [[concepts/linear-matrix-inequalities|LMIs]].
3. Formulate a [[concepts/semidefinite-programming|SDP]] that computes an optimal gain.
4. Guarantee [[concepts/mean-square-stability|mean-square stability (MSS)]] for the true closed-loop system under uncertainty.
5. Minimize steady-state covariance to improve robustness under noise.

This extends the spirit of SLS toward **direct data-driven control**, where the optimization is still convex and response-oriented, but the plant model is learned implicitly from measurements rather than encoded explicitly.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0810__distributed-sequential-receding-horizon-control-of-multi-agent-systems-under-rec]], the same response-oriented viewpoint appears in a multi-agent setting with recurring temporal-logic constraints. The paper considers infinite-horizon synthesis for agents that must repeatedly satisfy bounded-time tasks expressed in **recurring Signal Temporal Logic (STL)**.

Its workflow is:
1. Formulate the infinite-horizon problem as a receding-horizon optimization.
2. Add lightweight STL constraints to capture recurrent satisfaction.
3. Use a **backward-reachability-based terminal condition** to ensure recursive feasibility.
4. Decompose the global problem into **agent-level programs** with local costs and local/joint STL constraints.
5. Apply a **sequential scheduling policy** so agents optimize one at a time while maintaining feasibility.

This is not classic SLS in the strictest sense, but it reflects the same design logic: represent desired behavior at the system level, impose structural constraints that preserve feasibility, and solve a tractable optimization problem online. It also connects SLS-style thinking to [[concepts/receding-horizon-control]], [[concepts/model-predictive-control]], [[concepts/distributed-control]], and [[concepts/recursive-feasibility]].

## Why it matters
SLS is valuable when the control objective is not just stability, but also compliance with information structure, mode-history constraints, or temporal specifications. In the switched-system paper, this lets the authors handle [[concepts/switched-linear-systems|switched linear systems]] under faults while preserving consistency across switching prefixes.

The framework is also relevant to modern data-driven control: the direct data-driven LQR paper shows that convex synthesis can remain effective even when the system is unknown and measurements are noisy. The recurring-STL multi-agent paper broadens the picture further by showing how response-level optimization can be combined with distributed scheduling and feasibility-preserving horizon updates.

Together, these examples show that SLS-like ideas apply across three recurring themes:
- **structured constraints** on responses,
- **convex optimization** over system behavior,
- **online synthesis** under uncertainty, recurrence, or partial information.

The framework is relevant to:
- [[concepts/optimal-control]]
- [[concepts/convex-optimization]]
- [[concepts/fault-tolerance]]
- [[concepts/prefix-constraints]]
- [[concepts/data-driven-control]]
- [[concepts/receding-horizon-control]]
- [[concepts/model-predictive-control]]
- [[concepts/distributed-control]]
- [[concepts/recursive-feasibility]]
- structured and distributed control

## Key concepts
- **System responses**: the closed-loop maps that describe how the system reacts to inputs and disturbances.
- **Internally stabilizing controllers**: controllers that stabilize the full closed loop, not just the nominal plant.
- **System-level variables**: optimization variables representing desired closed-loop behavior.
- **Structural constraints**: restrictions such as sparsity, locality, delay, or history dependence.
- **Linear constraints in response space**: many controller-consistency conditions become affine or linear after reformulation.
- **Data-driven synthesis**: controller design from measured trajectories instead of explicit system identification.
- **Noise-aware robustness**: optimization that accounts for measurement noise and disturbance statistics directly.
- **Recursive feasibility**: the ability to keep finding valid future controls as the horizon recedes.
- **Sequential distributed scheduling**: agents optimize in an ordered fashion so local decisions remain globally feasible.
- **Recurring temporal specifications**: tasks that must be satisfied repeatedly over an infinite horizon.

## Related concepts
- [[concepts/convex-optimization]]
- [[concepts/optimal-control]]
- [[concepts/switched-linear-systems]]
- [[concepts/fault-tolerance]]
- [[concepts/prefix-constraints]]
- [[concepts/data-driven-control]]
- [[concepts/linear-matrix-inequalities]]
- [[concepts/semidefinite-programming]]
- [[concepts/mean-square-stability]]
- [[concepts/receding-horizon-control]]
- [[concepts/model-predictive-control]]
- [[concepts/distributed-control]]
- [[concepts/recursive-feasibility]]
- [[concepts/signal-temporal-logic]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0469__mode-prefix-based-control-of-switched-linear-systems-with-applications-to-fault-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0502__direct-data-driven-control-using-noisy-measurements]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0810__distributed-sequential-receding-horizon-control-of-multi-agent-systems-under-rec]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0491__safe-control-for-pursuit-evasion-with-density-functions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0623__direct-data-driven-state-feedback-control-of-linear-parameter-varying-systems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0766__wavefront-threading-enables-effective-high-level-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0821__direct-data-driven-control-with-signal-temporal-logic-specifications]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0832__time-robust-path-planning-with-piece-wise-linear-trajectory-for-signal-temporal-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0953__privacy-preserving-anomaly-detection-in-stochastic-dynamical-systems-synthesis-o]]
