---
sources: [summaries/sinkhorn-system-level-synthesis-e383a2b8.md, summaries/lmi-net-projection-layers-e33a0ffb.md, summaries/counting-ltl-synthesis-67655544.md, summaries/koopman-bilinear-control-030ddaf9.md]
brief: A CLF certifies that a controller can stabilize a system while satisfying constraints.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/penalty-methods-2248
---

# Control Lyapunov Functions

## Overview
A **Control Lyapunov Function (CLF)** is a function used in control theory to certify that a controlled dynamical system can be driven toward a desired stable state. It generalizes the idea of a Lyapunov function by allowing the controller to influence the decrease condition, making CLFs a core tool for **controller synthesis**, stability analysis, and formal safety-oriented design.

In simple terms, a CLF is a mathematical certificate that there exists some control input policy that can make the system’s energy-like measure decrease over time.

## Why CLFs matter
CLFs are important because they connect:
- **stability guarantees**
- **feedback controller design**
- **optimization-based control synthesis**
- **formal certificates for nonlinear and lifted systems**
- **constraint-enforced learning methods**
- **mesh-based certificate synthesis**
- **distributionally robust control under uncertainty**
- **feasibility analysis for controller synthesis problems**

They are widely used when one wants not just to simulate a system, but to prove that a controller can stabilize it.

## Core idea
For a state \(x\), a CLF \(V(x)\) is typically a positive function that decreases along system trajectories under an appropriate control input. The decrease condition is what makes the system stabilizable.

A controller can then be designed by searching for inputs that satisfy the CLF decrease condition, often leading to optimization problems or feedback laws.

This makes CLFs a bridge between dynamical systems theory and automated control synthesis, and in some settings they act like a compact **formal control abstraction** for stabilizability.

## Quadratic CLFs
A common and attractive special case is the **quadratic CLF**, where the certificate has the form of a quadratic function. Quadratic CLFs are popular because they are:
- simple to represent
- computationally convenient
- closely tied to linear systems and quadratic optimization

However, the source documents show that this simplicity can also be a major limitation in more expressive lifted or constrained representations.

In particular, the paper on Koopman-operator-based bilinear systems shows that quadratic CLFs can be highly restrictive there: under mild conditions, the existence of a quadratic CLF implies stabilizability by a **constant input**, which is a strong limitation. That result also gives an exact **QCQP** characterization of valid quadratic CLFs, notes that the feasibility problem is **NP-hard**, and proposes a semidefinite relaxation as a sufficient test.

## CPA Lyapunov functions and meshed certificate synthesis
Another important certificate family is the **continuous piecewise affine (CPA) Lyapunov function**, which uses a mesh over the region of interest and enforces Lyapunov constraints at mesh vertices. This turns certificate synthesis into a linear program over the mesh.

The related paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0284__adaptive-meshing-for-cpa-lyapunov-function-synthesis]] studies how to make this process more efficient. Its key message is that **finer meshes enlarge the class of candidate certificates but increase computational cost**, especially in higher-dimensional systems.

The paper explores three strategies:
- **adaptive meshing**
- **model-informed meshing**
- a **hybrid** of the two

This is relevant to CLFs because it shows that certificate synthesis is not only about the function class, but also about how the search space is discretized. In other words, the quality of the mesh can determine whether a practical stability certificate can be found at all.

## CLFs under uncertainty and robust synthesis
CLFs also appear in **distributionally robust** settings, where the system dynamics contain unknown parameters and the control law must remain safe and stabilizing under uncertainty. In that case, finite samples can be used to construct robust versions of CLF constraints alongside **control barrier function (CBF)** constraints.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0889__feasibility-analysis-and-regularity-characterization-of-distributionally-robust-]] studies this setting and shows that the resulting controller synthesis problem can be formulated as a convex **second-order cone program (SOCP)**. It contributes:
- **one necessary condition** for feasibility
- **two sufficient conditions** for feasibility
- a characterization of the **computational complexity** of those checks
- an analysis of the **regularity** of the resulting control law

A key practical point is that these feasibility tests can be much faster than solving the full SOCP directly. This makes CLF-based synthesis more usable as a pre-check or screening step when designing controllers under uncertainty.

## CLFs, LMIs, and certificate synthesis
Many control-certification problems can be expressed through **linear matrix inequalities** or semidefinite constraints. This is especially true for linear and convexified formulations of stability, robustness, and invariant-set synthesis.

The LMI-Net result [[summaries/lmi-net-projection-layers-e33a0ffb]] shows one path for embedding such constraints directly into learning systems:
- lift the constrained set into an affine equality plus the **positive semidefinite cone**
- solve the projection using **Douglas-Rachford splitting**
- differentiate through the projection via **implicit differentiation**

This matters for CLF-related workflows because it suggests a practical way to learn controllers or certificates while preserving feasibility by design, including under distribution shift.

In that sense, CLFs sit close to a broader family of **formal certificates** that includes LMI-based invariance and robustness conditions.

## Relation to control synthesis
CLFs are not just theoretical objects. They are often used to build controllers by solving for inputs that make the certificate decrease. This makes them a bridge between:
- dynamical systems theory
- optimization
- automated controller design
- constrained learning
- mesh-based search over certificate classes
- robust feasibility screening

When CLFs are encoded through LMI or SOCP conditions, they can sometimes be integrated into differentiable architectures or efficient pre-check pipelines, connecting classical control synthesis with modern machine learning and optimization workflows.

CPA Lyapunov synthesis extends this perspective by showing that the geometry of the discretization itself matters. Adaptive or model-aware meshing can reduce solver burden while retaining enough expressiveness to synthesize a useful certificate.

## Regularity and implementability
Beyond existence, CLF-based control laws must be usable in practice. The distributionally robust controller paper highlights that regularity matters: even when a control law is feasible, its smoothness or continuity can affect closed-loop behavior, numerical stability, and implementation quality.

This complements the feasibility viewpoint by asking not only whether a controller exists, but also whether the resulting feedback law is well behaved.

## Limitations
Despite their power, CLFs can be difficult to find or too restrictive depending on the system class.

Common limitations include:
- high computational cost for verification or synthesis
- dependence on restrictive function classes such as quadratics
- brittleness in high-dimensional or nonlinear lifted models
- NP-hard feasibility questions in exact formulations
- feasibility loss when certificates are only softly enforced during learning
- sensitivity to mesh resolution in CPA-based synthesis
- additional complexity under distributional uncertainty

These issues are especially relevant in Koopman-lifted bilinear systems, in learned control pipelines that must preserve matrix inequality constraints exactly, in distributionally robust safe-control problems, and in CPA formulations where naïve uniform refinement can become computationally expensive.

## Related concepts
- [[Bilinear systems]]
- [[Koopman operator]]
- [[Semidefinite relaxation]]
- [[concepts/convex-optimization]]
- [[High-dimensional control]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[differentiable optimization]]
- [[concepts/constrained-learning]]
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/adaptive-meshing]]
- [[concepts/continuous-piecewise-affine-functions]]
- [[Lyapunov stability]]
- [[concepts/control-barrier-functions]]
- [[concepts/distributionally-robust-optimization]]
- [[feasibility analysis]]
- [[regularity analysis]]
- [[summaries/koopman-bilinear-control-030ddaf9]]
- [[summaries/lmi-net-projection-layers-e33a0ffb]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0284__adaptive-meshing-for-cpa-lyapunov-function-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0889__feasibility-analysis-and-regularity-characterization-of-distributionally-robust-]]

## Takeaway
A Control Lyapunov Function is a stability certificate for controlled systems, but the source documents show that its practical value depends strongly on the certificate class and formulation: quadratic CLFs can be highly restrictive in Koopman-based bilinear settings, LMI-based differentiable layers like LMI-Net can preserve feasibility in learned control systems, CPA Lyapunov synthesis shows that adaptive meshing can make certificate construction more scalable and expressive, and distributionally robust CLF/CBF synthesis can be turned into a tractable SOCP with explicit feasibility checks and regularity guarantees.

See also: [[summaries/counting-ltl-synthesis-67655544]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0141__synthesizing-interpretable-control-policies-through-large-language-model-guided-]]

See also: [[summaries/sinkhorn-system-level-synthesis-e383a2b8]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0515__advancing-frontiers-of-path-integral-theory-for-stochastic-optimal-control]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0526__computationally-efficient-state-and-model-estimation-via-interval-observers-for-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0779__reach-avoid-control-synthesis-for-a-quadrotor-uav-with-formal-safety-guarantees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0834__cafe-mpc-a-cascaded-fidelity-model-predictive-control-framework-with-tuning-free]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10:control-lyapunov-functions.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10)

# Control Lyapunov Functions

A **Control Lyapunov Function (CLF)** is a mathematical certificate used in control theory to show that a dynamical system can be stabilized by an appropriate feedback controller. It extends the classical Lyapunov idea by including control inputs: instead of only proving that the system naturally decreases toward an equilibrium, a CLF shows that there exists an admissible control action that makes an energy-like measure decrease over time.

## Core idea

For a system with state \(x\) and control input \(u\), a CLF is a scalar function \(V(x)\) such that:

- \(V(x)\) is positive away from the desired equilibrium,
- \(V(x)\) can be made to decrease along system trajectories under some admissible control law,
- the resulting decrease condition implies stability, often asymptotic stability, of the target state.

In practice, a CLF is used to synthesize a stabilizing controller by solving a constrained optimization problem or by constructing a feedback law directly.

## Why it matters

CLFs are important because they provide a bridge between:

- **formal guarantees** of stability,
- **controller synthesis**, and
- **optimization-based design**.

They are especially useful when controllers must be derived systematically rather than hand-designed.

## CLFs in data-driven synthesis

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0557__trust-stability-and-safety-controller-synthesis-for-unknown-dynamical-models-usi]], TRUST uses CLFs as one of its two main synthesis targets. The method aims to construct a CLF directly from a single measured trajectory of an unknown dynamical system, provided the trajectory satisfies a rank condition connected to persistent excitation and Willems’ fundamental lemma.

Key details from that work:

- TRUST is data-driven: it does not require an explicit analytical model of the plant.
- It synthesizes CLFs from trajectory data.
- It uses **sum-of-squares (SOS) optimization** to enforce the CLF conditions.
- It supports both continuous-time and discrete-time systems, including linear and nonlinear polynomial classes.

This makes CLFs in TRUST an example of symbolic, constraint-based reasoning over data: the system learns or constructs a function that certifies stability, then uses optimization to ensure the certification conditions are satisfied.

## CLFs and safety compatibility

CLFs are often paired with [[concepts/control-barrier-functions]] in modern control architectures. In principle, a CLF handles stability while a barrier function handles safety, but the two objectives are not automatically compatible.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]] studies this issue directly and shows that separate CLF and barrier synthesis can be insufficient: even if each constraint is valid on its own, there may be no control input within the actuator limits that satisfies both simultaneously.

That paper contributes two important ideas for understanding CLFs in practice:

- **Compatibility is a joint feasibility property.** A CLF is only useful in a CLF-CBF controller if there exists control input satisfying both the CLF decrease condition and the barrier safety condition.
- **Compatibility can be verified exactly.** The authors derive necessary and sufficient conditions for CLF-CBF compatibility and formulate them as [[concepts/sum-of-squares-programming]] problems.

They also propose a **nominal-controller-free synthesis** method that expands the compatible region where the system is guaranteed to be both safe and stable. This reframes CLF synthesis from merely finding a stabilizing certificate to finding one that can coexist with safety constraints under input limits.

## Practical interpretation

A CLF is not just a proof artifact. It is a design object that can be used to build controllers with guarantees. In real systems, that usually means:

- finding a function \(V(x)\) that measures distance from the goal in a stability-relevant way,
- ensuring its decrease condition is achievable with bounded control inputs,
- and, when safety matters, checking that the CLF remains compatible with barrier constraints.

## Related concepts

- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/sum-of-squares-programming]]
- [[concepts/data-driven-control]]
- [[concepts/formal-guarantees]]
- [[concepts/control-barrier-certificates]]
- [[concepts/control-barrier-functions]]
- [[concepts/safety-critical-control]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0557__trust-stability-and-safety-controller-synthesis-for-unknown-dynamical-models-usi]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]]

## Distinction from control barrier certificates

A CLF is primarily about **stability**: getting the system to a desired goal and keeping it there. By contrast, a control barrier certificate is primarily about **safety**: preventing the system from entering unsafe states. Many modern control frameworks use both ideas together, but they serve different purposes.

The compatibility problem highlighted in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]] shows that CLFs cannot always be treated in isolation when safety constraints and input limits are present.
