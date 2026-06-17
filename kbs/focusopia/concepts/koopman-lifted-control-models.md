---
sources: [summaries/sinkhorn-system-level-synthesis-e383a2b8.md, summaries/lmi-net-projection-layers-e33a0ffb.md, summaries/koopman-bilinear-control-030ddaf9.md]
brief: Koopman lifting recasts nonlinear control in higher-dimensional bilinear form.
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

# Koopman-Lifted Control Models

Koopman-lifted control models use the **Koopman operator** to convert an original nonlinear control system into a higher-dimensional representation where the dynamics become easier to analyze or control. In practice, this often produces a **bilinear system** in the lifted state space: the state evolution is linear in the lifted coordinates and affine or bilinear in the control input.

## Core idea

The appeal of Koopman-lifted models is that they can turn difficult nonlinear control problems into ones that resemble linear systems theory, enabling the use of familiar tools such as:

- [[Control Lyapunov function]] design
- convex optimization-based controller synthesis
- stability certification
- data-driven model identification
- certificate synthesis with structured constraints

However, the lift usually comes with a tradeoff: the lifted system can become **much higher-dimensional** than the original plant, which makes both analysis and controller synthesis more challenging.

## Why these models matter

Koopman-lifted control models are useful when:

- the original nonlinear dynamics are hard to model directly,
- data-driven approximation is preferred,
- one wants to use linear or bilinear control methods on nonlinear systems,
- a tractable lifted representation can improve interpretability or synthesis,
- one wants to embed formal constraints into the learned or lifted model.

They are especially relevant in modern control pipelines that combine **learning**, **abstraction**, and **optimization**.

## Key structure

A Koopman-lifted control model typically has these properties:

- a lifted state vector with dimension larger than the original state,
- dynamics expressed in a linear or bilinear form in the lifted coordinates,
- control inputs that act through matrices in the lifted space,
- approximate rather than exact equivalence to the original nonlinear system.

This structure can make the model more amenable to analysis, but it also means that control certificates and stabilizers may need to work in a much larger space than expected.

## Important limitation highlighted by the source document

The linked paper [[summaries/koopman-bilinear-control-030ddaf9]] shows that for Koopman-operator based bilinear systems, **quadratic Control Lyapunov Functions** can be highly restrictive.

A central result is that, under mild conditions, the existence of a quadratic CLF implies the system is stabilizable by a **constant input**. This means the control may not need to vary over time, which is a strong and somewhat surprising restriction on the model class.

The paper further:

- formulates an exact **quadratically constrained quadratic program (QCQP)** characterization of valid quadratic CLFs,
- notes that this QCQP is **NP-hard**,
- proposes a **semidefinite relaxation** as a sufficient test,
- proves the constant-input implication in the **single-input** case,
- observes similar behavior empirically in many **multi-input** cases.

## Extension from LMI-constrained learning

A newer and complementary perspective comes from [[summaries/lmi-net-projection-layers-e33a0ffb]]. That work introduces **LMI-Net**, a differentiable projection layer that enforces **linear matrix inequality (LMI)** constraints by construction.

This is relevant to Koopman-lifted control models because many stability and certificate conditions in lifted control can be expressed through matrix inequalities, especially when using semidefinite-program-based formulations. LMI-Net shows that:

- hard matrix constraints can be enforced directly inside a neural model,
- the forward pass can be implemented with **Douglas-Rachford splitting**,
- gradients can be computed efficiently via **implicit differentiation**,
- feasibility can be preserved even under distribution shift.

For Koopman-lifted control design, this suggests a practical path beyond purely soft penalties: rather than hoping a learned controller or certificate approximately satisfies an LMI, one can build the constraint into the architecture itself. This is particularly useful when the lifted model is high-dimensional and constraint violation is costly.

## Implications for control design

These results matter because they suggest that Koopman lifting does not automatically make control synthesis easier. Even if the dynamics are represented in a cleaner bilinear form, common certificates like quadratic CLFs may fail to provide useful flexibility.

At the same time, structured constrained-learning methods such as LMI-Net indicate that lifted control pipelines can be made more reliable by enforcing feasibility directly. In other words, Koopman-lifted models can improve expressiveness, but they can also create a mismatch between:

- the complexity of the lifted representation,
- the simplicity of standard stabilization tools, and
- the need for hard certification constraints.

This motivates alternative approaches such as:

- richer non-quadratic certificates,
- more expressive controller parameterizations,
- relaxation-based feasibility checks,
- model reduction or structure-aware lifting,
- differentiable projection layers for LMI-constrained synthesis.

## Related concepts

- [[Koopman operator]]
- [[Bilinear systems]]
- [[Control Lyapunov function]]
- [[Semidefinite relaxation]]
- [[concepts/convex-optimization]]
- [[High-dimensional control]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[Differentiable optimization]]
- [[concepts/constrained-learning]]
- [[concepts/formal-guarantees-in-learning]]

## Relation to broader reasoning themes

Although Koopman-lifted control models come from control theory, they connect to broader themes in [[concepts/symbolic-reasoning]] and [[concepts/program-synthesis]] through the idea of finding compact, structured representations that preserve enough semantics for downstream tasks. The challenge is similar: a representation can be elegant and expressive, yet still be too constrained for the desired form of solution.

The LMI-Net result strengthens this connection by showing how structured mathematical constraints can be embedded into a learned architecture, rather than treated only as an after-the-fact verification step.

## Takeaway

Koopman-lifted control models turn nonlinear systems into higher-dimensional bilinear ones, but standard quadratic stabilization tools may be far more limited than expected in that lifted setting. New differentiable projection methods for LMI constraints suggest a more reliable way to combine lifted control, learning, and formal feasibility guarantees.

See also: [[summaries/sinkhorn-system-level-synthesis-e383a2b8]]