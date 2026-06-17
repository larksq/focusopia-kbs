---
sources: [summaries/stochastic-safety-control-synthesis-32ef70de.md]
brief: Certificates that prove a system stays within a safe set.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Control Barrier Certificates

Control Barrier Certificates (CBCs) are formal safety tools used to prove that a dynamical system remains inside a designated **safe set** over time. They are especially useful in safety-critical control, where the goal is not just to stabilize a system, but to guarantee that it avoids unsafe states while obeying input constraints.

## Core idea

A barrier certificate defines a function over the system state whose evolution can be constrained so that the state stays within safe bounds. If the certificate satisfies the right inequalities, then a controller can be synthesized to keep trajectories inside the safe region.

CBCs are often used for:

- **safety verification**: checking whether a system can remain safe,
- **controller synthesis**: constructing a controller that enforces safety,
- **constraint handling**: respecting bounds on inputs or states,
- **formal guarantees**: providing mathematically provable safety properties.

## How CBCs work

At a high level, a CBC encodes a safety condition as a function that should not decrease in a way that would allow the system to leave the safe set. The certificate is paired with a controller or controller synthesis problem so that the system’s evolution is constrained to preserve safety.

In polynomial or nonlinear systems, these conditions are often translated into algebraic constraints that can be solved computationally, frequently through [[concepts/optimization-for-reasoning]] or [[concepts/constraint-based-synthesis]].

## Extension to delayed systems

The source document [[summaries/stochastic-safety-control-synthesis-32ef70de]] shows how CBCs can be extended to **stochastic systems with time delays** using **Krasovskii control barrier certificates**. This matters because delayed systems depend not only on the current state but also on past states, which complicates safety analysis.

The Krasovskii formulation adds a delay-aware summation term so that both current and delayed components are represented in one unified barrier structure. This makes it possible to synthesize safety controllers for delayed stochastic polynomial systems with probabilistic safety guarantees.

## Key properties

CBCs are valuable because they can provide:

- safety guarantees for nonlinear systems,
- compatibility with input constraints,
- controller synthesis rather than only verification,
- extension to stochastic settings,
- extension to delayed dynamics through Krasovskii-style formulations.

## Related concepts

- [[concepts/krasovskii-control-barrier-certificates]]
- [[concepts/symbolic-reasoning]]
- [[concepts/formal-guarantees]]
- [[concepts/constraint-based-synthesis]]
- [[concepts/optimization-for-reasoning]]
- [[summaries/stochastic-safety-control-synthesis-32ef70de]]

## Why this concept matters

Control Barrier Certificates are a bridge between **formal methods** and **practical control design**. They let engineers turn a safety requirement into solvable mathematical constraints, enabling controllers that are correct by construction rather than only tested empirically.

In the cited paper, this idea is pushed further to handle stochasticity and time delays, showing how CBCs can scale into more complex real-world safety settings.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0517__distributed-model-predictive-control-without-terminal-cost-under-inexact-distrib]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0781__stochastic-omega-regular-verification-and-control-with-supermartingales]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0946__modularized-control-synthesis-for-complex-signal-temporal-logic-specifications]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-08:control-barrier-certificates.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-08)

# Control Barrier Certificates

**Control barrier certificates (CBCs)** are mathematical functions used to prove that a dynamical system can remain within a safe region and avoid specified unsafe states. They are a core tool in **safety-critical control**, especially when the goal is not just stabilization, but guaranteed **state constraint satisfaction**.

## What they do

A barrier certificate defines a condition that, if maintained by the controller, ensures the system trajectory never enters an unsafe set. In practice, CBCs are used to:

- certify safety over time,
- synthesize controllers that enforce safety constraints,
- handle one or more unsafe regions,
- provide formal guarantees under uncertainty,
- support both continuous-time and [[concepts/discrete-time-systems|discrete-time systems]].

## How they work

At a high level, a barrier certificate creates a boundary between safe and unsafe parts of the state space. The controller is designed so that the system state stays on the safe side of that boundary.

For nonlinear systems, these certificates are often constructed using optimization methods such as [[concepts/sum-of-squares-optimization]] or the closely related [[concepts/sum-of-squares-programming]] when the dynamics are polynomial. In polynomial systems, this makes it possible to synthesize both the barrier function and a compatible controller through computational search rather than manual derivation.

A recent example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0511__synthesis-of-discrete-time-control-barrier-functions-for-polynomial-systems-base]], which proposes an alternating-descent SOS method to synthesize **discrete-time control barrier functions (DTCBFs)** and corresponding polynomial control policies for control-affine polynomial systems with input constraints and semi-algebraic safe sets. That work also extends the idea to higher-degree polynomial DTCBFs, showing how barrier synthesis can be made more systematic and expressive in discrete-time settings.

## Robust control barrier certificates

A robust extension, often called **robust control barrier certificates (R-CBCs)**, accounts for disturbances, model uncertainty, and noisy observations. This is especially useful when the exact dynamics are not known precisely or when the system is affected by bounded perturbations.

Robust variants aim to preserve safety guarantees even when the true system deviates from the nominal model.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0423__physics-informed-data-driven-control-of-nonlinear-polynomial-systems-with-noisy-]], CBCs are the central safety mechanism in a **physics-informed, data-driven control** framework. The paper uses **robust control barrier certificates** to:

- ensure avoidance of one or more unsafe regions,
- synthesize **robust safety controllers (R-SCs)**,
- work with noisy trajectory data,
- reduce data requirements by combining measurements with physical laws.

The paper emphasizes that R-CBCs can be less conservative than approaches based on [[concepts/robust-control]] invariant sets, because they directly encode safety conditions rather than only approximating safe regions.

## Control density functions as a dual perspective

A related line of work introduces **control density functions (CDFs)** as a dual concept to barrier certificates. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0742__control-density-function-for-robust-safety-and-convergence]], the authors present a density-based approach for safe control design in nonlinear systems.

The key distinction is conceptual:

- **Barrier functions** certify safety through **invariance**: the system must stay outside unsafe regions.
- **Density functions** certify safety through an **occupancy interpretation**: the certificate reflects how state mass can be distributed while preserving safe behavior.

This occupancy view enables an analytical construction of the density function and supports a quadratic-programming-based synthesis procedure. Unlike standard CBF formulations, the CDF-based QP can combine **safety** and **convergence to a target state** in a single constraint structure.

The paper also extends the approach to **robust navigation** under uncertainty in both system dynamics and initial conditions. It demonstrates the method on:

- a single-integrator system,
- a double-gyre fluid flow field,
- a bicycle model,
- and autonomous lane-keeping.

This makes CDFs an important complement to CBCs: they preserve the same broad safety-and-control goals, but with a different certificate geometry that can unify goal-reaching and safety in a more direct optimization form.

## Discrete-time barrier synthesis

Barrier certificates are often discussed in continuous time, but discrete-time formulations are increasingly important for sampled systems, digital controllers, and algorithmic synthesis pipelines.

The discrete-time setting is especially relevant when the controller is synthesized alongside the barrier certificate, because the safety condition must hold step by step under the update map. The SOS-based DTCBF method in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0511__synthesis-of-discrete-time-control-barrier-functions-for-polynomial-systems-base]] highlights three useful ideas:

- barrier synthesis can be posed as an alternating optimization problem,
- polynomial controllers can be synthesized together with the certificate,
- higher-degree barrier candidates can increase expressiveness for difficult safe-set geometries.

This connects CBCs to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] in a broader sense: the task is to construct a mathematical object satisfying formal constraints, not merely to optimize a numeric controller.

## Why they matter

Control barrier certificates are important because they provide a bridge between:

- formal safety verification,
- optimization-based controller synthesis,
- symbolic and structured function synthesis,
- and practical control under uncertainty.

They are especially valuable in systems where failure is costly or dangerous, such as robotics, autonomous systems, and safety-critical industrial control.

The density-function perspective broadens this family by showing that safe control can also be expressed in terms of occupancy and convergence, not only invariance. That makes CBCs part of a larger design space of certificate-based methods for robust safe control.

## Related concepts

- [[concepts/robust-control]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/sum-of-squares-programming]]
- [[concepts/noisy-data]]
- [[concepts/nonlinear-dynamical-systems]]
- [[concepts/physics-informed-methods]]
- [[concepts/discrete-time-systems]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/safe-control]]
- [[concepts/control-density-functions]]
- [[concepts/robust-navigation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0423__physics-informed-data-driven-control-of-nonlinear-polynomial-systems-with-noisy-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0445__signal-temporal-logic-control-synthesis-among-uncontrollable-dynamic-agents-with]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0467__enforcing-contraction-via-data]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0511__synthesis-of-discrete-time-control-barrier-functions-for-polynomial-systems-base]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0742__control-density-function-for-robust-safety-and-convergence]]

## Summary

Control barrier certificates provide a formal mechanism for keeping dynamical systems safe by shaping controller behavior so trajectories avoid unsafe states. In robust, data-driven, and discrete-time settings, they become a powerful way to combine safety guarantees with uncertainty tolerance, limited noisy data, and automated synthesis of both certificates and controllers. The newer control density function perspective extends this landscape by offering a dual, occupancy-based certificate that can unify safety and convergence in a single optimization-based framework.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0566__parameter-dependent-control-lyapunov-functions-for-stabilizing-nonlinear-paramet]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0698__parameter-dependent-robust-control-invariant-sets-for-lpv-systems-with-bounded-p]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0896__multiplayer-homicidal-chauffeur-reach-avoid-games-a-pursuit-enclosure-function-a]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09:control-barrier-certificates.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-09)

# Formal Methods for Safe Control Policies and Safe Sets

Formal methods for safe control policies and safe sets are mathematical techniques used to **prove safety** and, in many settings, to **synthesize controllers or invariant sets** that keep a system within desired bounds. They are especially important when safety must be guaranteed under uncertainty, nonlinear dynamics, disturbances, stochasticity, delays, limited data, or learning-based control.

A central family of tools in this area is **control barrier certificates** and related barrier-function methods. These methods connect system dynamics, controller design, and formal proof of forward or controlled invariance. Instead of relying on heuristics, they encode safety as constraints that can be checked or synthesized automatically.

Recent work has expanded this family in several directions: data-driven synthesis, delay-aware formulations, stochastic safety bounds, distributionally robust guarantees, single-trajectory synthesis, iterative safe-set expansion, robust multilevel polynomial optimization, and even automated synthesis of **safety indices** for safe control under control limits. The result is a growing toolkit for turning safety requirements into optimization and synthesis problems that admit formal guarantees.

## Core idea

A barrier certificate acts like a safety witness over the state space. If it satisfies the required inequalities, then the system can be controlled so that it remains inside a safe region for all future time, or at least with a certified lower bound on safety probability in stochastic settings.

In many formulations, the certificate is synthesized from a parameterized template and solved using optimization or convex programming. When a candidate template is too conservative, the search can be refined by changing the template class, introducing auxiliary functions, using stronger inductive structure, or solving a richer optimization problem.

A growing theme in the literature is that safety synthesis should not only find a feasible certificate, but should also **expand the certified safe set** or reduce conservativeness. This turns barrier certificates from static proof artifacts into **optimization objects** that can be improved iteratively.

A closely related line of work studies **safety indices**: functions that quantify safety level and can be used to derive safe control policies. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0941__safety-index-synthesis-via-sum-of-squares-programming]] shows that safety indices can themselves be synthesized automatically using [[concepts/sum-of-squares-optimization]]. It reformulates the requirement that safe control exists on the safe-set boundary as a local manifold positivity problem and then connects that condition to SOS programming via the Positivstellensatz. This is an important extension of the barrier-certificate worldview because it automates the construction of safety-critical functions rather than assuming they are manually designed.

For stochastic systems with unknown dynamics, another important contribution is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]]. That work formulates barrier-certificate synthesis as a **robust convex program** and then replaces its uncountably many constraints with a finite **scenario convex program** built from sampled trajectories. It shows that, with enough samples, the scenario solution is a solution of the original robust problem with a priori confidence. This makes barrier certificates usable even when the model is unavailable, and it links formal safety guarantees to data-driven optimization.

Newer robust optimization work extends this theme in a different direction. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0985__verification-and-synthesis-of-robust-control-barrier-functions-multilevel-polyno]] studies robust control barrier functions (CBFs) for **control-affine polynomial systems** with bounded additive uncertainty and convex polynomial control constraints. It formulates verification and synthesis as **multilevel polynomial optimization problems**, where verification optimizes over uncertainty, control, and state, and synthesis additionally optimizes over certificate parameters. By using KKT conditions for the inner uncertainty and control problems, the authors reduce verification to a single-level POP and synthesis to a min-max POP, then solve them with **multilevel semidefinite relaxations** based on **Lasserre’s hierarchy** and related SOS lower-bound methods. This strengthens the barrier-certificate framework by showing how robust safety can be handled through algebraic optimization with asymptotic global convergence guarantees.

## What these methods certify

Formal safety methods in this family can provide:

- **Forward invariance** of a safe set
- **Controlled invariance** for feedback-designed safety sets
- **Probabilistic safety bounds** for stochastic systems
- **Robust safety** under disturbances or model uncertainty
- **Controller synthesis guidance** for safe feedback design
- **Safety under distributional ambiguity**
- **Delay-aware safety guarantees**
- **Iteratively enlarged safe sets** with strict expansion guarantees
- **Data-driven safety synthesis from a single observed trajectory**
- **Scenario-based safety guarantees from sampled trajectories**
- **Automated safety-index synthesis** for control systems under input constraints
- **Robust barrier-function verification and synthesis** via polynomial optimization and semidefinite relaxation

## Common uses

- Collision avoidance and constraint satisfaction
- Maintaining states within allowable operating limits
- Designing safety filters for learned or uncertain controllers
- Formal safety guarantees under model uncertainty
- Synthesizing robust controllers from partial or data-driven information
- Guaranteeing safety and reach-avoid specifications for stochastic systems
- Constructing controlled-invariant sets for nonlinear systems
- Reducing conservativeness in certified safe-set synthesis
- Designing safety controllers directly from finite trajectory data
- Synthesizing safety indices for robot arms and ground vehicles
- Verifying safety of unknown stochastic systems from sampled trajectories
- Proving robustness of barrier certificates under bounded uncertainty
- Solving safety verification and synthesis through multilevel semidefinite relaxations

## Key properties

- **Safety-focused:** They certify that trajectories remain within a safe region.
- **Controller-compatible:** They can be used to synthesize or modify controllers.
- **Formal:** Their guarantees are mathematical, not heuristic.
- **Flexible:** They can be adapted to uncertain, nonlinear, delayed, stochastic, or data-driven settings.
- **Robust to ambiguity:** They can be designed against worst-case disturbance distributions.
- **Expandable:** Recent synthesis methods can iteratively enlarge certified safe sets instead of stopping at the first feasible solution.
- **Composable:** Piecewise, interpolation-based, and k-inductive variants increase expressiveness without abandoning formal guarantees.
- **Data-efficient:** Some methods can synthesize certificates from a single informative trajectory without explicit model identification.
- **Automatable:** Safety indices and barrier-like functions can be synthesized through optimization rather than manually crafted.
- **Scenario-based:** Random-sampling approximations can turn infinite-constraint robust programs into finite convex programs with confidence guarantees.
- **Algebraically tractable:** Polynomial-system formulations can be reduced to semidefinite relaxations with global convergence properties.

## Variants and related formulations

### Classical control barrier certificates

Classical barrier certificates are usually defined for deterministic systems and are used to prove that a safe set is forward invariant. These certificates often work together with [[concepts/robust-control]] and optimization-based synthesis methods such as [[concepts/sum-of-squares-optimization]].

### Safety-index synthesis via sum-of-squares programming

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0941__safety-index-synthesis-via-sum-of-squares-programming]] is a particularly relevant extension because it targets the *construction* of a safety measure itself. Instead of starting from a hand-designed barrier function, it synthesizes a **safety index** for general control systems.

Its key contributions are:

- showing that ensuring the existence of safe control on the safe-set boundary can be reduced to a **local manifold positiveness** condition;
- proving that this condition is equivalent to **sum-of-squares programming** via the **Positivstellensatz**;
- validating the approach on **robot arms** with different degrees of freedom and **ground vehicles**;
- demonstrating that the synthesized safety index guarantees safety even in **high-dimensional robot systems**.

This work strengthens the link between safety certificates and [[concepts/program-synthesis]]: the safety-relevant function is treated as a synthesized object, not merely a verification artifact. It also shows how algebraic reasoning can make safety design more systematic and scalable.

### Control barrier certificates for controlled-invariant set synthesis

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0413__minimally-conservative-controlled-invariant-set-synthesis-using-control-barrier-]] generalizes control barrier certificate synthesis for **nonlinear polynomial control-affine systems**. Its main contributions are:

- formulating barrier conditions as **sum-of-squares (SOS)** constraints;
- solving them via an **SOS Program (SOSP)**;
- extending prior synthesis methods to handle **complex unsafe state representations**;
- introducing an **iterative boundary-expansion algorithm** that increases the safe set at each step;
- proving that each iteration yields a **strict safe-set expansion**.

This is a useful refinement of the standard barrier-certificate viewpoint: instead of only checking safety of a fixed region, the method **synthesizes a controlled-invariant set** and enlarges it as much as possible under the chosen template and constraints.

### Data-driven and delay-aware variants

In [[summaries/krasovskii-safety-control-e4fd42b8]], the paper extends classical barrier certificates to **Krasovskii control barrier certificates** for systems with **time delays** and **unknown disturbances**. The key advance is that safety certification is done directly from observed input-state data, without requiring an explicit model of the dynamics.

That document shows a specific use case where barrier certificates are:

- made **delay-aware** through Krasovskii-style aggregation of delayed terms
- made **robust** to bounded uncertainty
- synthesized via a **data-driven SOS program**
- used to derive a corresponding **robust safety controller**

A closely related data-driven direction appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0688__from-a-single-trajectory-to-safety-controller-synthesis-of-discrete-time-nonline]]. That work develops a data-driven method for learning **control barrier certificates** and associated **safety controllers** for **discrete-time nonlinear polynomial systems** with unknown models. The synthesis uses a **single observed trajectory** and a rank condition ensuring persistent excitation, then formulates a **data-based SOS optimization** problem to compute the certificate and controller directly from finite data. This removes the need for explicit system identification and shows that formal safety synthesis can be performed from surprisingly limited observations.

The newer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]] extends the data-driven theme from single-trajectory polynomial control to **unknown discrete-time stochastic systems**. Its robust-convex-program view is important because it frames barrier-certificate synthesis as a **constraint-satisfaction problem under uncertainty**. By sampling trajectories and solving a scenario approximation, it provides a practical path to certified safety when the system model is not directly available. The result is both a verification guarantee and, in synthesis settings, a controller together with a lower bound on safety probability.

### Stochastic barrier certificates

For stochastic dynamical systems, barrier certificates are often interpreted through a probabilistic lens: a nonnegative function whose expected value does not increase over time can act as a supermartingale and yield a lower bound on the probability that the system remains safe.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0226__k-inductive-and-interpolation-inspired-barrier-certificates-for-stochastic-dynam]] extends this idea in two important ways:

- It introduces **interpolation-inspired barrier certificates**, which use a collection of functions rather than a single function.
- It further develops **k-inductive interpolation-inspired barrier certificates**, which combine interpolation-style reasoning with [[concepts/k-induction]] to relax the requirement that one function must directly satisfy a supermartingale condition.

This is important because it makes certificate synthesis more expressive and can lead to **simpler templates** and **tighter lower bounds on safety probability**.

### Piecewise control barrier functions for stochastic systems

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0435__piecewise-control-barrier-functions-for-stochastic-systems]] adds another important stochastic variant: **piecewise stochastic control barrier functions** for discrete-time nonlinear stochastic systems.

Its main ideas are:

- jointly synthesizing a **barrier certificate** and a **safe controller**;
- reducing the synthesis problem to a **minimax optimization**;
- solving that optimization exactly using a **dual linear program with zero gap**;
- supporting **additive noise** and a **bounded continuous control set**;
- providing a formal **lower bound on probabilistic safety**.

This work is notable because it treats the barrier and controller as coupled outputs of a single optimization problem rather than separate design artifacts. The **piecewise** structure increases expressiveness and can reduce conservativeness while preserving tractable synthesis. It also connects naturally to [[concepts/stochastic-systems]] and to compositional safety reasoning, where a system is handled through region-wise or mode-wise structure.

### Distributionally robust control barrier certificates

A newer extension appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0314__distributionally-robust-control-synthesis-for-stochastic-systems-with-safety-and]]. There, barrier certificates are adapted to **distributionally robust control synthesis** for stochastic systems with **safety** and **reach-avoid** specifications.

In that setting:

- the disturbance distribution is not fixed, but chosen from a Wasserstein ambiguity set;
- the controller must satisfy the specification under any distribution in that set;
- the authors introduce **distributionally robust control barrier certificates** for safety specifications;
- synthesis is made tractable through **duality in Wasserstein distributionally robust optimization** and **sum-of-squares programming**.

This generalizes the barrier-certificate idea from nominal or probabilistic safety to **worst-case guarantees over uncertain distribution families**.

### Scenario-based barrier certificates for unknown stochastic systems

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]] is especially important as a bridge between classical robust formulations and data-driven stochastic safety. It starts from a robust convex program for barrier-certificate computation over unknown stochastic dynamics, then replaces the infinite constraint set with a finite scenario program obtained from sampled trajectories.

Its key ideas are:

- turn barrier-certificate synthesis into a **robust convex program**;
- approximate the uncountable constraint set with sampled trajectory constraints;
- solve the resulting **scenario convex program**;
- relate scenario-program optimizers back to robust-program solutions;
- guarantee correctness with **a priori confidence** once the sample size crosses a precomputed threshold;
- provide a **lower bound on safety probability** for the original unknown system;
- extend the approach beyond convex verification to a **non-convex robust program** as well.

This is a notable shift in the barrier-certificate literature because it treats safety certification not just as symbolic reasoning over a known model, but as **statistical synthesis from data** with formal probabilistic guarantees.

### Robust control barrier functions via polynomial optimization

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0985__verification-and-synthesis-of-robust-control-barrier-functions-multilevel-polyno]] extends the barrier-certificate framework to **robust control barrier functions** for control-affine polynomial systems with bounded additive uncertainty and convex polynomial control constraints. It formulates verification and synthesis as **multilevel polynomial optimization problems**: verification optimizes over uncertainty, control, and state, while synthesis additionally optimizes certificate parameters. By applying the KKT conditions of the inner optimization problems, the authors reduce verification to a single-level POP and synthesis to a min-max POP. They then use **Lasserre’s hierarchy** and related **semidefinite relaxations** to obtain asymptotically globally convergent methods. This work is important because it shows that robust safety reasoning can be cast as a structured algebraic optimization pipeline rather than only as template-based inequality checking.

## Synthesis methods

Barrier certificates, safety indices, and related safe-set constructions are commonly synthesized using:

- [[concepts/sum-of-squares-optimization]] for polynomial systems
- semidefinite programming
- template-based search
- data-driven optimization from sampled trajectories
- single-trajectory synthesis under rank or excitation conditions
- inductive or multi-function formulations for more expressive proof search
- duality-based reformulations for stochastic and distributionally robust problems
- piecewise and region-based formulations that increase expressiveness
- iterative expansion algorithms that explicitly maximize certified safe regions
- local positivity conditions over safe-set boundaries for safety-index synthesis
- scenario optimization for finite-sample approximations of robust certificates
- polynomial optimization and semidefinite relaxation for robust CBF verification and synthesis

The stochastic, piecewise, distributionally robust, robust-polynomial, and single-trajectory data-driven extensions are especially relevant to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] because they treat certificate construction as a structured search problem over symbolic function families. The safety-index synthesis paper reinforces this connection by showing that a safety-relevant function can be derived from algebraic constraints rather than manually authored.

The scenario-based stochastic work [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0952__data-driven-verification-and-synthesis-of-stochastic-systems-via-barrier-certifi]] adds another synthesis pattern: instead of solving the original infinite-constraint problem directly, one solves a finite sampled approximation with confidence guarantees. That makes barrier certificates compatible with partially observed, data-only settings and broadens the notion of formal synthesis to include sample-based robustness.

The robust CBF work [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0985__verification-and-synthesis-of-robust-control-barrier-functions-multilevel-polyno]] adds a complementary algebraic route: nested robust safety problems can be reduced using KKT conditions and then solved by hierarchies of semidefinite relaxations. This connects barrier synthesis to the broader literature on [[concepts/robust-convex-programming]] and polynomial optimization.

## Relation to safety reasoning

Safe-control formal methods sit at the intersection of **formal verification**, **controller synthesis**, and **structured reasoning**. They provide a principled way to encode safety requirements as mathematical objects that can be checked or synthesized automatically.

This makes them useful not only in control engineering, but also as an example of how symbolic methods can support reliable reasoning in complex dynamical systems.

The newer multi-function, k-inductive, distributionally robust, piecewise, controlled-invariant-set synthesis, single-trajectory data-driven, safety-index synthesis, and robust polynomial-optimization variants show that barrier certificates can encode not only deterministic invariance, but also probabilistic, distributionally robust, and **iteratively improvable** safety objectives. The scenario-based stochastic method further shows that these guarantees can be recovered from finite sampled data, making the family especially relevant for unknown systems and practical data-driven verification. The robust CBF formulation demonstrates that barrier certificates also admit a nested optimization view that can be handled with semidefinite relaxations and asymptotic convergence guarantees.

## Related concepts

- [[concepts/safety-critical-systems]]
- [[concepts/robust-control]]
- [[concepts/data-driven-control]]
- [[concepts/time-delay-systems]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/k-induction]]
- [[concepts/stochastic-systems]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/distributionally-robust-control]]
- [[concepts/wasserstein-distance]]
- [[concepts/reach-avoid]]
- [[concepts/controlled-invariant-sets]]
- [[concepts/safety-set-synthesis]]
- [[concepts/compositional-reasoning]]
- [[concepts/abstraction-learning]]
- [[concepts/persistent-excitation]]
- [[concepts/safety-controller-synthesis]]
- [[concepts/safety-index]]
- [[concepts/robust-convex-programming]]
- [[concepts/scenario-optimization]]
- [[concepts/data-driven-verification]]
- [[concepts/polynomial-optimization]]
- [[concepts/semidefinite-relaxation]]

## Why this concept matters

Formal methods for safe control policies and safe sets provide a bridge between **provable safety guarantees** and **controller design**. They are especially valuable when safety must be preserved despite uncertainty, incomplete models, delayed dynamics, stochastic effects, or limited data.

The newer multi-function, k-inductive, distributionally robust, piecewise, controlled-invariant-set synthesis, single-trajectory data-driven, safety-index synthesis, and robust polynomial-optimization variants show that barrier certificates are not a fixed pattern but an evolving family of symbolic safety proofs, increasingly aligned with compositional reasoning and automated synthesis. The scenario-based stochastic formulation strengthens that trend by showing how formal guarantees can be recovered from finite sampled trajectories when the system model itself is unknown.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0787__computationally-efficient-sampling-based-algorithm-for-stability-analysis-of-non]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10:control-barrier-certificates.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-10)

# Control Barrier Certificates

Control barrier certificates (CBCs) are formal mathematical objects used to prove that a dynamical system can remain inside a prescribed safe region over time. In safety-critical control, they provide a certificate that there exists admissible control action keeping trajectories away from unsafe states while the system continues to evolve.

## Core idea

A control barrier certificate defines a condition on the system state, and often on the control input, such that if the state starts in the safe set and the controller respects the certificate condition, the system will not exit that set. This turns safety into a verification and controller-synthesis problem rather than a purely simulation-based check.

CBCs are closely related to [[concepts/control-lyapunov-functions]], but they serve a different primary purpose:

- [[concepts/control-lyapunov-functions]] focus on stability and convergence
- control barrier certificates focus on safety and forward invariance

In practice, CBCs are often paired with CLFs in [[concepts/constraint-satisfaction]] formulations such as CLF-CBF-QP controllers, where the goal is to satisfy both safety and stability requirements under input limits.

## Role in safety-critical control

CBCs are especially important when safety constraints are non-negotiable:

- they define invariant safe sets
- they can be enforced through optimization-based controllers
- they provide formal safety guarantees instead of only empirical performance
- they support synthesis from models or data when a suitable formulation is available

This makes CBCs a foundational object in [[concepts/safety-critical-systems]], [[concepts/robot-control]], and [[concepts/formal-guarantees]].

## Compatibility with control Lyapunov functions

A key refinement emphasized by the paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]] is that a CBC is not enough by itself when it is combined with a CLF-based stability objective.

The paper shows that previous approaches often verified or synthesized CBCs and CLFs separately, without proving that they are **compatible**. Compatibility means that, at every state, there exists an admissible control input within the input limits that can satisfy both the barrier constraint and the Lyapunov constraint simultaneously.

This matters because even if a CBC is individually valid, a CLF-CBF-QP controller can still fail at runtime if the two conditions are jointly infeasible.

### What compatibility adds

- It strengthens the usual safety certificate view into a joint safety-stability feasibility guarantee.
- It highlights that CBC design must be considered together with controller feasibility.
- It explains why nominal-controller-based synthesis can be overly restrictive: such methods may be sufficient, but not necessary, for compatibility.

### Verification and synthesis implications

The paper derives exact necessary and sufficient conditions for CLF-CBF compatibility and formulates [[concepts/sum-of-squares-programming]] problems for verification. It also proposes a nominal-controller-free synthesis method that can expand the region where the system is both safe and stable.

So, in modern CLF-CBF workflows, a control barrier certificate should be understood not just as a safety condition, but as part of a joint feasibility problem with the stability certificate.

## Relation to data-driven control

CBCs can be synthesized from data in some settings, which is why they appear in data-driven control pipelines such as [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0557__trust-stability-and-safety-controller-synthesis-for-unknown-dynamical-models-usi]]. In that line of work, a CBC may be produced from limited trajectory data under rank or excitation conditions, allowing safety guarantees without an explicit analytic model of the plant.

That makes CBCs useful in [[concepts/data-driven-control]] as a bridge between measured behavior and formal safety certificates.

## Why they matter

Control barrier certificates are important because they provide:

- formal safety guarantees
- a bridge between measured data and verified behavior
- a practical way to synthesize safety controllers for unknown systems
- compatibility with [[concepts/sum-of-squares-optimization]] and [[concepts/sum-of-squares-programming]] methods
- a way to reason about joint safety and stability when paired with [[concepts/control-lyapunov-functions]]

In the broader wiki, CBCs are one example of [[concepts/symbolic-reasoning]] in control: they convert system behavior into a structured constraint that can be optimized, verified, and combined with other formal objectives.

## Key properties

A useful control barrier certificate typically supports the following:

- defines a safe set or invariant region
- ensures trajectories remain inside that region
- pairs with a controller that enforces the certificate condition
- can be synthesized from data when sufficient conditions hold
- remains jointly feasible with stability constraints when used alongside a CLF

## Broader significance

CBCs are part of a larger pattern in modern control: turning raw dynamics into explicit mathematical objects with guarantees. That makes them central to [[concepts/formal-guarantees]], especially when safety, stability, and optimization must be unified in one controller.

## Related concepts

- [[concepts/control-lyapunov-functions]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/sum-of-squares-programming]]
- [[concepts/data-driven-control]]
- [[concepts/safety-critical-systems]]
- [[concepts/formal-guarantees]]
- [[concepts/symbolic-reasoning]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0557__trust-stability-and-safety-controller-synthesis-for-unknown-dynamical-models-usi]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0689__verification-and-synthesis-of-compatible-control-lyapunov-and-control-barrier-fu]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0821__direct-data-driven-control-with-signal-temporal-logic-specifications]]
