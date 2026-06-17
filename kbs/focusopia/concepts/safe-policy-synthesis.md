---
sources: [summaries/polyhedral-lyapunov-mdps-71c849c9.md]
brief: Synthesizing controllers that achieve tasks while provably staying safe
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/penalty-methods-2248
---

# Safe Policy Synthesis

Safe policy synthesis is the process of constructing a policy, controller, or decision procedure that achieves a task objective while respecting safety, robustness, convergence, or specification constraints under uncertainty. It appears in control, decision-making, scientific computation, and program synthesis settings where behavior must remain reliable even when the model is incomplete, noisy, interval-valued, coupled to a physical environment, learned from data, or derived from natural language.

## Core idea

A safe policy synthesis method searches for behavior that steers a system toward a desired target while preserving guarantees such as:

- convergence to a target set
- invariance of a safe region
- robustness to transition ambiguity or model mismatch
- bounded or acceptable performance under uncertainty
- limits on physical contact forces or other safety-critical quantities
- avoidance of out-of-distribution behavior when the controller is learned from data
- consistency between informal intent and formal specifications
- reusability of synthesized code or policies across many instances
- computational tractability when the underlying dynamics admit exploitable structure
- feasibility under state-dependent action constraints
- finite-time convergence into a safe region
- predictable execution through deterministic synthesized programs
- safe optimization of outputs, such as selecting the smallest admissible safe value
- real-time feasibility through sound approximation of otherwise intractable dynamics
- construction of invariant funnels around nominal trajectories for nonlinear systems

This makes the concept especially relevant to [[concepts/decision-making-under-uncertainty]], [[concepts/interval-mdps]], [[concepts/stability-analysis]], [[concepts/safe-control]], [[concepts/control-barrier-functions]], [[concepts/autoformalization]], [[concepts/program-synthesis]], [[concepts/llm-planning]], [[concepts/tensor-decomposition]], [[concepts/sum-of-squares-optimization]], [[concepts/formal-methods]], [[concepts/sound-approximation]], and [[concepts/numerical-optimal-control]].

## How safe policy synthesis is realized

Across the documents in this topic, safe policy synthesis appears in several closely related forms.

### 1. Decision-theoretic synthesis under model uncertainty

The linked paper [[summaries/polyhedral-lyapunov-mdps-71c849c9]] presents a control-theoretic approach to safe policy synthesis for multi-objective interval Markov decision processes. Its main contribution is to use [[concepts/lyapunov-functions|polyhedral Lyapunov functions]] to guide value iteration under interval uncertainty.

Key aspects from that paper:

- **Interval uncertainty in the model**: transition probabilities are not fixed, so the policy must remain valid across a range of possible dynamics.
- **Switched affine reformulation**: value iteration is rewritten as a switched affine system with interval uncertainties.
- **Invariant attraction set**: the method constructs a region that helps guarantee convergence toward a target set.
- **Direct policy selection**: instead of computing full Pareto curves, the method directly finds a policy that brings objectives into a desired range.
- **Case-study validation**: the approach is demonstrated on a recycling robot and an electric vehicle battery.

### 2. Control synthesis for safe physical interaction

The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]] extends the safe-synthesis idea into physical control. It introduces a feedback controller for a soft manipulator that formally satisfies a safety specification with respect to environmental contact.

Key aspects from that paper:

- **Force safety from contact modeling**: a bound on applied force is translated into a safe set of robot tip positions using predicted environmental deformation.
- **Quadratic-program supervision**: a nominal feedback controller is modified by a QP with [[concepts/control-barrier-functions]] constraints.
- **Formal safety guarantee**: the resulting closed-loop system is designed to keep the robot tip inside the safe set.
- **Hardware validation**: experiments on a multi-segment soft pneumatic robot show a positive safety margin.
- **Logic-style specification**: the work frames safety as a verifiable specification over pose and contact force rather than only as empirical caution.

### 3. Data-driven conservative safety filtering

The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0373__learning-conservative-neural-control-barrier-functions-from-offline-data]] adds a learning-based approach to safe control. It proposes training neural control barrier functions from offline datasets and using them as safety filters in quadratic programs.

Key aspects from that paper:

- **Offline learning of barrier functions**: safety constraints are learned from data rather than synthesized purely by construction.
- **Conservative behavior near uncertainty**: the method discourages the system from entering out-of-distribution regions where learned barriers may be less reliable.
- **Inspired by [[concepts/Conservative Q-learning]]**: the training objective borrows the offline conservatism idea from reinforcement learning.
- **Conservative Control Barrier Functions (CCBFs)**: the learned output functions are explicitly designed to be cautious.
- **Safety-performance tradeoff**: experiments show better safety with minimal impact on task performance.

This expands safe policy synthesis from classical model-based control and decision processes into data-driven safety filtering, where the synthesized object is not only a policy but also a learned constraint system.

### 4. Autoformalized control and reasoning for PDE systems

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0472__pde-controller-llms-for-autoformalization-and-reasoning-of-pdes]] extends the safe-synthesis pattern into large-language-model-assisted scientific control. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0472__pde-controller-llms-for-autoformalization-and-reasoning-of-pdes|PDE-Controller]] uses LLMs to transform informal instructions into formal PDE control specifications and then carry out reasoning and planning steps to improve control utility.

Key aspects from that paper:

- **Autoformalization of intent**: natural-language instructions are converted into formal control specifications.
- **Reasoning-guided control**: the system uses math-reasoning models to plan and refine control actions.
- **Large synthetic training set**: the framework includes both human-written examples and 2 million synthetic samples.
- **Evaluation for utility gain**: new metrics assess whether the controller improves PDE outcomes under formal constraints.
- **Strong empirical gains**: the approach outperforms prompting of leading open-source and GPT models, with up to a 62% improvement in utility gain for PDE control.

In this setting, safe synthesis is not only about preserving a safe set; it also includes preserving the semantic meaning of a user’s instruction while translating it into a formal controller that can be executed on a PDE system. That makes [[concepts/autoformalization]] and [[concepts/program-synthesis]] central to the broader notion of safety.

### 5. Code-driven planning as reusable policy synthesis in grid worlds

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0494__code-driven-planning-in-grid-worlds-with-large-language-models]] broadens safe policy synthesis into grid-world reasoning with large language models. It introduces an iterative programmatic planning (IPP) framework that asks an LLM to synthesize **executable code policies** for grid-based tasks rather than producing a one-off action sequence.

Key aspects from that paper:

- **Code as policy**: the LLM outputs executable programs that map environment states to actions.
- **Iterative refinement**: generated code is updated using performance feedback from tasks.
- **Prompting strategies**: the system combines direct code generation, pseudocode-conditioned refinement, and curriculum-based prompting.
- **Strong benchmark gains**: IPP outperforms direct code generation across most evaluated models and sets a new state of the art on GRASP.
- **Reusable synthesis**: although initial code generation is more expensive than direct solution elicitation, the synthesized program can be reused across many instances, reducing amortized cost substantially.

This paper is relevant because it treats synthesis itself as the output of the policy-building process. The synthesized artifact is not merely a response, but a reusable executable controller. In that sense, it connects safe policy synthesis with [[concepts/program-synthesis]], [[concepts/llm-planning]], and [[concepts/interpretable-policies]].

### 6. Tensor-structured synthesis for correct-by-design control

The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0538__unraveling-tensor-structures-in-correct-by-design-controller-synthesis]] adds a complementary perspective: safe policy synthesis can also become tractable by exploiting latent structure in the value function. The authors study correct-by-design controller synthesis for discrete-time stochastic systems with [[concepts/formal-verification|formal safety guarantees]] under syntactically co-safe linear temporal logic (scLTL) specifications.

Key aspects from that paper:

- **Abstraction to finite-state MDPs**: as in other formal synthesis settings, the stochastic control problem is abstracted into a Markov Decision Process.
- **Curse of dimensionality**: dynamic programming over the resulting state space becomes expensive in both time and memory.
- **Decoupled dynamics**: the method leverages system structure to separate parts of the dynamics.
- **Canonical Polyadic Decomposition (CPD)**: value functions are represented in tensor form.
- **Recovered tree structure**: dynamic programming operations reveal a tree structure within the CPD representation.
- **Efficiency gains with guarantees**: the approach preserves provable probabilistic safety guarantees while significantly reducing computational burden.

This result is important because it shows that safe policy synthesis is not only about choosing a valid controller, but also about finding representations that make the synthesis problem scalable. It connects formal control with [[concepts/tensor-decomposition]], [[concepts/dynamic-programming]], and [[concepts/compositional-reasoning]].

### 7. Data-driven robust contracting control under intermittent sensing

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]] shows another important safe-synthesis pattern: use reliable data when available, then synthesize a controller that keeps the system safely contracted when sensing degrades.

Key aspects from that paper:

- **Two sensing regimes**: the system alternates between high-quality and low-quality sensor data.
- **Robust identification from informative data**: in the high-quality regime, the method identifies the system robustly using the data informativity framework.
- **Online robust contracting control**: in low-quality regimes, it synthesizes a controller by solving a [[concepts/sum-of-squares-optimization|sum-of-squares]] program.
- **Trajectory deviation limiting**: the contracting controller is designed to bound deviation until high-quality data returns.
- **Motivating applications**: the method targets scenarios such as GPS loss in autonomous vehicles or occlusion in vision systems.
- **UAV case study**: a planar unmanned aerial vehicle under unknown wind demonstrates verifiably tight control of trajectory deviation.

This paper is especially relevant to safe policy synthesis because it combines data-driven identification, formal robustness, and contraction-based stabilization. Rather than treating safety only as avoidance of a forbidden set, it treats safety as maintaining bounded deviation during periods of degraded observability. That links the concept to [[concepts/data-driven-control]], [[concepts/robust-control]], [[concepts/contractive-systems]], [[concepts/intermittent-sensing]], and [[concepts/formal-guarantees]].

### 8. Solvability of approximate reach-avoid games

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0604__solvability-of-approximate-reach-avoid-games]] adds an important proof-theoretic layer to safe policy synthesis. It studies the solvability of an approximate reach-avoid game used in a companion synthesis method for cyber-physical systems, where the goal is to synthesize robustly correct and near-optimal controllers with reach-avoid guarantees.

Key aspects from that paper:

- **Parametric hybrid automaton setting**: the synthesis problem is posed for a hybrid model that captures uncertain cyber-physical dynamics.
- **Weighted discretized game**: the online controller synthesis method reduces to solving a weighted, discretized game.
- **Scope-adaptive discrete dynamic programming**: the game is solved by a dynamic programming procedure that adapts over the state-space scope.
- **Discrete Hamilton-Jacobi-Bellman induction**: the main proof proceeds by induction over stages of a discrete HJB system.
- **Game solvability theorem**: the paper establishes when the approximate game admits a solution.
- **Necessary and sufficient conditions**: it characterizes exactly when the synthesis algorithm is applicable.

This strengthens the broader safe-synthesis picture by showing that synthesis is not only an algorithmic problem but also a question of formal applicability. In particular, it clarifies when reach-avoid specifications can be turned into computable policies and when the underlying discretized game is solvable. That makes it closely related to [[concepts/reach-avoid-planning]], [[concepts/dynamic-programming]], [[concepts/hybrid-systems]], and [[concepts/formal-verification]].

### 9. Safety index synthesis with state-dependent control spaces

The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0615__safety-index-synthesis-with-state-dependent-control-space]] introduces **Safety Index Synthesis (SIS)**, a method for synthesizing feasible safety indices when the admissible control space depends on the state.

Key aspects from that paper:

- **State-dependent action availability**: the control set varies across the state space, making feasibility harder to guarantee everywhere.
- **Infinite constraint structure**: ensuring safe behavior across all states leads to an infinite family of constraints.
- **Positivstellensatz reformulation**: the paper converts SIS into a nonlinear programming problem using algebraic certificates.
- **Provable safety guarantees**: the resulting solutions yield safe control laws with formal guarantees.
- **Forward invariance**: user-defined safe regions are shown to remain invariant under the synthesized controller.
- **Finite-time convergence**: the method guarantees convergence into the safe region within finite time.

This paper sharpens the meaning of safe policy synthesis by emphasizing feasibility under state-dependent control constraints. Instead of assuming a fixed set of admissible actions, SIS synthesizes a safety index that can certify both feasibility and convergence. It connects directly to [[concepts/formal-methods]], [[concepts/constrained-optimization]], [[concepts/safe-control]], and [[concepts/symbolic-reasoning]].

### 10. Functional synthesis for predictable and performant reactive control

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0736__predictable-and-performant-reactive-synthesis-modulo-theories-via-functional-syn]] extends safe synthesis into temporal-logic controller generation over rich theories. It presents a full static synthesis procedure for **LTL modulo theories (LTLt)** by combining Boolean abstraction with functional synthesis.

Key aspects from that paper:

- **Reactive synthesis modulo theories**: the environment and system variables are interpreted over a background theory rather than only propositional values.
- **Boolean abstraction**: the LTLt specification is abstracted into an equi-realizable propositional LTL problem.
- **Functional synthesis reconstruction**: the abstract Boolean controller is turned back into a concrete static controller over the original theory.
- **Deterministic executable output**: the result is a deterministic program rather than an online strategy object.
- **Response optimization**: the controller can be synthesized to prefer outputs such as the smallest safe value.
- **Predictable and efficient execution**: the paper frames the approach as a practical route to reliable, static, and efficient synthesis.

This paper broadens safe policy synthesis beyond classical control and planning. The safety property is encoded as a temporal specification, and synthesis returns a deterministic controller that is correct by construction while also being executable in a predictable way. It connects safe synthesis to [[concepts/program-synthesis]], [[concepts/formal-verification]], [[concepts/symbolic-reasoning]], and [[concepts/abstraction]].

### 11. Real-time safe control of neural network dynamic models with sound approximation

The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0791__real-time-safe-control-of-neural-network-dynamic-models-with-sound-approximation]] brings safe policy synthesis into the setting of neural dynamic models. It proposes **BOND** (Bernstein Over-approximated Neural Dynamics), a method for real-time safe control of neural network dynamic models using sound approximation.

Key aspects from that paper:

- **Sound over-approximation of neural dynamics**: the method replaces exact nonlinear dynamics with a conservative approximation that is safe to optimize over.
- **Bernstein polynomial relaxation**: ReLU activations are over-approximated using Bernstein polynomials, producing a bounded relaxed model.
- **Worst-case safety index**: the offline stage identifies the most unsafe approximated state and uses it to synthesize a conservative safety index.
- **Taylor-based online control**: the nonlinear worst-case safety constraint is linearized online with a first-order Taylor approximation and an L2-bounded remainder term.
- **Persistent feasibility**: the safety index is designed to preserve feasibility during online optimization.
- **Large speedup**: experiments report that the approach is 10–100× faster than a mixed-integer programming baseline while still guaranteeing safety.

This paper is important because it shows how safe policy synthesis can be made practical for neural network dynamic models, where exact optimization is often too slow for real-time use. Instead of solving the exact problem directly, the method builds a formally justified approximation that preserves safety while enabling fast computation. That makes it strongly related to [[concepts/sound-approximation]], [[concepts/neural-network-dynamics]], [[concepts/real-time-optimization]], and [[concepts/safe-control]].

### 12. Optimization-based constrained funnel synthesis for nonlinear systems

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__1000__optimization-based-constrained-funnel-synthesis-for-systems-with-lipschitz-nonli]] adds a trajectory-centered control perspective to safe policy synthesis. It presents an optimization-based method for synthesizing **controlled invariant funnels** around a nominal trajectory for systems with **locally Lipschitz nonlinearities** and bounded disturbances.

Key aspects from that paper:

- **Funnel synthesis around a nominal trajectory**: the method computes invariant sets and feedback gains that stabilize trajectories in a neighborhood of a reference path.
- **DLMI formulation**: the problem is posed as a differential linear matrix inequality whose solution satisfies a Lyapunov condition.
- **Invariance and attractivity**: the Lyapunov condition guarantees that states remain within the funnel while being attracted toward the nominal trajectory.
- **Balanced funnel design**: the optimization trades off maximizing the initial funnel size against minimizing the attractive funnel size to attenuate disturbances.
- **Multiple shooting to SDP**: a numerical optimal control approach converts the constrained synthesis problem into a finite-dimensional semidefinite program.
- **Less restrictive assumptions**: unlike related work, the framework does not require piecewise linear system matrices or pre-parameterized funnel shapes.
- **Practical feasibility**: the paper demonstrates the method on a numerical example.

This paper is a strong fit for safe policy synthesis because it synthesizes feedback not only to satisfy a safety region, but to do so in a way that is trajectory-aware, disturbance-aware, and optimization-driven. It connects the concept to [[concepts/controlled-invariant-sets]], [[concepts/lyapunov-functions]], [[concepts/differential-linear-matrix-inequalities]], [[concepts/semidefinite-programming]], and [[concepts/numerical-optimal-control]].

## Why it matters

Safe policy synthesis is useful when a system must be both effective and dependable. In contrast to methods that optimize performance alone, it explicitly includes guarantees about what the policy will not do, or what region it will remain within. That makes it important for safety-critical applications, robust control, scientific computation, and decision-making under ambiguity.

The source papers show that the same conceptual pattern can span very different domains:

- in [[concepts/interval-mdps]], safety means preserving convergence and feasibility under model uncertainty;
- in soft robotics, safety means preventing excessive contact forces while still allowing autonomous interaction;
- in offline learned control, safety means combining task execution with conservatism toward uncertain or out-of-distribution states;
- in PDE control, safety and usefulness depend on converting informal user intent into formal specifications that can be reasoned about and executed correctly;
- in grid-world planning, safety-like reliability comes from synthesizing reusable code policies and improving them through iterative feedback;
- in tensor-structured controller synthesis, safety is maintained while exploiting latent factorization structure to make dynamic programming scalable;
- in data-driven contraction-based control, safety means keeping trajectories tightly bounded even when sensing quality temporarily deteriorates;
- in approximate reach-avoid games, safety synthesis depends on identifying exactly when a discretized game is solvable and when the controller construction is valid;
- in state-dependent control spaces, safety requires certifying feasibility and convergence when not every action is available at every state;
- in LTLt synthesis, safety and temporal correctness are preserved by abstracting a theory-rich specification into a solvable Boolean form and then reconstructing a deterministic controller;
- in neural dynamic models, safety can be preserved through conservative approximation so that real-time optimization remains feasible;
- in funnel synthesis, safety is expressed as a tube of invariance and attractivity around a nominal trajectory, computed through semidefinite optimization.

In all of these cases, the policy or controller is not chosen for reward or task success alone, but synthesized to satisfy a formal constraint set.

## Related concepts

- [[concepts/interval-mdps]]
- [[concepts/decision-making-under-uncertainty]]
- [[concepts/lyapunov-functions]]
- [[concepts/stability-analysis]]
- [[concepts/dynamic-programming]]
- [[concepts/robust-control]]
- [[concepts/constrained-optimization]]
- [[concepts/safe-control]]
- [[concepts/control-barrier-functions]]
- [[concepts/formal-verification]]
- [[concepts/reach-avoid-planning]]
- [[concepts/hybrid-systems]]
- [[concepts/soft-robotics]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/distribution-shift]]
- [[concepts/learned-abstractions]]
- [[concepts/autoformalization]]
- [[concepts/program-synthesis]]
- [[concepts/scientific-reasoning]]
- [[concepts/pde-control]]
- [[concepts/llm-planning]]
- [[concepts/interpretable-policies]]
- [[concepts/tensor-decomposition]]
- [[concepts/compositional-reasoning]]
- [[concepts/data-driven-control]]
- [[concepts/contractive-systems]]
- [[concepts/intermittent-sensing]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/formal-methods]]
- [[concepts/symbolic-reasoning]]
- [[concepts/finite-time-convergence]]
- [[concepts/state-dependent-control]]
- [[concepts/abstraction]]
- [[concepts/temporal-logic]]
- [[concepts/neural-network-dynamics]]
- [[concepts/sound-approximation]]
- [[concepts/real-time-optimization]]
- [[concepts/controlled-invariant-sets]]
- [[concepts/differential-linear-matrix-inequalities]]
- [[concepts/numerical-optimal-control]]
- [[concepts/semidefinite-programming]]

## Related summaries

- [[summaries/polyhedral-lyapunov-mdps-71c849c9]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0373__learning-conservative-neural-control-barrier-functions-from-offline-data]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0472__pde-controller-llms-for-autoformalization-and-reasoning-of-pdes]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0494__code-driven-planning-in-grid-worlds-with-large-language-models]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0538__unraveling-tensor-structures-in-correct-by-design-controller-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0604__solvability-of-approximate-reach-avoid-games]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0615__safety-index-synthesis-with-state-dependent-control-space]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0736__predictable-and-performant-reactive-synthesis-modulo-theories-via-functional-syn]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0791__real-time-safe-control-of-neural-network-dynamic-models-with-sound-approximation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__1000__optimization-based-constrained-funnel-synthesis-for-systems-with-lipschitz-nonli]]

## Scope note

This concept is broader than any single source paper. The interval-MDP paper is a concrete example of safe policy synthesis in decision-making under uncertainty, the soft-robotics paper shows the same principle in closed-loop physical control, the offline-data paper extends it to learned conservative safety filters, PDE-Controller shows that safe synthesis can also include autoformalizing human intent into executable scientific control, code-driven planning in grid worlds shows that LLM-generated programs can serve as reusable synthesized policies, tensor-structured controller synthesis shows that structure in the value function can make correct-by-design methods substantially more efficient, the sum-of-squares controller synthesis paper shows that contraction-based safety can be maintained under intermittent sensing by combining robust identification with online SOS synthesis, the approximate reach-avoid games paper shows that formal solvability conditions are part of the synthesis story as well, the safety index synthesis paper shows how state-dependent control availability can be handled by algebraic certification and nonlinear programming, the LTLt functional synthesis paper shows that deterministic, predictable controllers can also be synthesized from temporal specifications over theories, the neural dynamic model paper shows that sound approximation can make real-time safety synthesis tractable for neural systems, and the funnel synthesis paper shows that controlled invariant tubes around nominal trajectories can be computed by optimization-based semidefinite methods under Lipschitz nonlinear dynamics. Together they illustrate that safe synthesis can mean either selecting a policy that is robust to unknown dynamics or supervising a controller so that behavior remains within a formally defined safety set while still serving the intended task.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0351__distributionally-robust-lmi-synthesis-for-lti-systems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0637__soft-constrained-output-feedback-guaranteed-cost-equilibria-in-infinite-horizon-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0714__ctl-verification-and-synthesis-using-existential-horn-clauses]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0934__control-based-planning-over-probability-mass-function-measurements-via-robust-li]]