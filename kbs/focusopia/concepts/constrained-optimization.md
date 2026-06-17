---
sources: [summaries/adaptive-photonic-switching-539e0553.md]
brief: Finding the best feasible solution under explicit structural constraints
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2222
focusopia_cluster_tags:
  - focusopia/cluster/structural-memory-2222
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/code-world-models-1952
  - focusopia/cluster/structural-memory-2222
---

# Optimization Under Explicit Constraints

Optimization under explicit constraints studies how to maximize or minimize an objective while remaining inside a feasible set defined by equality, inequality, structural, robustness, temporal, probabilistic, security, or algorithmic constraints. These constraints may represent physical limits, safety requirements, resource bounds, timing rules, coupling relations, scheduling rules, geometry induced by a system model, synthesis restrictions in sequence construction, or security properties such as opacity.

## Core idea

In unconstrained optimization, any point is fair game. In constrained optimization, the search must remain inside a restricted region, and the best solution is often determined by how the objective interacts with the boundary and geometry of that region.

A constrained optimization problem usually has:

- an **objective** to minimize or maximize
- **decision variables** to choose
- **constraints** that define the feasible set

When constraints are active, standard gradient-based intuition must be replaced or extended by optimality conditions such as [[concepts/karush-kuhn-tucker-kkt-conditions|KKT conditions]]. In many real systems, constraints are not just side conditions; they encode the problem structure itself and can couple variables in ways that make the feasible region nontrivial.

This matters not only in classical numerical optimization, but also in symbolic and compiler-driven synthesis, where the goal is to find a configuration, schedule, layout, control policy, or sequence that satisfies explicit rules while optimizing performance.

A key pattern is that explicit constraints can make search more tractable when they reveal exploitable structure. Instead of relying only on generic heuristics, one can formulate the task as a constrained search problem and use the structure of the constraints to prune or guide the solution space.

## Why it matters

Constraints are central in many real systems:

- engineering design
- resource allocation
- control synthesis
- scheduling and planning
- inverse problems
- machine learning with regularization or safety limits
- network and hardware-aware scheduling
- compiler optimization and code generation
- biological and molecular sequence synthesis
- robotic manipulation and grasp synthesis
- quantum system design and coherent filtering
- security-preserving controller synthesis

In these settings, the optimal solution is not just the best numerical value, but the best feasible one. The feasible set may also change the algorithmic strategy: a problem that looks simple from the objective alone can become difficult once topology, timing, uncertainty, coupling constraints, or alphabet restrictions are introduced.

Constrained optimization is especially important when the learned or designed object must remain usable after deployment. In control, for example, a model is not valuable merely because it fits data; it must also admit a controller that can satisfy constraints robustly. This motivates control-oriented formulations that couple learning and feasibility directly, rather than treating model identification and controller synthesis as separate stages.

The same principle appears in sequence synthesis: a target sequence may be easy to describe, but the process of constructing it can be constrained by what symbols are available in each cycle, by parallelism requirements, or by array-level structural rules. In such cases, the optimization problem is as much about the feasible synthesis process as it is about the final output.

It also appears in dexterous grasp synthesis. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0389__bodex-scalable-and-efficient-robotic-dexterous-grasp-synthesis-using-bilevel-opt|BODex]], grasp generation is framed as a bilevel constrained optimization problem: a lower-level quadratic program enforces grasp feasibility and a higher-level gradient method improves grasp quality. This lets the system synthesize large-scale datasets of physically plausible grasps while respecting penetration and stability constraints.

A related control-and-diagnosis example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0587__collaborative-design-of-fault-diagnosis-and-fault-tolerance-control-under-nested|Collaborative design of fault diagnosis and fault tolerance control under nested signal temporal logic specifications]]. There, nested signal temporal logic specifications define temporal constraints for a nonlinear cyber-physical system, and the method co-designs fault diagnosis and fault-tolerant control so that both diagnosis performance and controller feasibility are preserved. The paper introduces fault-tolerant feasible sets, recursive feasibility for fault-tolerant control, and a quadratic-programming-based gain synthesis step, showing how explicit constraints can unify detection and control in a single optimization framework.

A newer and closely related instance is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0642__multi-agent-control-synthesis-from-global-temporal-logic-tasks-with-synchronous-|Multi-Agent Control Synthesis from Global Temporal Logic Tasks with Synchronous Satisfaction Requirements]]. That work formulates heterogeneous multi-agent motion planning as a global signal temporal logic problem with both individual and group-level constraints, including synchronous execution requirements. It introduces a synchronous robustness metric and a mixed-integer linear programming encoding that produces task-satisfied plans with high synchronicity and low control effort. This shows how constrained optimization can jointly handle temporal logic, coordination, and synchronization in multi-agent systems.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0774__constructive-safety-control|Constructive Safety Control]] adds an important control-theoretic perspective. It proposes a constructive method for safety control of nonlinear cascade systems subject to multiple state constraints, combining a unified characterization of safety and stability with reshaped feasible sets for quadratically constrained quadratic programs. The method guarantees Lipschitz virtual control laws and uses refined nonlinear small-gain synthesis to manage uncertain interconnections between recursive subsystems. In effect, it shows how safety constraints can be folded into a stepwise constructive design rather than treated as an afterthought, and it reduces to standard constructive nonlinear control when the safety constraints are removed.

The arXiv paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0807__multigain-2-0-mdp-controller-synthesis-for-multiple-mean-payoff-ltl-and-steady-s|MULTIGAIN 2.0: MDP controller synthesis for multiple mean-payoff, LTL and steady-state constraints]] extends this same theme into probabilistic controller synthesis. MULTIGAIN 2.0, built on top of [[concepts/prism|PRISM]], supports synthesis and verification for probabilistic systems with multi-dimensional long-run average reward objectives, [[concepts/steady-state-constraints]], and [[concepts/linear-temporal-logic]] properties. It also modifies the underlying linear program to avoid unbounded-memory and other unintuitive solutions, and visualizes Pareto curves in two and three dimensions to support trade-off analysis. This is a strong example of constrained optimization where the feasible set is shaped not only by numerical bounds, but by logical and long-run behavioral specifications.

The quantum control paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0829__design-of-coherent-passive-quantum-equalizers-using-robust-control-theory|Design of Coherent Passive Quantum Equalizers Using Robust Control Theory]] shows that constrained optimization also plays a central role in coherent quantum system design. It frames equalizer construction as the synthesis of an auxiliary passive quantum system that, when coupled to a quantum communication channel, mitigates environmental degradation. The equalizer is obtained through a systematic robust-control procedure in state-space form, and the design is computed using semidefinite programming. This is a clear example of feasibility-driven synthesis: the desired object is not just any filter, but a physically realizable quantum system satisfying passivity and coherence constraints while improving channel behavior.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0851__secure-by-construction-synthesis-for-control-systems|Secure-by-Construction Synthesis for Control Systems]] adds a security-oriented variant of constrained optimization. It synthesizes controllers that enforce both safety and security properties in cyber-physical systems, focusing on **opacity** as a requirement that preserves plausible deniability of secret behavior in the presence of an intruder. The method introduces **augmented control barrier functions** and computes them through an iterative sum-of-squares programming scheme, with optional user-defined cost functions. This shows that constrained optimization can also encode adversarial security constraints, not only physical or temporal ones.

A newer control example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0950__correct-by-construction-for-hybrid-systems-by-synthesizing-reset-controller|Correct-by-Construction for Hybrid Systems by Synthesizing Reset Controller]]. This paper studies **reset controller synthesis** for polynomial hybrid systems under safety, and optionally liveness, requirements. It synthesizes both an admissible initial continuous-state set for each mode and a reset map for each discrete jump so that trajectories remain safe or reach a target set while staying safe beforehand. The key methodological step is to reduce the synthesis problem to [[concepts/reach-avoid]] and/or [[concepts/differential-invariants]] generation, then encode those conditions as convex optimization problems. This is another strong example of constrained optimization as synthesis: the controller is constructed so that correctness follows by design rather than by post hoc verification.

The multicopter paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0972__safe-control-synthesis-for-multicopter-via-control-barrier-function-backstepping|Safe Control Synthesis for Multicopter via Control Barrier Function Backstepping]] adds a direct example of optimization-based safety enforcement in flight control. It proposes a safe controller for multicopters using [[concepts/control-barrier-functions]] and a backstepping construction that handles mixed-relative-degree and non-strict-feedback-form dynamics. The method designs a time-varying safe controller whose input is computed by solving a quadratic program with affine inequality constraints. Importantly, it does not rely on a cascade control architecture, and it can incorporate safety limits on angular velocity, total thrust direction, velocity, and position. This is a clear illustration of constrained optimization as a runtime safety mechanism: the nominal control problem is shaped by barrier constraints so that every control action remains within a certified feasible region.

The new paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0983__efficient-stl-control-synthesis-under-asynchronous-temporal-robustness-constrain|Efficient STL Control Synthesis under Asynchronous Temporal Robustness Constraints]] adds a particularly instructive temporal-robustness example. It studies control synthesis for systems that must remain correct under **Asynchronous Temporal Robustness (ATR)**, where individual sub-trajectories may shift in time independently. The method targets safety and **[[concepts/temporal-logic|signal temporal logic]]** specifications and seeks control inputs that satisfy the specification as long as each shift remains within a given ATR bound. Rather than enumerating all shifted sub-trajectories, the paper identifies redundancy among them and compresses the search space using **instant-shift pair sets**. This turns a potentially combinatorial feasibility problem into an optimization program over only the relevant shift interactions, and the authors prove soundness, completeness, and computational complexity bounds. The paper is a strong reminder that in constrained optimization, the real breakthrough is often a better characterization of the feasible set.

Together, these examples show that constrained optimization is not just about adding limits to an objective. The constraints often define the problem itself, and the solution method must respect that structure.

## Key techniques

Common methods for constrained optimization include:

- **Lagrange multipliers** for equality constraints
- **Karush-Kuhn-Tucker (KKT) conditions** for general nonlinear constraints
- **Sequential Quadratic Programming (SQP)** for smooth nonlinear problems
- **Active-set methods** that focus on currently binding constraints
- **Interior-point methods** that approach the feasible boundary from within
- **Penalty and barrier methods** that transform constraints into modified objectives
- **Constraint programming** for discrete or highly structured feasible spaces
- **Type inference and symbolic search** when constraints describe valid programs or layouts
- **Dynamic programming** when feasible choices compose over time or along a sequence
- **Convex reformulations** when a structured feasible set can be expressed as a tractable optimization problem
- **Bilevel optimization** when one constrained problem is nested inside another
- **Quadratic programming** when local feasibility conditions can be expressed as efficient convex subproblems
- **Mixed-integer linear programming (MILP)** when combinatorial decisions and logic constraints must be encoded exactly
- **Recursive feasibility analysis** when optimization must remain solvable over time under evolving constraints
- **Temporal logic synthesis** when constraints specify ordered behaviors over time
- **Long-run average / mean-payoff optimization** when objectives concern asymptotic reward rather than instantaneous cost
- **Steady-state constraint handling** when long-run distributions matter directly
- **Pareto-front visualization** when multiple objectives must be traded off explicitly
- **Small-gain synthesis** when coupled subsystems must be coordinated with stability guarantees
- **Feasible-set reshaping** when the raw constraint geometry must be transformed to enable recursive design
- **Lipschitz control design** when continuity of virtual controls is needed for constructive synthesis
- **Unbounded-memory elimination** when synthesis problems admit pathological solutions that must be ruled out
- **Semidefinite programming (SDP)** when matrix inequalities and physical realizability constraints can be encoded convexly
- **Robust control design** when the objective must hold under model uncertainty or environmental disturbance
- **Passive system synthesis** when the target object must obey energy or physical dissipation constraints
- **Sum-of-squares optimization** when polynomial nonnegativity and barrier-function construction must be certified computationally
- **Opacity-aware synthesis** when privacy or deniability constraints are part of the control objective
- **Control barrier function synthesis** when safety is encoded as a forward-invariant feasible set
- **Backstepping with constraints** when recursive controller design must preserve feasibility at each layer
- **ATR-aware shift reduction** when temporal uncertainty can be compressed into a smaller set of relevant shift interactions
- **Instant-shift pair sets** when redundant shifted specifications can be represented compactly

For nonsmooth or highly structured problems, the optimization may require additional theory and hybrid numerical strategies. In some cases, problem structure can be exploited directly to synthesize solutions without relying entirely on generic numerical solvers.

## Structured constrained synthesis

Constrained optimization often appears in synthesis problems where the goal is not only to find a feasible point, but to generate a policy, schedule, layout, control policy, or sequence that obeys system constraints throughout execution.

A good example is [[summaries/adaptive-photonic-switching-539e0553|Harvest]], which synthesizes reconfiguration schedules for photonic interconnects used in collective communication.

In that setting, the constraints are not merely bounds on variables. They include:

- a fixed collective communication schedule that must be respected
- reconfiguration overhead that limits how often the interconnect can change
- congestion and propagation effects that depend on the chosen topology
- hardware-specific delays that shape the feasible tradeoff space

Harvest turns this into a constrained synthesis problem: given the communication algorithm, it determines how the interconnect should evolve over time while minimizing total completion time. The paper reduces the task to a dynamic program with a topology optimization subproblem, and for Recursive Doubling AllReduce it exploits algorithmic structure to derive optimal schedules without using generic optimizers.

Another important example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0213__hexcute-a-compiler-framework-for-automating-layout-synthesis-in-gpu-programs|Hexcute]], which automates tensor layout synthesis for GPU programs. Hexcute formalizes layout synthesis as a constraint programming problem and solves it with a type-inference-based algorithm. The compiler searches over valid layouts and instruction choices while preserving explicit control over dataflow and pipelining.

In Hexcute, the constraints are tied to GPU execution structure:

- tensor layouts must match how data is parallelized across threads
- memory arrangement must support efficient access patterns
- dataflow decisions must remain compatible with pipelining strategies
- layout and instruction choices must satisfy the compiler's structural rules

This shows a broader pattern in constrained optimization: once the constraints encode the true dynamics of the system, the best solution often comes from reasoning about the constraint structure itself, not just from searching the objective landscape.

A related control-oriented case is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0246__combined-learning-of-linear-parameter-varying-models-and-robust-control-invarian|Combined Learning of Linear Parameter-Varying Models and Robust Control Invariant Sets]], which integrates model identification with constraint feasibility. Rather than learning a model first and checking control synthesis later, the method regularizes the identification objective using the size of the largest [[concepts/robust-control-invariant-sets|robust control invariant set]] for the uncertain model.

That paper illustrates a powerful constrained-optimization idea: the optimization target should sometimes include not only fit or performance, but the existence of a feasible controller. In its qLPV formulation, the learned model is shaped so that robust constraint satisfaction remains possible. The regularizer is derived via polytope geometry and represented as the optimal value of a convex quadratic program, making a difficult structural constraint into a tractable optimization term.

A newer example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0323__complex-dna-synthesis-sequences|Complex DNA Synthesis Sequences]], which studies constrained synthesis for DNA-based storage. The paper introduces a hybrid synthesis model where each cycle selects a nucleotide from a restricted subset and adds it in parallel across strands. This defines a new object, a **complex synthesis sequence**, and turns sequence construction into a constrained optimization problem over allowed symbol choices.

In that setting, the constraints are combinatorial rather than geometric:

- each synthesis cycle permits only a subset of nucleotides
- parallel additions must be consistent across strands
- known-strand synthesis requires finding an optimal allowable synthesis sequence
- a 2D array variant adds row-level synthesis constraints

The authors derive tight expressions for the maximal information rate and its asymptotic behavior, extending earlier rate definitions and deletion-ball analysis to this constrained regime. They also develop dynamic programming algorithms for both the known-strand problem and the 2D array model, showing that the feasible synthesis structure can be exploited algorithmically in a way reminiscent of the [[concepts/shortest-common-supersequence|shortest common supersequence]] problem.

BODex extends this pattern into robotics. It frames dexterous grasp synthesis as a bilevel constrained optimization problem in which the lower level solves a QP for grasp feasibility and the upper level searches for high-quality grasps. The key constraints include hand-object contact feasibility, low penetration, and simulation stability. By exploiting GPU-based QP solvers and parallel evaluation, the system can synthesize thousands of grasps efficiently, showing that even physically grounded manipulation can benefit from structure-aware constrained optimization.

The fault diagnosis and fault tolerance framework in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0587__collaborative-design-of-fault-diagnosis-and-fault-tolerance-control-under-nested|Collaborative design of fault diagnosis and fault tolerance control under nested signal temporal logic specifications]] adds an important temporal-control variant. It shows how explicit logic constraints can be converted into a hierarchical representation, how feasible sets can support detection, and how recursive feasibility can preserve a controller's ability to keep solving the optimization problem over time.

The multi-agent temporal-logic work in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0642__multi-agent-control-synthesis-from-global-temporal-logic-tasks-with-synchronous-|Multi-Agent Control Synthesis from Global Temporal Logic Tasks with Synchronous Satisfaction Requirements]] adds another important pattern: synchronization itself can be treated as an optimization objective under explicit constraints. Instead of merely asking whether each agent can satisfy a task, the formulation asks how well multiple agents can satisfy a global task together, at the same time, with minimal effort. The synchronous robustness metric and MILP encoding show how synchronization constraints can be converted into solvable optimization structure.

The safety-control paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0774__constructive-safety-control|Constructive Safety Control]] contributes a recursive constructive variant of this same idea. Its use of QCQP feasible-set reshaping, Lipschitz virtual controls, and nonlinear small-gain synthesis shows how a constrained control problem can be solved layer by layer while maintaining safety. This is a particularly clear example of feasible-set reasoning: the feasible region is not only something to check, but something to actively redesign so that the synthesis procedure remains constructive.

The MULTIGAIN 2.0 paper adds the probabilistic and multi-objective side of the same story. Its support for multi-dimensional mean-payoff objectives, steady-state constraints, and LTL properties shows that constrained optimization can also operate over long-run behavioral specifications rather than only immediate states or costs. Its linear-program modification is especially notable because it deliberately removes solution pathologies, reinforcing the idea that the formulation of the constraints is part of the optimization method itself.

The quantum equalizer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0829__design-of-coherent-passive-quantum-equalizers-using-robust-control-theory|Design of Coherent Passive Quantum Equalizers Using Robust Control Theory]] adds a physically realizable synthesis example. The equalizer must be passive, coherent, and compatible with the underlying quantum channel model, so the constraint set comes from quantum dynamics rather than from purely mathematical convenience. The semidefinite-programming synthesis algorithm shows how a matrix-inequality formulation can make a difficult physical design problem solvable.

The secure-by-construction controller paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0851__secure-by-construction-synthesis-for-control-systems|Secure-by-Construction Synthesis for Control Systems]] broadens the synthesis view further by making security properties part of the feasible set. Its use of augmented control barrier functions and iterative sum-of-squares programming shows how explicit safety and security requirements can be compiled into a computable synthesis problem. Opacity becomes a constraint to be enforced by construction, not a property to verify after the fact.

The reset-controller paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0950__correct-by-construction-for-hybrid-systems-by-synthesizing-reset-controller|Correct-by-Construction for Hybrid Systems by Synthesizing Reset Controller]] reinforces the same theme from a hybrid-systems perspective. By synthesizing reset maps and admissible initial sets through convex programming, it shows that correctness requirements can be embedded directly into the synthesis formulation. The reduction to reach-avoid and differential-invariant problems is a particularly clear instance of constraint-driven synthesis: the specification becomes a set of geometric and dynamical conditions whose satisfaction is built into the optimization problem.

The multicopter control paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0972__safe-control-synthesis-for-multicopter-via-control-barrier-function-backstepping|Safe Control Synthesis for Multicopter via Control Barrier Function Backstepping]] is especially illustrative for runtime safety. It shows how control barrier functions can be combined with backstepping to transform a complex nonlinear control problem into a sequence of constrained quadratic programs. The result is a controller that certifies safety across multiple state and actuation-related constraints while remaining computationally tractable. This is a good example of how constrained optimization can act as the execution layer of a safety-critical system, not just as an offline design tool.

The ATR paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0983__efficient-stl-control-synthesis-under-asynchronous-temporal-robustness-constrain|Efficient STL Control Synthesis under Asynchronous Temporal Robustness Constraints]] sharpens this view for timing uncertainty. It treats asynchronous time shifts as part of the constraint geometry, then compresses the resulting search space through redundancy detection and instant-shift pair sets. This is a direct example of constrained optimization becoming practical through a better representation of the feasible region.

This expands the scope of constrained optimization beyond classical continuous objectives: the task may be to optimize a feasible generation process itself, where the constraints define what sequences, schedules, layouts, controls, policies, or systems can be built and how well they perform.

## Practical interpretation

Optimization under explicit constraints often involves a tradeoff between:

- **feasibility**: staying within allowed limits
- **optimality**: improving the objective
- **computability**: solving the problem efficiently enough for practice

Different applications emphasize different parts of this tradeoff. In robust control, feasibility may mean respecting uncertainty sets and guaranteeing a nonempty invariant region; in photonic scheduling, it may mean accounting for reconfiguration delay and network topology changes; in GPU compilation, it may mean finding layouts that satisfy execution constraints while achieving high throughput; in DNA synthesis, it may mean constructing sequences only from cycle-wise allowed nucleotides while maximizing information rate; in dexterous grasp synthesis, it may mean generating grasps that are both physically valid and large-scale enough to train strong models; in fault diagnosis and fault-tolerant control, it may mean detecting faults quickly while preserving recursive feasibility under nested temporal specifications; in multi-agent control, it may mean coordinating heterogeneous agents so that a global temporal logic task is satisfied synchronously; in constructive safety control, it may mean reshaping the design problem so that safety constraints are preserved by construction; in probabilistic controller synthesis, it may mean finding policies that satisfy reward, steady-state, and temporal logic constraints without resorting to pathological unbounded-memory solutions; in coherent quantum equalization, it may mean synthesizing a passive quantum system that obeys physical realizability constraints while compensating for channel degradation; in secure-by-construction control, it may mean enforcing opacity and other security properties directly through barrier-function synthesis; in reset-controller synthesis, it may mean constructing discrete jump logic and continuous initial sets that guarantee safety or liveness for hybrid systems; in multicopter safety control, it may mean certifying flight safety through barrier-constrained quadratic programs that remain feasible as the system evolves; and in ATR-based control synthesis, it may mean accounting for asynchronous time shifts without enumerating all shifted trajectories.

In all cases, the optimization is constrained by system structure that cannot be ignored.

The source documents associated with this concept illustrate complementary modes of constrained optimization:

- worst-case search over coupled uncertainty spaces, where KKT/SQP-style analysis and active-set ideas help navigate a constrained feasible region
- schedule synthesis for photonic interconnects, where dynamic programming and structure-aware optimization produce feasible high-performance configurations
- GPU layout synthesis, where constraint programming and type inference guide the search for valid, efficient implementations
- control-oriented identification, where a robust invariant-set regularizer shapes the learned model so that constrained control remains possible
- DNA synthesis planning, where restricted symbol availability and parallel synthesis rules create a combinatorial feasibility landscape that can still be solved with dynamic programming
- dexterous grasp synthesis, where bilevel optimization and QP subproblems generate high-quality grasps at scale while satisfying physical feasibility constraints
- fault diagnosis and fault-tolerant control, where temporal-logic constraints, feasible-set reasoning, and recursive feasibility are combined in one co-design loop
- multi-agent synchronized planning, where global temporal logic and MILP encoding make coordination and simultaneity explicit optimization targets
- constructive safety control, where safety constraints are embedded recursively into the controller design through feasible-set reshaping and nonlinear small-gain synthesis
- probabilistic controller synthesis with MULTIGAIN 2.0, where mean-payoff, steady-state, and LTL constraints are solved in a single multi-objective framework and visualized through Pareto curves
- coherent passive quantum equalization, where semidefinite-programming-based robust control synthesizes a physically realizable quantum filter under passivity and coherence constraints
- secure-by-construction control synthesis, where opacity-aware barrier functions turn security requirements into optimization constraints
- reset-controller synthesis for hybrid systems, where convex optimization is used to synthesize reset maps and safe initial sets directly from reach-avoid or invariant conditions
- multicopter safe control synthesis, where control-barrier-function backstepping turns flight safety requirements into affine-constraint QPs
- ATR-aware STL control synthesis, where instant-shift pair sets compactly encode relevant time-shift interactions

## Related concepts

- [[concepts/worst-case-search]]
- [[concepts/karush-kuhn-tucker-kkt-conditions]]
- [[concepts/sequential-quadratic-programming]]
- [[concepts/active-set-methods]]
- [[concepts/monte-carlo-sampling]]
- [[concepts/robust-control]]
- [[concepts/robust-control-invariant-sets]]
- [[concepts/control-oriented-learning]]
- [[concepts/model-based-control]]
- [[concepts/dynamic-programming]]
- [[concepts/topology-optimization]]
- [[concepts/collective-communication]]
- [[concepts/photonic-interconnects]]
- [[concepts/constraint-programming]]
- [[concepts/type-inference]]
- [[concepts/gpu-programming]]
- [[concepts/layout-synthesis]]
- [[concepts/compiler-heuristics]]
- [[concepts/linear-parameter-varying-models]]
- [[concepts/convex-optimization-for-control]]
- [[concepts/polytope-geometry]]
- [[concepts/dna-storage]]
- [[concepts/sequence-synthesis]]
- [[concepts/combinatorial-optimization]]
- [[concepts/shortest-common-supersequence]]
- [[concepts/bilevel-optimization]]
- [[concepts/quadratic-programming]]
- [[concepts/mixed-integer-linear-programming]]
- [[concepts/robotic-dexterous-grasping]]
- [[concepts/dataset-synthesis]]
- [[concepts/signal-temporal-logic]]
- [[concepts/fault-diagnosis]]
- [[concepts/fault-tolerant-control]]
- [[concepts/recursive-feasibility]]
- [[concepts/feasible-set-reasoning]]
- [[concepts/multi-agent-control]]
- [[concepts/synchronous-robustness]]
- [[concepts/global-temporal-logic]]
- [[concepts/safety-control]]
- [[concepts/small-gain-synthesis]]
- [[concepts/constructive-control]]
- [[concepts/nonlinear-control]]
- [[concepts/markov-decision-processes]]
- [[concepts/prism]]
- [[concepts/mean-payoff]]
- [[concepts/steady-state-constraints]]
- [[concepts/linear-temporal-logic]]
- [[concepts/pareto-optimization]]
- [[concepts/probabilistic-systems]]
- [[concepts/controller-synthesis]]
- [[concepts/semidefinite-programming]]
- [[concepts/passive-systems]]
- [[concepts/quantum-control]]
- [[concepts/coherent-control]]
- [[concepts/control-barrier-functions]]
- [[concepts/opacity]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/secure-by-construction]]
- [[concepts/reach-avoid]]
- [[concepts/differential-invariants]]
- [[concepts/hybrid-systems]]
- [[concepts/reset-controller-synthesis]]
- [[concepts/asynchronous-temporal-robustness]]
- [[concepts/temporal-logic]]
- [[concepts/instant-shift-pair-sets]]

## Related Documents

- [[summaries/adaptive-photonic-switching-539e0553]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0213__hexcute-a-compiler-framework-for-automating-layout-synthesis-in-gpu-programs]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0246__combined-learning-of-linear-parameter-varying-models-and-robust-control-invarian]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0323__complex-dna-synthesis-sequences]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0389__bodex-scalable-and-efficient-robotic-dexterous-grasp-synthesis-using-bilevel-opt]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0587__collaborative-design-of-fault-diagnosis-and-fault-tolerance-control-under-nested]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0642__multi-agent-control-synthesis-from-global-temporal-logic-tasks-with-synchronous-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0774__constructive-safety-control]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0807__multigain-2-0-mdp-controller-synthesis-for-multiple-mean-payoff-ltl-and-steady-s]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0829__design-of-coherent-passive-quantum-equalizers-using-robust-control-theory]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0851__secure-by-construction-synthesis-for-control-systems]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0950__correct-by-construction-for-hybrid-systems-by-synthesizing-reset-controller]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0972__safe-control-synthesis-for-multicopter-via-control-barrier-function-backstepping]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0983__efficient-stl-control-synthesis-under-asynchronous-temporal-robustness-constrain]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0290__efficient-solution-and-learning-of-robust-factored-mdps]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0301__satisficing-and-optimal-generalised-planning-via-goal-regression-extended-versio]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0356__combining-large-language-models-and-gradient-free-optimization-for-automatic-con]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0400__e-boost-boosted-e-graph-extraction-with-adaptive-heuristics-and-exact-solving]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0873__subgraph-extraction-based-feedback-guided-iterative-scheduling-for-hls]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0895__automating-the-design-of-multigrid-methods-with-evolutionary-program-synthesis]]
